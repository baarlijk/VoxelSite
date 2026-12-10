<?php
declare(strict_types=1);
/**
 * Every page also as Markdown (X.md): the addresses, the conversion (headings, lists, tables, links, images), what is
 * left out (navigation, footer, scripts, forms, hidden elements, cookie banner, captcha, language switcher), the front
 * matter and headers, the cache, and the answers for 404, 410, 401, redirects, .php and the Studio.
 * Run: php _studio/tests/MarkdownExportTest.php
 */
require_once dirname(__DIR__) . '/engine/bootstrap.php';

use VoxelSite\MarkdownExport;

$checks = 0;
function mdCheck(bool $ok, string $label): void { global $checks; $checks++; if (!$ok) throw new RuntimeException('FAIL ' . $label); echo 'PASS ' . $label . "\n"; }

// ── Addresses ──
mdCheck(MarkdownExport::markdownPath('/') === '/index.md', 'Homepage is /index.md');
mdCheck(MarkdownExport::markdownPath('/werk') === '/werk.md', 'Page gets .md');
mdCheck(MarkdownExport::markdownPath('/en/') === '/en.md', 'Language home is /en.md');
mdCheck(MarkdownExport::markdownPath('/blog/2026-04/dobber?x=1#a') === '/blog/2026-04/dobber.md', 'Deep page, query and fragment dropped');
mdCheck(MarkdownExport::markdownPath('/pricing/') === '/pricing.md', 'Folder page drops the slash');
foreach (['/_studio/', '/submit.php', '/en/mcp.php', '/stats/', '/assets/css/style.css', '/a/../b', '/.git/config', '/werk.md', '/_partials/nav', '/vendor/x'] as $no) {
    mdCheck(MarkdownExport::markdownPath($no) === null, 'Not a page: ' . $no);
}
mdCheck(MarkdownExport::htmlPath('/index.md') === '/', '/index.md is the homepage');
mdCheck(MarkdownExport::htmlPath('/blog/index.md') === '/blog/', '/blog/index.md is /blog/');
mdCheck(MarkdownExport::htmlPath('/en/work.md') === '/en/work', '/en/work.md is /en/work');
mdCheck(MarkdownExport::htmlPath('/en.md') === '/en', '/en.md is /en');
foreach (['/.md', '/x/.md', '/werk', '/submit.php.md', '/_studio/index.md', '/stats.md', '/a/%2e%2e/b.md', '/a//b.md', '/x.md.md', '/assets/x.md', "/a\\b.md", '/a%00b.md'] as $no) {
    mdCheck(MarkdownExport::htmlPath($no) === null, 'Refused .md address: ' . $no);
}
mdCheck(MarkdownExport::absolute('../img/a.png', 'https://x.nl/blog/post') === 'https://x.nl/img/a.png', 'Relative URL resolved');
mdCheck(MarkdownExport::absolute('#top', 'https://x.nl/a?b=1') === 'https://x.nl/a?b=1#top', 'Fragment resolved');
mdCheck(MarkdownExport::absolute('//cdn.x/y', 'https://x.nl/') === 'https://cdn.x/y', 'Protocol-relative resolved');
mdCheck(MarkdownExport::absolute('mailto:a@b.nl', 'https://x.nl/') === 'mailto:a@b.nl', 'mailto kept');

