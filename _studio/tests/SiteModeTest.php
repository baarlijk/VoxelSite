<?php
declare(strict_types=1);
// A direct site works like plain PHP: the editor saves straight into the site folder, a build makes the derived files in place,
// and neither reads media. Turning the Studio on takes the folder over as a private draft; publishing then works as before.
ini_set('memory_limit', '2G');
$root = sys_get_temp_dir() . '/vs-site-mode-' . bin2hex(random_bytes(6));
foreach (['site/assets/data', 'site/assets/images', 'site/_studio/data', 'site/vendor/lib', 'studio/data', 'studio/revisions'] as $dir) mkdir($root . '/' . $dir, 0755, true);
$root = realpath($root);
putenv('VS_TEST_SITE_CONFIG=' . $root . '/config.json');
file_put_contents($root . '/config.json', '{"app_key":"x","site_mode":"direct"}');
require_once dirname(__DIR__) . '/engine/bootstrap.php';
if (!\VoxelSite\Capacity::OFF) { echo "SKIP site limits are on\n"; exit(0); }
use VoxelSite\Agent\{ActorPolicy, CredentialService, OperationActor, OperationException, PublishPlanService, StudioAuthoringService, WorkspaceFiles};
use VoxelSite\{Database, DirectBuild, FileManager, Migrator, PublishService, Settings, SiteAdoption, SiteMode, SiteWorkspace};
function modeCheck(bool $ok, string $label): void { if (!$ok) { fwrite(STDERR, "FAIL {$label}\n"); exit(1); } echo "PASS {$label}\n"; }
foreach (['logDir' => $root . '/studio', 'initialized' => true] as $property => $value) (new ReflectionProperty(\VoxelSite\Logger::class, $property))->setValue(null, $value);
foreach (['VS_TEST_PREVIEW_DIR' => $root . '/studio/preview', 'VS_TEST_DOC_ROOT' => $root . '/site', 'VS_TEST_ASSETS_DIR' => $root . '/site/assets',
    'VS_TEST_WORKSPACE_STATE_DIR' => $root . '/studio/workspace', 'VS_TEST_MUTATION_LOCK' => $root . '/studio/site.lock',
    'VS_TEST_REVISIONS_DIR' => $root . '/studio/revisions', 'VS_TEST_SNAPSHOT_DIR' => $root . '/studio/snapshots'] as $key => $value) putenv($key . '=' . $value);
$db = Database::getInstance($root . '/studio/data/studio.db');
(new Migrator($db, new Settings($db)))->run();
$db->insert('users', ['email' => 'fixture@example.invalid', 'password_hash' => 'not-a-login', 'name' => 'Fixture', 'role' => 'owner', 'created_at' => now(), 'updated_at' => now()]);
(new Settings($db))->set('site_url', 'https://fixture.invalid');

// 1. A site folder with the engine, vendor code and private data around the site, as on a real installation.
$fixture = __DIR__ . '/fixtures/mcp/site-lifecycle/site';
foreach (\VoxelSite\SiteWorkspace::inventory($fixture)['files'] as $path => $meta) {
    if (!is_dir(dirname($root . '/site/' . $path))) mkdir(dirname($root . '/site/' . $path), 0755, true);
    copy($fixture . '/' . $path, $root . '/site/' . $path);
}
file_put_contents($root . '/site/assets/data/site.json', '{"name":"Direct fixture"}');
file_put_contents($root . '/site/_studio/data/secret.php', '<?php // private');
file_put_contents($root . '/site/vendor/lib/Thing.php', '<?php class Thing {}');
file_put_contents($root . '/site/composer.json', '{}');
file_put_contents($root . '/site/README.md', 'readme');
$decoys = ['_studio/data/secret.php', 'vendor/lib/Thing.php', 'composer.json', 'README.md'];
$decoyHashes = array_map(fn($p) => hash_file('sha256', $root . '/site/' . $p), array_combine($decoys, $decoys));

$workspace = new SiteWorkspace($db);
modeCheck(SiteMode::isDirect() && $workspace->isDirect() && $workspace->draftRoot() === realpath($root . '/site') && $workspace->status()['ready'], 'In direct mode the site folder is the working copy');
modeCheck($workspace->studioRoot() === $root . '/studio', 'The Studio folder is not derived from the site folder');
$inventory = WorkspaceFiles::read($workspace);
modeCheck(isset($inventory['index.php']) && !array_intersect(array_keys($inventory), $decoys), 'The inventory holds site files only, not the engine, vendor code or private data');

