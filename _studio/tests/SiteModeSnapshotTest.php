<?php
declare(strict_types=1);
// Every snapshot stays restorable across a switch between direct and Studio mode, and nothing private or secret ends up in a
// snapshot, the draft or the public website on the way: a direct site with private AI context (memory.json and
// design-intelligence.json), media, two languages and engine files around it is taken over, published, restored to its
// first and later snapshots, switched back to direct mode with an open draft, and taken over again.
ini_set('memory_limit', '1G');
$root = sys_get_temp_dir() . '/vs-mode-snapshot-' . bin2hex(random_bytes(6));
foreach (['site/assets/images', 'site/_studio/data', 'site/_data', 'site/vendor/lib', 'site/.vertaling', 'studio/data', 'studio/revisions'] as $dir) mkdir($root . '/' . $dir, 0755, true);
$root = realpath($root);
putenv('VS_TEST_SITE_CONFIG=' . $root . '/config.json');
file_put_contents($root . '/config.json', '{"app_key":"x","site_mode":"direct"}');
require_once dirname(__DIR__) . '/engine/bootstrap.php';
require_once dirname(__DIR__) . '/engine/SiteControlSnapshots.php';
if (!\VoxelSite\Capacity::OFF) { echo "SKIP site limits are on\n"; exit(0); }
use VoxelSite\Agent\{OperationActor, OperationException, PublishPlanService, StudioAuthoringService, WorkspaceFiles};
use VoxelSite\{Database, FileManager, Migrator, PublishService, Settings, SiteMode, SiteModeSwitch, SiteWorkspace, WebsiteHistoryService};

$checks = 0; $failures = 0;
function check(bool $ok, string $label): void { global $checks, $failures; $checks++; if (!$ok) $failures++; echo ($ok ? 'PASS ' : 'FAIL ') . $label . "\n"; }
foreach (['logDir' => $root . '/studio', 'initialized' => true] as $property => $value) (new ReflectionProperty(\VoxelSite\Logger::class, $property))->setValue(null, $value);
foreach (['VS_TEST_PREVIEW_DIR' => $root . '/studio/preview', 'VS_TEST_DOC_ROOT' => $root . '/site', 'VS_TEST_ASSETS_DIR' => $root . '/site/assets',
    'VS_TEST_WORKSPACE_STATE_DIR' => $root . '/studio/workspace', 'VS_TEST_MUTATION_LOCK' => $root . '/studio/site.lock',
    'VS_TEST_REVISIONS_DIR' => $root . '/studio/revisions', 'VS_TEST_SNAPSHOT_DIR' => $root . '/studio/snapshots'] as $key => $value) putenv($key . '=' . $value);
$db = Database::getInstance($root . '/studio/data/studio.db');
(new Migrator($db, new Settings($db)))->run();
$db->insert('users', ['email' => 'fixture@example.invalid', 'password_hash' => 'not-a-login', 'name' => 'Fixture', 'role' => 'owner', 'created_at' => now(), 'updated_at' => now()]);
(new Settings($db))->set('site_url', 'https://fixture.invalid');
$_REQUEST = ['_user' => ['id' => 1, 'role' => 'owner']];
$owner = new OperationActor('user', 1, null, [], 'studio_configured', null);
$site = $root . '/site';
$draft = $root . '/studio/preview';

// A direct site as on zwerm: pages in two languages, media, private AI context, and the engine, vendor code, private data,
// translation state and a stray file around it.
$fixture = __DIR__ . '/fixtures/mcp/site-lifecycle/site';
foreach (SiteWorkspace::inventory($fixture)['files'] as $path => $meta) {
    if (!is_dir(dirname($site . '/' . $path))) mkdir(dirname($site . '/' . $path), 0755, true);
    copy($fixture . '/' . $path, $site . '/' . $path);
}
mkdir($site . '/en', 0755); mkdir($site . '/_partials/en', 0755);
file_put_contents($site . '/en/index.php', "<?php \$page = ['title' => 'Home']; include __DIR__ . '/../_partials/en/nav.php'; ?>\n<h1>Version one</h1>\n");
file_put_contents($site . '/_partials/en/nav.php', "<nav>English one</nav>\n");
$photo = random_bytes(4096);
file_put_contents($site . '/assets/images/photo.jpg', $photo);
$private = ['_studio/data/secret.php' => '<?php // studio secret', '_data/submissions.db' => 'form submissions', 'vendor/lib/Thing.php' => '<?php class Thing {}',
    '.vertaling/talen.json' => '{"hoofdtaal":"nl"}', 'composer.json' => '{}', 'actions-bar.css' => '/* engine */', 'actions-bar.js' => '// engine'];
