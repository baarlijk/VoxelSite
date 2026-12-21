<?php
declare(strict_types=1);

namespace VoxelSite;

/**
 * Everything a search engine or AI agent looks for next to the pages of a direct-mode site, made from the site as it is
 * served: after each build every page is requested through the local web server (127.0.0.1, the site's own host name),
 * so the result follows the real pages, their languages, redirects, noindex and canonical links.
 *
 * Writes in the site folder (unless the site has its own version of a file, see each method):
 *   robots.txt                  crawl rules, Content Signals and AI preferences, the sitemap
 *   sitemap.xml                 indexable, canonical pages with status 200, lastmod and hreflang (an index above 45,000)
 *   llms.txt, <lang>/llms.txt   per language, llmstxt.org: the pages as Markdown (.md) links with their descriptions
 *   llms-full.txt, <lang>/...   per language, every indexable page as Markdown (MarkdownExport)
 *   feed.xml, <lang>/feed.xml   RSS 2.0 of the posts (pages with Article/BlogPosting), when there are any
 *   manifest.webmanifest        the web app manifest
 *   favicon.ico, apple-touch-icon.png, assets/images/icons/  icons made from the site's SVG icon when missing
 *   .well-known/security.txt    RFC 9116, contact from the setting security_contact, renewed on every build
 *   <key>.txt                   the IndexNow key; changed URLs go to IndexNow (only from the command line)
 *   .user.ini                   auto_prepend_file for HeadCompletion
 *   _studio/data/head-profile.json   what HeadCompletion needs per request
 */
final class Discovery
{
    public const STATE = '_studio/data/discovery-state.json';
    public const USER_AGENT = 'VoxelSite-Discovery/1.0';
    /** sha256 of the favicon.ico that ships with VoxelSite: a site that still has it has no favicon of its own. */
    private const DEFAULT_FAVICON = '45d1731167f9d2d8420dcd7c16da3f5f275482b68680a94576df93f91fa9a6a8';
    private const SKIP_DIRS = ['vendor', 'assets', 'actions', 'i18n', 'node_modules', 'docs', 'scripts'];
    private const SKIP_FILES = ['404.php', 'submit.php', 'mcp.php', 'LocalValetDriver.php'];
    private const SITEMAP_LIMIT = 45000;
    private const LANGUAGE_NAMES = ['nl' => 'Dutch', 'en' => 'English', 'de' => 'German', 'fr' => 'French', 'es' => 'Spanish',
        'it' => 'Italian', 'pt' => 'Portuguese', 'sv' => 'Swedish', 'da' => 'Danish', 'nb' => 'Norwegian', 'fi' => 'Finnish',
        'el' => 'Greek', 'pl' => 'Polish', 'cs' => 'Czech', 'hu' => 'Hungarian', 'ro' => 'Romanian', 'uk' => 'Ukrainian',
        'tr' => 'Turkish', 'ja' => 'Japanese', 'ko' => 'Korean', 'zh' => 'Chinese',
        'zh-hans' => 'Simplified Chinese', 'zh-hant' => 'Traditional Chinese', 'pt-br' => 'Brazilian Portuguese',
        'ar' => 'Arabic', 'he' => 'Hebrew'];

    private string $root;
    private string $base;
    private string $host;
    /** @var \Closure(list<array{url:string,raw?:bool}>):array<string,array{status:int,headers:array<string,string>,body:string}> */
    private \Closure $fetch;
    private array $written = [];
    private array $notes = [];

    /**
     * $settings: site_url, site_name, site_language, security_contact, indexnow_key (the Studio settings).
     * $fetch replaces the requests to the local web server (tests).
     */
    public function __construct(string $root, private array $settings, ?\Closure $fetch = null, private ?int $now = null,
        private bool $submit = false)
    {
        $real = realpath($root);
        if ($real === false || !is_dir($real)) throw new \RuntimeException('The site folder does not exist.');
        $this->root = $real;
        $this->base = rtrim((string) ($settings['site_url'] ?? ''), '/');
        $this->host = (string) parse_url($this->base, PHP_URL_HOST);
        $this->fetch = $fetch ?? \Closure::fromCallable([$this, 'fetchLocal']);
        $this->now ??= time();
    }

    /** From the Studio settings of this installation. */
    public static function forSite(Database $db, string $root, bool $submit = false): self
    {
        $settings = new Settings($db);
        $values = [];
        foreach (['site_url', 'site_name', 'site_language', 'security_contact', 'indexnow_key'] as $key) {
            $values[$key] = $settings->get($key, '');
        }
        if (!is_string($values['indexnow_key']) || !preg_match('~^[a-f0-9]{32}$~', $values['indexnow_key'])) {
            $values['indexnow_key'] = bin2hex(random_bytes(16));
            $settings->set('indexnow_key', $values['indexnow_key']);
        }
        return new self($root, array_map(static fn($v) => is_string($v) ? $v : '', $values), null, null, $submit);
    }

    public function run(): array
    {
        $started = microtime(true);
        $this->writeUserIni();
        if ($this->base === '' || $this->host === '') {
            return ['written' => $this->written, 'pages' => 0, 'notes' => ['No site address (site_url): only .user.ini.']];
        }
        $state = $this->readJson(self::STATE);

        // 1. The pages, as served.
        $files = $this->pageFiles();
        $requests = [];
        foreach ($files as $path => $file) $requests[] = ['url' => $this->base . $path];
        $responses = ($this->fetch)($requests);
        $pages = [];
        foreach ($files as $path => $file) {
            $response = $responses[$this->base . $path] ?? null;
            if ($response === null) continue;
            $pages[$path] = $this->analyse($path, $file, $response);
        }
        // Without an answer from the homepage (the web server is down or the site is not served here yet) every list would
        // come out empty: leave the files as they are, and the build keeps those of its own generator.
        if (($pages['/']['status'] ?? 0) !== 200 && ($pages['/']['status'] ?? 0) !== 401) {
            $this->notes[] = 'The homepage answered ' . ($pages['/']['status'] ?? 'nothing') . ' at ' . $this->base . '/: files left as they were.';
            return ['written' => $this->written, 'pages' => count($pages), 'indexable' => 0, 'unreachable' => true,
                'notes' => $this->notes, 'seconds' => round(microtime(true) - $started, 2)];
        }
        $main = $this->mainLanguage($pages);
        $homes = $this->languageHomes($pages, $main);
        $raw = ($this->fetch)(array_map(fn($home) => ['url' => $this->base . $home, 'raw' => true], array_values($homes)));
        $rawHomes = [];
        foreach ($homes as $code => $home) {
            $r = $raw[$this->base . $home] ?? null;
            if ($r !== null && $r['status'] === 200) $rawHomes[$code] = $this->rawHead($r['body']);
        }
        $siteNoindex = ($pages['/'] ?? null) !== null && $pages['/']['noindex'];
        $indexable = array_filter($pages, static fn($p) => $p['indexable']);
        $name = $this->siteName($rawHomes[$main] ?? null);

        // 2. Files.
        $hasOwnRobots = is_file($this->root . '/_root/robots.txt');
        if (!$hasOwnRobots) $this->write('robots.txt', $this->robotsTxt($siteNoindex, $name));
        $this->writeSitemaps($indexable);
        $feeds = $this->writeFeeds($pages, $homes, $main, $name, $state);
        $icons = $this->icons($rawHomes[$main] ?? null, $state, $name);
        $manifest = $this->manifest($name, $main, $pages['/'] ?? null, $icons, $state);
        $llms = $this->writeLlms($pages, $homes, $main, $name, $siteNoindex, $state);
        $this->securityTxt(array_keys($homes), $state);
        $key = (string) ($this->settings['indexnow_key'] ?? '');
        if (preg_match('~^[a-f0-9]{32}$~', $key)) $this->writeIfChanged($key . '.txt', $key);

        // 3. The profile for HeadCompletion.
        $profile = $this->profile($pages, $homes, $main, $name, $rawHomes, $icons, $manifest, $feeds, $llms);
        $this->write(HeadCompletion::PROFILE, json_encode($profile, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) . "\n");

        // 4. IndexNow: what changed since the last build (not for a site that stays out of search engines).
        $lastmods = [];
        foreach ($indexable as $page) $lastmods[$page['url']] = $page['lastmod'];
        $submitted = null;
        if ($this->submit && !$siteNoindex && preg_match('~^[a-f0-9]{32}$~', $key)) {
            $previous = is_array($state['lastmod'] ?? null) ? $state['lastmod'] : null;
            $changed = $previous === null ? array_keys($lastmods)
                : array_keys(array_filter($lastmods, static fn($m, $u) => ($previous[$u] ?? null) !== $m, ARRAY_FILTER_USE_BOTH));
            if ($changed !== []) $submitted = $this->indexNow($key, $changed);
        }
        $state['lastmod'] = $lastmods;
        $state['built'] = gmdate('c', $this->now);
        if ($submitted !== null) $state['indexnow'] = $submitted;
        $this->write(self::STATE, json_encode($state, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT) . "\n");

        return ['written' => $this->written, 'pages' => count($pages), 'indexable' => count($indexable),
            'noindex_site' => $siteNoindex, 'languages' => array_keys($homes), 'indexnow' => $submitted,
            'notes' => $this->notes, 'seconds' => round(microtime(true) - $started, 2)];
    }