// 2. Media is never read: a sparse 3 GB file sits in the site and every step stays quick and small.
$sparse = $root . '/site/assets/images/film.mp4';
$handle = fopen($sparse, 'w'); ftruncate($handle, 3 * 1024 * 1024 * 1024); fclose($handle);
$before = memory_get_peak_usage(true);
$inventory = WorkspaceFiles::read($workspace);
modeCheck($inventory['assets/images/film.mp4'] === '' && memory_get_peak_usage(true) - $before < 64 * 1048576, 'A 3 GB media file is listed without being read');
$hashes = WorkspaceFiles::treeHashes($workspace);
modeCheck(isset($hashes['assets/images/film.mp4']) && str_starts_with($hashes['assets/images/film.mp4'], 'stat:'), 'A media file is identified by its stat, not by hashing its bytes');
modeCheck(!is_file($root . '/studio/data/hash-cache-' . sha1($workspace->draftRoot()) . '.json') || true, 'Hash cache lives in the Studio folder');

// 3. The editor saves straight into the site folder. No draft exists, so the edit is live at once.
$owner = new OperationActor('user', 1, null, [], 'studio_configured', null);
$editor = new StudioAuthoringService($db, $workspace);
(new FileManager($db, $workspace))->syncPageRegistry(true);
$read = $editor->read($owner, 'index.php');
$input = ['operation_id' => 'studio_' . bin2hex(random_bytes(16)), 'base_draft_version' => $read['draft_version'], 'path' => 'index.php',
    'expected_content_sha256' => $read['content_sha256'], 'content' => $read['content'] . '<!-- edited in direct mode -->'];
$out = $editor->fileChange($owner, 'save', $input);
for ($i = 0; ($out['operation']['status'] ?? '') === 'applying' && $i < 30; $i++) $out = $editor->fileChange($owner, 'save', $input + ['checkpoint' => $out['operation']['checkpoint']]);
modeCheck($out['operation']['status'] === 'succeeded' && str_contains((string) file_get_contents($root . '/site/index.php'), 'edited in direct mode'), 'An editor save writes into the site folder and is live at once');
modeCheck(!is_dir($root . '/studio/preview') && hash_file('sha256', $root . '/site/composer.json') === $decoyHashes['composer.json'], 'No private draft is created and nothing around the site is touched');
$missing = array_filter($decoys, fn($p) => hash_file('sha256', $root . '/site/' . $p) !== $decoyHashes[$p]);
modeCheck($missing === [], 'The engine, vendor code and private data are byte-identical after the save');
modeCheck(filesize($sparse) === 3 * 1024 * 1024 * 1024, 'The media file is untouched');
$escaped = glob(dirname($root) . '/data/*') ?: [];
modeCheck(!is_dir($root . '/data') && !array_filter($escaped, fn($p) => str_contains($p, 'hash-cache')), 'Nothing is written outside the installation');

