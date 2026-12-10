<?php
declare(strict_types=1);
// A preview reader waits briefly for the common lock instead of failing: a draft page loads its CSS, JavaScript and
// images in parallel, and each request takes the lock. Writers keep failing at once (acquire() without a wait).
require_once dirname(__DIR__).'/engine/bootstrap.php';
use VoxelSite\SiteMutationLock;
use VoxelSite\Agent\OperationException;

$checks = 0;
function lockCheck(bool $ok, string $label): void {
    global $checks; $checks++;
    if (!$ok) throw new RuntimeException('FAIL '.$label);
    echo 'PASS '.$label."\n";
}
function holdLock(string $path, float $seconds): array {
    $code = 'require '.var_export(dirname(__DIR__).'/engine/bootstrap.php', true).';'
        .'$l = VoxelSite\SiteMutationLock::acquire('.var_export($path, true).'); echo "held\n"; fflush(STDOUT);'
        .'usleep('.(int) ($seconds * 1000000).');';
    $proc = proc_open([PHP_BINARY, '-r', $code], [1 => ['pipe', 'w']], $pipes);
    if (trim((string) fgets($pipes[1])) !== 'held') throw new RuntimeException('helper did not take the lock');
    return [$proc, $pipes];
}
function busy(callable $call): bool {
    try { $call(); } catch (OperationException $error) { return $error->errorCode === 'site_busy'; }
    return false;
}

$dir = sys_get_temp_dir().'/vs-lock-wait-'.bin2hex(random_bytes(4));
mkdir($dir, 0700);
$path = $dir.'/site-mutation.lock';

[$proc, $pipes] = holdLock($path, 0.4);
lockCheck(busy(fn() => SiteMutationLock::acquire($path)), 'A writer still fails at once while another request holds the lock');
lockCheck(busy(fn() => SiteMutationLock::acquireWithin(0.05, $path)), 'A reader gives up after its short wait');
$start = microtime(true);
$lock = SiteMutationLock::acquireWithin(5.0, $path);
$waited = microtime(true) - $start;
lockCheck(SiteMutationLock::held($path) && $waited > 0.1 && $waited < 3.0, 'A reader gets the lock once the other request releases it');
unset($lock);
lockCheck(!SiteMutationLock::held($path), 'The waited lock is released like any other');
proc_close($proc);

$lock = SiteMutationLock::acquireWithin(1.0, $path);
lockCheck(SiteMutationLock::held($path), 'A free lock is taken without waiting');
unset($lock);

unlink($path); rmdir($dir);
echo "Site mutation lock wait: {$checks} checks passed\n";
