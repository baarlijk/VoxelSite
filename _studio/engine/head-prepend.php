<?php
/**
 * VoxelSite: runs before every PHP file of the site (auto_prepend_file in the site's .user.ini, which the build writes)
 * and completes the <head> of public pages (HeadCompletion). Anything that is not a page of the site goes on untouched:
 * the Studio, submit.php, mcp.php, partials, data and vendor code, the command line, anything but GET and HEAD.
 * A router that renders pages itself (zwerm-vertaal) calls voxelsite_head_complete() for the page it runs.
 */
declare(strict_types=1);

if (!function_exists('voxelsite_head_complete')) {
    function voxelsite_head_complete(): void
    {
        static $started = false;
        if ($started) return;
        $started = true;
        require_once __DIR__ . '/HeadCompletion.php';
        \VoxelSite\HeadCompletion::start(dirname(__DIR__, 2));
    }
}

(static function (): void {
    if (PHP_SAPI === 'cli' || PHP_SAPI === 'phpdbg') return;
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($method !== 'GET' && $method !== 'HEAD') return;
    $root = dirname(__DIR__, 2);
    $script = (string) ($_SERVER['SCRIPT_FILENAME'] ?? '');
    if ($script === '' || !str_starts_with($script, $root . '/')) return;
    $relative = substr($script, strlen($root) + 1);
    if (!str_ends_with($relative, '.php')) return;
    $first = explode('/', $relative)[0];
    if ($first === '' || $first[0] === '_' || $first[0] === '.' || in_array($first, ['vendor', 'assets', 'actions', 'i18n', 'node_modules'], true)) return;
    if (in_array($relative, ['submit.php', 'mcp.php', 'LocalValetDriver.php'], true)) return;
    voxelsite_head_complete();
})();
