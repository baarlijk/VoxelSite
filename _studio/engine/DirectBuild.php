<?php
declare(strict_types=1);

namespace VoxelSite;

use VoxelSite\Agent\{ActorPolicy, OperationException, OperationStore, PublishPlanService, ReleaseStore, SitePathPolicy, WorkspaceFiles};

/**
 * Publish for a site in direct mode: make the derived files (CSS, sitemap, robots.txt, llms.txt, mcp.php, shipped scripts and
 * action files) in the site folder, once, after a batch of changes. There is no draft, no review and no copy of the media: only
 * pages, partials and small data files are staged, the same generators as a Studio publish run on that stage, and only the files
 * that came out different are written back, each atomically.
 */
final class DirectBuild
{
    private const STAGED_TYPES = ['page', 'partial', 'css', 'js', 'data', 'forms', 'seo'];

    public function __construct(private Database $db, private SiteWorkspace $workspace, private bool $discovery = true)
    {
        if (!$workspace->isDirect()) throw new \LogicException('A direct build needs a workspace in direct mode.');
    }

    public function run(): array
    {
        $started = microtime(true);
        $site = $this->workspace->publishedRoot();
        $data = $this->workspace->studioRoot() . '/data';
        if (!is_dir($data) && !mkdir($data, 0700, true)) throw new OperationException('host_capability_unavailable', 'Cannot create the Studio data folder.');
        $lock = fopen($data . '/direct-build.lock', 'c');
        if ($lock === false || !flock($lock, LOCK_EX | LOCK_NB)) throw new OperationException('content_conflict', 'A build of this site is already running.');
        $root = $data . '/direct-build/' . bin2hex(random_bytes(6));
        try {
            $candidate = $root . '/candidate';
            if (!mkdir($candidate . '/assets', 0700, true)) throw new OperationException('host_capability_unavailable', 'Cannot create the build folder.');
            WorkspaceFiles::write($candidate, '.htaccess', SiteWorkspace::ACCESS_MARKER . "\nRequire all denied\nDeny from all\n");
            foreach (glob($data . '/actions/*.json') ?: [] as $action) WorkspaceFiles::write($root . '/actions-input', basename($action), (string) file_get_contents($action));

            // Stage the text files of the site. Hash them as they go in, to see afterwards what the generators changed.
            $sent = []; $textBytes = 0;
            $this->walk($site, '', function (string $relative, string $absolute) use ($candidate, &$sent, &$textBytes): void {
                if (!in_array(SitePathPolicy::type($relative), self::STAGED_TYPES, true)) return;
                $to = $candidate . '/' . $relative;
                if (!is_dir(dirname($to)) && !mkdir(dirname($to), 0700, true)) throw new OperationException('host_capability_unavailable', 'Cannot stage ' . $relative . '.');
                if (!copy($absolute, $to)) throw new OperationException('host_capability_unavailable', 'Cannot stage ' . $relative . '.');
                // Keep the modification time: the sitemap dates each page from its file.
                @touch($to, (int) filemtime($absolute));
                $textBytes += filesize($to);
                $sent[$relative] = hash_file('sha256', $to);
            });
            Capacity::requireDisk($data, 0, 'a build of this site', $textBytes);

            $stage = new SiteWorkspace($this->db, $candidate, $site, $root . '/state', $site . '/assets', tracksDraftVersion: false);
            // The marker for "private draft layout is prepared" has no meaning without a draft; the build workspace needs it set.
            if (!$stage->status()['ready']) $this->db->update('site_workspace_state', ['format' => SiteWorkspace::FORMAT], 'id = 1');
            (new FileManager($this->db, $stage))->syncPageRegistry(true);

            $policy = new ActorPolicy($this->db);
            $plans = new PublishPlanService($this->db, $policy, $this->workspace, new ReleaseStore($this->db, $policy, $data . '/agent/releases'),
                new OperationStore($this->db, $policy, $this->workspace->mutationLockPath()), $data . '/actions', $data . '/published-manifest.json');
            $generated = $plans->generateDerived($candidate, $root);

            // Write back what the generators made or changed.
            $written = [];
            // Discovery makes these from the pages as served, right after this build; a site's own robots.txt or llms.txt
            // (_root/) still goes out from here, and so do the generator's own when Discovery cannot reach the site.
            $discovered = array_merge(['sitemap.xml'], array_values(array_filter(['robots.txt', 'llms.txt'], static fn($f) => !is_file($site . '/_root/' . $f))));
            $writeBack = function (bool $onlyDiscovered) use ($candidate, $site, $sent, &$written, $discovered): void {
                $this->walk($candidate, '', function (string $relative, string $absolute) use ($site, $sent, &$written, $discovered, $onlyDiscovered): void {
                    if (in_array($relative, $discovered, true) !== $onlyDiscovered) return;
                    $hash = hash_file('sha256', $absolute);
                    if (($sent[$relative] ?? null) === $hash) return;
                    try { PublishPlanService::destination($relative); } catch (\Throwable) { return; }
                    $target = $site . '/' . $relative;
                    if (is_file($target) && hash_file('sha256', $target) === $hash) return;
                    $this->install($absolute, $target);
                    $written[] = $relative;
                }, false);
            };
            $writeBack(false);
            $discovery = null;
            if ($this->discovery) {
                try {
                    $discovery = Discovery::forSite($this->db, $site, PHP_SAPI === 'cli')->run();
                } catch (\Throwable $error) {
                    $discovery = ['error' => $error->getMessage(), 'written' => [], 'notes' => ['Discovery failed: ' . $error->getMessage()]];
                }
            }
            // Discovery made the sitemap (and robots.txt, llms.txt): those count as written. Could it not reach the site,
            // or is it off, then the generator's versions go out, but only where the site has none yet.
            if ($discovery !== null && empty($discovery['error']) && empty($discovery['unreachable'])) {
                foreach ($discovery['written'] ?? [] as $file) if (in_array($file, $discovered, true)) $written[] = $file;
            } else {
                $writeBack(true);
            }
            $written = array_values(array_unique($written));
            sort($written, SORT_STRING);
            return ['written' => $written, 'discovery' => $discovery, 'pages' => (int) $this->db->count('pages'), 'staged_files' => count($sent),
                'seconds' => round(microtime(true) - $started, 2), 'generated' => $generated];
        } finally {
            self::removeTree($root);
            flock($lock, LOCK_UN); fclose($lock);
        }
    }

