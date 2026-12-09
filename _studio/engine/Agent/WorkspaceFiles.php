<?php
declare(strict_types=1);
namespace VoxelSite\Agent;
use VoxelSite\{Capacity, SiteWorkspace};

/** Bounded source inventory used by review, reads and transaction preconditions. */
final class WorkspaceFiles
{
    public const MAX_FILES = Capacity::OFF ? Capacity::FILES : 500;
    public const MAX_BYTES = Capacity::OFF ? Capacity::BYTES : 33554432;
    /** Packaged empty scaffolds only; these are never managed authoring paths. */
    public const SCAFFOLD_PATHS = ['.gitkeep', 'assets/images/.gitkeep', 'assets/files/.gitkeep',
        'assets/fonts/.gitkeep', 'assets/css/.gitkeep', 'assets/js/.gitkeep',
        'assets/data/.gitkeep', 'assets/forms/.gitkeep'];

    /** In direct mode the workspace root is the site folder itself. */
    private const ENGINE_FOLDERS = ['_studio','vendor','node_modules','_data','_submissions','swarm','storage','api','actions','i18n','data','dist'];

    /**
     * Whether an entry is not part of the site. A private draft holds only site files, so this never applies there. In direct mode
     * the site folder also holds the engine, vendor code, private data, hidden files and the shared icon library: they are left
     * out without being read, and files the site policy does not know are skipped instead of rejected.
     */
    public static function outsideSite(SiteWorkspace $workspace, string $path, bool $directory): bool
    {
        if (!$workspace->isDirect()) return false;
        $name = basename($path);
        if ($name === '' || $name[0] === '.') return true;
        if ($directory) {
            return (!str_contains($path,'/') && in_array($name,self::ENGINE_FOLDERS,true)) || $path === 'assets/library' || $path === 'assets/icons';
        }
        return !in_array(SitePathPolicy::type($path),['page','partial','css','js','data','forms','binary','derived','seo'],true);
    }

    /** Bulk media: never edited as text, so copies and hashes of unchanged files can be shared instead of repeated. */
    public static function isBulk(string $path): bool
    {
        $type = SitePathPolicy::type($path);
        return $type === 'binary' || $type === 'immutable';
    }

