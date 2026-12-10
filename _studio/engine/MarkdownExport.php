<?php

declare(strict_types=1);

namespace VoxelSite;

use League\HTMLToMarkdown\Converter\TableConverter;
use League\HTMLToMarkdown\HtmlConverter;

/**
 * Every public page also as Markdown: /werk.md next to /werk, /index.md for the homepage, /en/work.md in a language.
 *
 * The page is never rendered here. _studio/markdown.php asks this server for the HTML address the visitor would get
 * (the same Apache route: languages, redirects, Basic auth, 404 and 410), and only a 200 text/html answer goes into the
 * converter (league/html-to-markdown). So the Markdown never shows more than the public HTML of the page, and visitor
 * input never reaches the converter, only the site's own rendered HTML.
 *
 * The output: YAML front matter (url, title, description, lang, image, date, author, schema from the page's own
 * metadata) and then only the main content (main, [role=main], article or body), without navigation, footer, scripts,
 * forms, cookie banner, captcha, language switcher and hidden elements; links and images absolute.
 *
 * The result is cached by the rendered HTML: any change to a page, partial or data file (also from the Studio, without
 * a build) gives other HTML and so a fresh conversion.
 */
final class MarkdownExport
{
    /** Part of the cache key: raise it when the output of fromHtml() changes. */
    public const VERSION = '1';

    private const MAX_HTML_BYTES = 8 * 1024 * 1024;
    private const MAX_REDIRECTS = 5;
    private const CACHE_DAYS = 14;

    /** First path segments that are never a page. */
    private const NOT_PAGES = ['stats', 'vendor', 'assets', 'i18n', 'actions', 'scripts', 'node_modules', 'docs-src'];

    /** Elements that are never content. */
    private const DROP_TAGS = [
        'script', 'style', 'noscript', 'template', 'form', 'iframe', 'svg', 'math', 'button', 'input', 'select',
        'textarea', 'option', 'label', 'dialog', 'canvas', 'object', 'embed', 'nav', 'footer', 'audio', 'video',
        'source', 'track', 'map', 'link', 'meta', 'head', 'frame', 'frameset', 'portal',
    ];

    /** Landmark roles of the page chrome. */
    private const DROP_ROLES = ['navigation', 'contentinfo', 'banner', 'search', 'dialog', 'alertdialog', 'menu', 'menubar', 'tablist'];

    /** id or class words of the chrome inside the content: cookie banner, captcha, language switcher, skip links. */
    private const CHROME = '/(?:^|[\s_-])(?:cookies?|consent|gdpr|cookiebanner|captcha|frc-captcha|skip-link|skip-nav|skiplink|'
        . 'lang-switch(?:er)?|language-switch(?:er)?|language-picker|langswitch|taalknop|taalkeuze|taalpaneel|talen(?:-knop|-paneel|-rij)?)(?:[\s_-]|$)/i';

    /** A Tailwind class that shows an element from some breakpoint on (hidden md:block is content on a desktop). */
    private const SHOWN_LATER = '/^(?:sm|md|lg|xl|2xl):(?:block|flex|grid|inline|inline-block|inline-flex|inline-grid|table|table-row|table-cell|contents|flow-root|list-item|visible)$/';

    // ═══════════════════════════════════════════
    //  Addresses
    // ═══════════════════════════════════════════

    /**
     * The Markdown address of a page address: '/' → '/index.md', '/en/' → '/en.md', '/werk' → '/werk.md',
     * '/blog/' → '/blog.md'. Query and fragment go. Null when the address is not a page (the Studio, /stats, assets,
     * a .php or .md address, a hidden or underscore segment, traversal).
     */
    public static function markdownPath(string $htmlPath): ?string
    {
        $path = (string) preg_replace('/[?#].*$/s', '', $htmlPath);
        if (!self::isPagePath($path) || preg_match('/\.(?:php\d?|md)$/i', $path)) {
            return null;
        }
        $trimmed = rtrim($path, '/');
        return $trimmed === '' ? '/index.md' : $trimmed . '.md';
    }