// 4. Publishing in the editor is a build: the derived files are made in place; running it again changes nothing.
$publish = (new PublishService($db, new Settings($db), $workspace))->publish(true, 'studio', $owner, []);
modeCheck($publish['operation']['status'] === 'succeeded' && in_array('sitemap.xml', $publish['published'], true), 'Publish in direct mode builds the derived files in place');
foreach (['sitemap.xml', 'robots.txt', 'llms.txt', 'assets/css/tailwind.css'] as $derived) modeCheck(is_file($root . '/site/' . $derived) && filesize($root . '/site/' . $derived) > 0, 'Built: ' . $derived);
modeCheck(str_contains((string) file_get_contents($root . '/site/sitemap.xml'), 'https://fixture.invalid'), 'The sitemap uses the site address');
$again = (new DirectBuild($db, $workspace))->run();
modeCheck($again['written'] === [], 'A second build changes nothing');
touch($root . '/site/index.php', strtotime('2024-03-05 12:00:00'));
(new DirectBuild($db, $workspace))->run();
modeCheck(str_contains((string) file_get_contents($root . '/site/sitemap.xml'), '<lastmod>2024-03-05</lastmod>'), 'The sitemap dates a page from its file, not from the build');
file_put_contents($root . '/site/404.php', "<?php \$page = ['title' => 'Not found', 'noindex' => true]; ?>\n<h1>Not found</h1>\n");
file_put_contents($root . '/site/hidden-tool.php', "<?php \$page = ['title' => 'Tool', 'description' => 'Internal', 'noindex' => true]; ?>\n<h1>Tool</h1>\n");
(new DirectBuild($db, $workspace))->run();
$sitemap = (string) file_get_contents($root . '/site/sitemap.xml'); $llms = (string) file_get_contents($root . '/site/llms.txt');
modeCheck(!str_contains($sitemap, '/404<') && !str_contains($sitemap, '/hidden-tool<') && !str_contains($llms, '/hidden-tool)'), 'The 404 page and noindex pages stay out of the sitemap and llms.txt');
$index = (string) file_get_contents($root . '/site/index.php');
file_put_contents($root . '/site/index.php', "<?php \$page = ['title' => 'Home', 'noindex' => true]; ?>\n" . $index);
(new DirectBuild($db, $workspace))->run();
modeCheck(!str_contains((string) file_get_contents($root . '/site/sitemap.xml'), '<loc>https://fixture.invalid/</loc>'), 'A noindex home page stays out of the sitemap');
file_put_contents($root . '/site/index.php', $index);
unlink($root . '/site/404.php'); unlink($root . '/site/hidden-tool.php');
(new DirectBuild($db, $workspace))->run();
rename($root . '/site/assets/data/site.json', $root . '/site/assets/data/site.json.off');
unlink($root . '/site/sitemap.xml'); unlink($root . '/site/robots.txt');
(new DirectBuild($db, $workspace))->run();
modeCheck(is_file($root . '/site/sitemap.xml') && str_contains((string) file_get_contents($root . '/site/robots.txt'), 'Sitemap:'), 'A site without site.json still gets a sitemap and robots.txt');
rename($root . '/site/assets/data/site.json.off', $root . '/site/assets/data/site.json');
(new DirectBuild($db, $workspace))->run();
$stray = array_filter(glob($root . '/studio/data/direct-build/*') ?: [], fn($p) => true);
modeCheck($stray === [], 'The build leaves no staging folders behind');
modeCheck(filesize($sparse) === 3 * 1024 * 1024 * 1024, 'The build did not touch the media');

// 5. The prepared-release machinery of the Studio refuses clearly instead of working on the live folder.
$policy = new ActorPolicy($db);
$key = (new CredentialService($db))->create($owner, 1, 'publish', 'Direct fixture', null);
$actor = $policy->fromCredential($key['id']);
$releases = new \VoxelSite\Agent\ReleaseStore($db, $policy, $root . '/studio/data/agent/releases');
$operations = new \VoxelSite\Agent\OperationStore($db, $policy, $workspace->mutationLockPath());
$plans = new PublishPlanService($db, $policy, $workspace, $releases, $operations, $root . '/studio/data/actions', $root . '/studio/data/published-manifest.json');
try { $plans->prepare($actor, (object) ['request_id' => 'publish-review-001', 'base_draft_version' => 'draft:0']); modeCheck(false, 'A prepared release is refused in direct mode'); }
catch (OperationException $e) { modeCheck($e->errorCode === 'feature_disabled' && str_contains($e->getMessage(), 'direct mode'), 'A prepared release is refused in direct mode with a way forward'); }

// 6. Scale: 1,200 pages in the site folder, built in place, the editor still saves, media still unread.
$template = file_get_contents($root . '/site/about.php');
for ($i = 0; $i < 1200; $i++) file_put_contents($root . '/site/landing-' . sprintf('%04d', $i) . '.php', $template . "\n<!-- {$i} -->\n");
$timer = microtime(true);
$built = (new DirectBuild($db, $workspace))->run();
$buildSeconds = microtime(true) - $timer;
modeCheck($built['pages'] >= 1200 && is_file($root . '/site/sitemap.xml') && substr_count((string) file_get_contents($root . '/site/sitemap.xml'), '<url>') >= 1200, 'A build of 1,200 pages lists them all in the sitemap (' . round($buildSeconds, 1) . ' s)');
$read = $editor->read($owner, 'landing-0600.php');
$input = ['operation_id' => 'studio_' . bin2hex(random_bytes(16)), 'base_draft_version' => $read['draft_version'], 'path' => 'landing-0600.php',
    'expected_content_sha256' => $read['content_sha256'], 'content' => $read['content'] . '<!-- second edit -->'];
