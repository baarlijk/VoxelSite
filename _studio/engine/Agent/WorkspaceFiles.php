<?php
declare(strict_types=1);
namespace VoxelSite\Agent;
use VoxelSite\SiteWorkspace;

/** Bounded source inventory used by review, reads and transaction preconditions. */
final class WorkspaceFiles
{
    public const MAX_FILES = 500;
    public const MAX_BYTES = 33554432;
    /** Packaged empty scaffolds only; these are never managed authoring paths. */
    public const SCAFFOLD_PATHS = ['.gitkeep', 'assets/images/.gitkeep', 'assets/files/.gitkeep',
        'assets/fonts/.gitkeep', 'assets/css/.gitkeep', 'assets/js/.gitkeep',
        'assets/data/.gitkeep', 'assets/forms/.gitkeep'];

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
     */
    public static function read(SiteWorkspace $workspace, ?array $known = null, ?array &$identity = null, ?array &$reused = null): array
    {
        $workspace->assertReady();
        $sources = []; $bytes = 0; $entries = 0; $identity = []; $reused = [];
        $walk = function (string $directory,string $prefix='') use (&$walk,&$sources,&$bytes,&$entries,&$identity,&$reused,$known,$workspace): void {
            foreach (new \DirectoryIterator($directory) as $entry) {
                if ($entry->isDot()) continue;
                if (++$entries > self::MAX_FILES * 3) self::tooLarge();
                $path = $prefix . $entry->getFilename();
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
                $bytes += $stat['size'];
                if ((!$emptyScaffold && count($sources) >= self::MAX_FILES) || $bytes > self::MAX_BYTES) self::tooLarge();
                $id = [$stat['dev'],$stat['ino'],$stat['size'],$stat['mtime']];
                if (!$emptyScaffold) $identity[$path] = $id;
                if (!$emptyScaffold && $known !== null && ($known['identity'][$path] ?? null) === $id
                    && isset($known['sources'][$path]) && self::isBulk($path)) {
                    $sources[$path] = $known['sources'][$path]; $reused[$path] = true;
                    continue;
                }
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
        throw new OperationException('host_capability_unavailable','This workspace exceeds the qualified preparation budget (500 files, 32 MiB or the directory scan limit). Reduce its size before preparing a change.');
    }

    /** Hash the inventory without keeping contents: text is hashed from disk, bulk files come from a stat-keyed cache. */
    public static function treeHashes(SiteWorkspace $workspace, bool $persist = true): array
    {
        $workspace->assertReady();
        $root = $workspace->draftRoot();
        $cacheFile = $persist ? dirname($root) . '/data/hash-cache-' . sha1($root) . '.json' : null;
        $cache = self::$hashCache[$root] ?? null;
        if ($cache === null) {
            $cache = $cacheFile !== null && is_file($cacheFile) ? json_decode((string) @file_get_contents($cacheFile), true) : null;
            $cache = is_array($cache) ? $cache : [];
        }
        $hashes = []; $fresh = []; $entries = 0; $dirty = false; $now = time();
        $walk = function (string $directory,string $prefix='') use (&$walk,&$hashes,&$fresh,&$entries,&$dirty,&$cache,$workspace,$now): void {
            foreach (new \DirectoryIterator($directory) as $entry) {
                if ($entry->isDot()) continue;
                if (++$entries > self::MAX_FILES * 3) self::tooLarge();
                $path = $prefix . $entry->getFilename();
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
                } else {
                    $known = $cache[$path] ?? null;
                    // Same device, inode, size and mtime, and not modified close to when it was hashed (racy-timestamp rule, as
                    // in git's index). ctime is ignored on purpose: hardlinking a file into a staging tree changes it.
                    if (is_array($known) && $known[0] === $stat['dev'] && $known[1] === $stat['ino'] && $known[2] === $stat['size']
                        && $known[3] === $stat['mtime'] && $stat['mtime'] + 2 <= $known[6]) {
                        $hash = $known[5];
                    } else {
                        $hash = hash_file('sha256',$absolute);
                        $after = lstat($absolute);
                        if ($after === false || $after['ino'] !== $stat['ino'] || $after['size'] !== $stat['size'] || $after['mtime'] !== $stat['mtime']) {
                            throw new OperationException('content_conflict','The workspace changed during inventory. Read its current version and try again.');
                        }
                        $cache[$path] = [$stat['dev'],$stat['ino'],$stat['size'],$stat['mtime'],$stat['ctime'],$hash,$now];
                        $dirty = true;
                    }
                    $fresh[$path] = true;
                }
                $hashes[$path] = $hash;
            }
        };
        $walk($workspace->draftRoot());
        foreach (array_keys($cache) as $path) if (!isset($fresh[$path])) { unset($cache[$path]); $dirty = true; }
        self::$hashCache[$root] = $cache;
        if ($dirty && $cacheFile !== null && is_dir(dirname($cacheFile))) {
            $temporary = @tempnam(dirname($cacheFile),'.hash-');
            if ($temporary !== false) {
                if (@file_put_contents($temporary,json_encode($cache)) === false || !@rename($temporary,$cacheFile)) @unlink($temporary);
            }
        }
        ksort($hashes,SORT_STRING);
        return $hashes;
    }

    /** @var array<string,array<string,array>> */
    private static array $hashCache = [];

    /** Hashes of a read() result; paths in $reused take the hash that was already computed for the same bytes. */
    public static function hashesReusing(array $sources, array $known, array $reused): array
    {
        $hashes = [];
        foreach ($sources as $path=>$content) $hashes[$path] = isset($reused[$path],$known[$path]) ? $known[$path] : hash('sha256',$content);
        ksort($hashes,SORT_STRING);
        return $hashes;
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
