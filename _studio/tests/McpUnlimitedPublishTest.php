<?php
declare(strict_types=1);
ini_set('memory_limit', '2G'); // a release of a large site holds about ten copies of it at its peak; set before the capacity is read
// Without fixed limits a site above the old 700 files and 40 MiB can be reviewed, published and recovered.
require_once dirname(__DIR__) . '/engine/bootstrap.php';
if (!\VoxelSite\Capacity::OFF) { echo "SKIP site limits are on\n"; exit(0); }
define('MCP_PUBLISH_FIXTURE_ONLY', true);
require __DIR__ . '/McpPublishTest.php';
use VoxelSite\SiteWorkspace;
use VoxelSite\Agent\WorkspaceFiles;
$f = publishFixture(100);
$template = file_get_contents($f['root'] . '/draft/about.php');
for ($i = 0; $i < 800; $i++) file_put_contents($f['root'] . '/draft/landing-' . sprintf('%04d', $i) . '.php', $template . "\n<!-- $i -->\n");
mt_srand(5);
for ($n = 0; $n < 6; $n++) {
    $bytes = ''; for ($i = 0; $i < 8 * 1048576 / 4; $i++) $bytes .= pack('N', mt_rand());
    file_put_contents($f['root'] . '/draft/assets/images/big-' . $n . '.jpg', $bytes);
}
(new \VoxelSite\FileManager($f['db'], $f['workspace']))->syncPageRegistry(true);
$files = count(SiteWorkspace::inventory($f['root'] . '/draft')['files']);
publishCheck($files > 700, "The draft has $files files, more than the old 700");
$plan = publishPrepare($f);
publishCheck($plan['status'] === 'ready', 'A review is sealed for a site above the old publish limits');
$done = publishComplete($f, $plan);
publishCheck($done['status'] === 'succeeded', 'The release is published');
publishCheck(is_file($f['root'] . '/live/landing-0799.php') && hash_file('sha256', $f['root'] . '/live/assets/images/big-5.jpg') === hash_file('sha256', $f['root'] . '/draft/assets/images/big-5.jpg'),
    'Pages and media are live with identical bytes');
$again = publishPrepare($f, 'publish-review-002');
publishCheck(in_array($again['status'], ['ready', 'unchanged', 'no_changes'], true), 'A second review after publication is sealed (' . $again['status'] . ')');
echo "OK\n";