    /** Walk the site folder: the engine, vendor code and private data around it are left out unless $site is false. */
    private function walk(string $root, string $prefix, \Closure $visit, bool $site = true): void
    {
        foreach (scandir($root . ($prefix === '' ? '' : '/' . rtrim($prefix, '/'))) ?: [] as $name) {
            if ($name === '.' || $name === '..') continue;
            $relative = $prefix . $name;
            $absolute = $root . '/' . $relative;
            if (is_link($absolute)) throw new OperationException('invalid_path', 'The site folder cannot contain symlinks: ' . $relative);
            $directory = is_dir($absolute);
            if ($site && WorkspaceFiles::outsideSite($this->workspace, $relative, $directory)) continue;
            if ($directory) $this->walk($root, $relative . '/', $visit, $site);
            elseif (is_file($absolute)) $visit($relative, $absolute);
        }
    }

    private function install(string $from, string $to): void
    {
        $directory = dirname($to);
        if (!is_dir($directory) && !mkdir($directory, 0755, true) && !is_dir($directory)) throw new OperationException('host_capability_unavailable', 'Cannot create ' . $directory . '.');
        $mode = is_file($to) ? (fileperms($to) & 0777) : 0644;
        $temporary = $directory . '/.' . basename($to) . '.' . bin2hex(random_bytes(4)) . '.tmp';
        if (!copy($from, $temporary) || !chmod($temporary, $mode) || !rename($temporary, $to)) {
            @unlink($temporary);
            throw new OperationException('host_capability_unavailable', 'Cannot write ' . $to . '.');
        }
    }

    public static function removeTree(string $path): void
    {
        if (!file_exists($path) && !is_link($path)) return;
        if (is_file($path) || is_link($path)) { @unlink($path); return; }
        foreach (new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($path, \FilesystemIterator::SKIP_DOTS), \RecursiveIteratorIterator::CHILD_FIRST) as $entry) {
            $entry->isDir() && !$entry->isLink() ? @rmdir($entry->getPathname()) : @unlink($entry->getPathname());
        }
        @rmdir($path);
    }
}