foreach ($private as $path => $content) { if (!is_dir(dirname($site . '/' . $path))) mkdir(dirname($site . '/' . $path), 0755, true); file_put_contents($site . '/' . $path, $content); }
$memory = (string) file_get_contents($site . '/assets/data/memory.json');
$intelligence = (string) file_get_contents($site . '/assets/data/design-intelligence.json');
$authoring = PublishPlanService::AUTHORING_ONLY;
$fileNames = static function (array $files): array { $names = array_keys($files); sort($names); return $names; };
$noSecret = static function (array $paths): bool {
    foreach ($paths as $path) if (preg_match('~^(preview/)?(_studio|_data|vendor|\.vertaling|\.git)(/|$)|^(preview/)?composer\.json$~', $path)) return false;
    return true;
};

$history = static function () use ($db): WebsiteHistoryService { return new WebsiteHistoryService($db, new SiteWorkspace($db)); };
$run = static function (callable $step, string $what): array {
    $result = $step(null);
    for ($i = 0; ($result['status'] ?? $result['operation']['status'] ?? '') === 'applying' && $i < 200; $i++) $result = $step($result['checkpoint'] ?? $result['operation']['checkpoint']);
    $status = $result['status'] ?? $result['operation']['status'] ?? '';
    if ($status !== 'succeeded') throw new RuntimeException($what . ' ended as ' . $status . ': ' . json_encode($result['result']['error'] ?? $result['operation']['result']['error'] ?? null));
    return $result;
};
$capture = static function (string $domain, string $label) use ($history, $owner, $run): string {
    $id = 'capture_' . bin2hex(random_bytes(8));
    $result = $run(fn(?int $checkpoint) => $history()->capture($owner, ['operation_id' => $id, 'domain' => $domain, 'label' => $label] + ($checkpoint === null ? [] : ['checkpoint' => $checkpoint])), 'capture ' . $label);
    return $result['result']['snapshot_id'];
};
$restore = static function (string $snapshot, string $domain) use ($history, $owner, $run): array {
    $plan = $history()->restores->prepare($owner, (object) ['request_id' => 'review_' . bin2hex(random_bytes(8)), 'snapshot_id' => $snapshot, 'domain' => $domain]);
    $id = 'restore_op_' . bin2hex(random_bytes(8));
    $run(fn(?int $checkpoint) => $history()->restoreSnapshot($owner, $snapshot, ['operation_id' => $id, 'plan_id' => $plan['plan_id'], 'digest' => $plan['digest']] + ($checkpoint === null ? [] : ['checkpoint' => $checkpoint])), 'restore ' . $snapshot);
    return $plan;
};
$publish = static function () use ($db, $owner, $run): array {
    $id = 'publish_' . bin2hex(random_bytes(16));
    return $run(fn(?int $checkpoint) => (new PublishService($db, new Settings($db), new SiteWorkspace($db)))->publish(true, 'studio', $owner, ['operation_id' => $id] + ($checkpoint === null ? [] : ['checkpoint' => $checkpoint])), 'publish');
};
$edit = static function (string $path, string $content) use ($db, $owner): void {
    $workspace = new SiteWorkspace($db);
    $editor = new StudioAuthoringService($db, $workspace);
    $read = $editor->read($owner, $path);
    $input = ['operation_id' => 'studio_' . bin2hex(random_bytes(16)), 'base_draft_version' => $read['draft_version'], 'path' => $path,
        'expected_content_sha256' => $read['content_sha256'], 'content' => $content];
    $out = $editor->fileChange($owner, 'save', $input);
    for ($i = 0; ($out['operation']['status'] ?? '') === 'applying' && $i < 30; $i++) $out = $editor->fileChange($owner, 'save', $input + ['checkpoint' => $out['operation']['checkpoint']]);
    if (($out['operation']['status'] ?? '') !== 'succeeded') throw new RuntimeException('edit ' . $path . ' failed: ' . json_encode($out['operation'] ?? $out));
};
$h1 = static fn(string $file): string => preg_match('~<h1[^>]*>(.*?)</h1>~s', (string) @file_get_contents($file), $m) ? $m[1] : '';
$archiveFiles = static function (string $snapshot) use ($history, $owner): array {
    $files = [];
    foreach ($history()->snapshots->read($owner, $snapshot)['domains'] as $domain => $data) foreach ($data['files'] as $path => $content) if ($content !== null) $files[$domain . ':' . $path] = $content;
    return $files;
};

