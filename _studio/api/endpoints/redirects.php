<?php

declare(strict_types=1);

/**
 * Redirects: the old addresses of this site and where they go, in one file in the site (_data/redirects.map, in git).
 *
 * The web server reads the file directly (zwerm-seo on the server, an Apache RewriteMap), so a saved change works at
 * once. One line per old address: `<old path> <target>`. Target /path or https://… is a 301, `302:/path` a 302 and
 * `410` means gone (410 Gone with the site's 404 page). The visitor's query string is kept. Text after the target is a
 * note; the server writes `# automatisch <date>: <reason>` there when a page disappeared or moved.
 *
 *   GET  /redirects            the rules, the file's sha, and what redirects elsewhere (domains, translated addresses)
 *   PUT  /redirects            save all rules (with the sha of the version that was edited)
 *   POST /redirects/toevoegen  add or replace one rule (for a 404 suggestion from the SEO tab)
 *
 * Viewers are refused by the router for every write.
 */

$method = $_REQUEST['_route_method'];
$path   = $_REQUEST['_route_path'];

const REDIRECTS_MAX_BYTES = 2097152;
const REDIRECTS_MAX_RULES = 20000;

$root = getenv('VS_TEST_DOC_ROOT') ?: dirname(__DIR__, 3);
$file = $root . '/_data/redirects.map';

const REDIRECTS_HEADER = "# Redirects van deze site. Eén regel per oud adres: <oud pad> <doel>.\n"
    . "#   /oud            /nieuw              301 (vast verhuisd); het doel mag ook een volledige URL zijn\n"
    . "#   /actie          302:/aanbieding     302 (tijdelijk)\n"
    . "#   /weg            410                 410 Gone: deze pagina komt niet terug\n"
    . "# De query van de bezoeker gaat mee. Wat na het doel staat telt niet; automatische regels krijgen daar\n"
    . "# \"# automatisch <datum>: <reden>\". Bewerk in de Studio (Manage > Redirects) of hier; Apache leest het vanzelf.\n";

function redirects_fail(string $code, string $message, int $status, array $extra = []): void
{
    jsonResponse(['ok' => false, 'error' => ['code' => $code, 'message' => $message] + $extra], $status);
}

function redirects_read(string $file): string
{
    return (is_file($file) && !is_link($file) && filesize($file) <= REDIRECTS_MAX_BYTES) ? (string) file_get_contents($file) : '';
}

/** Parse the map into its leading comment block and the rules (other comment lines are kept with the next rule). */
function redirects_parse(string $text): array
{
    $header = [];
    $rules = [];
    $inHeader = true;
    $pending = [];
    foreach (preg_split('/\R/', $text) as $line) {
        if ($inHeader && (str_starts_with($line, '#') || trim($line) === '')) {
            $header[] = $line;
            continue;
        }
        $inHeader = false;
        if (preg_match('~^(/\S*)\s+(\S+)(?:\s+(.*))?$~', $line, $m)) {
            $note = trim($m[3] ?? '');
            $target = $m[2];
            $status = 301;
            $to = $target;
            if ($target === '410') {
                $status = 410;
                $to = '';
            } elseif (str_starts_with($target, '302:')) {
                $status = 302;
                $to = substr($target, 4);
            } elseif (str_starts_with($target, '301:')) {
                $to = substr($target, 4);
            }
            $rules[] = [
                'from' => $m[1],
                'to' => $to,
                'status' => $status,
                'note' => ltrim(preg_replace('/^#\s*/', '', $note) ?? ''),
                'automatic' => str_starts_with($note, '# automatisch'),
                'comments' => $pending,
            ];
            $pending = [];
        } elseif (trim($line) !== '') {
            $pending[] = $line;
        }
    }
    while ($header && trim((string) end($header)) === '') {
        array_pop($header);
    }
    return ['header' => implode("\n", $header), 'rules' => $rules, 'trailing' => $pending];
}