    /**
     * Read the whole source inventory. Optionally pass a previous read as $known (['sources'=>..., 'identity'=>...]):
     * unchanged bulk files (same device, inode, size and mtime, as with a hardlink) then reuse the earlier bytes without
     * touching the disk. $identity receives each file's stat identity; $reused lists the paths that were reused.
     * With $lazyBulk media is not read: its entry is '' and callers use treeHashes() for its identity. An array names the
     * media paths that are read anyway (the ones an operation is about to replace or delete).
     */
    public static function read(SiteWorkspace $workspace, ?array $known = null, ?array &$identity = null, ?array &$reused = null, array|bool $lazyBulk = false): array
    {
        $workspace->assertReady();
        $sources = []; $bytes = 0; $entries = 0; $identity = []; $reused = [];
        $walk = function (string $directory,string $prefix='') use (&$walk,&$sources,&$bytes,&$entries,&$identity,&$reused,$known,$workspace,$lazyBulk): void {
            foreach (new \DirectoryIterator($directory) as $entry) {
                if ($entry->isDot()) continue;
                if (++$entries > self::MAX_FILES * 3) self::tooLarge();
                $path = $prefix . $entry->getFilename();
                if (self::outsideSite($workspace,$path,$entry->isDir())) continue;
                $absolute = SiteWorkspace::resolveWithin($workspace->draftRoot(),$path);
                if (is_link($absolute)) throw new OperationException('invalid_path','Workspace inventory cannot follow symlinks.');
                $scaffold = in_array($path,self::SCAFFOLD_PATHS,true);
                if (is_dir($absolute) && !$scaffold) {
                    if (substr_count($path,'/') > 10) self::tooLarge();
                    $walk($absolute,$path . '/');
                    continue;
                }
                if ($path === '.htaccess') continue;
                $stat = lstat($absolute);
                if ($stat === false || ($stat['mode'] & 0170000) !== 0100000) throw new OperationException('invalid_path','Workspace entries must be regular files.');
                $emptyScaffold = $scaffold && $stat['size'] === 0;
                if (!$emptyScaffold) SitePathPolicy::canonical($path);
                // In direct mode existing media is never read into memory: the editor edits text, and a file's stat is all it needs.
                $unread = !$emptyScaffold && self::isBulk($path)
                    && ($lazyBulk === true || (is_array($lazyBulk) && !in_array($path,$lazyBulk,true)) || ($lazyBulk === false && $workspace->isDirect()));
                $id = [$stat['dev'],$stat['ino'],$stat['size'],$stat['mtime']];
                $reusable = !$emptyScaffold && $known !== null && ($known['identity'][$path] ?? null) === $id
                    && isset($known['sources'][$path]) && self::isBulk($path)
                    && !(is_array($lazyBulk) && in_array($path,$lazyBulk,true) && $known['sources'][$path] === '' && $stat['size'] > 0);
                // Without fixed limits only what this call holds in memory counts; media that is not read or is reused costs none.
                if (!$unread && !(Capacity::OFF && $reusable)) $bytes += $stat['size'];
                if ((!$emptyScaffold && count($sources) >= self::MAX_FILES) || $bytes > self::MAX_BYTES) self::tooLarge();
                if (!$emptyScaffold) $identity[$path] = $id;
                if ($reusable) {
                    $sources[$path] = $known['sources'][$path]; $reused[$path] = true;
                    continue;
                }
                if ($unread) { $sources[$path] = ''; continue; }
                // Check bounds before reading/hashing, and cap the actual read
                // in case a non-cooperating process grows the source meanwhile.
                $content = file_get_contents($absolute,false,null,0,$stat['size']+1);
                clearstatcache(true,$absolute);
                $after = lstat($absolute);
                if ($content === false || strlen($content)!==$stat['size'] || !$after || is_link($absolute)
                    || $after['ino']!==$stat['ino'] || $after['size']!==$stat['size'] || $after['mtime']!==$stat['mtime']) {
                    throw new OperationException('content_conflict','The workspace changed during inventory. Read its current version and try again.');
                }
                // Empty placeholders still consume the scan budget and receive
                // the same no-follow and stable-read checks as source files.
                if ($emptyScaffold) continue;
                $sources[$path] = $content;
            }
        };
        $walk($workspace->draftRoot());
        ksort($sources,SORT_STRING);
        return $sources;
    }

    private static function tooLarge(): never
    {
        if (Capacity::OFF) throw new OperationException('host_capability_unavailable','This workspace is larger than this host can hold in memory for one preparation (memory_limit is '.(string) ini_get('memory_limit').'). Raise memory_limit for the site or reduce its size.');
        throw new OperationException('host_capability_unavailable','This workspace exceeds the qualified preparation budget (500 files, 32 MiB or the directory scan limit). Reduce its size before preparing a change.');
    }

    /** Hash the inventory without keeping contents: text is hashed from disk, bulk files come from a stat-keyed cache. */
    public static function treeHashes(SiteWorkspace $workspace, bool $persist = true, ?string $sharedCache = null): array
    {
        $workspace->assertReady();
        // A staging tree shares its hardlinked media with the draft, so it uses the draft's cache and never prunes it.
        $cacheFile = $sharedCache ?? ($persist ? self::cacheFile($workspace) : null);
        if ($cacheFile !== null && $sharedCache === null) FileHash::begin($cacheFile);
        $hashes = []; $entries = 0;
        $walk = function (string $directory,string $prefix='') use (&$walk,&$hashes,&$entries,$workspace,$cacheFile): void {
            foreach (new \DirectoryIterator($directory) as $entry) {
                if ($entry->isDot()) continue;
                if (++$entries > self::MAX_FILES * 3) self::tooLarge();
                $path = $prefix . $entry->getFilename();
                if (self::outsideSite($workspace,$path,$entry->isDir())) continue;
                $absolute = SiteWorkspace::resolveWithin($workspace->draftRoot(),$path);
                if (is_link($absolute)) throw new OperationException('invalid_path','Workspace inventory cannot follow symlinks.');
                $scaffold = in_array($path,self::SCAFFOLD_PATHS,true);
                if (is_dir($absolute) && !$scaffold) {
                    if (substr_count($path,'/') > 10) self::tooLarge();
                    $walk($absolute,$path . '/');
                    continue;
                }
                if ($path === '.htaccess') continue;
                $stat = lstat($absolute);
                if ($stat === false || ($stat['mode'] & 0170000) !== 0100000) throw new OperationException('invalid_path','Workspace entries must be regular files.');
                if ($scaffold && $stat['size'] === 0) continue;
                SitePathPolicy::canonical($path);
                if (count($hashes) >= self::MAX_FILES) self::tooLarge();
                if (!self::isBulk($path)) {
                    $hash = hash_file('sha256',$absolute);
                } elseif ($workspace->isDirect()) {
                    // Direct mode never reads media: its identity is the hash, so a change is still seen and nothing is read.
                    $hash = 'stat:' . $stat['ino'] . '-' . $stat['size'] . '-' . $stat['mtime'];
                } else {
                    $hash = FileHash::of($absolute,$cacheFile);
                }
                $hashes[$path] = $hash;
            }
        };
        $walk($workspace->draftRoot());
        if ($cacheFile !== null) FileHash::flush($cacheFile,$sharedCache === null);
        ksort($hashes,SORT_STRING);
        return $hashes;
    }