// 1. Direct mode: the editor writes into the site folder and a snapshot holds site files only.
(new FileManager($db, new SiteWorkspace($db)))->syncPageRegistry(true);
$edit('index.php', str_replace('</h1>', ' (direct)</h1>', (string) file_get_contents($site . '/index.php')));
check(str_contains($h1($site . '/index.php'), '(direct)'), 'Direct mode: an editor save is live at once');
$directSnapshot = $capture('draft', 'Direct mode');
$directFiles = $archiveFiles($directSnapshot);
check($noSecret(array_map(fn($p) => substr($p, 6), array_keys($directFiles))), 'Direct mode: the snapshot holds no engine, vendor, private data or translation state');
check(isset($directFiles['draft:en/index.php'], $directFiles['draft:_partials/en/nav.php']), 'Direct mode: the snapshot holds both languages');
check(($directFiles['draft:assets/images/photo.jpg'] ?? null) === '', 'Direct mode: media is listed, not read (empty placeholder)');
$legacy = createSiteControlSnapshot($db, 'Before Site apply', 'Direct mode safety archive', 1, new SiteWorkspace($db));
$legacyEntries = [];
if ($legacy['ok']) { $zip = new ZipArchive(); $zip->open($root . '/studio/snapshots/' . $legacy['snapshot']['filename']); for ($i = 0; $i < $zip->numFiles; $i++) $legacyEntries[] = $zip->getNameIndex($i); $zip->close(); }
check($legacy['ok'] && in_array('preview/index.php', $legacyEntries, true) && $noSecret($legacyEntries), 'Direct mode: a Site safety archive holds the site and no engine, secrets or private data');

// 2. The switch to Studio mode, with private AI context in the site folder.
$switched = SiteModeSwitch::toStudio($db);
SiteMode::reset();
check(!SiteMode::isDirect() && is_file($draft . '/index.php') && is_file($draft . '/en/index.php'), 'Switch: the draft holds the site in both languages');
check(file_get_contents($draft . '/assets/data/memory.json') === $memory && file_get_contents($draft . '/assets/data/design-intelligence.json') === $intelligence, 'Switch: the private AI context is in the draft');
check(!file_exists($site . '/assets/data/memory.json') && !file_exists($site . '/assets/data/design-intelligence.json'), 'Switch: the private AI context left the public site folder');
$managed = json_decode((string) file_get_contents($root . '/studio/data/published-manifest.json'), true)['files'];
check(!array_intersect($authoring, $managed), 'Switch: the private AI context is not taken over as published');
check($noSecret(array_keys(WorkspaceFiles::read(new SiteWorkspace($db)))) && !file_exists($draft . '/_studio') && !file_exists($draft . '/.vertaling'), 'Switch: the draft holds no engine, secrets or private data');
check(($switched['snapshot_id'] ?? null) !== null, 'Switch: the takeover leaves a first snapshot in history');
foreach (['_studio/data/secret.php', '_data/submissions.db', 'vendor/lib/Thing.php', '.vertaling/talen.json'] as $path) check(file_get_contents($site . '/' . $path) === $private[$path], 'Switch: untouched ' . $path);

// 3. Right after the switch, before any publish: a snapshot of the draft and the published website.
try { $bothAfterSwitch = $capture('both', 'Right after the switch'); check(true, 'After the switch: a draft and published snapshot can be taken before the first publish'); }
catch (Throwable $error) { $bothAfterSwitch = null; check(false, 'After the switch: a draft and published snapshot can be taken before the first publish (' . $error->getMessage() . ')'); }
if ($bothAfterSwitch) {
    $files = $archiveFiles($bothAfterSwitch);
    check(!isset($files['published:assets/data/memory.json']) && !isset($files['published:assets/data/design-intelligence.json']), 'After the switch: the published snapshot holds no private AI context');
    check(isset($files['draft:assets/data/memory.json']), 'After the switch: the draft snapshot keeps the private AI context, as every draft snapshot does');
    check(($files['published:assets/images/photo.jpg'] ?? null) === $photo && ($files['draft:assets/images/photo.jpg'] ?? null) === $photo, 'After the switch: media is captured byte for byte');
}