/** Validate one rule from the Studio; returns [normalized rule, null] or [null, error message]. */
function redirects_validate(array $rule): array
{
    $from = trim((string) ($rule['from'] ?? ''));
    $to = trim((string) ($rule['to'] ?? ''));
    $status = (int) ($rule['status'] ?? 301);
    $note = trim(str_replace(["\r", "\n"], ' ', (string) ($rule['note'] ?? '')));
    if ($from === '' || $from[0] !== '/') {
        return [null, "The old address must start with / (for example /old-page)."];
    }
    if (preg_match('/[\s#?]/', $from)) {
        return [null, "The old address {$from} may not contain spaces, # or ?: give only the path; the query is kept by itself."];
    }
    if (strlen($from) > 500) {
        return [null, "The old address {$from} is too long."];
    }
    if (preg_match('~^/(_studio|_data|_partials|vendor|\.well-known|\.seo|\.vertaling)(/|$)|^/(submit|mcp|actions-submit)\.php$~', $from)) {
        return [null, "{$from} belongs to the Studio or the site's engine and cannot be redirected."];
    }
    if (!in_array($status, [301, 302, 410], true)) {
        return [null, "Choose 301, 302 or 410 for {$from}."];
    }
    if ($status === 410) {
        $to = '';
    } else {
        if ($to === '') {
            return [null, "Give a new address for {$from}, or choose 410 (gone)."];
        }
        if (preg_match('/\s/', $to) || strlen($to) > 900) {
            return [null, "The new address for {$from} may not contain spaces."];
        }
        if ($to[0] !== '/' && !preg_match('~^https?://[^/\s]+~i', $to)) {
            return [null, "The new address for {$from} must start with / or https://."];
        }
        $toPath = $to[0] === '/' ? (string) parse_url($to, PHP_URL_PATH) : null;
        if ($toPath !== null && rtrim($toPath, '/') === rtrim($from, '/') && !str_contains($to, '?')) {
            return [null, "{$from} cannot redirect to itself."];
        }
    }
    if (strlen($note) > 300) {
        $note = substr($note, 0, 300);
    }
    return [[
        'from' => $from, 'to' => $to, 'status' => $status, 'note' => $note,
        'comments' => array_values(array_filter((array) ($rule['comments'] ?? []), static fn($c) => is_string($c) && str_starts_with($c, '#') && !preg_match('/\R/', $c))),
    ], null];
}

function redirects_render(string $header, array $rules, array $trailing = []): string
{
    $out = (trim($header) === '' ? rtrim(REDIRECTS_HEADER) : $header) . "\n";
    foreach ($rules as $r) {
        foreach ($r['comments'] ?? [] as $c) {
            $out .= $c . "\n";
        }
        $target = $r['status'] === 410 ? '410' : ($r['status'] === 302 ? '302:' . $r['to'] : $r['to']);
        $out .= $r['from'] . ' ' . $target . ($r['note'] !== '' ? '  # ' . $r['note'] : '') . "\n";
    }
    foreach ($trailing as $c) {
        $out .= $c . "\n";
    }
    return $out;
}

function redirects_write(string $file, string $content): bool
{
    $dir = dirname($file);
    if (!is_dir($dir) || is_link($dir) || is_link($file)) {
        return false;
    }
    $tmp = $dir . '/.redirects.map.' . bin2hex(random_bytes(6)) . '.tmp';
    if (@file_put_contents($tmp, $content, LOCK_EX) !== strlen($content)) {
        @unlink($tmp);
        return false;
    }
    @chmod($tmp, 0644);
    if (!@rename($tmp, $file)) {
        @unlink($tmp);
        return false;
    }
    return true;
}

/** Pages that exist (a rule from such an address hides the page). */
function redirects_pages(string $root): array
{
    $pages = [];
    $it = new RecursiveIteratorIterator(new RecursiveCallbackFilterIterator(
        new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS),
        static function (SplFileInfo $f, string $key, RecursiveDirectoryIterator $it) use ($root): bool {
            $name = $f->getFilename();
            if ($f->isLink() || $name[0] === '.' || $name[0] === '_') {
                return false;
            }
            if ($f->isDir()) {
                return !($it->getSubPath() === '' && in_array($name, ['assets', 'vendor', 'i18n', 'node_modules'], true));
            }
            return str_ends_with($name, '.php');
        }
    ));
    foreach ($it as $f) {
        $rel = substr($f->getPathname(), strlen($root) + 1);
        if (in_array($rel, ['submit.php', 'mcp.php', 'actions-submit.php', 'LocalValetDriver.php', '404.php'], true)) {
            continue;
        }
        $u = substr($rel, 0, -4);
        $url = $u === 'index' ? '/' : '/' . (str_ends_with($u, '/index') ? substr($u, 0, -6) : $u);
        $pages[$url] = true;
    }
    return $pages;
}