    /** Whether a file has a recorded identity: null for absent, inode, size and mtime for a direct site's media, else its sha256. */
    public static function matches(string $absolute, ?string $identity): bool
    {
        clearstatcache(true,$absolute);
        if (!is_file($absolute) || is_link($absolute)) return $identity === null;
        if ($identity === null) return false;
        if (!str_starts_with($identity,'stat:')) return hash_file('sha256',$absolute) === $identity;
        $stat = stat($absolute);
        return $identity === 'stat:' . $stat['ino'] . '-' . $stat['size'] . '-' . $stat['mtime'];
    }

    /** Where the remembered hashes of this site's media are kept. */
    public static function cacheFile(SiteWorkspace $workspace): string
    {
        return $workspace->studioRoot() . '/data/hash-cache.json';
    }

    /** Hashes of a read() result; paths in $reused take the hash that was already computed for the same bytes. */
    public static function hashesReusing(array $sources, array $known, array $reused): array
    {
        $hashes = [];
        foreach ($sources as $path=>$content) $hashes[$path] = isset($reused[$path],$known[$path]) ? $known[$path] : hash('sha256',$content);
        ksort($hashes,SORT_STRING);
        return $hashes;
    }

    /** Put the real bytes of the named existing files into $sources, where read() left media unread. */
    public static function load(SiteWorkspace $workspace, array &$sources, array $paths): void
    {
        foreach ($paths as $path) {
            if (!self::isBulk($path) || !array_key_exists($path,$sources) || $sources[$path] !== '') continue;
            $absolute = SiteWorkspace::resolveWithin($workspace->draftRoot(),$path);
            $stat = @lstat($absolute);
            if ($stat === false || is_link($absolute) || ($stat['mode'] & 0170000) !== 0100000) throw new OperationException('invalid_path','Workspace entries must be regular files.');
            Capacity::requireMemory($stat['size'],3,'Reading this file');
            if (!Capacity::OFF && $stat['size'] > self::MAX_BYTES) self::tooLarge();
            $content = file_get_contents($absolute,false,null,0,$stat['size']+1);
            clearstatcache(true,$absolute);
            $after = lstat($absolute);
            if ($content === false || strlen($content) !== $stat['size'] || !$after || $after['ino'] !== $stat['ino'] || $after['size'] !== $stat['size'] || $after['mtime'] !== $stat['mtime']) {
                throw new OperationException('content_conflict','The workspace changed during inventory. Read its current version and try again.');
            }
            $sources[$path] = $content;
        }
    }

    /** Hashes of the current draft, equal to hashes(read()) but without holding media in memory when limits are off. */
    public static function currentHashes(SiteWorkspace $workspace): array
    {
        return Capacity::OFF ? self::treeHashes($workspace) : self::hashes(self::read($workspace));
    }

