<?php
declare(strict_types=1);
// Discovery (robots.txt, sitemap, llms.txt, feeds, manifest, security.txt, head profile) and HeadCompletion (the <head>
// of every page). Run: php _studio/tests/DiscoveryTest.php
require_once dirname(__DIR__, 2) . '/vendor/autoload.php';

use VoxelSite\{Discovery, HeadCompletion};

$checks = 0;
function check(bool $ok, string $message): void
{
    global $checks;
    if (!$ok) throw new RuntimeException('FAIL ' . $message);
    $checks++;
    echo 'PASS ' . $message . "\n";
}

// ── HeadCompletion ─────────────────────────────────────────────────────────────────────────────────────────────────

$profile = [
    'base' => 'https://example.test', 'name' => 'Voorbeeld', 'language' => 'nl', 'languages' => ['nl', 'en'],
    'locales' => ['en' => 'en_GB'], 'theme_color' => '#faf8f4', 'color_scheme' => 'light',
    'icons' => ['svg' => '/assets/images/icon.svg', 'ico' => '/favicon.ico', 'apple' => '/apple-touch-icon.png'],
    'manifest' => '/manifest.webmanifest', 'markdown' => true, 'llms' => ['nl' => '/llms.txt', 'en' => '/en/llms.txt'],
    'feeds' => ['nl' => ['href' => '/feed.xml', 'title' => 'Voorbeeld']],
    'image' => ['url' => 'https://example.test/assets/images/share.png', 'alt' => 'Voorbeeld', 'width' => 1200, 'height' => 630],
    'organization' => ['@type' => 'ProfessionalService', 'name' => 'Voorbeeld', 'sameAs' => ['https://github.com/voorbeeld']],
    'pages' => ['/' => ['name' => 'Home'], '/blog' => ['name' => 'Blog'], '/blog/eerste' => ['name' => 'Eerste']],
    'page_types' => ['/blog' => 'CollectionPage'],
];
$bare = "<!doctype html>\n<html>\n<head>\n  <title>Eerste bericht | Voorbeeld</title>\n  <meta name=\"description\" content=\"Over het eerste bericht.\">\n</head>\n<body><h1>Eerste bericht</h1><p>Tekst &amp; meer.</p></body>\n</html>\n";
$out = HeadCompletion::complete($bare, $profile, ['status' => 200, 'path' => '/blog/eerste', 'page' => ['title' => 'Eerste bericht', 'published' => '2026-12-01', 'slug' => 'blog/eerste'], 'root' => '']);
check(str_contains($out, '<html lang="nl" dir="ltr">'), 'lang and dir come from the site language when the page has none');
check(str_contains($out, '<meta charset="utf-8">') && str_contains($out, 'name="viewport"'), 'charset and viewport are added when missing');
check(str_contains($out, '<link rel="canonical" href="https://example.test/blog/eerste">'), 'a self-referencing absolute canonical');
check(str_contains($out, 'property="og:title" content="Eerste bericht | Voorbeeld"') && str_contains($out, 'property="og:type" content="article"'), 'Open Graph title and type (a dated post is an article)');
check(str_contains($out, 'property="og:locale" content="nl_NL"') && str_contains($out, 'property="og:site_name" content="Voorbeeld"'), 'og:locale and og:site_name');
check(str_contains($out, 'property="og:image" content="https://example.test/assets/images/share.png"') && str_contains($out, 'og:image:width" content="1200"'), 'the share image of the site, with its size');
check(str_contains($out, 'name="twitter:card" content="summary_large_image"'), 'X card');
check(str_contains($out, 'name="theme-color" content="#faf8f4"') && str_contains($out, 'name="color-scheme" content="light"'), 'theme-color and color-scheme');
check(str_contains($out, 'rel="icon" href="/favicon.ico"') && str_contains($out, 'rel="apple-touch-icon"') && str_contains($out, 'rel="manifest"'), 'icons and manifest');
check(str_contains($out, '<link rel="alternate" type="text/markdown" href="/blog/eerste.md"'), 'the Markdown alternate of the page');
check(str_contains($out, '<link rel="describedby" href="/llms.txt">') && str_contains($out, 'type="application/rss+xml" href="/feed.xml"'), 'llms.txt (describedby) and the feed');
check(str_contains($out, '<p>Tekst &amp; meer.</p>') && str_contains($out, '<h1>Eerste bericht</h1>'), 'the visible content is untouched');
preg_match_all('~<script type="application/ld\+json">(.*?)</script>~s', $out, $ld);
check(count($ld[1]) === 1, 'exactly one JSON-LD block');
$graph = json_decode($ld[1][0], true)['@graph'];
$byType = [];
foreach ($graph as $node) foreach ((array) $node['@type'] as $t) $byType[$t] = $node;
check(isset($byType['WebSite'], $byType['ProfessionalService'], $byType['WebPage'], $byType['BreadcrumbList'], $byType['BlogPosting']), 'WebSite, the organisation of the site, WebPage, BreadcrumbList and BlogPosting');
check($byType['ProfessionalService']['@id'] === 'https://example.test/#organization' && $byType['WebSite']['publisher']['@id'] === 'https://example.test/#organization', 'nodes are linked by @id');
check($byType['BlogPosting']['mainEntityOfPage']['@id'] === $byType['WebPage']['@id'] && $byType['BlogPosting']['datePublished'] === '2026-12-01', 'the post points to its page and has its date');
check(array_column($byType['BreadcrumbList']['itemListElement'], 'name') === ['Voorbeeld', 'Blog', 'Eerste'], 'breadcrumbs from the page names');
check($byType['WebSite']['inLanguage'] === ['nl', 'en'], 'the website names its languages');