// 4. Edit both languages in the draft and publish twice.
$edit('index.php', str_replace('(direct)', '(studio 2)', (string) file_get_contents($draft . '/index.php')));
$edit('en/index.php', str_replace('Version one', 'Version two', (string) file_get_contents($draft . '/en/index.php')));
$first = $publish();
check(str_contains($h1($site . '/index.php'), '(studio 2)') && $h1($site . '/en/index.php') === 'Version two', 'First publish: both languages are live');
check(!file_exists($site . '/assets/data/memory.json'), 'First publish: no private AI context on the public website');
$beforeFirst = 'publish_' . substr($first['result']['plan_id'] ?? $first['operation']['result']['plan_id'], 8);
$firstRelease = $first['result']['release_id'] ?? $first['operation']['result']['release_id'];
$edit('index.php', str_replace('(studio 2)', '(studio 3)', (string) file_get_contents($draft . '/index.php')));
$edit('en/index.php', str_replace('Version two', 'Version three', (string) file_get_contents($draft . '/en/index.php')));
$second = $publish();
check(str_contains($h1($site . '/index.php'), '(studio 3)') && $h1($site . '/en/index.php') === 'Version three', 'Second publish: both languages are live');

// 5. The first snapshot: the website as it was taken over, before the first publish.
try { $restore($beforeFirst, 'published'); check(true, 'First snapshot: the website before the first publish can be restored'); }
catch (Throwable $error) { check(false, 'First snapshot: the website before the first publish can be restored (' . $error->getMessage() . ')'); }
check(str_contains($h1($site . '/index.php'), '(direct)') && $h1($site . '/en/index.php') === 'Version one', 'First snapshot: both languages are back on the live website');
check(!file_exists($site . '/assets/data/memory.json') && !file_exists($site . '/assets/data/design-intelligence.json'), 'First snapshot: the private AI context stays off the public website');
check(file_get_contents($site . '/assets/images/photo.jpg') === $photo, 'First snapshot: media is intact');
check(str_contains($h1($draft . '/index.php'), '(studio 3)'), 'First snapshot: a published-only restore keeps the newer draft');

// 6. A later snapshot: the first release, and the draft and published snapshot from right after the switch.
try { $restore($firstRelease, 'published'); check(true, 'Later snapshot: the first release can be restored'); }
catch (Throwable $error) { check(false, 'Later snapshot: the first release can be restored (' . $error->getMessage() . ')'); }
check(str_contains($h1($site . '/index.php'), '(studio 2)') && $h1($site . '/en/index.php') === 'Version two', 'Later snapshot: both languages of the first release are live');
if ($bothAfterSwitch) {
    try { $restore($bothAfterSwitch, 'both'); check(true, 'Snapshot from right after the switch: draft and website can be restored together'); }
    catch (Throwable $error) { check(false, 'Snapshot from right after the switch: draft and website can be restored together (' . $error->getMessage() . ')'); }
    check(str_contains($h1($draft . '/index.php'), '(direct)') && $h1($draft . '/en/index.php') === 'Version one'
        && str_contains($h1($site . '/index.php'), '(direct)') && $h1($site . '/en/index.php') === 'Version one', 'Snapshot from right after the switch: both languages are back in draft and live');
    check(file_get_contents($draft . '/assets/data/memory.json') === $memory && !file_exists($site . '/assets/data/memory.json'), 'Snapshot from right after the switch: private AI context back in the draft only');
}

// 7. The snapshot made in direct mode, restored in Studio mode: media placeholders never empty the draft's media.
$edit('index.php', str_replace('(direct)', '(studio 4)', (string) file_get_contents($draft . '/index.php')));
try { $plan = $restore($directSnapshot, 'draft'); check(true, 'Direct-mode snapshot: it can be restored into the Studio draft'); }
catch (Throwable $error) { $plan = ['files' => []]; check(false, 'Direct-mode snapshot: it can be restored into the Studio draft (' . $error->getMessage() . ')'); }
check(str_contains($h1($draft . '/index.php'), '(direct)') && $h1($draft . '/en/index.php') === 'Version one', 'Direct-mode snapshot: both languages are back in the draft');
check(file_get_contents($draft . '/assets/images/photo.jpg') === $photo && !in_array('assets/images/photo.jpg', array_column($plan['files'], 'path'), true), 'Direct-mode snapshot: the draft keeps its real media');
check(file_get_contents($site . '/assets/images/photo.jpg') === $photo, 'Direct-mode snapshot: live media is untouched');

// 8. Publish, then the latest release and its rollback still work.
$third = $publish();
check(str_contains($h1($site . '/index.php'), '(direct)') && file_get_contents($site . '/assets/images/photo.jpg') === $photo, 'Publish after restores: the site and its media are live');
try {
    $id = 'rollback_' . bin2hex(random_bytes(8));
    $run(fn(?int $checkpoint) => $history()->rollback($owner, ['operation_id' => $id] + ($checkpoint === null ? [] : ['checkpoint' => $checkpoint])), 'rollback');
    check(true, 'Rollback: the last publish can be rolled back');
} catch (Throwable $error) { check(false, 'Rollback: the last publish can be rolled back (' . $error->getMessage() . ')'); }

