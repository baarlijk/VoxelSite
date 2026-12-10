<?php
/**
 * Every page also as Markdown: the root .htaccess sends X.md here (when no real file X.md exists).
 *
 * SHIPPED CODE — DO NOT MODIFY VIA AI
 *
 * This server is asked for the HTML address X exactly as a visitor would get it (redirects, languages, Basic auth,
 * 404 and 410 included); a 200 text/html page becomes Markdown (VoxelSite\MarkdownExport), anything else is answered
 * the same way as the HTML address. A failure is a bare 500: no PHP error, no page source.
 */

declare(strict_types=1);

if (!is_file(__DIR__ . '/update-gate.php')) {
    http_response_code(503);
    header('Content-Type: text/plain; charset=utf-8');
    echo "Service Unavailable\n";
    exit;
}
require_once __DIR__ . '/update-gate.php';
require_once dirname(__DIR__) . '/vendor/autoload.php';

use VoxelSite\MarkdownExport;

ini_set('display_errors', '0');

// Only the address the visitor asked for; a direct request for this script is not a .md address.
try {
    [$status, $headers, $body] = MarkdownExport::respond(
        $_SERVER,
        [MarkdownExport::class, 'fetchLocal'],
        __DIR__ . '/data/markdown-cache'
    );
} catch (\Throwable $e) {
    error_log('VoxelSite markdown: ' . get_class($e) . ': ' . $e->getMessage() . ' for ' . substr((string) ($_SERVER['REQUEST_URI'] ?? ''), 0, 300));
    [$status, $headers, $body] = [500, ['Content-Type' => 'text/plain; charset=utf-8', 'X-Robots-Tag' => 'noindex'], "Internal Server Error\n"];
}

http_response_code($status);
foreach ($headers as $name => $value) {
    header($name . ': ' . str_replace(["\r", "\n"], ' ', $value));
}
if (strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET')) !== 'HEAD') {
    echo $body;
}