// ── Conversion ──
$page = <<<'HTML'
<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<title>Werk | Voorbeeld</title>
<meta name="description" content="Wat we deden, met &quot;quotes&quot; en een: dubbele punt">
<meta property="og:image" content="/assets/images/deel.jpg">
<meta property="og:type" content="article">
<link rel="canonical" href="https://voorbeeld.nl/werk">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Article","headline":"Werk","datePublished":"2026-12-01","author":{"@type":"Person","name":"Jurriaan Roelofs","url":"https://voorbeeld.nl/over"}}]}</script>
<script>var geheim = "SCRIPT-IN-HEAD";</script>
</head>
<body>
<a class="skip-nav" href="#main">Naar de inhoud</a>
<header><nav><a href="/">Home</a><a href="/werk">NAV-LINK</a></nav>
<button class="talen-knop">TAALKNOP</button><div id="taalpaneel" class="talen-paneel" hidden><a href="/en/work">English</a></div></header>
<main id="main">
<h1>Ons werk</h1>
<p>Een <strong>vet</strong> en <em>schuin</em> woord met een <a href="/contact?onderwerp=x">link</a> en <a href="javascript:alert(1)">JS-LINK</a>.</p>
<h2>Lijst</h2>
<ul><li>Eerste</li><li>Tweede</li></ul>
<ol><li>Een</li><li>Twee</li></ol>
<table><thead><tr><th>Pakket</th><th>Prijs</th></tr></thead><tbody><tr><td>Klein</td><td>€ 499</td></tr></tbody></table>
<p><img src="../assets/images/foto.jpg" alt="Een foto van de gevel" srcset="x 2x"> <img src="/assets/images/rand.svg" alt=""></p>
<pre><code>echo "code";</code></pre>
<div hidden>HIDDEN-ATTR</div>
<div aria-hidden="true">ARIA-HIDDEN</div>
<div style="display: none">STYLE-HIDDEN</div>
<div class="hidden">TW-HIDDEN</div>
<div class="hidden md:block">DESKTOP-ONLY</div>
<form action="/submit.php"><label>Naam</label><input name="naam"><button>FORM-BUTTON</button><div class="frc-captcha">CAPTCHA</div></form>
<div id="cookie-banner">COOKIE-BANNER</div>
<script>document.write("SCRIPT-IN-BODY")</script>
<style>.x{}</style>
<noscript>NOSCRIPT</noscript>
<!-- COMMENT -->
</main>
<footer><p>FOOTER-TEXT</p></footer>
</body>
</html>
HTML;
$md = MarkdownExport::fromHtml($page, 'https://voorbeeld.nl/werk');
mdCheck(str_starts_with($md, "---\nurl: \"https://voorbeeld.nl/werk\"\n"), 'Front matter starts with the HTML url');
mdCheck(str_contains($md, "title: \"Werk | Voorbeeld\"\n"), 'Front matter title');
mdCheck(str_contains($md, 'description: "Wat we deden, met \"quotes\" en een: dubbele punt"'), 'Description escaped as a YAML double-quoted scalar');
mdCheck(str_contains($md, "lang: \"nl\"\n"), 'Front matter lang');
mdCheck(str_contains($md, "image: \"https://voorbeeld.nl/assets/images/deel.jpg\"\n"), 'Share image absolute');
mdCheck(str_contains($md, "date: \"2026-12-01\"\n"), 'Date from JSON-LD');
mdCheck(str_contains($md, "author:\n  name: \"Jurriaan Roelofs\"\n  url: \"https://voorbeeld.nl/over\"\n"), 'Author from JSON-LD');
mdCheck(str_contains($md, "schema:\n  \"@context\": \"https://schema.org\"\n  \"@graph\":\n    - \"@type\": \"Article\"\n"), 'JSON-LD schema in the front matter');
mdCheck(substr_count($md, "\n---\n") === 1, 'Front matter closed once');
mdCheck(str_contains($md, "# Ons werk\n"), 'h1 as # heading');
mdCheck(str_contains($md, "## Lijst\n"), 'h2 as ## heading');
mdCheck(str_contains($md, '**vet**') && str_contains($md, '*schuin*'), 'Bold and italic');
mdCheck(str_contains($md, '[link](https://voorbeeld.nl/contact?onderwerp=x)'), 'Link made absolute');
mdCheck(str_contains($md, 'JS-LINK') && !str_contains($md, 'javascript:'), 'javascript: link loses its href');
mdCheck(str_contains($md, "- Eerste\n- Tweede"), 'Bulleted list');
mdCheck(str_contains($md, "1. Een\n2. Twee"), 'Numbered list');
mdCheck((bool) preg_match('/\| Pakket \| Prijs \|\n\|-+\|-+\|\n\| Klein \| € 499 \|/u', $md), 'Table as a Markdown table');
mdCheck(str_contains($md, '![Een foto van de gevel](https://voorbeeld.nl/assets/images/foto.jpg)'), 'Image with alt, absolute');
mdCheck(!str_contains($md, 'rand.svg'), 'Decorative image (alt="") left out');
mdCheck(str_contains($md, "```\necho \"code\";\n```") || str_contains($md, "    echo \"code\";"), 'Code block');
mdCheck(str_contains($md, 'DESKTOP-ONLY'), 'hidden md:block is content');
foreach (['NAV-LINK', 'TAALKNOP', 'English', 'Naar de inhoud', 'HIDDEN-ATTR', 'ARIA-HIDDEN', 'STYLE-HIDDEN', 'TW-HIDDEN', 'FORM-BUTTON', 'Naam', 'CAPTCHA', 'COOKIE-BANNER', 'SCRIPT-IN-BODY', 'SCRIPT-IN-HEAD', 'NOSCRIPT', 'COMMENT', 'FOOTER-TEXT', '.x{}'] as $gone) {
    mdCheck(!str_contains($md, $gone), 'Left out: ' . $gone);
}
$noMain = '<html><head><title>T</title></head><body><header><a href="/">LOGO</a></header><p>Inhoud zonder main</p><footer>VOET</footer></body></html>';
$md2 = MarkdownExport::body($noMain, 'https://voorbeeld.nl/x');
mdCheck(str_contains($md2, 'Inhoud zonder main') && !str_contains($md2, 'LOGO') && !str_contains($md2, 'VOET'), 'Without main: body without the site header and footer');
mdCheck(MarkdownExport::frontMatter(['a' => "regel\nnieuw", 'n' => 3, 'b' => true, 'l' => [], 'x' => null]) === "---\na: \"regel\\nnieuw\"\nn: 3\nb: true\nl: []\nx: null\n---\n", 'Front matter scalars and escapes');