// What the page already has stays, and nothing is repeated.
$rich = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<title>Work | Voorbeeld</title>\n"
    . "<link rel=\"canonical\" href=\"https://example.test/en/work\">\n<link rel=\"alternate\" hreflang=\"nl\" href=\"https://example.test/werk\">\n"
    . "<link rel=\"alternate\" hreflang=\"en\" href=\"https://example.test/en/work\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://example.test/werk\">\n"
    . "<meta property=\"og:title\" content=\"Own title\">\n<meta property=\"og:locale\" content=\"en_US\">\n<meta name=\"theme-color\" content=\"#000000\">\n"
    . "<link rel=\"icon\" href=\"/own.svg\" type=\"image/svg+xml\">\n"
    . "<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"ProfessionalService\",\"name\":\"Voorbeeld\",\"telephone\":\"+31 30 000 0000\"}</script>\n"
    . "</head>\n<body><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Q?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A.\"}}]}</script><p>Body</p></body></html>";
$out = HeadCompletion::complete($rich, $profile, ['status' => 200, 'path' => '/en/work', 'page' => [], 'root' => '']);
check(substr_count($out, 'rel="canonical"') === 1 && substr_count($out, 'og:title') === 1 && str_contains($out, 'content="Own title"'), 'own canonical and og:title stay, once');
check(substr_count($out, 'name="theme-color"') === 1 && str_contains($out, 'content="#000000"') && !str_contains($out, 'favicon.ico'), 'own theme-color and icons stay, no extra icon');
check(str_contains($out, 'og:locale:alternate" content="nl_NL"') && !str_contains($out, 'og:locale:alternate" content="en'), 'og:locale:alternate from the hreflang links, without the own language');
check(str_contains($out, '<link rel="describedby" href="/en/llms.txt">'), 'the llms.txt of the page language');
preg_match_all('~<script type="application/ld\+json">(.*?)</script>~s', $out, $ld);
check(count($ld[1]) === 1, 'the page\'s own JSON-LD blocks become one @graph');
$graph = json_decode($ld[1][0], true)['@graph'];
$types = array_merge(...array_map(static fn($n) => (array) $n['@type'], $graph));
check(count(array_keys($types, 'ProfessionalService')) === 1 && !in_array('Organization', $types, true), 'one organisation: the page\'s own, completed from the profile');
$org = array_values(array_filter($graph, static fn($n) => in_array('ProfessionalService', (array) $n['@type'], true)))[0];
check($org['telephone'] === '+31 30 000 0000' && $org['sameAs'] === ['https://github.com/voorbeeld'], 'the organisation keeps its own properties and gets those of the profile');
check(in_array('FAQPage', $types, true) && !in_array('WebPage', $types, true), 'a FAQPage of the page is the page node; no second WebPage');
check(str_contains($out, '<p>Body</p>'), 'body content untouched when a JSON-LD block is moved');
$twoPages = str_replace('<p>Body</p>', '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","@id":"https://example.test/en/work#webpage","name":"Work"}</script><p>Body</p>', $rich);
preg_match('~<script type="application/ld\+json">(.*?)</script>~s', HeadCompletion::complete($twoPages, $profile, ['status' => 200, 'path' => '/en/work', 'page' => [], 'root' => '']), $m);
$pages = array_values(array_filter(json_decode($m[1], true)['@graph'], static fn($n) => str_ends_with((string) ($n['@type'] ?? ''), 'Page')));
check(count($pages) === 1 && $pages[0]['@type'] === 'FAQPage' && $pages[0]['@id'] === 'https://example.test/en/work#webpage' && isset($pages[0]['mainEntity']), 'a WebPage and a FAQPage of the same page become one FAQPage');