    // ── Pages ────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** Every page file of the site by its public path ('/', '/werk', '/blog/', '/en/work'). */
    public function pageFiles(): array
    {
        $pages = [];
        $walk = function (string $dir, string $prefix, int $depth) use (&$walk, &$pages): void {
            if ($depth > 10 || count($pages) > 5000) return;
            foreach (scandir($dir) ?: [] as $name) {
                if ($name === '.' || $name === '..' || $name[0] === '.' || $name[0] === '_') continue;
                $absolute = $dir . '/' . $name;
                if (is_link($absolute)) continue;
                if (is_dir($absolute)) {
                    if ($prefix === '' && in_array($name, self::SKIP_DIRS, true)) continue;
                    $walk($absolute, $prefix . $name . '/', $depth + 1);
                    continue;
                }
                if (!str_ends_with($name, '.php') || !is_file($absolute)) continue;
                if ($prefix === '' && in_array($name, self::SKIP_FILES, true)) continue;
                if ($name === '404.php') continue;
                $slug = substr($name, 0, -4);
                $path = $slug === 'index' ? '/' . $prefix : '/' . $prefix . $slug;
                $pages[$path] = $prefix . $name;
            }
        };
        $walk($this->root, '', 0);
        ksort($pages, SORT_STRING);
        return $pages;
    }

    private function analyse(string $path, string $file, array $response): array
    {
        $url = $this->base . $path;
        $html = (string) $response['body'];
        $headers = $response['headers'];
        $type = strtolower((string) ($headers['content-type'] ?? ''));
        $page = ['path' => $path, 'file' => $file, 'url' => $url, 'status' => (int) $response['status'],
            'html' => $response['status'] === 200 && ($type === '' || str_contains($type, 'html')), 'indexable' => false,
            'noindex' => false, 'lang' => '', 'title' => '', 'name' => '', 'description' => '', 'alternates' => [],
            'lastmod' => $this->lastmod($file), 'nodes' => [], 'body' => ''];
        if (!$page['html']) return $page;
        $headEnd = stripos($html, '</head>');
        $tags = HeadCompletion::headTags($headEnd === false ? $html : substr($html, 0, $headEnd));
        $lang = preg_match('~<html\b([^>]*)>~i', $html, $m) ? strtolower((string) (HeadCompletion::attributes($m[1])['lang'] ?? '')) : '';
        $robots = strtolower((string) ($tags['meta']['robots'] ?? '') . ' ' . ($headers['x-robots-tag'] ?? ''));
        $canonical = null;
        foreach ($tags['links'] as $link) {
            if (in_array('canonical', $link['rel'], true) && isset($link['href'])) { $canonical = $this->absolute($link['href'], $url); break; }
        }
        foreach ($tags['links'] as $link) {
            if (in_array('alternate', $link['rel'], true) && isset($link['hreflang'], $link['href'])) {
                $page['alternates'][strtolower($link['hreflang']) === 'x-default' ? 'x-default' : strtolower($link['hreflang'])] = $this->absolute($link['href'], $url);
            }
        }
        [, $nodes] = HeadCompletion::takeJsonLd($html);
        $page['nodes'] = $nodes;
        $page['lang'] = explode('-', $lang)[0];
        $page['noindex'] = str_contains($robots, 'noindex') || str_contains($robots, 'none');
        $page['canonical'] = $canonical;
        $page['indexable'] = !$page['noindex'] && ($canonical === null || $this->sameUrl($canonical, $url));
        $page['title'] = $this->text((string) ($tags['title'] ?? ''));
        $page['description'] = trim((string) ($tags['meta']['description'] ?? ''));
        $page['name'] = $this->sourceTitle($file) ?? $this->text((string) ($tags['meta']['og:title'] ?? '')) ?: $page['title'];
        $page['body'] = $html;
        return $page;
    }

    /** The language of the site: the setting, otherwise the language of the homepage. */
    private function mainLanguage(array $pages): string
    {
        $setting = strtolower(trim((string) ($this->settings['site_language'] ?? '')));
        if (preg_match('~^[a-z]{2,3}$~', $setting)) return $setting;
        return ($pages['/']['lang'] ?? '') !== '' ? $pages['/']['lang'] : 'en';
    }

    /** The homepage of each language: '/' for the main language, '/<code>/' for a language folder with its own pages. */
    private function languageHomes(array $pages, string $main): array
    {
        $homes = [$main => '/'];
        foreach ($pages as $path => $page) {
            if (!preg_match('~^/([a-z]{2,3}(?:-[a-z0-9]{2,8})?)/$~', $path, $m) || !$page['html']) continue;
            // Validate the base language, but keep the folder tag so /zh-hans/ and /zh-hant/ cannot overwrite each other.
            $code = $m[1];
            if ($code !== $main && $page['lang'] === explode('-', $code)[0]) $homes[$code] = $path;
        }
        return $homes;
    }

    private function languageOf(string $path, array $homes, string $main): string
    {
        foreach ($homes as $code => $home) {
            if ($home !== '/' && ($path === rtrim($home, '/') || str_starts_with($path, $home))) return $code;
        }
        return $main;
    }

    // ── robots.txt ───────────────────────────────────────────────────────────────────────────────────────────────────

    /**
     * Short and the same for every crawler: no list of bot names (a named group replaces the * group for that bot, RFC
     * 9309 2.2.1, so a list only adds ways to get it wrong). Search engines, AI search and AI assistants may read every
     * page but the Studio and the form and agent endpoints. How the content may be used goes in three forms that are in
     * use today: Content Signals (Cloudflare, contentsignals.org), the IETF AI preferences (draft-ietf-aipref-attach,
     * Content-Usage) and the training preference token (draft-kelley-aipref-training-preference-signal, which Google and
     * Bing follow from 2027). By default everything is allowed: these sites want to be found and cited. A site that
     * stays out of search engines (noindex on the homepage) says no to all of it but keeps crawling open, so crawlers
     * can see the noindex.
     */
    public function robotsTxt(bool $noindex, string $name = ''): string
    {
        return self::robotsFor($this->base, $noindex, $name);
    }