$text = redirects_read($file);
$sha = sha1($text);

if ($method === 'GET' && $path === '/redirects') {
    $parsed = redirects_parse($text);
    $pages = redirects_pages($root);
    foreach ($parsed['rules'] as &$r) {
        $r['shadows_page'] = isset($pages[rtrim($r['from'], '/') ?: '/']);
    }
    unset($r);
    // What redirects elsewhere: the translated addresses (zwerm-vertaal) and, from the last SEO check, the domains
    $languageAddresses = [];
    $talen = is_file($root . '/.vertaling/talen.json') ? json_decode((string) file_get_contents($root . '/.vertaling/talen.json'), true) : null;
    foreach ((array) ($talen['oude_adressen'] ?? []) as $lang => $map) {
        foreach ((array) $map as $old => $source) {
            $languageAddresses[] = ['from' => '/' . $lang . $old, 'source' => (string) $source, 'language' => (string) $lang];
        }
    }
    $report = is_file($root . '/.seo/rapport.json') ? json_decode((string) file_get_contents($root . '/.seo/rapport.json'), true) : null;
    jsonResponse(['ok' => true, 'data' => [
        'rules' => $parsed['rules'],
        'sha' => $sha,
        'exists' => $text !== '',
        'domain' => $report['domein'] ?? null,
        'domain_aliases' => $report['alias_domeinen'] ?? [],
        'language_addresses' => $languageAddresses,
    ]]);
    return;
}

if ($method === 'PUT' && $path === '/redirects') {
    $body = getJsonBody();
    if (!is_array($body['rules'] ?? null)) {
        redirects_fail('validation', 'No rules given.', 422);
        return;
    }
    if (($body['sha'] ?? '') !== $sha) {
        redirects_fail('conflict', 'The redirects changed since you opened them (the server adds one when a page moves). Reload and make your change again.', 409, ['sha' => $sha]);
        return;
    }
    if (count($body['rules']) > REDIRECTS_MAX_RULES) {
        redirects_fail('validation', 'Too many rules.', 422);
        return;
    }
    $rules = [];
    $seen = [];
    $errors = [];
    foreach ($body['rules'] as $i => $raw) {
        if (!is_array($raw) || (trim((string) ($raw['from'] ?? '')) === '' && trim((string) ($raw['to'] ?? '')) === '')) {
            continue;   // an empty new row
        }
        [$rule, $error] = redirects_validate($raw);
        if ($error !== null) {
            $errors[] = ['row' => $i, 'message' => $error];
            continue;
        }
        if (isset($seen[$rule['from']])) {
            $errors[] = ['row' => $i, 'message' => "{$rule['from']} appears twice; keep one rule per old address."];
            continue;
        }
        $seen[$rule['from']] = true;
        $rules[] = $rule;
    }
    if ($errors) {
        redirects_fail('validation', $errors[0]['message'], 422, ['rows' => $errors]);
        return;
    }
    $parsed = redirects_parse($text);
    $content = redirects_render($parsed['header'], $rules, $parsed['trailing']);
    if (!redirects_write($file, $content)) {
        redirects_fail('write_failed', 'Could not save the redirects file.', 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['sha' => sha1($content), 'count' => count($rules)]]);
    return;
}

if ($method === 'POST' && $path === '/redirects/toevoegen') {
    $body = getJsonBody();
    [$rule, $error] = redirects_validate(is_array($body) ? $body : []);
    if ($error !== null) {
        redirects_fail('validation', $error, 422);
        return;
    }
    $parsed = redirects_parse($text);
    $rules = array_values(array_filter($parsed['rules'], static fn($r) => $r['from'] !== $rule['from']));
    $rules[] = $rule;
    $content = redirects_render($parsed['header'], $rules, $parsed['trailing']);
    if (!redirects_write($file, $content)) {
        redirects_fail('write_failed', 'Could not save the redirects file.', 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['sha' => sha1($content), 'count' => count($rules)]]);
    return;
}

redirects_fail('not_found', 'Redirects endpoint not found.', 404);
