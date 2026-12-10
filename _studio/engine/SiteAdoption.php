<?php
declare(strict_types=1);

namespace VoxelSite;

use VoxelSite\Agent\{PublishPlanService, SitePathPolicy, WorkspaceFiles};

/**
 * Turn the Studio on for a site that was edited directly. The site folder is the truth: its files become the private draft
 * (media is hardlinked, not copied), everything in it counts as already published, and the page registry is rebuilt. After this
 * the site has drafts, reviewed changes, history and rollback from this point on; what happened before is not reconstructed.
 *
 * Private authoring context (assets/data/memory.json and design-intelligence.json) belongs to the draft only: it is never
 * taken over as published, so no published archive holds it and every snapshot after the switch can be restored to the live
 * website. Once the draft holds it, it leaves the public site folder. Switching back to direct mode brings it back there.
 */
final class SiteAdoption
{
    private const SKIP_ROOT = ['_studio', 'vendor', 'node_modules', '_data', '_submissions', 'swarm', 'storage', 'api', 'dist', 'data'];
    private const DRAFT_TYPES = ['page', 'partial', 'css', 'js', 'data', 'forms', 'binary', 'derived', 'seo'];

    public function __construct(private Database $db, private SiteWorkspace $workspace)
    {
        if (!$workspace->isDirect()) throw new \LogicException('Taking a site over needs a workspace in direct mode.');
    }

    public function run(): array
    {
        $started = microtime(true);
        $site = $this->workspace->publishedRoot();
        $studio = $this->workspace->studioRoot();
        $draft = $studio . '/preview';
        $lock = SiteMutationLock::acquire($this->workspace->mutationLockPath(), $this->db);

        $draftFiles = []; $textBytes = 0; $managed = [];
        $this->walk($site, '', function (string $relative, string $absolute) use (&$draftFiles, &$textBytes, &$managed): void {
            if (!in_array($relative, PublishPlanService::AUTHORING_ONLY, true)) {
                try { PublishPlanService::destination($relative); $managed[] = $relative; } catch (\Throwable) {}
            }
            if (WorkspaceFiles::outsideSite($this->workspace, $relative, false)) return;
            $type = SitePathPolicy::type($relative);
            if (!in_array($type, self::DRAFT_TYPES, true)) return;
            $draftFiles[$relative] = $type;
            if ($type !== 'binary') $textBytes += filesize($absolute);
        });
        sort($managed, SORT_STRING);
        Capacity::requireDisk($studio . '/data', 0, 'taking this site over', 2 * $textBytes);

        // The old draft is replaced: while the site was direct, its files were the only truth.
        DirectBuild::removeTree($draft);
        if (!mkdir($draft . '/assets', 0755, true)) throw new \RuntimeException('Cannot create the private draft.');
        WorkspaceFiles::write($draft, '.htaccess', SiteWorkspace::ACCESS_MARKER . "\nRequire all denied\nDeny from all\n");
        $linked = 0; $copied = 0;
        foreach ($draftFiles as $relative => $type) {
            $to = $draft . '/' . $relative;
            if (!is_dir(dirname($to)) && !mkdir(dirname($to), 0755, true)) throw new \RuntimeException('Cannot create ' . dirname($to) . '.');
            if ($type === 'binary' && function_exists('link') && @link($site . '/' . $relative, $to)) { $linked++; continue; }
            if (!copy($site . '/' . $relative, $to)) throw new \RuntimeException('Cannot copy ' . $relative . ' into the draft.');
            $copied++;
        }

        // Everything now in the site folder counts as published, so the first publish does not mistake it for foreign files.
        // taken_over marks a site folder taken over from direct mode: until the first release its live files can be captured.
        $manifest = json_encode(['files' => $managed, 'asset_hashes' => new \stdClass(), 'taken_over' => gmdate('c')], JSON_UNESCAPED_SLASHES);
        $manifestPath = $studio . '/data/published-manifest.json';
        if (file_put_contents($manifestPath . '.tmp', $manifest) === false || !rename($manifestPath . '.tmp', $manifestPath)) throw new \RuntimeException('Cannot write the publication manifest.');
        (new Settings($this->db))->set('last_published_at', gmdate('Y-m-d H:i:s'));
        $this->db->update('site_workspace_state', ['format' => SiteWorkspace::FORMAT, 'release_id' => null,
            'draft_version' => (int) $this->db->scalar('SELECT draft_version FROM site_workspace_state WHERE id = 1') + 1, 'updated_at' => time()], 'id = 1');

        SiteMode::store(SiteMode::STUDIO);
        try {
            (new FileManager($this->db))->syncPageRegistry(true);
        } catch (\Throwable $error) {
            SiteMode::store(SiteMode::DIRECT);
            throw $error;
        }
        // The draft now holds the private authoring context; the public folder no longer needs it.
        $moved = [];
        foreach (PublishPlanService::AUTHORING_ONLY as $path) {
            $live = $site . '/' . $path;
            if (!is_file($live) || is_link($live) || !isset($draftFiles[$path])) continue;
            if (hash_file('sha256', $live) === hash_file('sha256', $draft . '/' . $path) && @unlink($live)) $moved[] = $path;
        }
        return ['draft_files' => count($draftFiles), 'media_linked' => $linked, 'copied' => $copied, 'published_paths' => count($managed),
            'private_context' => $moved, 'seconds' => round(microtime(true) - $started, 2)];
    }

    private function walk(string $root, string $prefix, \Closure $visit): void
    {
        foreach (scandir($root . ($prefix === '' ? '' : '/' . rtrim($prefix, '/'))) ?: [] as $name) {
            if ($name === '.' || $name === '..' || $name[0] === '.') continue;
            $relative = $prefix . $name;
            if ($prefix === '' && in_array($name, self::SKIP_ROOT, true)) continue;
            if ($relative === 'assets/library' || $relative === 'assets/icons') continue;
            $absolute = $root . '/' . $relative;
            if (is_link($absolute)) throw new \RuntimeException('The site folder cannot contain symlinks: ' . $relative);
            if (is_dir($absolute)) $this->walk($root, $relative . '/', $visit);
            elseif (is_file($absolute)) $visit($relative, $absolute);
        }
    }
}