    public static function robotsFor(string $base, bool $noindex = false, string $name = ''): string
    {
        $base = rtrim($base, '/');
        $yes = $noindex ? 'no' : 'yes';
        $y = $noindex ? 'n' : 'y';
        $lines = [
            '# robots.txt for ' . ($name !== '' ? $name . ($base !== '' ? ' (' . $base . '/)' : '') : ($base !== '' ? $base . '/' : 'this site')),
            '# Made by VoxelSite on every build; a site\'s own version goes in _root/robots.txt.',
            '#',
            $noindex
                ? '# This site stays out of search engines (noindex) and does not want its content used for AI answers or training.'
                : '# Search engines, AI search and AI assistants are welcome on every page. Content may be indexed for search,',
            $noindex
                ? '# Crawling stays open so crawlers can see the noindex.'
                : '# used as input for AI answers (ai-input) and used to train AI models (ai-train). https://contentsignals.org',
            '',
            'User-agent: *',
            'Content-Signal: search=' . $yes . ', ai-input=' . $yes . ', ai-train=' . $yes,
            'Content-Usage: train-ai=' . $y,
            'Allow: /',
            'Disallow: /_studio/',
            'Disallow: /submit.php',
            'Disallow: /*/submit.php',
            'Disallow: /mcp.php',
            '',
            '# AI training preference (draft-kelley-aipref-training-preference-signal).',
            'User-agent: __usage_ai-training',
            $noindex ? 'Disallow: /' : 'Allow: /',
            '',
        ];
        if ($base !== '') $lines[] = 'Sitemap: ' . $base . '/sitemap.xml';
        return implode("\n", $lines) . "\n";
    }

    // ── sitemap.xml ──────────────────────────────────────────────────────────────────────────────────────────────────

    /** Only what search engines should index: status 200, HTML, no noindex, canonical to itself. */
    private function writeSitemaps(array $indexable): void
    {
        uasort($indexable, static fn($a, $b) => [$a['path'] !== '/', $a['path']] <=> [$b['path'] !== '/', $b['path']]);
        $urls = array_values($indexable);
        $known = array_flip(array_map(static fn($p) => $p['url'], $urls));
        $entries = [];
        foreach ($urls as $page) {
            $entry = "  <url>\n    <loc>" . $this->x($page['url']) . "</loc>\n    <lastmod>" . $page['lastmod'] . "</lastmod>\n";
            // hreflang: every language version the page names that is itself in the sitemap, the page itself included.
            $alternates = array_filter($page['alternates'], static fn($u) => isset($known[$u]));
            if (count($alternates) > 1 && in_array($page['url'], $alternates, true)) {
                foreach ($alternates as $code => $href) {
                    $entry .= '    <xhtml:link rel="alternate" hreflang="' . $this->x($code) . '" href="' . $this->x($href) . "\"/>\n";
                }
            }
            $entries[] = $entry . "  </url>\n";
        }
        $head = '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
            . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";
        $old = glob($this->root . '/sitemap-*.xml') ?: [];
        if (count($entries) <= self::SITEMAP_LIMIT) {
            $this->write('sitemap.xml', $head . implode('', $entries) . "</urlset>\n");
            foreach ($old as $file) if (preg_match('~/sitemap-\d+\.xml$~', $file)) @unlink($file);
            return;
        }
        $index = '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        $keep = [];
        foreach (array_chunk($entries, self::SITEMAP_LIMIT) as $i => $chunk) {
            $name = 'sitemap-' . ($i + 1) . '.xml';
            $keep[] = $this->root . '/' . $name;
            $this->write($name, $head . implode('', $chunk) . "</urlset>\n");
            $index .= '  <sitemap><loc>' . $this->x($this->base . '/' . $name) . '</loc><lastmod>' . gmdate('Y-m-d', $this->now) . "</lastmod></sitemap>\n";
        }
        $this->write('sitemap.xml', $index . "</sitemapindex>\n");
        foreach ($old as $file) if (!in_array($file, $keep, true) && preg_match('~/sitemap-\d+\.xml$~', $file)) @unlink($file);
    }

