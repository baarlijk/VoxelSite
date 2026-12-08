<?php
declare(strict_types=1);
// Command line only: how this site is edited and published. See "Site modes" in the README.
//   php _studio/site-mode.php status
//   php _studio/site-mode.php build                 (direct sites: make CSS, sitemap, robots.txt, llms.txt in place)
//   php _studio/site-mode.php direct --confirm      (plain PHP: no draft, no reviews, no rollback)
//   php _studio/site-mode.php studio --confirm      (private draft, reviewed changes, history and rollback; takes over the site folder)
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require_once __DIR__ . '/engine/bootstrap.php';
use VoxelSite\{Database, DirectBuild, SiteAdoption, SiteMode, SiteWorkspace};

$command = $argv[1] ?? 'status';
$confirmed = in_array('--confirm', array_slice($argv, 2), true);
if (!isInstalled()) { fwrite(STDERR, "VoxelSite is not installed here yet.\n"); exit(1); }
$db = Database::getInstance();
$say = static fn(string $line) => fwrite(STDOUT, $line . "\n");
try {
    $workspace = new SiteWorkspace($db);
    switch ($command) {
        case 'status':
            $say('mode:        ' . SiteMode::current() . (SiteMode::isDirect() ? '  (plain PHP: edits are live, no rollback)' : '  (private draft, reviewed changes, rollback)'));
            $say('site folder: ' . $workspace->publishedRoot());
            $say('limits:      ' . (\VoxelSite\Capacity::OFF ? 'off (the host decides: PHP memory, free disk)' : 'legacy (500 files / 32 MiB draft, 700 files publish)'));
            $say('pages:       ' . (int) $db->count('pages') . ' in the registry');
            break;
        case 'build':
            if (!$workspace->isDirect()) throw new RuntimeException('Build is for direct sites. A Studio site is published from the Studio.');
            $result = (new DirectBuild($db, $workspace))->run();
            $say(count($result['written']) . ' file(s) updated in ' . $result['seconds'] . ' s (' . $result['pages'] . ' pages, ' . $result['staged_files'] . ' text files staged).');
            foreach ($result['written'] as $path) $say('  ' . $path);
            break;
        case 'direct':
            if (SiteMode::isDirect()) { $say('Already direct.'); break; }
            if (!$confirmed) throw new RuntimeException("Direct mode makes the site folder the only copy: edits are live at once and there is no rollback. Changes in the private draft that were never published are not carried over. Add --confirm to continue.");
            SiteMode::store(SiteMode::DIRECT);
            $db->update('site_workspace_state', ['format' => SiteWorkspace::FORMAT], 'id = 1');
            $say('Direct mode on. Edit the site folder; run "build" after a batch of changes.');
            break;
        case 'studio':
            if (!SiteMode::isDirect()) { $say('Already in Studio mode.'); break; }
            if (!$confirmed) throw new RuntimeException("This takes the files in the site folder over as a new private draft and replaces any older draft. Rollback applies from now on, not to what happened before. Add --confirm to continue.");
            $result = (new SiteAdoption($db, $workspace))->run();
            $say('Studio mode on in ' . $result['seconds'] . ' s: ' . $result['draft_files'] . ' files in the draft (' . $result['media_linked'] . ' media files linked, not copied).');
            break;
        default:
            throw new RuntimeException('Use status, build, direct or studio.');
    }
} catch (\Throwable $error) {
    fwrite(STDERR, $error->getMessage() . "\n");
    exit(1);
}