    /** Put a media placeholder from a lazy read() into another tree: the file itself is shared or streamed. Returns false for ordinary text. */
    public static function placeInto(SiteWorkspace $from, string $toRoot, string $relative, string $content): bool
    {
        if (!Capacity::OFF || $content !== '' || !self::isBulk($relative)) return false;
        self::shareFile(SiteWorkspace::resolveWithin($from->draftRoot(),$relative),$toRoot,$relative);
        return true;
    }

    /** Text sources plus the size and hash of every file. With limits off media is neither read nor held: sizes come from stat, hashes from the cache. */
    public static function summary(SiteWorkspace $workspace): array
    {
        $sources = self::read($workspace,null,$identity,$reused,Capacity::OFF);
        $hashes = Capacity::OFF ? self::treeHashes($workspace) : self::hashes($sources);
        $sizes = [];
        foreach ($sources as $path => $content) $sizes[$path] = isset($identity[$path]) ? $identity[$path][2] : strlen($content);
        return ['sources'=>$sources,'hashes'=>$hashes,'sizes'=>$sizes];
    }

    /** Share an unchanged file with a staging tree through a hardlink. Returns false when the host cannot, so callers copy instead. */
    public static function link(string $fromRoot, string $toRoot, string $relative): bool
    {
        // Hosts may disable link(); PHP 8 then treats it as undefined, so callers must be able to fall back to a copy.
        if (!function_exists('link')) return false;
        $from = SiteWorkspace::resolveWithin($fromRoot,$relative);
        $to = SiteWorkspace::resolveWithin($toRoot,$relative);
        if (is_link($from) || !is_file($from)) return false;
        if (!is_dir(dirname($to)) && !@mkdir(dirname($to),0700,true) && !is_dir(dirname($to))) return false;
        return @link($from,$to) && is_file($to);
    }

    /** Retain a file in another tree without reading it into memory: a hardlink when the host allows, else a streamed copy. */
    public static function shareFile(string $absoluteFrom, string $toRoot, string $relative): void
    {
        $to = SiteWorkspace::resolveWithin($toRoot,$relative);
        if (is_link($absoluteFrom) || !is_file($absoluteFrom)) throw new OperationException('invalid_path','Workspace entries must be regular files.');
        if (!is_dir(dirname($to)) && !@mkdir(dirname($to),0700,true) && !is_dir(dirname($to))) throw new OperationException('host_capability_unavailable','Cannot create the staged directory.');
        if (function_exists('link') && @link($absoluteFrom,$to)) return;
        if (!copy($absoluteFrom,$to)) throw new OperationException('host_capability_unavailable','Cannot retain a file.');
    }

    /** Copy one file between workspaces without reading it into memory. */
    public static function copyFile(string $fromRoot, string $toRoot, string $relative): void
    {
        $from = SiteWorkspace::resolveWithin($fromRoot,$relative);
        $to = SiteWorkspace::resolveWithin($toRoot,$relative);
        if (is_link($from) || !is_file($from)) throw new OperationException('invalid_path','Workspace entries must be regular files.');
        if (!is_dir(dirname($to)) && !mkdir(dirname($to),0700,true) && !is_dir(dirname($to))) throw new OperationException('host_capability_unavailable','Cannot create the staged directory.');
        if (!copy($from,$to)) throw new OperationException('host_capability_unavailable','Cannot copy a staged file.');
    }

    public static function hashes(array $sources): array
    {
        $hashes = [];
        foreach ($sources as $path=>$content) $hashes[$path] = hash('sha256',$content);
        ksort($hashes,SORT_STRING);
        return $hashes;
    }

    public static function write(string $root, string $relative, string $content): void
    {
        $path = SiteWorkspace::resolveWithin($root,$relative);
        if (!is_dir(dirname($path)) && !mkdir(dirname($path),0700,true)) throw new OperationException('host_capability_unavailable','Cannot create the staged directory.');
        $temporary = tempnam(dirname($path),'.stage-');
        if ($temporary === false) throw new OperationException('host_capability_unavailable','Cannot stage this file.');
        try {
            if (file_put_contents($temporary,$content) !== strlen($content) || !chmod($temporary,0600)
                || !rename($temporary,$path) || hash_file('sha256',$path) !== hash('sha256',$content)) {
                throw new OperationException('host_capability_unavailable','Cannot save and verify staged bytes.');
            }
        } finally { if (is_file($temporary)) unlink($temporary); }
    }
}
