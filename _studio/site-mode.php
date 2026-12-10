<?php
declare(strict_types=1);
// Command line only: how this site is edited and published. See "Site modes" in the README.
//   php _studio/site-mode.php status
//   php _studio/site-mode.php build                 (direct sites: make CSS, sitemap, robots.txt, llms.txt in place)
//   php _studio/site-mode.php discovery [--submit]  (direct sites: only robots.txt, sitemap, llms.txt, feeds, icons, head profile)
//   php _studio/site-mode.php direct --confirm      (plain PHP: no draft, no reviews, no rollback)
//   php _studio/site-mode.php studio --confirm      (private draft, reviewed changes, history and rollback; takes over the site folder)
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require_once __DIR__ . '/engine/bootstrap.php';
use VoxelSite\{Database, DirectBuild, SiteMode, SiteModeSwitch, SiteWorkspace};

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
            if (isset($result['discovery'])) {
                $d = $result['discovery'];
                $say('discovery: ' . ($d['indexable'] ?? 0) . ' of ' . ($d['pages'] ?? 0) . ' pages indexable, ' . count($d['written'] ?? []) . ' file(s) updated'
                    . (isset($d['indexnow']['status']) ? ', IndexNow ' . $d['indexnow']['status'] . ' for ' . $d['indexnow']['urls'] . ' URL(s)' : ''));
                foreach ($d['notes'] ?? [] as $note) $say('  note: ' . $note);
            }
            break;
        case 'discovery':
            if (!$workspace->isDirect()) throw new RuntimeException('Discovery is for direct sites. A Studio site gets its files when it is published.');
            $result = \VoxelSite\Discovery::forSite($db, $workspace->publishedRoot(), in_array('--submit', array_slice($argv, 2), true))->run();
            $say(($result['indexable'] ?? 0) . ' of ' . $result['pages'] . ' pages indexable' . (!empty($result['noindex_site']) ? ' (the site is noindex)' : '')
                . '; languages: ' . implode(', ', $result['languages'] ?? []) . '; ' . ($result['seconds'] ?? 0) . ' s.');
            foreach ($result['written'] as $path) $say('  ' . $path);
            if (isset($result['indexnow'])) $say('IndexNow: ' . json_encode($result['indexnow']));
            foreach ($result['notes'] ?? [] as $note) $say('note: ' . $note);
            break;
        case 'direct':
            if (SiteMode::isDirect()) { $say('Already direct.'); break; }
            if (!$confirmed) throw new RuntimeException("Direct mode makes the site folder the only copy: edits are live at once. Changes in the private draft that were never published do not go live; the draft is kept as a snapshot in the history, so it can be restored later. Add --confirm to continue.");
            $result = SiteModeSwitch::toDirect($db);
            $say('Direct mode on. Edit the site folder; run "build" after a batch of changes.');
            if ($result['snapshot_id'] !== null) $say('The draft is kept as snapshot ' . $result['snapshot_id'] . '.');
            if ($result['private_context']) $say('Private AI context back in the site folder: ' . implode(', ', $result['private_context']) . '.');
            break;
        case 'studio':
            if (!SiteMode::isDirect()) { $say('Already in Studio mode.'); break; }
            if (!$confirmed) throw new RuntimeException("This takes the files in the site folder over as a new private draft and replaces any older draft (an older draft was kept as a snapshot when the site left Studio mode). Rollback applies from now on, not to what happened before. Add --confirm to continue.");
            $result = SiteModeSwitch::toStudio($db);
            $say('Studio mode on in ' . $result['seconds'] . ' s: ' . $result['draft_files'] . ' files in the draft (' . $result['media_linked'] . ' media files linked, not copied).');
            if ($result['snapshot_id'] !== null) $say('First snapshot in the history: ' . $result['snapshot_id'] . '.');
            elseif (isset($result['snapshot_error'])) $say('No first snapshot: ' . $result['snapshot_error']);
            if ($result['private_context']) $say('Private AI context moved into the draft: ' . implode(', ', $result['private_context']) . '.');
            break;
        default:
            throw new RuntimeException('Use status, build, discovery, direct or studio.');
    }
} catch (\Throwable $error) {
    fwrite(STDERR, $error->getMessage() . "\n");
    exit(1);
}
