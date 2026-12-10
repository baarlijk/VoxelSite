<?php
declare(strict_types=1);
// The Studio preview of a direct site: pages that read the site's data files (_data/*.php, nested JSON, a translated
// en/_data/) render, private data stays out of the copy, and an include whose value is used is not instrumented.
require_once dirname(__DIR__).'/engine/bootstrap.php';
use VoxelSite\PreviewRenderer;

$checks=0;
function pdCheck(bool $ok,string $label):void {global $checks;$checks++;if(!$ok)throw new RuntimeException('FAIL '.$label);echo 'PASS '.$label."\n";}
$site=sys_get_temp_dir().'/vs-preview-data-'.bin2hex(random_bytes(6));
foreach(['_studio','_data/jsonld','_data/uploads','_partials','en/_data','assets'] as $dir)mkdir($site.'/'.$dir,0700,true);
file_put_contents($site.'/_data/posts.php',"<?php return [['title'=>'Eerste']];\n");
file_put_contents($site.'/_data/jsonld/index.json','{"a":1}');
file_put_contents($site.'/_data/submissions.db','private');
file_put_contents($site.'/_data/uploads/cv.json','{"private":true}');
file_put_contents($site.'/_data/api-keys.json','{"secret":1}');
file_put_contents($site.'/_data/.env','X=1');
file_put_contents($site.'/en/_data/posts.json','[{"title":"First"}]');
file_put_contents($site.'/_partials/status.php',"<?php return ['ok'=>'Live'];\n");
file_put_contents($site.'/_partials/grid.php',"<?php\n\$labels = require __DIR__ . '/status.php';\n\$posts = require dirname(__DIR__) . '/_data/posts.php';\necho \$labels['ok'], count(\$posts);\n");
file_put_contents($site.'/index.php',"<?php include '_partials/grid.php'; ?>\n<p><?= json_decode(file_get_contents(__DIR__ . '/en/_data/posts.json'), true)[0]['title'] ?></p>\n");
$copy=PreviewRenderer::createInstrumentedPreviewCopy($site,'index.php');
try {
    pdCheck(is_file($copy.'/_data/posts.php'),'PHP data file is copied');
    pdCheck(is_file($copy.'/_data/jsonld/index.json'),'nested JSON data is copied');
    pdCheck(is_file($copy.'/en/_data/posts.json'),'translated data folder is copied');
    pdCheck(!file_exists($copy.'/_data/submissions.db'),'submissions database stays out');
    pdCheck(!file_exists($copy.'/_data/uploads'),'uploads stay out');
    pdCheck(!file_exists($copy.'/_data/api-keys.json') && !file_exists($copy.'/_data/.env'),'keys and hidden files stay out');
    $grid=file_get_contents($copy.'/_partials/grid.php');
    pdCheck(str_contains($grid,"\$labels = require __DIR__ . '/status.php';"),'an include whose value is used is left as it is');
    pdCheck(str_contains(file_get_contents($copy.'/index.php'),'vx:partial:start:_partials/grid.php'),'a statement include still gets its markers');
    $out=shell_exec('cd '.escapeshellarg($copy).' && php -d display_errors=stderr index.php 2>&1');
    pdCheck(str_contains((string)$out,'Live1') && str_contains((string)$out,'First'),'the page renders with the data');
} finally {
    PreviewRenderer::cleanupTempPreviewDir($copy);
    shell_exec('rm -rf '.escapeshellarg($site));
}
echo "OK {$checks} checks\n";