    /**
     * The page address of a Markdown address: '/index.md' → '/', '/blog/index.md' → '/blog/', '/werk.md' → '/werk'.
     * Null when it is not a Markdown address of a page.
     */
    public static function htmlPath(string $mdPath): ?string
    {
        $path = (string) preg_replace('/[?#].*$/s', '', $mdPath);
        if (!str_ends_with($path, '.md')) {
            return null;
        }
        $base = substr($path, 0, -3);
        if ($base === '' || str_ends_with($base, '/')) {
            return null;
        }
        if ($base === '/index') {
            $base = '/';
        } elseif (str_ends_with($base, '/index')) {
            $base = substr($base, 0, -5);
        }
        if (!self::isPagePath($base) || preg_match('/\.(?:php\d?|md)$/i', $base)) {
            return null;
        }
        return $base;
    }

    /** A path that may be a page: absolute, no traversal, no backslash or control characters, no hidden or underscore segment. */
    private static function isPagePath(string $path): bool
    {
        if ($path === '' || $path[0] !== '/' || strlen($path) > 2000) {
            return false;
        }
        $decoded = rawurldecode($path);
        if (preg_match('/[\x00-\x1f\x7f\\\\]/', $decoded) || str_contains($decoded, '//')) {
            return false;
        }
        $segments = explode('/', trim($decoded, '/'));
        if ($segments === [''] ) {
            return true;
        }
        foreach ($segments as $segment) {
            if ($segment === '' || $segment === '.' || $segment === '..' || $segment[0] === '.' || $segment[0] === '_') {
                return false;
            }
        }
        return !in_array(strtolower($segments[0]), self::NOT_PAGES, true);
    }

    // ═══════════════════════════════════════════
    //  The HTTP answer
    // ═══════════════════════════════════════════

    /**
     * The answer to a request for X.md: [status, headers, body].
     *
     * @param array<string, mixed> $server $_SERVER of the request
     * @param callable(string $url, array<int, string> $headers): array{status:int, headers:array<string, string>, body:string} $fetch
     *        asks this server for a page (no redirects followed; header names lower case)
     * @return array{0:int, 1:array<string, string>, 2:string}
     */
    public static function respond(array $server, callable $fetch, ?string $cacheDir): array
    {
        $plain = static fn (int $status, string $text): array => [$status, ['Content-Type' => 'text/plain; charset=utf-8', 'X-Robots-Tag' => 'noindex'], $text . "\n"];
        $method = strtoupper((string) ($server['REQUEST_METHOD'] ?? 'GET'));
        if ($method !== 'GET' && $method !== 'HEAD') {
            return [405, ['Allow' => 'GET, HEAD', 'Content-Type' => 'text/plain; charset=utf-8'], "Method Not Allowed\n"];
        }
        // The page fetch of this script never comes back here (its path has no .md); this guards against a loop anyway.
        if (isset($server['HTTP_X_VOXELSITE_MARKDOWN'])) {
            return $plain(404, 'Not Found');
        }
        $uri = (string) ($server['REQUEST_URI'] ?? '');
        $mdPath = (string) preg_replace('/[?#].*$/s', '', $uri);
        $query = str_contains($uri, '?') ? (string) substr($uri, strpos($uri, '?') + 1) : '';
        $query = (string) preg_replace('/#.*$/s', '', $query);
        $htmlPath = self::htmlPath($mdPath);
        $host = strtolower((string) ($server['HTTP_HOST'] ?? ''));
        if ($htmlPath === null) {
            return $plain(404, 'Not Found');
        }
        if (!preg_match('/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{1,5})?$/', $host)) {
            return $plain(400, 'Bad Request');
        }
        $https = !empty($server['HTTPS']) && strtolower((string) $server['HTTPS']) !== 'off';
        $origin = ($https ? 'https' : 'http') . '://' . $host;

        $headers = ['Accept: text/html', 'User-Agent: VoxelSite-Markdown/' . self::VERSION, 'X-VoxelSite-Markdown: 1'];
        foreach (['HTTP_ACCEPT_LANGUAGE' => 'Accept-Language', 'HTTP_AUTHORIZATION' => 'Authorization'] as $key => $name) {
            $value = (string) ($server[$key] ?? '');
            if ($value !== '' && !preg_match('/[\r\n]/', $value)) {
                $headers[] = $name . ': ' . $value;
            }
        }

        $target = $htmlPath . ($query !== '' ? '?' . $query : '');
        for ($hop = 0; ; $hop++) {
            $response = $fetch($origin . $target, $headers);
            $status = (int) $response['status'];
            $got = array_change_key_case($response['headers'], CASE_LOWER);
            if ($status >= 300 && $status < 400 && isset($got['location'])) {
                $location = self::absolute((string) $got['location'], $origin . $target);
                $parts = parse_url($location);
                $sameOrigin = is_array($parts) && isset($parts['scheme'], $parts['host'])
                    && strtolower($parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '')) === $origin;
                if ($sameOrigin) {
                    $newPath = (string) ($parts['path'] ?? '/');
                    $newQuery = isset($parts['query']) ? '?' . $parts['query'] : '';
                    $newMd = self::markdownPath($newPath);
                    // /pricing → /pricing/ is the same page with the same .md: follow it here, up to a few hops.
                    if ($newMd === $mdPath && $hop < self::MAX_REDIRECTS) {
                        $target = $newPath . $newQuery;
                        continue;
                    }
                    if ($newMd !== null && $newMd !== $mdPath) {
                        return [$status, ['Location' => $origin . $newMd . $newQuery, 'Content-Type' => 'text/plain; charset=utf-8', 'X-Robots-Tag' => 'noindex'], "Moved\n"];
                    }
                }
                if ($sameOrigin && $hop >= self::MAX_REDIRECTS) {
                    return $plain(508, 'Loop Detected');
                }
                return [$status, ['Location' => $location, 'Content-Type' => 'text/plain; charset=utf-8', 'X-Robots-Tag' => 'noindex'], "Moved\n"];
            }
            break;
        }