// ── HTTP answers (respond with a fake server) ──
$pages = [
    'https://voorbeeld.nl/werk' => [200, ['content-type' => 'text/html; charset=UTF-8', 'cache-control' => 'max-age=60', 'vary' => 'Accept-Language'], $page],
    'https://voorbeeld.nl/' => [200, ['content-type' => 'text/html'], '<html><head><title>Home</title></head><body><main><h1>Welkom</h1></main></body></html>'],
    'https://voorbeeld.nl/en' => [301, ['location' => 'https://voorbeeld.nl/en/'], ''],
    'https://voorbeeld.nl/en/' => [200, ['content-type' => 'text/html'], '<html lang="en"><head><title>Home EN</title></head><body><main><h1>Welcome</h1></main></body></html>'],
    'https://voorbeeld.nl/oud' => [301, ['location' => '/nieuw?a=1'], ''],
    'https://voorbeeld.nl/ext' => [302, ['location' => 'https://elders.example/pagina'], ''],
    'https://voorbeeld.nl/weg' => [410, ['content-type' => 'text/html'], '<html><body>WEG-PAGINA</body></html>'],
    'https://voorbeeld.nl/geheim' => [401, ['content-type' => 'text/html', 'www-authenticate' => 'Basic realm="Pricing"'], 'Unauthorized'],
    'https://voorbeeld.nl/style.css' => [200, ['content-type' => 'text/css'], 'body{}'],
    'https://voorbeeld.nl/lus' => [301, ['location' => '/lus/'], ''],
    'https://voorbeeld.nl/lus/' => [301, ['location' => '/lus'], ''],
];
$asked = [];
$fetch = static function (string $url, array $headers) use ($pages, &$asked): array {
    $asked[] = [$url, $headers];
    [$s, $h, $b] = $pages[$url] ?? [404, ['content-type' => 'text/html'], '<html><body>NIET-GEVONDEN</body></html>'];
    return ['status' => $s, 'headers' => $h, 'body' => $b];
};
$req = static fn (string $uri, array $extra = []): array => $extra + ['REQUEST_METHOD' => 'GET', 'REQUEST_URI' => $uri, 'HTTP_HOST' => 'voorbeeld.nl', 'HTTPS' => 'on'];

[$s, $h, $b] = MarkdownExport::respond($req('/werk.md', ['HTTP_ACCEPT_LANGUAGE' => 'nl', 'HTTP_COOKIE' => 'studio=geheim', 'HTTP_AUTHORIZATION' => 'Basic eDp5']), $fetch, null);
mdCheck($s === 200 && $h['Content-Type'] === 'text/markdown; charset=utf-8', '200 text/markdown');
mdCheck(($h['X-Robots-Tag'] ?? '') === 'noindex', 'X-Robots-Tag noindex');
mdCheck(($h['Link'] ?? '') === '<https://voorbeeld.nl/werk>; rel="canonical"', 'Link rel=canonical to the HTML page');
mdCheck(($h['Cache-Control'] ?? '') === 'max-age=60' && ($h['Vary'] ?? '') === 'Accept-Language', 'Cache-Control and Vary of the HTML');
mdCheck(str_contains($b, '# Ons werk'), 'Body converted');
$sent = implode("\n", end($asked)[1]);
mdCheck(str_contains($sent, 'Accept-Language: nl') && str_contains($sent, 'Authorization: Basic eDp5') && !str_contains($sent, 'geheim'), 'Language and Basic auth go along, cookies do not');
mdCheck(str_contains($sent, 'X-VoxelSite-Markdown: 1'), 'Page fetch is marked');