$static = HeadCompletion::complete($bare, $profile, ['status' => 200, 'path' => '/over-ons', 'page' => ['og_type' => 'article', 'modified' => '2026-12-05'], 'root' => '']);
check(!str_contains($static, 'BlogPosting') && str_contains($static, '"WebPage"'), 'a page with og:type article but no date of publication is a WebPage, not a post');
$notFound = HeadCompletion::complete($bare, $profile, ['status' => 404, 'path' => '/nope', 'page' => ['noindex' => true], 'root' => '']);
check(!str_contains($notFound, 'canonical') && !str_contains($notFound, 'og:') && !str_contains($notFound, 'ld+json'), 'a 404 gets no canonical, Open Graph or JSON-LD');
check(str_contains($notFound, 'name="robots" content="noindex"') && str_contains($notFound, 'rel="manifest"'), 'a page that asks for noindex says so; icons and manifest stay');
check(HeadCompletion::complete('{"ok":true}', $profile, ['status' => 200, 'path' => '/x']) === '{"ok":true}', 'not HTML: unchanged');
$broken = "<html><head><script type=\"application/ld+json\">{not json</script></head><body></body></html>";
check(str_contains(HeadCompletion::complete($broken, $profile, ['status' => 200, 'path' => '/x', 'page' => []]), '{not json'), 'a JSON-LD block that does not parse stays where it is');
$evil = HeadCompletion::complete($bare, $profile + [], ['status' => 200, 'path' => '/a"><script>alert(1)</script>', 'page' => ['title' => '</script><script>x']]);
check(!str_contains($evil, '<script>alert(1)') && !str_contains($evil, '</script><script>x'), 'paths and page values are escaped in attributes and JSON-LD');

// ── Discovery ──────────────────────────────────────────────────────────────────────────────────────────────────────

$root = sys_get_temp_dir() . '/vs-discovery-' . bin2hex(random_bytes(5));
foreach (['_studio/engine', '_studio/data', '_partials', 'blog', 'en', 'assets/images', 'assets/css', '_root'] as $dir) mkdir($root . '/' . $dir, 0755, true);
copy(dirname(__DIR__) . '/engine/head-prepend.php', $root . '/_studio/engine/head-prepend.php');
file_put_contents($root . '/assets/css/style.css', 'body { color: #111; background: #faf8f4; }');
file_put_contents($root . '/assets/images/icon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#c00"/></svg>');
$files = ['index.php' => 'Home', 'werk.php' => 'Werk', 'blog.php' => 'Blog', 'blog/eerste.php' => 'Eerste', 'verborgen.php' => 'Verborgen',
    'oud.php' => 'Oud', 'kopie.php' => 'Kopie', 'en/index.php' => 'Home', 'en/work.php' => 'Work', '404.php' => 'Niet gevonden', 'submit.php' => ''];