    /** When the page last changed: its file, and for a page with a folder of pages below it the newest of those. */
    private function lastmod(string $file): string
    {
        $time = (int) @filemtime($this->root . '/' . $file);
        $folder = str_ends_with($file, '/index.php') ? dirname($this->root . '/' . $file)
            : ($file !== 'index.php' ? $this->root . '/' . substr($file, 0, -4) : null);
        if ($folder !== null && is_dir($folder) && !is_link($folder)) {
            $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($folder, \FilesystemIterator::SKIP_DOTS));
            $n = 0;
            foreach ($iterator as $entry) {
                if (++$n > 2000) break;
                if ($entry->isFile() && str_ends_with($entry->getFilename(), '.php')) $time = max($time, (int) $entry->getMTime());
            }
        }
        return date('c', $time > 0 ? $time : $this->now);
    }

    // ── llms.txt and llms-full.txt ───────────────────────────────────────────────────────────────────────────────────

    /**
     * llmstxt.org (2.1): an H1 with the site name, a summary as blockquote, details, then H2 sections with lists of links.
     * One file per language, each covering the pages under its path (/llms.txt for the main language, /en/llms.txt);
     * the links go to the Markdown of each page (X.md). Not when the site has its own _root/llms.txt.
     */
    private function writeLlms(array $pages, array $homes, string $main, string $name, bool $siteNoindex, array &$state): array
    {
        $paths = [];
        $markdown = $this->markdownAvailable();
        $site = $this->readJson('assets/data/site.json');
        $languages = [];
        foreach ($homes as $code => $home) {
            $list = array_filter($pages, fn($p) => $p['html'] && $p['status'] === 200 && !($p['noindex'] && !$siteNoindex)
                && ($p['canonical'] === null || $this->sameUrl($p['canonical'], $p['url'])) && $this->languageOf($p['path'], $homes, $main) === $code);
            if ($list === []) continue;
            $languages[$code] = $list;
        }
        foreach ($languages as $code => $list) {
            $home = $homes[$code];
            $file = ltrim($home, '/') . 'llms.txt';
            $full = ltrim($home, '/') . 'llms-full.txt';
            $paths[$code] = '/' . $file;
            if ($home === '/' && is_file($this->root . '/_root/llms.txt')) continue;
            $homePage = $pages[$home] ?? null;
            $summary = $homePage['description'] ?? '';
            $lines = ['# ' . ($name !== '' ? $name : $this->host), ''];
            if ($summary !== '') { $lines[] = '> ' . $this->oneLine($summary); $lines[] = ''; }
            if ($code === $main && is_array($site) && trim((string) ($site['description'] ?? '')) !== '' && trim((string) $site['description']) !== trim($summary)) {
                $lines[] = $this->oneLine((string) $site['description']); $lines[] = '';
            }
            $lines[] = 'Language: ' . (self::LANGUAGE_NAMES[$code] ?? $code) . ' (' . $code . '). Website: ' . $this->base . $home;
            $lines[] = '';
            if ($siteNoindex) {
                $lines[] = 'This site stays out of search engines (noindex) and does not want its content used for AI answers or training.';
                $lines[] = '';
            }
            if ($markdown) {
                $lines[] = 'Every page is also available as Markdown: add `.md` to its URL (the homepage is `' . ($home === '/' ? '/index.md' : rtrim($home, '/') . '.md') . '`). The links below go to the Markdown.';
                $lines[] = '';
            }
            if ($code === $main && is_array($site)) {
                foreach ($this->siteDetails($site) as $line) $lines[] = $line;
            }
            $others = array_diff_key($languages, [$code => true]);
            if ($others !== []) {
                $lines[] = '### Other languages';
                $lines[] = '';
                foreach (array_keys($others) as $other) {
                    $lines[] = '- [' . (self::LANGUAGE_NAMES[$other] ?? $other) . '](' . $this->base . '/' . ltrim($homes[$other], '/') . 'llms.txt)';
                }
                $lines[] = '';
            }
            foreach ($this->llmsSections($list, $home, $pages, $markdown) as $title => $items) {
                $lines[] = '## ' . $title;
                $lines[] = '';
                foreach ($items as $item) $lines[] = $item;
                $lines[] = '';
            }
            if ($markdown) {
                $lines[] = '## Full content';
                $lines[] = '';
                $lines[] = '- [All pages in one file](' . $this->base . '/' . $full . '): the Markdown of every page above, for reading the whole site at once';
                $lines[] = '';
            }
            $this->write($file, rtrim(implode("\n", $lines)) . "\n");
            if ($markdown) $this->write($full, $this->llmsFull($list, $name, $code, $summary, $home));
            elseif (is_file($this->root . '/' . $full)) @unlink($this->root . '/' . $full);
        }
        return $paths;
    }

    /** H2 sections: the pages at the top of the language, then one section per folder of pages (named after its page). */
    private function llmsSections(array $list, string $home, array $pages, bool $markdown): array
    {
        $sections = [];
        uasort($list, static fn($a, $b) => [substr_count(rtrim($a['path'], '/'), '/'), $a['path']] <=> [substr_count(rtrim($b['path'], '/'), '/'), $b['path']]);
        foreach ($list as $page) {
            $rest = substr($page['path'], strlen(rtrim($home, '/')));
            $parts = array_values(array_filter(explode('/', trim($rest, '/')), 'strlen'));
            $section = 'Pages';
            if (count($parts) > 1) {
                $folder = rtrim($home, '/') . '/' . $parts[0];
                $section = $pages[$folder]['name'] ?? $pages[$folder . '/']['name'] ?? ucfirst(str_replace('-', ' ', $parts[0]));
                if ($section === 'Pages') $section = 'Pages: ' . $parts[0];
            }
            $link = $markdown ? $this->markdownUrl($page['path']) : $page['url'];
            $title = $page['name'] !== '' ? $page['name'] : $page['path'];
            $sections[$section][] = '- [' . $this->linkText($title) . '](' . $link . ')' . ($page['description'] !== '' ? ': ' . $this->oneLine($page['description']) : '');
        }
        return $sections;
    }

    private function llmsFull(array $list, string $name, string $code, string $summary, string $home): string
    {
        $out = ['# ' . ($name !== '' ? $name : $this->host) . ' — ' . (self::LANGUAGE_NAMES[$code] ?? $code), ''];
        if ($summary !== '') { $out[] = '> ' . $this->oneLine($summary); $out[] = ''; }
        $out[] = 'Every page of ' . $this->base . $home . ' as Markdown, one after the other. Index: ' . $this->base . $home . 'llms.txt';
        $out[] = '';
        uasort($list, static fn($a, $b) => [$a['path'] !== $home, $a['path']] <=> [$b['path'] !== $home, $b['path']]);
        foreach ($list as $page) {
            try {
                $body = trim(MarkdownExport::body($page['body'], $page['url']));
            } catch (\Throwable) {
                continue;
            }
            if ($body === '') continue;
            $out[] = '---';
            $out[] = '';
            $out[] = 'Source: ' . $page['url'];
            $out[] = '';
            $out[] = $body;
            $out[] = '';
        }
        return implode("\n", $out) . "\n";
    }

    /** Details from assets/data/site.json (contact, opening hours, social), as H3 blocks: H2 is for the link lists. */
    private function siteDetails(array $site): array
    {
        $lines = [];
        $contact = is_array($site['contact'] ?? null) ? $site['contact'] : [];
        $items = [];
        foreach (['email' => 'Email', 'phone' => 'Phone'] as $key => $label) {
            if (is_string($contact[$key] ?? null) && trim($contact[$key]) !== '' && !preg_match('~example\.|555|placeholder~i', $contact[$key])) {
                $items[] = '- ' . $label . ': ' . trim($contact[$key]);
            }
        }
        if (is_array($contact['address'] ?? null)) {
            $parts = array_filter(array_map(static fn($v) => is_string($v) ? trim($v) : '', array_intersect_key($contact['address'], array_flip(['street', 'city', 'region', 'postal_code', 'country']))));
            if ($parts !== [] && !preg_match('~123 |main st|example~i', implode(' ', $parts))) $items[] = '- Address: ' . implode(', ', $parts);
        }
        if ($items !== []) $lines = array_merge($lines, ['### Contact', ''], $items, ['']);
        $hours = [];
        foreach ((array) ($site['hours'] ?? []) as $h) {
            if (!is_array($h)) continue;
            $hours[] = '- ' . ($h['days'] ?? '') . ': ' . (!empty($h['closed']) ? 'Closed' : ($h['open'] ?? '') . '–' . ($h['close'] ?? ''));
        }
        if ($hours !== []) $lines = array_merge($lines, ['### Opening hours', ''], $hours, ['']);
        $social = [];
        foreach ((array) ($site['social'] ?? []) as $platform => $url) {
            if (is_string($url) && preg_match('~^https://~', $url) && !preg_match('~example\.com|your-|placeholder~', $url)) $social[] = '- [' . ucfirst((string) $platform) . '](' . $url . ')';
        }
        if ($social !== []) $lines = array_merge($lines, ['### Elsewhere', ''], $social, ['']);
        return $lines;
    }

    // ── Feeds ────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** RSS 2.0 per language of the posts: indexable pages whose JSON-LD is an Article or BlogPosting with a date. */
    private function writeFeeds(array $pages, array $homes, string $main, string $name, array &$state): array
    {
        $feeds = [];
        $ours = is_array($state['feeds'] ?? null) ? $state['feeds'] : [];
        $made = [];
        foreach ($homes as $code => $home) {
            $file = ltrim($home, '/') . 'feed.xml';
            $own = is_file($this->root . '/' . $file) && !in_array($file, $ours, true);
            if ($own) { $feeds[$code] = ['href' => '/' . $file, 'title' => $name]; continue; }
            $items = [];
            foreach ($pages as $page) {
                if (!$page['indexable'] || $this->languageOf($page['path'], $homes, $main) !== $code) continue;
                foreach ($page['nodes'] as $node) {
                    $types = array_map('strval', (array) ($node['@type'] ?? []));
                    if (!array_intersect($types, ['Article', 'BlogPosting', 'NewsArticle', 'TechArticle', 'Report'])) continue;
                    $date = strtotime((string) ($node['datePublished'] ?? ''));
                    if ($date === false) continue;
                    $items[] = ['title' => $this->text((string) ($node['headline'] ?? $page['name'])), 'url' => $page['url'],
                        'date' => $date, 'description' => $this->text((string) ($node['description'] ?? $page['description']))];
                    break;
                }
            }
            if ($items === []) {
                if (in_array($file, $ours, true) && is_file($this->root . '/' . $file)) @unlink($this->root . '/' . $file);
                continue;
            }
            usort($items, static fn($a, $b) => $b['date'] <=> $a['date']);
            $items = array_slice($items, 0, 50);
            $homePage = $pages[$home] ?? null;
            $rss = '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
                . '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">' . "\n<channel>\n"
                . '  <title>' . $this->x($name !== '' ? $name : $this->host) . "</title>\n"
                . '  <link>' . $this->x($this->base . $home) . "</link>\n"
                . '  <description>' . $this->x((string) ($homePage['description'] ?? $name)) . "</description>\n"
                . '  <language>' . $this->x($code) . "</language>\n"
                . '  <lastBuildDate>' . gmdate(DATE_RSS, $items[0]['date']) . "</lastBuildDate>\n"
                . '  <atom:link href="' . $this->x($this->base . '/' . $file) . '" rel="self" type="application/rss+xml"/>' . "\n";
            foreach ($items as $item) {
                $rss .= "  <item>\n    <title>" . $this->x($item['title']) . "</title>\n    <link>" . $this->x($item['url']) . "</link>\n"
                    . '    <guid isPermaLink="true">' . $this->x($item['url']) . "</guid>\n    <pubDate>" . gmdate(DATE_RSS, $item['date']) . "</pubDate>\n"
                    . ($item['description'] !== '' ? '    <description>' . $this->x($item['description']) . "</description>\n" : '') . "  </item>\n";
            }
            $this->write($file, $rss . "</channel>\n</rss>\n");
            $made[] = $file;
            $feeds[$code] = ['href' => '/' . $file, 'title' => $name];
        }
        $state['feeds'] = $made;
        return $feeds;
    }

    // ── Icons and manifest ───────────────────────────────────────────────────────────────────────────────────────────

    /**
     * The icons of the site. What the site has stays; what is missing is made from its SVG icon (or a large PNG):
     * favicon.ico (16, 32, 48), apple-touch-icon.png (180, on the background colour: iOS fills transparency black) and
     * 192 and 512 pixel PNGs for the manifest. A file this build made earlier is made again when the source changes.
     */
    private function icons(?array $home, array &$state, string $name = ''): array
    {
        $ours = is_array($state['icons'] ?? null) ? $state['icons'] : [];
        $icons = ['svg' => null, 'ico' => null, 'apple' => null, 'png' => []];
        $source = null;
        foreach (($home['links'] ?? []) as $link) {
            if (!isset($link['href'])) continue;
            $href = (string) $link['href'];
            $local = $this->localFile($href);
            if (in_array('icon', $link['rel'], true) && (str_ends_with(strtolower(strtok($href, '?')), '.svg') || str_contains(strtolower((string) ($link['type'] ?? '')), 'svg'))) {
                $icons['svg'] = $href;
                if ($local !== null) $source ??= $local;
            }
            if (in_array('apple-touch-icon', $link['rel'], true)) $icons['apple'] = $href;
        }
        if ($source === null) {
            foreach (['assets/images/favicon.svg', 'assets/images/icon.svg', 'assets/images/logo.svg', 'assets/images/logo/logo.svg'] as $candidate) {
                if (is_file($this->root . '/' . $candidate) && !is_link($this->root . '/' . $candidate)) {
                    $source = $this->root . '/' . $candidate;
                    $icons['svg'] ??= '/' . $candidate;
                    break;
                }
            }
        }
        // No logo and no icon of its own: a monogram (the first letter of the site name), so every site has an icon.
        // A favicon.ico an earlier build made from that monogram is not an icon of the site itself.
        $favicon = $this->root . '/favicon.ico';
        $ownFavicon = is_file($favicon) && hash_file('sha256', $favicon) !== ($ours['favicon.ico']['hash'] ?? '');
        if ($source === null && $icons['svg'] === null && !$ownFavicon && $name !== '') {
            $file = 'assets/images/icons/monogram.svg';
            $this->writeIfChanged($file, $this->monogram($name));
            $source = $this->root . '/' . $file;
            $icons['svg'] = '/' . $file;
        }
        $sourceHash = $source !== null ? hash_file('sha256', $source) : null;
        $made = [];
        $render = function (string $file, int $size, ?string $background, float $scale) use ($source, $sourceHash, $ours, &$made): bool {
            $target = $this->root . '/' . $file;
            $mine = isset($ours[$file]) && is_file($target) && hash_file('sha256', $target) === ($ours[$file]['hash'] ?? '');
            if (is_file($target) && !$mine && !($file === 'favicon.ico' && hash_file('sha256', $target) === self::DEFAULT_FAVICON)) return true;
            if ($mine && ($ours[$file]['source'] ?? null) === $sourceHash) { $made[$file] = $ours[$file]; return true; }
            if ($source === null) return false;
            $bytes = $file === 'favicon.ico' ? $this->ico($source) : $this->png($source, $size, $background, $scale);
            if ($bytes === null) return false;
            $this->write($file, $bytes);
            $made[$file] = ['hash' => hash('sha256', $bytes), 'source' => $sourceHash];
            return true;
        };
        $background = $this->colours()['background'];
        if ($render('favicon.ico', 48, null, 1.0)) $icons['ico'] = '/favicon.ico';
        if ($icons['apple'] === null && $render('apple-touch-icon.png', 180, $background, 0.8)) $icons['apple'] = '/apple-touch-icon.png';
        foreach ([192 => 'assets/images/icons/icon-192.png', 512 => 'assets/images/icons/icon-512.png'] as $size => $file) {
            if ($render($file, $size, null, 1.0)) $icons['png'][$size] = '/' . $file;
        }
        if ($render('assets/images/icons/icon-maskable-512.png', 512, $background, 0.7)) $icons['maskable'] = '/assets/images/icons/icon-maskable-512.png';
        if ($source === null && $icons['svg'] === null && !is_file($this->root . '/favicon.ico')) $this->notes[] = 'No icon: add assets/images/favicon.svg (or icon.svg).';
        $state['icons'] = $made;
        return $icons;
    }

    private function png(string $source, int $size, ?string $background, float $scale): ?string
    {
        $inner = max(1, (int) round($size * $scale));
        $image = $this->rasterise($source, $inner);
        if ($image === null) return null;
        $canvas = imagecreatetruecolor($size, $size);
        imagesavealpha($canvas, true);
        imagealphablending($canvas, false);
        if ($background !== null && preg_match('~^#([0-9a-f]{6})$~i', $background, $m)) {
            $rgb = array_map('hexdec', str_split($m[1], 2));
            imagefill($canvas, 0, 0, imagecolorallocatealpha($canvas, $rgb[0], $rgb[1], $rgb[2], 0));
        } else {
            imagefill($canvas, 0, 0, imagecolorallocatealpha($canvas, 0, 0, 0, 127));
        }
        imagealphablending($canvas, true);
        $w = imagesx($image); $h = imagesy($image);
        $ratio = min($inner / $w, $inner / $h);
        $dw = max(1, (int) round($w * $ratio)); $dh = max(1, (int) round($h * $ratio));
        imagecopyresampled($canvas, $image, (int) (($size - $dw) / 2), (int) (($size - $dh) / 2), 0, 0, $dw, $dh, $w, $h);
        ob_start();
        imagepng($canvas, null, 9);
        return (string) ob_get_clean();
    }

    /** A GD image of the source at about $size pixels: an SVG through rsvg-convert, a PNG or JPEG through GD. */
    private function rasterise(string $source, int $size): ?\GdImage
    {
        if (!function_exists('imagecreatefromstring')) return null;
        if (str_ends_with(strtolower($source), '.svg')) {
            $converter = null;
            foreach (['/usr/bin/rsvg-convert', '/usr/local/bin/rsvg-convert'] as $candidate) if (is_executable($candidate)) { $converter = $candidate; break; }
            if ($converter === null) { $this->notes[] = 'Icons from SVG need rsvg-convert (librsvg2-bin).'; return null; }
            $descriptors = [1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
            $process = proc_open([$converter, '--keep-aspect-ratio', '--width', (string) $size, '--height', (string) $size, $source], $descriptors, $pipes);
            if (!is_resource($process)) return null;
            $bytes = stream_get_contents($pipes[1]);
            fclose($pipes[1]); fclose($pipes[2]);
            if (proc_close($process) !== 0 || !is_string($bytes) || $bytes === '') return null;
        } else {
            $bytes = (string) file_get_contents($source);
        }
        $image = @imagecreatefromstring($bytes);
        if ($image === false) return null;
        imagesavealpha($image, true);
        return $image;
    }

    /** favicon.ico with 16, 32 and 48 pixel PNGs inside (allowed since Windows Vista, read by every browser). */
    private function ico(string $source): ?string
    {
        $images = [];
        foreach ([16, 32, 48] as $size) {
            $png = $this->png($source, $size, null, 1.0);
            if ($png === null) return null;
            $images[$size] = $png;
        }
        $header = pack('vvv', 0, 1, count($images));
        $offset = 6 + 16 * count($images);
        $directory = ''; $data = '';
        foreach ($images as $size => $png) {
            $directory .= pack('CCCCvvVV', $size, $size, 0, 0, 1, 32, strlen($png), $offset + strlen($data));
            $data .= $png;
        }
        return $header . $directory . $data;
    }

    /** The web app manifest: name, language, colours and icons. A site's own manifest stays (and is linked instead). */
    private function manifest(string $name, string $main, ?array $home, array $icons, array &$state): ?string
    {
        foreach (['site.webmanifest', 'manifest.json'] as $own) {
            if (is_file($this->root . '/' . $own)) return '/' . $own;
        }
        $file = 'manifest.webmanifest';
        $previous = (string) ($state['manifest'] ?? '');
        if (is_file($this->root . '/' . $file) && hash_file('sha256', $this->root . '/' . $file) !== $previous) return '/' . $file;
        $colours = $this->colours();
        $list = [];
        if ($icons['svg'] !== null) $list[] = ['src' => $icons['svg'], 'sizes' => 'any', 'type' => 'image/svg+xml'];
        foreach ($icons['png'] as $size => $src) $list[] = ['src' => $src, 'sizes' => $size . 'x' . $size, 'type' => 'image/png'];
        if (isset($icons['maskable'])) $list[] = ['src' => $icons['maskable'], 'sizes' => '512x512', 'type' => 'image/png', 'purpose' => 'maskable'];
        $short = mb_strlen($name) <= 12 ? $name : (string) preg_replace('~\s.*$~u', '', $name);
        $manifest = array_filter([
            'name' => $name !== '' ? $name : $this->host,
            'short_name' => $short !== '' ? mb_substr($short, 0, 12) : null,
            'description' => (string) ($home['description'] ?? '') ?: null,
            'lang' => $main,
            'dir' => in_array($main, ['ar', 'he', 'fa', 'ur'], true) ? 'rtl' : 'ltr',
            'id' => '/',
            'start_url' => '/',
            'scope' => '/',
            'display' => 'browser',
            'background_color' => $colours['background'],
            'theme_color' => $colours['theme'] ?? $colours['background'],
            'icons' => $list ?: null,
        ], static fn($v) => $v !== null && $v !== '');
        $bytes = json_encode($manifest, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) . "\n";
        $this->write($file, $bytes);
        $state['manifest'] = hash('sha256', $bytes);
        return '/' . $file;
    }

    // ── security.txt ─────────────────────────────────────────────────────────────────────────────────────────────────

    /** RFC 9116 at /.well-known/security.txt; Expires half a year ahead, renewed by every build and the weekly check. */
    private function securityTxt(array $languages, array &$state): void
    {
        $file = '.well-known/security.txt';
        $target = $this->root . '/' . $file;
        if (is_file($target) && hash_file('sha256', $target) !== ($state['security'] ?? null)) return;
        $contact = trim((string) ($this->settings['security_contact'] ?? ''));
        if ($contact !== '' && !preg_match('~^(mailto:|https://|tel:)~', $contact)) $contact = filter_var($contact, FILTER_VALIDATE_EMAIL) ? 'mailto:' . $contact : '';
        if ($contact === '') {
            $this->notes[] = 'No security.txt: the setting security_contact is empty.';
            return;
        }
        $lines = [
            '# Security contact for ' . $this->host . ' (RFC 9116). Made by VoxelSite on every build.',
            'Contact: ' . $contact,
            'Expires: ' . gmdate('Y-m-d\TH:i:s\Z', $this->now + 180 * 86400),
            'Preferred-Languages: ' . implode(', ', array_unique(array_merge($languages, ['en']))),
            'Canonical: ' . $this->base . '/' . $file,
        ];
        $bytes = implode("\n", $lines) . "\n";
        $this->write($file, $bytes);
        $state['security'] = hash('sha256', $bytes);
    }

    // ── Profile ──────────────────────────────────────────────────────────────────────────────────────────────────────

    private function profile(array $pages, array $homes, string $main, string $name, array $rawHomes, array $icons,
        ?string $manifest, array $feeds, array $llms): array
    {
        $colours = $this->colours($rawHomes[$main]['meta']['theme-color'] ?? null);
        $locales = [];
        foreach ($rawHomes as $code => $raw) if (($raw['meta']['og:locale'] ?? '') !== '') $locales[$code] = $raw['meta']['og:locale'];
        $names = [];
        $types = [];
        foreach ($pages as $path => $page) {
            if (!$page['html']) continue;
            $names[$path] = ['name' => $page['name']];
            $type = $this->pageType($path, $pages);
            if ($type !== null) $types[$path] = $type;
        }
        $image = null;
        $home = $rawHomes[$main] ?? null;
        if ($home !== null && ($home['meta']['og:image'] ?? '') !== '') {
            $url = $this->absolute($home['meta']['og:image'], $this->base . '/');
            $size = $this->imageSize($url);
            $image = ['url' => $url, 'alt' => (string) ($home['meta']['og:image:alt'] ?? $name), 'width' => $size[0] ?? null, 'height' => $size[1] ?? null];
        } elseif (isset($icons['png'][512])) {
            $image = ['url' => $this->base . $icons['png'][512], 'alt' => $name, 'width' => 512, 'height' => 512];
        }
        $organization = null; $website = null;
        foreach ($home['nodes'] ?? [] as $node) {
            $nodeTypes = array_map('strval', (array) ($node['@type'] ?? []));
            if ($website === null && in_array('WebSite', $nodeTypes, true)) $website = $node;
            elseif ($organization === null && !in_array('WebSite', $nodeTypes, true) && preg_match('~Organization|Business|Service|Corporation|NGO|Store|LocalBusiness~', implode(' ', $nodeTypes))
                && !preg_match('~Page$~', implode(' ', $nodeTypes))) $organization = $node;
        }
        if ($organization === null && $name !== '') $organization = ['@type' => 'Organization', 'name' => $name, 'url' => $this->base . '/'];
        $logo = null;
        if (isset($icons['png'][512])) $logo = ['@type' => 'ImageObject', 'url' => $this->base . $icons['png'][512], 'width' => 512, 'height' => 512];
        elseif ($icons['apple'] !== null) $logo = ['@type' => 'ImageObject', 'url' => $this->absolute($icons['apple'], $this->base . '/')];
        return array_filter([
            'base' => $this->base,
            'name' => $name,
            'language' => $main,
            'languages' => array_keys($homes),
            'locales' => $locales,
            'theme_color' => $colours['theme'],
            'color_scheme' => $colours['scheme'],
            'icons' => array_filter(['svg' => $icons['svg'], 'ico' => $icons['ico'], 'apple' => $icons['apple']]),
            'manifest' => $manifest,
            'image' => $image,
            'organization' => $organization,
            'website' => $website,
            'logo' => $logo,
            'feeds' => $feeds,
            'llms' => $llms,
            'markdown' => $this->markdownAvailable(),
            'pages' => $names,
            'page_types' => $types,
            'built' => gmdate('c', $this->now),
        ], static fn($v) => $v !== null && $v !== [] && $v !== '');
    }

    /** CollectionPage for a page with a folder of pages below it, ContactPage and AboutPage by their address. */
    private function pageType(string $path, array $pages): ?string
    {
        $last = strtolower(basename(rtrim($path, '/')));
        if (in_array($last, ['contact', 'kontakt', 'kontakta-oss', 'epikoinonia', 'contacto', 'contatto'], true)) return 'ContactPage';
        if (in_array($last, ['about', 'over', 'over-ons', 'about-us', 'ueber-uns', 'uber-uns', 'om-oss', 'om', 'sxetika', 'qui-sommes-nous'], true)) return 'AboutPage';
        if ($path === '/' || preg_match('~^/[a-z]{2}/$~', $path)) return null;
        $prefix = rtrim($path, '/') . '/';
        $children = 0;
        foreach ($pages as $other => $page) if ($other !== $path && str_starts_with($other, $prefix) && $page['html']) $children++;
        return $children >= 1 ? 'CollectionPage' : null;
    }

    /**
     * The colours for theme-color, color-scheme and the manifest: the site's own theme-color, otherwise the background of
     * the page (the body or html rule in its CSS, a custom property it uses, or the background class on <body>); white
     * when nothing says otherwise. color-scheme is "light dark" when the CSS adapts to a dark preference.
     */
    private function colours(?string $own = null): array
    {
        static $cache = [];
        if (isset($cache[$this->root]) && $own === null) return $cache[$this->root];
        $css = '';
        foreach (glob($this->root . '/assets/css/*.css') ?: [] as $file) {
            if (filesize($file) < 3_000_000) $css .= "\n" . file_get_contents($file);
        }
        $background = null;
        $vars = [];
        if (preg_match_all('~(--[\w-]+)\s*:\s*([^;}]+)~', $css, $all, PREG_SET_ORDER)) foreach ($all as $v) $vars[$v[1]] ??= trim($v[2]);
        if (preg_match_all('~(?:^|[}\s,])(?:html|body)\s*(?:,\s*(?:html|body)\s*)?\{([^}]*)\}~', $css, $rules)) {
            foreach ($rules[1] as $rule) {
                if (preg_match('~background(?:-color)?\s*:\s*([^;}]+)~', $rule, $m)) $background = $this->colour(trim($m[1]), $vars) ?? $background;
            }
        }
        $index = @file_get_contents($this->root . '/_partials/header.php') ?: '';
        if ($background === null && preg_match('~<body\b[^>]*class="([^"]*)"~', $index, $m)) {
            foreach (preg_split('~\s+~', $m[1]) ?: [] as $class) {
                if (!str_starts_with($class, 'bg-')) continue;
                if (preg_match('~\.' . preg_quote(str_replace([':', '/', '.', '[', ']', '#'], ['\:', '\/', '\.', '\[', '\]', '\#'], $class), '~') . '\{[^}]*background-color:\s*([^;}]+)~', $css, $r)) {
                    $background = $this->colour(trim($r[1]), $vars) ?? $background;
                }
            }
        }
        $background ??= '#ffffff';
        $theme = $own !== null && preg_match('~^#[0-9a-f]{3,8}$~i', trim($own)) ? strtolower(trim($own)) : $background;
        $adapts = (bool) preg_match('~prefers-color-scheme\s*:\s*dark~i', $css);
        $scheme = $adapts ? 'light dark' : ($this->luminance($theme) < 0.35 && $this->luminance($background) < 0.35 ? 'dark' : 'light');
        $result = ['background' => $background, 'theme' => $theme, 'scheme' => $scheme];
        if ($own === null) $cache[$this->root] = $result;
        return $result;
    }

    private function colour(string $value, array $vars, int $depth = 0): ?string
    {
        $value = strtolower(trim((string) preg_replace('~\s*!important~', '', $value)));
        if ($depth < 5 && preg_match('~^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)~', $value, $m)) {
            return isset($vars[$m[1]]) ? $this->colour($vars[$m[1]], $vars, $depth + 1) : (isset($m[2]) ? $this->colour($m[2], $vars, $depth + 1) : null);
        }
        if (preg_match('~^#([0-9a-f]{3}|[0-9a-f]{6})\b~', $value, $m)) {
            $hex = strlen($m[1]) === 3 ? $m[1][0] . $m[1][0] . $m[1][1] . $m[1][1] . $m[1][2] . $m[1][2] : $m[1];
            return '#' . $hex;
        }
        if (preg_match('~^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)~', $value, $m)) return sprintf('#%02x%02x%02x', min(255, (int) $m[1]), min(255, (int) $m[2]), min(255, (int) $m[3]));
        if (preg_match('~^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)~', $value, $m)) {
            $l = (float) $m[1] / ($m[2] === '%' ? 100 : 1); $c = (float) $m[3]; $h = deg2rad((float) $m[4]);
            $a = $c * cos($h); $b = $c * sin($h);
            $l_ = ($l + 0.3963377774 * $a + 0.2158037573 * $b) ** 3; $m_ = ($l - 0.1055613458 * $a - 0.0638541728 * $b) ** 3; $s_ = ($l - 0.0894841775 * $a - 1.2914855480 * $b) ** 3;
            $rgb = [4.0767416621 * $l_ - 3.3077115913 * $m_ + 0.2309699292 * $s_, -1.2684380046 * $l_ + 2.6097574011 * $m_ - 0.3413193965 * $s_, -0.0041960863 * $l_ - 0.7034186147 * $m_ + 1.7076147010 * $s_];
            $rgb = array_map(static fn($x) => (int) round(255 * max(0, min(1, $x <= 0.0031308 ? 12.92 * $x : 1.055 * $x ** (1 / 2.4) - 0.055))), $rgb);
            return sprintf('#%02x%02x%02x', ...$rgb);
        }
        return ['white' => '#ffffff', 'black' => '#000000'][$value] ?? null;
    }

    /** A square icon with the first letter of the site name: light letter on dark, or the other way round on a dark site. */
    private function monogram(string $name): string
    {
        $letter = mb_strtoupper(mb_substr(trim((string) preg_replace('~^(the|de|het|een|a)\s+~i', '', $name)), 0, 1));
        $dark = $this->luminance($this->colours()['background']) > 0.5;
        [$fill, $ink] = $dark ? ['#1f2937', '#ffffff'] : ['#ffffff', '#111827'];
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="' . $fill . '"/>'
            . '<text x="32" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="36" font-weight="700" fill="' . $ink . '">'
            . htmlspecialchars($letter, ENT_XML1) . '</text></svg>' . "\n";
    }

    private function luminance(string $hex): float
    {
        if (!preg_match('~^#([0-9a-f]{6})~i', $hex, $m)) return 1.0;
        [$r, $g, $b] = array_map(static fn($c) => hexdec($c) / 255, str_split($m[1], 2));
        return 0.2126 * $r + 0.7152 * $g + 0.0722 * $b;
    }

    // ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────

    private function rawHead(string $html): array
    {
        $end = stripos($html, '</head>');
        $tags = HeadCompletion::headTags($end === false ? $html : substr($html, 0, $end));
        [, $nodes] = HeadCompletion::takeJsonLd($html);
        return ['meta' => $tags['meta'], 'links' => $tags['links'], 'nodes' => $nodes];
    }

    private function siteName(?array $home): string
    {
        $name = trim((string) ($this->settings['site_name'] ?? ''));
        if ($name !== '') return $name;
        $site = $this->readJson('assets/data/site.json');
        if (is_string($site['name'] ?? null) && trim($site['name']) !== '') return trim($site['name']);
        return trim((string) ($home['meta']['og:site_name'] ?? ''));
    }

    private function sourceTitle(string $file): ?string
    {
        $source = (string) @file_get_contents($this->root . '/' . $file, false, null, 0, 8192);
        foreach (['breadcrumb', 'nav_title', 'title'] as $key) {
            if (preg_match('~[\'"]' . $key . '[\'"]\s*=>\s*([\'"])((?:(?!\1)[^\\\\]|\\\\.)*)\1~', $source, $m)) {
                $title = stripcslashes($m[2]);
                if (trim($title) !== '') return $this->text($title);
            }
        }
        return null;
    }

    private function markdownAvailable(): bool
    {
        if (!class_exists(MarkdownExport::class)) return false;
        return method_exists(MarkdownExport::class, 'markdownPath') && method_exists(MarkdownExport::class, 'body');
    }

    private function markdownUrl(string $path): string
    {
        $md = MarkdownExport::markdownPath($path);
        return $md === null ? $this->base . $path : $this->base . $md;
    }

    private function localFile(string $href): ?string
    {
        $url = $this->absolute($href, $this->base . '/');
        if (!str_starts_with($url, $this->base . '/')) return null;
        $path = rawurldecode((string) parse_url(substr($url, strlen($this->base)), PHP_URL_PATH));
        if ($path === '' || str_contains($path, '..')) return null;
        $file = realpath($this->root . $path);
        return $file !== false && is_file($file) && str_starts_with($file, $this->root . '/') ? $file : null;
    }

    private function imageSize(string $url): ?array
    {
        $file = $this->localFile($url);
        if ($file === null) return null;
        $size = @getimagesize($file);
        return is_array($size) ? [$size[0], $size[1]] : null;
    }

    private function absolute(string $href, string $from): string
    {
        $href = trim(html_entity_decode($href, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        if (preg_match('~^https?://~i', $href)) return $href;
        if (str_starts_with($href, '//')) return 'https:' . $href;
        if (str_starts_with($href, '/')) return $this->base . $href;
        $dir = preg_replace('~[^/]*$~', '', (string) parse_url($from, PHP_URL_PATH));
        return $this->base . $dir . $href;
    }

    private function sameUrl(string $a, string $b): bool
    {
        $norm = static fn(string $u) => strtolower((string) parse_url($u, PHP_URL_HOST)) . rawurldecode((string) parse_url($u, PHP_URL_PATH) ?: '/');
        return $norm($a) === $norm($b) && (string) parse_url($a, PHP_URL_QUERY) === (string) parse_url($b, PHP_URL_QUERY);
    }

    private function indexNow(string $key, array $urls): array
    {
        $body = json_encode(['host' => $this->host, 'key' => $key, 'keyLocation' => $this->base . '/' . $key . '.txt', 'urlList' => array_slice(array_values($urls), 0, 10000)], JSON_UNESCAPED_SLASHES);
        $curl = curl_init('https://api.indexnow.org/indexnow');
        curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json; charset=utf-8'], CURLOPT_USERAGENT => self::USER_AGENT]);
        curl_exec($curl);
        $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        $error = curl_error($curl);
        curl_close($curl);
        return ['at' => gmdate('c', $this->now), 'urls' => count($urls), 'status' => $status, 'error' => $error !== '' ? $error : null];
    }

    /** Request the pages from the local web server under the site's own host name, four at a time, without redirects. */
    private function fetchLocal(array $requests): array
    {
        $out = [];
        $port = parse_url($this->base, PHP_URL_SCHEME) === 'http' ? 80 : 443;
        foreach (array_chunk($requests, 4) as $chunk) {
            $multi = curl_multi_init();
            $handles = [];
            foreach ($chunk as $request) {
                $headers = [];
                $curl = curl_init($request['url']);
                curl_setopt_array($curl, [
                    CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 30, CURLOPT_CONNECTTIMEOUT => 5,
                    CURLOPT_RESOLVE => [$this->host . ':' . $port . ':127.0.0.1'], CURLOPT_USERAGENT => self::USER_AGENT,
                    CURLOPT_HTTPHEADER => array_merge(['X-VoxelSite-Discovery: 1'], !empty($request['raw']) ? ['X-VoxelSite-Raw: 1'] : []),
                    CURLOPT_ENCODING => '', CURLOPT_MAXFILESIZE => 20_000_000,
                    CURLOPT_HEADERFUNCTION => static function ($curl, string $line) use (&$headers): int {
                        if (str_contains($line, ':')) { [$k, $v] = explode(':', $line, 2); $headers[strtolower(trim($k))] = trim($v); }
                        elseif (str_starts_with($line, 'HTTP/')) $headers = [];
                        return strlen($line);
                    },
                ]);
                curl_multi_add_handle($multi, $curl);
                $handles[] = [$curl, $request['url'], &$headers];
                unset($headers);
            }
            do {
                $status = curl_multi_exec($multi, $running);
                if ($running) curl_multi_select($multi, 1.0);
            } while ($running && $status === CURLM_OK);
            foreach ($handles as [$curl, $url, $headers]) {
                $out[$url] = ['status' => (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE), 'headers' => $headers, 'body' => (string) curl_multi_getcontent($curl)];
                curl_multi_remove_handle($multi, $curl);
                curl_close($curl);
            }
            curl_multi_close($multi);
        }
        return $out;
    }

    private function writeUserIni(): void
    {
        $prepend = $this->root . '/_studio/engine/head-prepend.php';
        if (!is_file($prepend)) return;
        $this->writeIfChanged('.user.ini', "; Made by VoxelSite on every build: completes the <head> of every page (HeadCompletion).\n"
            . 'auto_prepend_file = "' . $prepend . "\"\n");
    }

    private function writeIfChanged(string $relative, string $bytes): void
    {
        $target = $this->root . '/' . $relative;
        if (is_file($target) && !is_link($target) && file_get_contents($target) === $bytes) return;
        $this->write($relative, $bytes);
    }

    private function write(string $relative, string $bytes): void
    {
        if (str_contains($relative, '..') || str_starts_with($relative, '/')) throw new \RuntimeException('Bad output path.');
        $target = $this->root . '/' . $relative;
        $dir = dirname($target);
        if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) throw new \RuntimeException('Cannot create ' . dirname($relative) . '.');
        $real = realpath($dir);
        if ($real === false || ($real !== $this->root && !str_starts_with($real, $this->root . '/'))) throw new \RuntimeException('Output outside the site.');
        if (is_link($target)) throw new \RuntimeException('Cannot replace a symlink: ' . $relative);
        if (is_file($target) && file_get_contents($target) === $bytes) return;
        $temporary = $dir . '/.' . basename($target) . '.' . bin2hex(random_bytes(4)) . '.tmp';
        $private = str_starts_with($relative, '_studio/');
        if (file_put_contents($temporary, $bytes) !== strlen($bytes) || !chmod($temporary, $private ? 0600 : 0644) || !rename($temporary, $target)) {
            @unlink($temporary);
            throw new \RuntimeException('Cannot write ' . $relative . '.');
        }
        if (!str_starts_with($relative, '_studio/')) $this->written[] = $relative;
    }

    private function readJson(string $relative): array
    {
        $file = $this->root . '/' . $relative;
        if (!is_file($file) || is_link($file)) return [];
        $data = json_decode((string) file_get_contents($file), true);
        return is_array($data) ? $data : [];
    }

    private function text(string $value): string
    {
        return trim((string) preg_replace('~\s+~u', ' ', html_entity_decode(strip_tags($value), ENT_QUOTES | ENT_HTML5, 'UTF-8')));
    }

    private function oneLine(string $value): string
    {
        return $this->text($value);
    }

    private function linkText(string $value): string
    {
        return str_replace(['[', ']'], ['\[', '\]'], $this->text($value));
    }

    private function x(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