[$s, , $b] = MarkdownExport::respond($req('/index.md'), $fetch, null);
mdCheck($s === 200 && str_contains($b, '# Welkom'), '/index.md is the homepage');
[$s, , $b] = MarkdownExport::respond($req('/en.md'), $fetch, null);
mdCheck($s === 200 && str_contains($b, '# Welcome') && str_contains($b, 'url: "https://voorbeeld.nl/en/"'), '/en.md follows /en → /en/ itself');
[$s, $h] = MarkdownExport::respond($req('/oud.md'), $fetch, null);
mdCheck($s === 301 && $h['Location'] === 'https://voorbeeld.nl/nieuw.md?a=1', 'Redirect goes to the new address plus .md');
[$s, $h] = MarkdownExport::respond($req('/ext.md'), $fetch, null);
mdCheck($s === 302 && $h['Location'] === 'https://elders.example/pagina', 'Redirect elsewhere stays as it is');
[$s, $h, $b] = MarkdownExport::respond($req('/bestaat-niet.md'), $fetch, null);
mdCheck($s === 404 && str_contains($b, 'NIET-GEVONDEN') && str_starts_with($h['Content-Type'], 'text/html'), '404 is the same 404 page');
[$s, , $b] = MarkdownExport::respond($req('/weg.md'), $fetch, null);
mdCheck($s === 410 && str_contains($b, 'WEG-PAGINA'), '410 stays 410');
[$s, $h, $b] = MarkdownExport::respond($req('/geheim.md'), $fetch, null);
mdCheck($s === 401 && ($h['WWW-Authenticate'] ?? '') === 'Basic realm="Pricing"' && !str_contains($b, '#'), 'Basic auth: 401 with the same challenge, nothing of the page');
[$s] = MarkdownExport::respond($req('/style.css.md'), $fetch, null);
mdCheck($s === 404, 'Not HTML: 404');
[$s] = MarkdownExport::respond($req('/lus.md'), $fetch, null);
mdCheck($s === 508, 'Redirect loop stops');
$before = count($asked);
foreach (['/submit.php.md', '/_studio/index.md', '/stats.md', '/assets/x.md', '/a/%2e%2e/b.md', '/werk'] as $uri) {
    [$s] = MarkdownExport::respond($req($uri), $fetch, null);
    mdCheck($s === 404, '404 without fetching: ' . $uri);
}
mdCheck(count($asked) === $before, 'Refused addresses never reach the server');
[$s] = MarkdownExport::respond($req('/werk.md', ['HTTP_X_VOXELSITE_MARKDOWN' => '1']), $fetch, null);
mdCheck($s === 404, 'Marked page fetch is never converted again');
[$s] = MarkdownExport::respond($req('/werk.md', ['REQUEST_METHOD' => 'POST']), $fetch, null);
mdCheck($s === 405, 'POST refused');
[$s] = MarkdownExport::respond($req('/werk.md', ['HTTP_HOST' => "evil\r\nx"]), $fetch, null);
mdCheck($s === 400, 'Bad host refused');

// ── Cache: the same HTML once, other HTML (a changed page or partial) converts again ──
$cache = sys_get_temp_dir() . '/md-cache-' . bin2hex(random_bytes(4));
$one = MarkdownExport::cached($cache, 'https://voorbeeld.nl/werk', $page);
$files = glob($cache . '/*/*.md') ?: [];
mdCheck(count($files) === 1 && file_get_contents($files[0]) === $one, 'Conversion cached');
file_put_contents($files[0], 'UIT-DE-CACHE');
mdCheck(MarkdownExport::cached($cache, 'https://voorbeeld.nl/werk', $page) === 'UIT-DE-CACHE', 'Same HTML comes from the cache');
$changed = str_replace('Ons werk', 'Ons nieuwe werk', $page);
$two = MarkdownExport::cached($cache, 'https://voorbeeld.nl/werk', $changed);
mdCheck(str_contains($two, '# Ons nieuwe werk') && count(glob($cache . '/*/*.md') ?: []) === 2, 'Changed page (or partial) converts again');
$partial = str_replace('FOOTER-TEXT', 'NIEUWE-VOET', $page);
mdCheck(MarkdownExport::cached($cache, 'https://voorbeeld.nl/werk', $partial) !== 'UIT-DE-CACHE', 'Changed partial outside main still misses the cache');
touch($files[0], time() - 30 * 86400);
MarkdownExport::prune($cache);
mdCheck(!is_file($files[0]) && count(glob($cache . '/*/*.md') ?: []) === 2, 'Old conversions pruned');
array_map('unlink', glob($cache . '/*/*.md') ?: []);
array_map('rmdir', glob($cache . '/*') ?: []);
rmdir($cache);

// ── The route: .htaccess sends X.md here, the Studio refuses nothing it should serve ──
$root = dirname(__DIR__, 2);
$htaccess = (string) file_get_contents($root . '/.htaccess');
mdCheck(str_contains($htaccess, "RewriteCond %{REQUEST_FILENAME} !-f\n    RewriteRule \\.md\$ _studio/markdown.php [L]"), '.htaccess routes X.md to _studio/markdown.php');
mdCheck(strpos($htaccess, 'RewriteRule \.md$') > strpos($htaccess, '(CLAUDE|AGENTS|README)\.md'), 'README.md and friends stay refused first');
$script = (string) file_get_contents(__DIR__ . '/../markdown.php');
mdCheck(str_contains($script, 'Internal Server Error') && str_contains($script, "ini_set('display_errors', '0')"), 'A failure is a bare 500');
mdCheck(\VoxelSite\Agent\UpdatePackagePolicy::managed('_studio/markdown.php'), 'Studio updates ship the route');

echo "\nAll {$checks} checks passed\n";