foreach ($files as $file => $title) file_put_contents($root . '/' . $file, "<?php \$page = ['title' => '" . $title . "'];");
touch($root . '/blog/eerste.php', strtotime('2026-12-05 10:00:00'));
touch($root . '/blog.php', strtotime('2026-11-01 10:00:00'));
$page = static function (string $lang, string $title, string $head = '', string $ld = ''): string {
    return "<!doctype html><html lang=\"$lang\"><head><title>$title</title><meta name=\"description\" content=\"About $title.\">$head"
        . ($ld !== '' ? "<script type=\"application/ld+json\">$ld</script>" : '') . "</head><body><main><h1>$title</h1><p>Text of $title.</p></main></body></html>";
};
$hreflang = static fn(string $nl, string $en) => "<link rel=\"alternate\" hreflang=\"nl\" href=\"https://example.test$nl\"><link rel=\"alternate\" hreflang=\"en\" href=\"https://example.test$en\"><link rel=\"alternate\" hreflang=\"x-default\" href=\"https://example.test$nl\">";
$site = [
    '/' => [200, $page('nl', 'Voorbeeld', $hreflang('/', '/en/') . '<meta property="og:image" content="/assets/images/share.png"><link rel="icon" href="/assets/images/icon.svg" type="image/svg+xml">', '{"@context":"https://schema.org","@type":"Organization","name":"Voorbeeld","url":"https://example.test/"}')],
    '/werk' => [200, $page('nl', 'Werk', $hreflang('/werk', '/en/work'))],
    '/blog' => [200, $page('nl', 'Blog')],
    '/blog/eerste' => [200, $page('nl', 'Eerste', '', '{"@context":"https://schema.org","@type":"BlogPosting","headline":"Eerste","datePublished":"2026-12-05T10:00:00+01:00"}')],
    '/verborgen' => [200, $page('nl', 'Verborgen', '<meta name="robots" content="noindex">')],
    '/oud' => [301, ''],
    '/kopie' => [200, $page('nl', 'Kopie', '<link rel="canonical" href="https://example.test/werk">')],
    '/en/' => [200, $page('en', 'Example', $hreflang('/', '/en/'))],
    '/en/work' => [200, $page('en', 'Work', $hreflang('/werk', '/en/work'))],
];
foreach (['zh-hans' => 'Simplified', 'zh-hant' => 'Traditional'] as $code => $title) {
    mkdir("$root/$code");
    file_put_contents("$root/$code/index.php", '<?php');
    file_put_contents("$root/$code/post.php", '<?php');
    $site["/$code/"] = [200, $page($code, $title)];
    $site["/$code/post"] = [200, $page('zh', $title, '', '{"@type":"BlogPosting","datePublished":"2026-12-05"}')];
}
$requested = [];
$fetch = static function (array $requests) use ($site, &$requested): array {
    $out = [];
    foreach ($requests as $request) {
        $requested[] = $request;
        $path = substr($request['url'], strlen('https://example.test'));
        [$status, $body] = $site[$path] ?? [404, 'not found'];
        $out[$request['url']] = ['status' => $status, 'headers' => ['content-type' => 'text/html; charset=UTF-8'], 'body' => $body];
    }
    return $out;
};
$settings = ['site_url' => 'https://example.test', 'site_name' => 'Voorbeeld', 'site_language' => 'nl', 'security_contact' => 'mailto:jur@example.test', 'indexnow_key' => str_repeat('a1', 16)];
try {
    $result = (new Discovery($root, $settings, $fetch, strtotime('2026-12-10 12:00:00 UTC')))->run();
    check(!in_array('/404', array_map(static fn($r) => substr($r['url'], 20), $requested), true) && !array_filter($requested, static fn($r) => str_contains($r['url'], 'submit')), 'the 404 page and submit.php are not requested as pages');
    $sitemap = (string) file_get_contents($root . '/sitemap.xml');
    $xml = simplexml_load_string($sitemap);
    check($xml !== false, 'sitemap.xml is well-formed XML');
    $locs = array_map('strval', $xml->xpath('//*[local-name()="loc"]'));
    check($locs === ['https://example.test/', 'https://example.test/blog', 'https://example.test/blog/eerste', 'https://example.test/en/', 'https://example.test/en/work', 'https://example.test/werk',
        'https://example.test/zh-hans/', 'https://example.test/zh-hans/post', 'https://example.test/zh-hant/', 'https://example.test/zh-hant/post'], 'only indexable, canonical pages with status 200, the homepage first');
    check(!str_contains($sitemap, 'verborgen') && !str_contains($sitemap, '/oud') && !str_contains($sitemap, 'kopie') && !str_contains($sitemap, '.md'), 'no noindex page, redirect, page with another canonical or .md');
    check(str_contains($sitemap, '<xhtml:link rel="alternate" hreflang="en" href="https://example.test/en/work"/>') && str_contains($sitemap, 'hreflang="x-default" href="https://example.test/werk"'), 'hreflang with every language version and x-default');
    check(!str_contains($sitemap, '<priority>') && preg_match('~<loc>https://example.test/blog</loc>\s*<lastmod>2026-12-05T~', $sitemap) === 1, 'no priority; a listing page dates from its newest page below it');
    $robots = (string) file_get_contents($root . '/robots.txt');
    check(str_contains($robots, "User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes") && str_contains($robots, 'Sitemap: https://example.test/sitemap.xml'), 'robots.txt: content signals and the absolute sitemap');
    check(substr_count($robots, 'User-agent:') === 2 && str_contains($robots, "User-agent: __usage_ai-training\nAllow: /"), 'robots.txt: no list of bot names, the training preference token');
    $llms = (string) file_get_contents($root . '/llms.txt');
    check(str_starts_with($llms, "# Voorbeeld\n\n> About Voorbeeld.") && str_contains($llms, '- [Werk](https://example.test/werk.md): About Werk.'), 'llms.txt: H1, summary and Markdown links with descriptions');
    check(str_contains($llms, '## Blog') && str_contains($llms, '[Eerste](https://example.test/blog/eerste.md)') && !str_contains($llms, 'verborgen'), 'llms.txt: a section per folder, no noindex page');
    check(str_contains($llms, '- [English](https://example.test/en/llms.txt)') && is_file($root . '/en/llms.txt') && str_contains((string) file_get_contents($root . '/en/llms.txt'), '[Work](https://example.test/en/work.md)'), 'llms.txt per language');
    check(str_contains((string) file_get_contents($root . '/llms-full.txt'), 'Text of Werk.'), 'llms-full.txt has the content as Markdown');
    $feed = simplexml_load_string((string) file_get_contents($root . '/feed.xml'));
    check($feed !== false && (string) $feed->channel->item[0]->link === 'https://example.test/blog/eerste' && !is_file($root . '/en/feed.xml'), 'feed.xml with the posts; no feed for a language without posts');
    $security = (string) file_get_contents($root . '/.well-known/security.txt');
    check(str_contains($security, 'Contact: mailto:jur@example.test') && str_contains($security, 'Expires: 2027-06-08T12:00:00Z') && str_contains($security, 'Canonical: https://example.test/.well-known/security.txt'), 'security.txt: contact, Expires half a year ahead, canonical');
    $manifest = json_decode((string) file_get_contents($root . '/manifest.webmanifest'), true);
    check($manifest['name'] === 'Voorbeeld' && $manifest['lang'] === 'nl' && $manifest['background_color'] === '#faf8f4' && $manifest['icons'][0]['src'] === '/assets/images/icon.svg', 'manifest: name, language, background colour from the CSS, icons');
    if (is_executable('/usr/bin/rsvg-convert')) {
        check(is_file($root . '/favicon.ico') && substr((string) file_get_contents($root . '/favicon.ico'), 0, 4) === "\0\0\1\0", 'favicon.ico made from the SVG icon');
        $apple = getimagesize($root . '/apple-touch-icon.png');
        check($apple[0] === 180 && $apple[1] === 180 && getimagesize($root . '/assets/images/icons/icon-512.png')[0] === 512, 'apple-touch-icon 180 and the 512 icon');
    }
    check(file_get_contents($root . '/' . str_repeat('a1', 16) . '.txt') === str_repeat('a1', 16), 'the IndexNow key file');
    check(str_contains((string) file_get_contents($root . '/.user.ini'), 'auto_prepend_file = "' . realpath($root) . '/_studio/engine/head-prepend.php"'), '.user.ini prepends the head completion with an absolute path');
    $profile = json_decode((string) file_get_contents($root . '/_studio/data/head-profile.json'), true);
    foreach (['zh-hans', 'zh-hant'] as $code) {
        check(is_file("$root/$code/llms.txt") && is_file("$root/$code/llms-full.txt"), "$code has both discovery files");
        $link = "https://example.test/$code/post.md";
        check(str_contains(file_get_contents("$root/$code/llms.txt"), $link) && !str_contains($llms, $link), "$code links stay out of the main index");
        $head = HeadCompletion::complete($site["/$code/post"][1], $profile, ['status' => 200, 'path' => "/$code/post"]);
        check(str_contains($head, 'rel="describedby" href="/' . $code . '/llms.txt"')
            && str_contains($head, 'type="application/rss+xml" href="/' . $code . '/feed.xml"'), "$code uses its own index and feed");
    }
    check($profile['languages'] === ['nl', 'en', 'zh-hans', 'zh-hant'] && $profile['organization']['@type'] === 'Organization' && $profile['feeds']['nl']['href'] === '/feed.xml' && $profile['llms']['en'] === '/en/llms.txt', 'the head profile: languages, organisation, feed, llms per language');
    check(($profile['page_types']['/blog'] ?? null) === 'CollectionPage', 'the blog listing is a CollectionPage');
    check(substr(sprintf('%o', fileperms($root . '/_studio/data/head-profile.json')), -3) === '600', 'the profile is private to the site user');

    // A site that stays out of search engines, and a site's own robots.txt.
    $site['/'][1] = str_replace('<title>', '<meta name="robots" content="noindex"><title>', $site['/'][1]);
    file_put_contents($root . '/_root/robots.txt', "User-agent: *\nDisallow: /\n");
    $before = (string) file_get_contents($root . '/robots.txt');
    $fetchNoindex = static function (array $requests) use ($site): array {
        $out = [];
        foreach ($requests as $request) {
            $path = substr($request['url'], strlen('https://example.test'));
            [$status, $body] = $site[$path] ?? [404, ''];
            $out[$request['url']] = ['status' => $status, 'headers' => ['content-type' => 'text/html'], 'body' => $body];
        }
        return $out;
    };
    $result = (new Discovery($root, $settings, $fetchNoindex, strtotime('2026-12-10 12:00:00 UTC')))->run();
    check($result['noindex_site'] === true && file_get_contents($root . '/robots.txt') === $before, 'a site\'s own _root/robots.txt is left to the build');
    check(str_contains(Discovery::robotsFor('https://example.test', true), 'Content-Signal: search=no, ai-input=no, ai-train=no') && str_contains(Discovery::robotsFor('https://example.test', true), "__usage_ai-training\nDisallow: /"), 'a noindex site says no to search and AI use but keeps crawling open');
    check(str_contains((string) file_get_contents($root . '/llms.txt'), 'stays out of search engines'), 'llms.txt of a noindex site says so');

    // A site without a logo or icon gets a monogram, and its icons are made from it.
    unlink($root . '/assets/images/icon.svg');
    foreach (['favicon.ico', 'apple-touch-icon.png'] as $f) @unlink($root . '/' . $f);
    $site['/'][1] = str_replace('<link rel="icon" href="/assets/images/icon.svg" type="image/svg+xml">', '', $site['/'][1]);
    $fetchPlain = static function (array $requests) use ($site): array {
        $out = [];
        foreach ($requests as $request) {
            [$status, $body] = $site[substr($request['url'], strlen('https://example.test'))] ?? [404, ''];
            $out[$request['url']] = ['status' => $status, 'headers' => ['content-type' => 'text/html'], 'body' => $body];
        }
        return $out;
    };
    (new Discovery($root, $settings, $fetchPlain, strtotime('2026-12-10 12:00:00 UTC')))->run();
    $monogram = (string) @file_get_contents($root . '/assets/images/icons/monogram.svg');
    check(str_contains($monogram, '>V</text>') && (!is_executable('/usr/bin/rsvg-convert') || is_file($root . '/favicon.ico')), 'no logo: a monogram icon with the first letter of the site name');
    // The next build keeps it: the favicon.ico made from the monogram is not an icon of the site itself.
    if (is_executable('/usr/bin/rsvg-convert')) {
        $first = file_get_contents($root . '/manifest.webmanifest');
        (new Discovery($root, $settings, $fetchPlain, strtotime('2026-12-11 12:00:00 UTC')))->run();
        $second = (string) file_get_contents($root . '/manifest.webmanifest');
        check($second === $first && (json_decode($second, true)['icons'][0]['src'] ?? '') === '/assets/images/icons/monogram.svg', 'a second build keeps the monogram icons in the manifest');
        // A favicon.ico the site puts in its place is its own: no monogram next to it.
        file_put_contents($root . '/favicon.ico', "\0\0\1\0own");
        (new Discovery($root, $settings, $fetchPlain, strtotime('2026-12-12 12:00:00 UTC')))->run();
        check(file_get_contents($root . '/favicon.ico') === "\0\0\1\0own" && !str_contains((string) file_get_contents($root . '/manifest.webmanifest'), 'monogram'), 'a favicon.ico of the site itself stays and replaces the monogram');
    }

    // The web server does not answer: nothing is overwritten with empty lists.
    $sitemapBefore = (string) file_get_contents($root . '/sitemap.xml');
    $down = static fn(array $requests): array => array_combine(array_column($requests, 'url'), array_fill(0, count($requests), ['status' => 0, 'headers' => [], 'body' => '']));
    $result = (new Discovery($root, $settings, $down, strtotime('2026-12-10 12:00:00 UTC')))->run();
    check(!empty($result['unreachable']) && file_get_contents($root . '/sitemap.xml') === $sitemapBefore && str_contains((string) file_get_contents($root . '/llms.txt'), '[Werk]'), 'an unreachable site keeps its files');
} finally {
    exec('rm -rf ' . escapeshellarg($root));
}
echo "OK {$checks} checks\n";