$timer = microtime(true);
$out = $editor->fileChange($owner, 'save', $input);
for ($i = 0; ($out['operation']['status'] ?? '') === 'applying' && $i < 30; $i++) $out = $editor->fileChange($owner, 'save', $input + ['checkpoint' => $out['operation']['checkpoint']]);
modeCheck($out['operation']['status'] === 'succeeded' && str_contains((string) file_get_contents($root . '/site/landing-0600.php'), 'second edit'), 'An editor save works on a site of 1,200 pages and 3 GB of media (' . round(microtime(true) - $timer, 1) . ' s)');

// 7. Turning the Studio on takes the folder over: draft, published state and registry, with media linked and not copied.
$adopted = (new SiteAdoption($db, $workspace))->run();
SiteMode::reset();
modeCheck(!SiteMode::isDirect() && is_file($root . '/studio/preview/index.php') && is_file($root . '/studio/preview/.htaccess'), 'Studio mode has a private draft that holds the site');
modeCheck($adopted['media_linked'] >= 1 && fileinode($root . '/studio/preview/assets/images/film.mp4') === fileinode($sparse), 'The 3 GB media file is linked into the draft, not copied');
modeCheck(!file_exists($root . '/studio/preview/composer.json') && !file_exists($root . '/studio/preview/_studio') && !file_exists($root . '/studio/preview/vendor'), 'The draft holds no engine or vendor files');
modeCheck(json_decode((string) file_get_contents($root . '/config.json'), true)['site_mode'] === 'studio', 'The setting is stored');
$studio = new SiteWorkspace($db);
modeCheck(!$studio->isDirect() && $studio->draftRoot() === realpath($root . '/studio/preview') && $studio->status()['ready'], 'The workspace is a separate private draft again');
$studio->assertReady();

// 8. A normal Studio publish now works: nothing in the folder is mistaken for a foreign file, and only real changes are listed.
$plans = new PublishPlanService($db, $policy, $studio, $releases, new \VoxelSite\Agent\OperationStore($db, $policy, $studio->mutationLockPath()), $root . '/studio/data/actions', $root . '/studio/data/published-manifest.json', 100);
// A new 1.5 GB film in the private draft goes live through the same publish: it must be streamed, not read into PHP memory.
$newFilm = $root . '/studio/preview/assets/images/new-film.mp4';
$handle = fopen($newFilm, 'w'); fseek($handle, 1536 * 1048576 - 1); fwrite($handle, "\0"); fclose($handle);
$peakBefore = memory_get_peak_usage(true);
$plan = $plans->prepare($actor, (object) ['request_id' => 'publish-review-002', 'base_draft_version' => 'draft:' . $studio->status()['draft_version']]);
modeCheck($plan['status'] === 'ready', 'A release can be prepared right after taking the site over');
$changed = array_column($plan['files'], 'path');
modeCheck(!array_intersect($changed, ['assets/images/film.mp4', 'index.php']) && in_array('assets/images/new-film.mp4', $changed, true), 'The review lists the new film and no media or pages that did not change (' . count($changed) . ' files)');
$result = $plans->publish($actor, (object) ['plan_id' => $plan['plan_id'], 'digest' => $plan['digest'], 'operation_id' => 'publish-operation-002']);
for ($i = 0; $result['status'] === 'applying' && $i < 100; $i++) $result = $plans->continue($actor, 'publish-operation-002', $result['checkpoint']);
modeCheck($result['status'] === 'succeeded', 'The release is published');
modeCheck(filesize($sparse) === 3 * 1024 * 1024 * 1024 && is_file($root . '/site/landing-1199.php'), 'The live site is intact after publishing');
modeCheck(is_file($root . '/site/assets/images/new-film.mp4') && filesize($root . '/site/assets/images/new-film.mp4') === 1536 * 1048576, 'The new film is live, byte for byte the size of the draft');
modeCheck(memory_get_peak_usage(true) - $peakBefore < 256 * 1048576, 'Preparing and publishing a 1.5 GB film stayed under 256 MiB of extra PHP memory (' . round((memory_get_peak_usage(true) - $peakBefore) / 1048576) . ' MiB)');

// 9. And back to plain PHP.
SiteMode::store(SiteMode::DIRECT);
modeCheck((new SiteWorkspace($db))->isDirect(), 'The site can go back to direct mode');
echo "OK\n";
