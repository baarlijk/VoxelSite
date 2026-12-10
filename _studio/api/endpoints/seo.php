<?php

declare(strict_types=1);

/**
 * SEO: the report of the weekly check of this site (zwerm-seo on the server), per page and language.
 *
 * The server checks every page in every language once a week: links (internal, images, anchors, external), title and
 * description, one h1, alt texts, canonical and hreflang, noindex, the sitemap, schema.org data and the share image,
 * plus the 404s visitors ran into and the figures from Google Search Console. It writes .seo/rapport.json in the site
 * (not in git, not on the web). The Studio only reads it, and can ask for a new check:
 *
 *   GET  /seo            the last report (or none yet), and whether a new check was asked for
 *   POST /seo/controle   ask for a new check now (.seo/verzoek.json; the server runs it within a few minutes)
 */

$method = $_REQUEST['_route_method'];
$path   = $_REQUEST['_route_path'];

$root = getenv('VS_TEST_DOC_ROOT') ?: dirname(__DIR__, 3);
$dir = $root . '/.seo';

if ($method === 'GET' && $path === '/seo') {
    $file = $dir . '/rapport.json';
    $report = null;
    if (is_file($file) && !is_link($file) && filesize($file) <= 16777216) {
        $report = json_decode((string) file_get_contents($file), true);
    }
    $request = $dir . '/verzoek.json';
    jsonResponse(['ok' => true, 'data' => [
        'report' => is_array($report) ? $report : null,
        'requested' => is_file($request) ? (json_decode((string) file_get_contents($request), true)['tijd'] ?? true) : null,
    ]]);
    return;
}

if ($method === 'POST' && $path === '/seo/controle') {
    if (is_link($dir) || (!is_dir($dir) && !@mkdir($dir, 0755, true))) {
        jsonResponse(['ok' => false, 'error' => ['code' => 'write_failed', 'message' => 'Could not ask for a check.']], 500);
        return;
    }
    $request = $dir . '/verzoek.json';
    if (is_link($request) || @file_put_contents($request, json_encode(['tijd' => date('c')]) . "\n", LOCK_EX) === false) {
        jsonResponse(['ok' => false, 'error' => ['code' => 'write_failed', 'message' => 'Could not ask for a check.']], 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['requested' => date('c')]]);
    return;
}

jsonResponse(['ok' => false, 'error' => ['code' => 'not_found', 'message' => 'SEO endpoint not found.']], 404);