        $type = strtolower((string) ($got['content-type'] ?? ''));
        $copy = static function (array $out) use ($got): array {
            foreach (['cache-control' => 'Cache-Control', 'expires' => 'Expires', 'vary' => 'Vary', 'content-language' => 'Content-Language'] as $key => $name) {
                if (isset($got[$key]) && $got[$key] !== '') {
                    $out[$name] = (string) $got[$key];
                }
            }
            return $out;
        };
        if ($status !== 200) {
            // 401 (Basic auth), 403, 404, 410 and errors: the same answer as the HTML address, page and all.
            $out = ['Content-Type' => $type !== '' ? (string) $got['content-type'] : 'text/plain; charset=utf-8', 'X-Robots-Tag' => 'noindex'];
            if (isset($got['www-authenticate'])) {
                $out['WWW-Authenticate'] = (string) $got['www-authenticate'];
            }
            return [$status, $copy($out), (string) $response['body']];
        }
        if (!str_starts_with($type, 'text/html')) {
            return $plain(404, 'Not Found');
        }

        $pageUrl = $origin . $target;
        $html = (string) $response['body'];
        $markdown = self::cached($cacheDir, $pageUrl, $html);
        $out = [
            'Content-Type' => 'text/markdown; charset=utf-8',
            'X-Robots-Tag' => 'noindex',
            'Link' => '<' . self::headerUrl($pageUrl) . '>; rel="canonical"',
        ];
        return [200, $copy($out), $markdown];
    }

    /** The Markdown of a rendered page, from the cache when this exact HTML was converted before. */
    public static function cached(?string $cacheDir, string $pageUrl, string $html): string
    {
        $key = hash('sha256', self::VERSION . "\0" . $pageUrl . "\0" . $html);
        if ($cacheDir === null || $cacheDir === '') {
            return self::fromHtml($html, $pageUrl);
        }
        $file = $cacheDir . '/' . substr($key, 0, 2) . '/' . $key . '.md';
        if (is_file($file) && !is_link($file)) {
            $hit = @file_get_contents($file);
            if (is_string($hit) && $hit !== '') {
                return $hit;
            }
        }
        $markdown = self::fromHtml($html, $pageUrl);
        $dir = dirname($file);
        if ((is_dir($dir) || @mkdir($dir, 0700, true)) && !is_link($dir) && !is_link($cacheDir)) {
            $tmp = $file . '.' . bin2hex(random_bytes(6)) . '.tmp';
            if (@file_put_contents($tmp, $markdown, LOCK_EX) !== false) {
                @rename($tmp, $file);
            } else {
                @unlink($tmp);
            }
            if (random_int(1, 200) === 1) {
                self::prune($cacheDir);
            }
        }
        return $markdown;
    }

    /** Remove cached conversions older than CACHE_DAYS (the HTML they were made from is long gone). */
    public static function prune(string $cacheDir, ?int $now = null): void
    {
        $limit = ($now ?? time()) - self::CACHE_DAYS * 86400;
        foreach (glob($cacheDir . '/[0-9a-f][0-9a-f]/*.md') ?: [] as $file) {
            if (!is_link($file) && (int) @filemtime($file) < $limit) {
                @unlink($file);
            }
        }
    }

    // ═══════════════════════════════════════════
    //  Conversion
    // ═══════════════════════════════════════════

    /** Front matter plus the Markdown of the main content of a rendered page at $pageUrl. */
    public static function fromHtml(string $html, string $pageUrl): string
    {
        [$doc, $xpath] = self::load($html);
        $base = self::baseUrl($xpath, $pageUrl);
        $meta = self::metadata($xpath, $pageUrl, $base);
        $body = self::convertMain($doc, $xpath, $base);
        return self::frontMatter($meta) . ($body !== '' ? "\n" . $body . "\n" : '');
    }

    /** Only the Markdown of the main content, without front matter. */
    public static function body(string $html, string $pageUrl): string
    {
        [$doc, $xpath] = self::load($html);
        return self::convertMain($doc, $xpath, self::baseUrl($xpath, $pageUrl));
    }

    /** @return array{0:\DOMDocument, 1:\DOMXPath} */
    private static function load(string $html): array
    {
        if (strlen($html) > self::MAX_HTML_BYTES) {
            throw new \RuntimeException('Page too large to convert');
        }
        $doc = new \DOMDocument();
        $previous = libxml_use_internal_errors(true);
        try {
            $ok = $doc->loadHTML('<?xml encoding="UTF-8">' . $html, LIBXML_NONET | LIBXML_COMPACT | LIBXML_NOERROR | LIBXML_NOWARNING);
        } finally {
            libxml_clear_errors();
            libxml_use_internal_errors($previous);
        }
        if (!$ok) {
            throw new \RuntimeException('The page could not be parsed');
        }
        return [$doc, new \DOMXPath($doc)];
    }

    private static function baseUrl(\DOMXPath $xpath, string $pageUrl): string
    {
        $href = self::attr($xpath, '//head/base[@href][1]', 'href');
        return $href !== '' ? self::absolute($href, $pageUrl) : $pageUrl;
    }

    /** @return array<string, mixed> */
    private static function metadata(\DOMXPath $xpath, string $pageUrl, string $base): array
    {
        $meta = static fn (string $attr, string $name): string => self::attr($xpath, "//meta[translate(@{$attr}, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='{$name}'][1]", 'content');
        $title = trim((string) preg_replace('/\s+/u', ' ', self::text($xpath, '//title[1]')));
        $schemas = [];
        foreach ($xpath->query('//script[@type="application/ld+json"]') ?: [] as $script) {
            $data = json_decode(trim((string) $script->textContent), true, 64);
            if (is_array($data)) {
                $schemas[] = $data;
            }
        }
        $date = $meta('property', 'article:published_time') ?: (string) (self::findInSchema($schemas, 'datePublished') ?? '');
        $updated = $meta('property', 'article:modified_time') ?: (string) (self::findInSchema($schemas, 'dateModified') ?? '');
        $author = $meta('name', 'author');
        $schemaAuthor = self::findInSchema($schemas, 'author');
        $image = $meta('property', 'og:image') ?: $meta('name', 'twitter:image');

        $out = ['url' => $pageUrl];
        $out['title'] = $title !== '' ? $title : $meta('property', 'og:title');
        $out['description'] = $meta('name', 'description') ?: $meta('property', 'og:description');
        $out['lang'] = self::attr($xpath, '/html[1]', 'lang');
        $out['type'] = $meta('property', 'og:type');
        $out['site_name'] = $meta('property', 'og:site_name');
        $out['image'] = $image !== '' ? self::absolute($image, $base) : '';
        $out['date'] = is_string($date) ? $date : '';
        $out['updated'] = is_string($updated) ? $updated : '';
        if ($schemaAuthor !== null) {
            $out['author'] = self::author($schemaAuthor);
        } elseif ($author !== '') {
            $out['author'] = ['name' => $author];
        }
        if ($schemas !== []) {
            $out['schema'] = count($schemas) === 1 ? $schemas[0] : $schemas;
        }
        return array_filter($out, static fn ($v): bool => $v !== '' && $v !== [] && $v !== null);
    }

    /** The first value of $key anywhere in the JSON-LD (an article in a @graph). */
    private static function findInSchema(array $node, string $key, int $depth = 0): mixed
    {
        if ($depth > 12) {
            return null;
        }
        if (array_key_exists($key, $node) && $node[$key] !== null && $node[$key] !== '' && $node[$key] !== []) {
            return $node[$key];
        }
        foreach ($node as $value) {
            if (is_array($value)) {
                $found = self::findInSchema($value, $key, $depth + 1);
                if ($found !== null) {
                    return $found;
                }
            }
        }
        return null;
    }

    /** A schema.org author as {name, url}, or a list of them. */
    private static function author(mixed $author): mixed
    {
        if (is_string($author)) {
            return ['name' => $author];
        }
        if (!is_array($author)) {
            return null;
        }
        if (array_is_list($author)) {
            $list = array_values(array_filter(array_map([self::class, 'author'], $author)));
            return count($list) === 1 ? $list[0] : $list;
        }
        $one = array_filter([
            'name' => is_string($author['name'] ?? null) ? $author['name'] : '',
            'url' => is_string($author['url'] ?? null) ? $author['url'] : '',
        ], static fn ($v): bool => $v !== '');
        return $one !== [] ? $one : null;
    }

    private static function convertMain(\DOMDocument $doc, \DOMXPath $xpath, string $base): string
    {
        $main = null;
        foreach (['//main[1]', '//*[@role="main"][1]', '//article[1]', '//body[1]'] as $query) {
            $found = $xpath->query($query);
            if ($found !== false && $found->length > 0) {
                $main = $found->item(0);
                break;
            }
        }
        if (!$main instanceof \DOMElement) {
            return '';
        }
        $isBody = strtolower($main->nodeName) === 'body';

        $drop = [];
        foreach ($xpath->query('.//*', $main) ?: [] as $el) {
            if ($el instanceof \DOMElement && self::isChrome($el, $isBody)) {
                $drop[] = $el;
            }
        }
        foreach ($xpath->query('.//comment()', $main) ?: [] as $comment) {
            $drop[] = $comment;
        }
        foreach ($drop as $node) {
            $node->parentNode?->removeChild($node);
        }

        foreach ($xpath->query('.//img', $main) ?: [] as $img) {
            if (!$img instanceof \DOMElement) {
                continue;
            }
            $src = trim($img->getAttribute('src'));
            if ($src === '' || str_starts_with(strtolower($src), 'data:')) {
                $src = trim($img->getAttribute('data-src'));
            }
            $decorative = $img->hasAttribute('alt') && trim($img->getAttribute('alt')) === '';
            if ($src === '' || str_starts_with(strtolower($src), 'data:') || $decorative) {
                $img->parentNode?->removeChild($img);
                continue;
            }
            foreach (iterator_to_array($img->attributes) as $attribute) {
                if (!in_array($attribute->nodeName, ['alt', 'title'], true)) {
                    $img->removeAttribute($attribute->nodeName);
                }
            }
            $img->setAttribute('src', self::absolute($src, $base));
        }
        foreach ($xpath->query('.//a', $main) ?: [] as $a) {
            if (!$a instanceof \DOMElement) {
                continue;
            }
            $href = trim($a->getAttribute('href'));
            if ($href === '' || preg_match('/^\s*(?:javascript|vbscript|data):/i', $href)) {
                $a->removeAttribute('href');
            } else {
                $a->setAttribute('href', self::absolute($href, $base));
            }
            if (trim($a->textContent) === '' && $xpath->query('.//img', $a)->length === 0) {
                $a->parentNode?->removeChild($a);
            }
        }

        $converter = new HtmlConverter([
            'header_style' => 'atx',
            'strip_tags' => true,
            'strip_placeholder_links' => true,
            'use_autolinks' => false,
            'suppress_errors' => true,
            'remove_nodes' => implode(' ', self::DROP_TAGS),
        ]);
        $converter->getEnvironment()->addConverter(new TableConverter());

        $inner = '';
        foreach (iterator_to_array($main->childNodes) as $child) {
            $inner .= $doc->saveHTML($child);
        }
        $markdown = $converter->convert('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>' . $inner . '</body></html>');
        $markdown = (string) preg_replace("/[ \t]+\n/", "\n", $markdown);
        $markdown = (string) preg_replace("/\n{3,}/", "\n\n", $markdown);
        return trim($markdown);
    }

    /** Navigation, footer, scripts, forms, hidden elements, cookie banner, captcha and language switcher. */
    private static function isChrome(\DOMElement $el, bool $insideBody): bool
    {
        $tag = strtolower($el->nodeName);
        if (in_array($tag, self::DROP_TAGS, true)) {
            return true;
        }
        if ($insideBody && $tag === 'header' && strtolower((string) $el->parentNode?->nodeName) === 'body') {
            return true;
        }
        if (in_array(strtolower(trim($el->getAttribute('role'))), self::DROP_ROLES, true)) {
            return true;
        }
        if ($el->hasAttribute('hidden') || strtolower(trim($el->getAttribute('aria-hidden'))) === 'true' || $el->hasAttribute('inert')) {
            return true;
        }
        if (preg_match('/(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)/i', $el->getAttribute('style'))) {
            return true;
        }
        $classes = preg_split('/\s+/', trim($el->getAttribute('class'))) ?: [];
        if (array_intersect($classes, ['hidden', 'invisible', 'd-none'])) {
            $shownLater = false;
            foreach ($classes as $class) {
                if (preg_match(self::SHOWN_LATER, $class) || preg_match('/^d-(?:sm|md|lg|xl|xxl)-(?!none)/', $class)) {
                    $shownLater = true;
                    break;
                }
            }
            if (!$shownLater) {
                return true;
            }
        }
        $words = $el->getAttribute('id') . ' ' . $el->getAttribute('class');
        return trim($words) !== '' && (bool) preg_match(self::CHROME, $words);
    }

    // ═══════════════════════════════════════════
    //  Front matter
    // ═══════════════════════════════════════════

    /** YAML front matter; every string is a double-quoted scalar (JSON string syntax, which YAML reads as is). */
    public static function frontMatter(array $data): string
    {
        return "---\n" . self::yamlMap($data, 0) . "---\n";
    }

    private static function yamlMap(array $map, int $indent): string
    {
        $out = '';
        $pad = str_repeat('  ', $indent);
        foreach ($map as $key => $value) {
            $out .= $pad . self::yamlKey((string) $key) . ':' . self::yamlValue($value, $indent);
        }
        return $out;
    }

    private static function yamlValue(mixed $value, int $indent): string
    {
        if (is_array($value)) {
            if ($value === []) {
                return ' []' . "\n";
            }
            if (array_is_list($value)) {
                $out = "\n";
                $pad = str_repeat('  ', $indent + 1);
                foreach ($value as $item) {
                    if (is_array($item) && $item !== [] && !array_is_list($item)) {
                        $lines = self::yamlMap($item, $indent + 2);
                        $out .= $pad . '- ' . ltrim($lines);
                    } else {
                        $out .= $pad . '-' . self::yamlValue($item, $indent + 1);
                    }
                }
                return $out;
            }
            return "\n" . self::yamlMap($value, $indent + 1);
        }
        return ' ' . self::yamlScalar($value) . "\n";
    }

    private static function yamlKey(string $key): string
    {
        return preg_match('/^[A-Za-z_][A-Za-z0-9_]*$/', $key) ? $key : self::yamlScalar($key);
    }

    private static function yamlScalar(mixed $value): string
    {
        if ($value === null) {
            return 'null';
        }
        if (is_bool($value)) {
            return $value ? 'true' : 'false';
        }
        if (is_int($value)) {
            return (string) $value;
        }
        if (is_float($value)) {
            return is_finite($value) ? (string) json_encode($value) : '"' . (is_nan($value) ? 'NaN' : 'Infinity') . '"';
        }
        return (string) json_encode((string) $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    }

    // ═══════════════════════════════════════════
    //  Helpers
    // ═══════════════════════════════════════════

    private static function attr(\DOMXPath $xpath, string $query, string $name): string
    {
        $found = $xpath->query($query);
        $node = $found !== false ? $found->item(0) : null;
        return $node instanceof \DOMElement ? trim($node->getAttribute($name)) : '';
    }

    private static function text(\DOMXPath $xpath, string $query): string
    {
        $found = $xpath->query($query);
        $node = $found !== false ? $found->item(0) : null;
        return $node !== null ? (string) $node->textContent : '';
    }

    /** A URL for an HTTP header: no CR/LF, and < > percent-encoded. */
    private static function headerUrl(string $url): string
    {
        return str_replace(['<', '>', "\r", "\n"], ['%3C', '%3E', '', ''], $url);
    }

    /** $ref resolved against the absolute URL $base (RFC 3986, enough for links and images in a page). */
    public static function absolute(string $ref, string $base): string
    {
        $ref = trim($ref);
        if ($ref === '') {
            return $base;
        }
        if (preg_match('/^[a-z][a-z0-9+.-]*:/i', $ref)) {
            return $ref;
        }
        $b = parse_url($base);
        if (!is_array($b) || !isset($b['scheme'], $b['host'])) {
            return $ref;
        }
        $origin = $b['scheme'] . '://' . $b['host'] . (isset($b['port']) ? ':' . $b['port'] : '');
        if (str_starts_with($ref, '//')) {
            return $b['scheme'] . ':' . $ref;
        }
        $basePath = $b['path'] ?? '/';
        if ($ref[0] === '#') {
            return $origin . $basePath . (isset($b['query']) ? '?' . $b['query'] : '') . $ref;
        }
        if ($ref[0] === '?') {
            return $origin . $basePath . $ref;
        }
        $suffix = '';
        if (preg_match('/^([^?#]*)(.*)$/s', $ref, $m)) {
            [$refPath, $suffix] = [$m[1], $m[2]];
        } else {
            $refPath = $ref;
        }
        $path = $refPath !== '' && $refPath[0] === '/' ? $refPath : substr($basePath, 0, (int) strrpos($basePath, '/') + 1) . $refPath;
        $out = [];
        foreach (explode('/', $path) as $i => $segment) {
            if ($segment === '..') {
                if (count($out) > 1) {
                    array_pop($out);
                }
            } elseif ($segment !== '.') {
                $out[] = $segment;
            }
        }
        $resolved = implode('/', $out);
        if (preg_match('#/\.\.?$#', $path)) {
            $resolved .= '/';
        }
        return $origin . ($resolved !== '' && $resolved[0] === '/' ? $resolved : '/' . $resolved) . $suffix;
    }

    // ═══════════════════════════════════════════
    //  Fetching the page from this server
    // ═══════════════════════════════════════════

    /**
     * Ask this server (127.0.0.1, with the site's own host name and certificate) for a page; redirects are not
     * followed. Falls back to the normal address when nothing listens on 127.0.0.1 (another install).
     *
     * @param array<int, string> $headers
     * @return array{status:int, headers:array<string, string>, body:string}
     */
    public static function fetchLocal(string $url, array $headers): array
    {
        $parts = parse_url($url);
        if (!is_array($parts) || !isset($parts['scheme'], $parts['host'])) {
            throw new \RuntimeException('Bad page URL');
        }
        $port = (int) ($parts['port'] ?? ($parts['scheme'] === 'https' ? 443 : 80));
        $attempts = [["{$parts['host']}:{$port}:127.0.0.1"], []];
        $last = '';
        foreach ($attempts as $resolve) {
            $got = [];
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_FOLLOWLOCATION => false,
                CURLOPT_CONNECTTIMEOUT => 3,
                CURLOPT_TIMEOUT => 25,
                CURLOPT_HTTPHEADER => $headers,
                CURLOPT_ENCODING => '',
                CURLOPT_MAXFILESIZE => self::MAX_HTML_BYTES,
                CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
                CURLOPT_RESOLVE => $resolve,
                CURLOPT_HEADERFUNCTION => static function ($ch, string $line) use (&$got): int {
                    if (preg_match('/^HTTP\//', $line)) {
                        $got = [];
                    } elseif (str_contains($line, ':')) {
                        [$name, $value] = explode(':', $line, 2);
                        $name = strtolower(trim($name));
                        $value = trim($value);
                        $got[$name] = isset($got[$name]) && in_array($name, ['vary', 'cache-control', 'www-authenticate'], true)
                            ? $got[$name] . ', ' . $value : $value;
                    }
                    return strlen($line);
                },
            ]);
            $body = curl_exec($ch);
            $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
            $errno = curl_errno($ch);
            $last = curl_error($ch);
            curl_close($ch);
            if ($errno === 0 && is_string($body)) {
                return ['status' => $status, 'headers' => $got, 'body' => $body];
            }
            if ($errno !== CURLE_COULDNT_CONNECT) {
                break;
            }
        }
        throw new \RuntimeException('Page fetch failed: ' . $last);
    }
}