// 9. Back to direct mode with an open draft: the draft is kept as a snapshot and the private AI context comes along.
$edit('index.php', str_replace('</h1>', ' (unpublished)</h1>', (string) file_get_contents($draft . '/index.php')));
$edit('assets/data/memory.json', '{"business_name":{"value":"Learned in Studio mode","confidence":"stated"}}');
$memoryStudio = (string) file_get_contents($draft . '/assets/data/memory.json');
$open = $db->queryOne("SELECT id FROM agent_operations WHERE state = 'succeeded' ORDER BY created_at DESC LIMIT 1")['id'];
$db->update('agent_operations', ['state' => 'applying'], 'id = ?', [$open]);
try { SiteModeSwitch::toDirect($db); check(false, 'Back to direct: refused while a website operation is unfinished'); }
catch (Throwable $error) { check(SiteMode::current() === SiteMode::STUDIO, 'Back to direct: refused while a website operation is unfinished'); }
$db->update('agent_operations', ['state' => 'succeeded'], 'id = ?', [$open]);
$versionBefore = (new SiteWorkspace($db))->status()['draft_version'];
$back = SiteModeSwitch::toDirect($db);
SiteMode::reset();
check(SiteMode::isDirect(), 'Back to direct: the site is direct again');
check(file_get_contents($site . '/assets/data/memory.json') === $memoryStudio && file_get_contents($site . '/assets/data/design-intelligence.json') === $intelligence, 'Back to direct: the private AI context from the draft is in the site folder again');
check(!str_contains($h1($site . '/index.php'), 'unpublished'), 'Back to direct: unpublished draft changes do not go live');
$kept = ($back['snapshot_id'] ?? null) ? $archiveFiles($back['snapshot_id']) : [];
check(str_contains($kept['draft:index.php'] ?? '', '(unpublished)'), 'Back to direct: the open draft is kept as a snapshot');
check((new SiteWorkspace($db))->status()['draft_version'] > $versionBefore, 'Back to direct: reviews prepared in Studio mode no longer apply');
foreach (['_studio/data/secret.php', '_data/submissions.db', 'vendor/lib/Thing.php', '.vertaling/talen.json'] as $path) check(file_get_contents($site . '/' . $path) === $private[$path], 'Back to direct: untouched ' . $path);

// 10. In direct mode the kept draft can be restored, without emptying media; then the Studio is turned on again.
try { $restore($back['snapshot_id'] ?? 'missing', 'draft'); check(str_contains($h1($site . '/index.php'), '(unpublished)'), 'Direct again: the kept draft can be restored into the site folder'); }
catch (Throwable $error) { check(false, 'Direct again: the kept draft can be restored into the site folder (' . $error->getMessage() . ')'); }
check(file_get_contents($site . '/assets/images/photo.jpg') === $photo, 'Direct again: media is intact');
unlink($site . '/assets/images/photo.jpg');
try { $restore($directSnapshot, 'draft'); check(true, 'Direct again: the first direct-mode snapshot can be restored'); }
catch (Throwable $error) { check(false, 'Direct again: the first direct-mode snapshot can be restored (' . $error->getMessage() . ')'); }
check(!file_exists($site . '/assets/images/photo.jpg') || filesize($site . '/assets/images/photo.jpg') > 0, 'Direct again: a media file the snapshot never held is not created empty');
file_put_contents($site . '/assets/images/photo.jpg', $photo);
check(file_get_contents($site . '/assets/data/memory.json') === $memory, 'Direct again: restoring the direct-mode snapshot brings its private AI context back too');
$memoryDirect = (string) file_get_contents($site . '/assets/data/memory.json');
SiteModeSwitch::toStudio($db);
SiteMode::reset();
check(!SiteMode::isDirect() && file_get_contents($draft . '/assets/data/memory.json') === $memoryDirect, 'Studio again: the private AI context is back in the draft');
try { $restore($firstRelease, 'published'); check($h1($site . '/en/index.php') === 'Version two', 'Studio again: a release from the earlier Studio period can be restored'); }
catch (Throwable $error) { check(false, 'Studio again: a release from the earlier Studio period can be restored (' . $error->getMessage() . ')'); }
check(!file_exists($site . '/assets/data/memory.json'), 'Studio again: no private AI context on the public website');

exec('rm -rf ' . escapeshellarg($root));
echo "Site mode snapshots: {$checks} checks, {$failures} failed\n";
exit($failures === 0 ? 0 : 1);
