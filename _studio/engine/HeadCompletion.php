<?php
declare(strict_types=1);

namespace VoxelSite;

/**
 * Completes the <head> of every public page while it is sent: what a page already has stays exactly as it is, what is
 * missing is added from the page itself ($page, its title, description and links) and from the site profile that the
 * build writes (Discovery: base URL, name, language, colours, icons, share image, organisation, page titles, feeds).
 *
 * Added when missing: <html lang> and dir, charset, viewport, canonical, robots noindex for a page that asks for it,
 * Open Graph (title, description, url, type, site_name, locale and its alternates, image with size and alt), the X card,
 * theme-color, color-scheme, icons, the web app manifest, the Markdown and feed alternates, and one JSON-LD @graph per
 * page (WebSite, Organization, WebPage, BreadcrumbList, BlogPosting) that takes in every JSON-LD block the page already
 * had, links the nodes by @id and repeats nothing. Visible content is never touched; on any error the page goes out as
 * it came in.
 *
 * Runs from _studio/engine/head-prepend.php (auto_prepend_file in the site's .user.ini, and called by a router that
 * renders pages itself). Standalone on purpose: no autoloader, nothing from vendor, so every page pays only for this file.
 */
final class HeadCompletion
{
    public const PROFILE = '_studio/data/head-profile.json';

    private const ORGANIZATION_TYPES = ['Organization', 'Corporation', 'LocalBusiness', 'ProfessionalService', 'NGO',
        'OnlineBusiness', 'OnlineStore', 'Store', 'Restaurant', 'Bakery', 'CafeOrCoffeeShop', 'BarOrPub', 'BeautySalon',
        'DaySpa', 'Dentist', 'Physician', 'MedicalClinic', 'SportsActivityLocation', 'Hotel', 'LodgingBusiness',
        'VacationRental', 'LegalService', 'AccountingService', 'FinancialService', 'EducationalOrganization', 'School',
        'HomeAndConstructionBusiness', 'Plumber', 'Electrician', 'AutoRepair', 'VeterinaryCare', 'PetStore',
        'RealEstateAgent', 'TravelAgency', 'Church', 'Florist', 'ResearchOrganization', 'GovernmentOrganization',
        'NewsMediaOrganization', 'SportsOrganization', 'MedicalOrganization', 'PerformingGroup'];
    private const PAGE_TYPES = ['WebPage', 'CollectionPage', 'AboutPage', 'ContactPage', 'FAQPage', 'ItemPage', 'ProfilePage',
        'QAPage', 'SearchResultsPage', 'CheckoutPage', 'MedicalWebPage', 'RealEstateListing'];
    private const ARTICLE_TYPES = ['Article', 'BlogPosting', 'NewsArticle', 'TechArticle', 'Report', 'ScholarlyArticle',
        'SocialMediaPosting', 'AnalysisNewsArticle', 'OpinionNewsArticle', 'ReviewNewsArticle'];
    private const RTL = ['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'ug', 'yi', 'dv', 'ckb'];
    private const LOCALES = ['nl' => 'nl_NL', 'en' => 'en_GB', 'de' => 'de_DE', 'fr' => 'fr_FR', 'es' => 'es_ES',
        'it' => 'it_IT', 'pt' => 'pt_PT', 'sv' => 'sv_SE', 'da' => 'da_DK', 'nb' => 'nb_NO', 'no' => 'nb_NO', 'fi' => 'fi_FI',
        'el' => 'el_GR', 'pl' => 'pl_PL', 'cs' => 'cs_CZ', 'sk' => 'sk_SK', 'hu' => 'hu_HU', 'ro' => 'ro_RO', 'bg' => 'bg_BG',
        'hr' => 'hr_HR', 'sl' => 'sl_SI', 'et' => 'et_EE', 'lv' => 'lv_LV', 'lt' => 'lt_LT', 'uk' => 'uk_UA', 'tr' => 'tr_TR',
        'ja' => 'ja_JP', 'ko' => 'ko_KR', 'zh' => 'zh_CN', 'ar' => 'ar_AR', 'he' => 'he_IL', 'ga' => 'ga_IE', 'is' => 'is_IS',
        'ca' => 'ca_ES', 'eu' => 'eu_ES', 'fy' => 'fy_NL'];

    /** @var array<string, array<string,mixed>> */
    private static array $profiles = [];

    /**
     * Start completing this response: an output buffer whose callback rewrites the head when the page is done. $root is
     * the site folder (where the profile and the local images are).
     */
    public static function start(string $root): void
    {
        // The build reads a page as the page itself made it (X-VoxelSite-Raw, only from this machine).
        if (($_SERVER['HTTP_X_VOXELSITE_RAW'] ?? '') === '1' && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) return;
        $page = null;
        ob_start(static function (string $buffer, int $phase) use ($root, &$page): string {
            static $done = false;
            if ($done) return $buffer;
            // A page that flushes early: complete what is here if the head is complete, otherwise let it pass.
            if (!($phase & PHP_OUTPUT_HANDLER_FINAL) && !($phase & PHP_OUTPUT_HANDLER_END) && stripos($buffer, '</head>') === false) {
                $done = true;
                return $buffer;
            }
            $done = true;
            try {
                if (!self::isHtmlResponse()) return $buffer;
                $status = http_response_code();
                $context = [
                    'root' => $root,
                    'status' => is_int($status) ? $status : 200,
                    'path' => (string) parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH),
                    'host' => (string) ($_SERVER['HTTP_HOST'] ?? ''),
                    'page' => is_array($GLOBALS['page'] ?? null) ? $GLOBALS['page'] : [],
                    'robots_header' => self::headerValue('X-Robots-Tag'),
                ];
                return self::complete($buffer, self::profile($root), $context);
            } catch (\Throwable) {
                return $buffer;
            }
        });
    }

    /** The site profile the build wrote, or an empty one (then only what the page itself gives is used). */
    public static function profile(string $root): array
    {
        if (isset(self::$profiles[$root])) return self::$profiles[$root];
        $path = $root . '/' . self::PROFILE;
        $data = is_file($path) && !is_link($path) ? json_decode((string) @file_get_contents($path), true) : null;
        return self::$profiles[$root] = is_array($data) ? $data : [];
    }

    /**
     * Complete one HTML document. $context: root (site folder), status, path (request path), host, page ($page of the
     * page), robots_header (X-Robots-Tag sent with it).
     */
    public static function complete(string $html, array $profile, array $context): string
    {
        $headEnd = stripos($html, '</head>');
        if ($headEnd === false || stripos($html, '<head') === false) return $html;
        $status = (int) ($context['status'] ?? 200);
        $page = is_array($context['page'] ?? null) ? $context['page'] : [];
        $path = self::normalPath((string) ($context['path'] ?? '/'));
        $base = rtrim((string) ($profile['base'] ?? ''), '/');
        if ($base === '' && ($context['host'] ?? '') !== '' && preg_match('~^[a-z0-9.-]+(:\d+)?$~i', (string) $context['host'])) {
            $base = 'https://' . strtolower((string) $context['host']);
        }

        // <html lang dir>
        $lang = '';
        if (preg_match('~<html\b([^>]*)>~i', $html, $m, PREG_OFFSET_CAPTURE)) {
            $attributes = self::attributes($m[1][0]);
            $lang = strtolower((string) ($attributes['lang'] ?? ''));
            $add = '';
            if ($lang === '' && ($profile['language'] ?? '') !== '') {
                $lang = strtolower((string) $profile['language']);
                $add .= ' lang="' . self::e($lang) . '"';
            }
            if (!isset($attributes['dir']) && $lang !== '') {
                $add .= ' dir="' . (in_array(explode('-', $lang)[0], self::RTL, true) ? 'rtl' : 'ltr') . '"';
            }
            if ($add !== '') {
                $tagEnd = $m[0][1] + strlen($m[0][0]) - 1;
                if (substr($m[0][0], -2) === '/>') $tagEnd--;
                $html = substr($html, 0, $tagEnd) . $add . substr($html, $tagEnd);
            }
        }
        $lang = $lang !== '' ? $lang : strtolower((string) ($profile['language'] ?? ''));
        $short = explode('-', $lang)[0];

        $headStart = stripos($html, '<head');
        $headOpenEnd = strpos($html, '>', (int) $headStart);
        $headEnd = stripos($html, '</head>');
        if ($headOpenEnd === false || $headEnd === false || $headEnd < $headOpenEnd) return $html;
        $head = substr($html, $headOpenEnd + 1, $headEnd - $headOpenEnd - 1);
        $tags = self::headTags($head);
        $meta = $tags['meta'];
        $links = $tags['links'];
        $title = self::text((string) ($tags['title'] ?? ''));

        $first = [];   // right after <head>
        $add = [];     // before </head>

        if (!self::hasMetaCharset($head)) $first[] = '<meta charset="utf-8">';
        if (!isset($meta['viewport'])) $first[] = '<meta name="viewport" content="width=device-width, initial-scale=1">';

        $ok = $status >= 200 && $status < 300;
        $noindex = !empty($page['noindex']) || str_contains(strtolower((string) ($context['robots_header'] ?? '')), 'noindex')
            || str_contains(strtolower((string) ($meta['robots'] ?? '')), 'noindex');
        if (!empty($page['noindex']) && !isset($meta['robots'])) $add[] = '<meta name="robots" content="noindex">';

        $canonical = self::firstLink($links, 'canonical');
        $pageUrl = $canonical !== null ? self::absolute($canonical, $base) : ($base !== '' ? $base . $path : '');
        if ($ok && $canonical === null && $base !== '') $add[] = '<link rel="canonical" href="' . self::e($pageUrl) . '">';

        $description = (string) ($meta['description'] ?? '');
        $siteName = (string) ($profile['name'] ?? '');

        // Language versions the page names itself (hreflang), for og:locale:alternate.
        $alternates = [];
        foreach ($links as $link) {
            if (in_array('alternate', $link['rel'], true) && isset($link['hreflang']) && strtolower($link['hreflang']) !== 'x-default') {
                $alternates[strtolower($link['hreflang'])] = self::absolute((string) ($link['href'] ?? ''), $base);
            }
        }

        $image = self::pageImage($page, $meta, $profile, $base, (string) ($context['root'] ?? ''));
        $article = self::isArticle($page, $meta, $path);

        if ($ok) {
            $og = [];
            if (!isset($meta['og:title']) && ($t = (string) ($page['og_title'] ?? $page['meta_title'] ?? '')) . $title !== '') {
                $og['og:title'] = self::text($t !== '' ? $t : $title);
            }
            if (!isset($meta['og:description']) && $description !== '') $og['og:description'] = $description;
            if (!isset($meta['og:url']) && $pageUrl !== '') $og['og:url'] = $pageUrl;
            if (!isset($meta['og:type'])) $og['og:type'] = $article ? 'article' : 'website';
            if (!isset($meta['og:site_name']) && $siteName !== '') $og['og:site_name'] = $siteName;
            if (!isset($meta['og:locale']) && $short !== '') $og['og:locale'] = self::locale($lang, $profile);
            $add = array_merge($add, self::metaTags($og, 'property'));
            if (!isset($meta['og:locale:alternate'])) {
                foreach (array_keys($alternates) as $code) {
                    if ($code === $lang || explode('-', $code)[0] === $short) continue;
                    $add[] = '<meta property="og:locale:alternate" content="' . self::e(self::locale($code, $profile)) . '">';
                }
            }
            if ($image !== null) {
                $existing = $meta['og:image'] ?? null;
                if ($existing === null) {
                    $add[] = '<meta property="og:image" content="' . self::e($image['url']) . '">';
                }
                if ($existing === null || self::absolute($existing, $base) === $image['url']) {
                    if (!isset($meta['og:image:width']) && !empty($image['width'])) {
                        $add[] = '<meta property="og:image:width" content="' . (int) $image['width'] . '">';
                        $add[] = '<meta property="og:image:height" content="' . (int) $image['height'] . '">';
                    }
                    if (!isset($meta['og:image:alt']) && ($image['alt'] ?? '') !== '') {
                        $add[] = '<meta property="og:image:alt" content="' . self::e($image['alt']) . '">';
                    }
                }
            }
            if ($article) {
                if (!isset($meta['article:published_time']) && ($d = self::date($page['published'] ?? $page['date'] ?? null)) !== null) {
                    $add[] = '<meta property="article:published_time" content="' . self::e($d) . '">';
                }
                if (!isset($meta['article:modified_time']) && ($d = self::date($page['modified'] ?? $page['updated'] ?? null)) !== null) {
                    $add[] = '<meta property="article:modified_time" content="' . self::e($d) . '">';
                }
            }
            if (!isset($meta['twitter:card'])) {
                $add[] = '<meta name="twitter:card" content="' . ($image !== null || isset($meta['og:image']) ? 'summary_large_image' : 'summary') . '">';
            }
        }

        // Presentation: on every HTML page, also a 404.
        if (!isset($meta['theme-color']) && ($profile['theme_color'] ?? '') !== '') {
            $add[] = '<meta name="theme-color" content="' . self::e((string) $profile['theme_color']) . '">';
        }
        if (!isset($meta['color-scheme']) && ($profile['color_scheme'] ?? '') !== '') {
            $add[] = '<meta name="color-scheme" content="' . self::e((string) $profile['color_scheme']) . '">';
        }
        $icons = is_array($profile['icons'] ?? null) ? $profile['icons'] : [];
        $hasIcon = false; $hasSvg = false; $hasApple = false;
        foreach ($links as $link) {
            if (in_array('icon', $link['rel'], true)) {
                $hasIcon = true;
                if (str_contains(strtolower((string) ($link['type'] ?? '')), 'svg') || str_ends_with(strtolower((string) ($link['href'] ?? '')), '.svg')) $hasSvg = true;
            }
            if (in_array('apple-touch-icon', $link['rel'], true) || in_array('apple-touch-icon-precomposed', $link['rel'], true)) $hasApple = true;
        }
        if (!$hasIcon && !empty($icons['ico'])) $add[] = '<link rel="icon" href="' . self::e($icons['ico']) . '" sizes="32x32">';
        if (!$hasIcon && !$hasSvg && !empty($icons['svg'])) $add[] = '<link rel="icon" href="' . self::e($icons['svg']) . '" type="image/svg+xml">';
        if (!$hasApple && !empty($icons['apple'])) $add[] = '<link rel="apple-touch-icon" href="' . self::e($icons['apple']) . '">';
        if (self::firstLink($links, 'manifest') === null && ($profile['manifest'] ?? '') !== '') {
            $add[] = '<link rel="manifest" href="' . self::e((string) $profile['manifest']) . '">';
        }

        if ($ok) {
            // The page as Markdown (MarkdownExport, the .md address of every page).
            if (!self::hasAlternateType($links, 'text/markdown') && !empty($profile['markdown'])) {
                $md = self::markdownPath($path, (string) ($context['root'] ?? ''));
                if ($md !== null) $add[] = '<link rel="alternate" type="text/markdown" href="' . self::e($md) . '"' . ($title !== '' ? ' title="' . self::e($title) . '"' : '') . '>';
            }
            // The llms.txt that covers this page (llmstxt.org: rel="describedby"), the one of its language.
            // Discovery groups pages by language folder, even when the HTML only names the base language.
            $folder = explode('/', ltrim($path, '/'), 2)[0];
            $code = in_array($folder, $profile['languages'] ?? [], true) && explode('-', $folder)[0] === $short ? $folder : $lang;
            $llms = $profile['llms'][$code] ?? $profile['llms'][$short] ?? $profile['llms'][(string) ($profile['language'] ?? '')] ?? null;
            if (is_string($llms) && self::firstLink($links, 'describedby') === null) {
                $add[] = '<link rel="describedby" href="' . self::e($llms) . '">';
            }
            $feed = $profile['feeds'][$code] ?? $profile['feeds'][$short] ?? $profile['feeds'][(string) ($profile['language'] ?? '')] ?? null;
            if (is_array($feed) && !self::hasAlternateType($links, 'application/rss+xml') && !self::hasAlternateType($links, 'application/atom+xml')) {
                $add[] = '<link rel="alternate" type="application/rss+xml" href="' . self::e((string) $feed['href']) . '" title="' . self::e((string) ($feed['title'] ?? $siteName)) . '">';
            }
        }

        // JSON-LD: everything the page has plus what is missing, as one @graph.
        $graph = null;
        if ($ok && $base !== '') {
            [$html, $nodes, $context0] = self::takeJsonLd($html);
            $graph = self::graph($nodes, $profile, [
                'base' => $base, 'url' => $pageUrl !== '' ? $pageUrl : $base . $path, 'path' => $path, 'lang' => $lang,
                'title' => $title, 'description' => $description, 'page' => $page, 'image' => $image, 'article' => $article,
                'noindex' => $noindex, 'root' => (string) ($context['root'] ?? ''), 'meta' => $meta,
            ]);
            if ($graph !== null) {
                $add[] = '<script type="application/ld+json">' . self::json(['@context' => $context0 ?? 'https://schema.org', '@graph' => $graph]) . '</script>';
            }
        }

        if ($first === [] && $add === []) return $html;
        $headStart = stripos($html, '<head');
        $headOpenEnd = strpos($html, '>', (int) $headStart);
        $headEnd = stripos($html, '</head>');
        if ($headOpenEnd === false || $headEnd === false) return $html;
        $indent = preg_match('~\n([ \t]*)</head>~i', $html, $im) ? $im[1] . '  ' : '  ';
        $before = $add === [] ? '' : '<!-- VoxelSite: completed head -->' . "\n" . $indent . implode("\n" . $indent, $add) . "\n" . ($im[1] ?? '');
        if ($before !== '') {
            // Keep the indentation of </head> itself.
            $lineStart = strrpos(substr($html, 0, $headEnd), "\n");
            $onlyIndent = $lineStart !== false && trim(substr($html, $lineStart + 1, $headEnd - $lineStart - 1)) === '';
            $html = $onlyIndent
                ? substr($html, 0, $lineStart + 1) . $indent . $before . substr($html, $headEnd)
                : substr($html, 0, $headEnd) . "\n" . $indent . $before . substr($html, $headEnd);
        }
        if ($first !== []) {
            $html = substr($html, 0, $headOpenEnd + 1) . "\n" . $indent . implode("\n" . $indent, $first) . substr($html, $headOpenEnd + 1);
        }
        return $html;
    }

    // ── JSON-LD ─────────────────────────────────────────────────────────────────────────────────────────────────────

    /**
     * Take every plain JSON-LD block out of the page: [html without them, the nodes, the @context they used]. A block
     * that does not parse stays where it is (the SEO check reports it).
     */
    public static function takeJsonLd(string $html): array
    {
        $nodes = [];
        $context = null;
        $html = (string) preg_replace_callback('~[ \t]*<script\b([^>]*)>(.*?)</script>[ \t]*\n?~is', static function (array $m) use (&$nodes, &$context): string {
            $attributes = self::attributes($m[1]);
            if (strtolower(trim((string) ($attributes['type'] ?? ''))) !== 'application/ld+json') return $m[0];
            if (array_diff(array_keys($attributes), ['type', 'nonce', 'data-voxelsite', 'class']) !== []) return $m[0];
            $data = json_decode(html_entity_decode(trim($m[2]), ENT_QUOTES | ENT_HTML5, 'UTF-8'), true);
            if (!is_array($data)) $data = json_decode(trim($m[2]), true);
            if (!is_array($data)) return $m[0];
            $list = array_is_list($data) ? $data : (isset($data['@graph']) && is_array($data['@graph']) ? $data['@graph'] : [$data]);
            if (!array_is_list($data) && isset($data['@context']) && is_string($data['@context']) && $context === null) {
                $context = str_contains($data['@context'], 'schema.org') ? 'https://schema.org' : null;
            }
            foreach ($list as $node) {
                if (!is_array($node) || array_is_list($node)) continue;
                if (isset($node['@context']) && !str_contains(json_encode($node['@context']) ?: '', 'schema.org')) return $m[0];
                unset($node['@context']);
                $nodes[] = $node;
            }
            return '';
        }, $html);
        return [$html, $nodes, $context];
    }

    /** The @graph for a page: the nodes it had, merged where they describe the same thing, plus what is missing. */
    public static function graph(array $nodes, array $profile, array $c): ?array
    {
        $base = $c['base'];
        $url = $c['url'];
        $orgId = $base . '/#organization';
        $siteId = $base . '/#website';
        $pageId = $url . '#webpage';
        $lang = $c['lang'] !== '' ? $c['lang'] : (string) ($profile['language'] ?? '');

        $org = null; $site = null; $webPage = null; $crumbs = null; $articles = []; $other = [];
        foreach ($nodes as $node) {
            $types = self::types($node);
            if (array_intersect($types, self::ORGANIZATION_TYPES) && !array_intersect($types, self::PAGE_TYPES)) {
                if ($org === null) { $org = $node; continue; }
                if (self::sameThing($org, $node, $orgId)) { $org = self::merge($org, $node); continue; }
            } elseif (in_array('WebSite', $types, true)) {
                $site = $site === null ? $node : self::merge($site, $node);
                continue;
            } elseif (array_intersect($types, self::PAGE_TYPES)) {
                if ($webPage === null) { $webPage = $node; continue; }
                // Two page nodes (a WebPage and a FAQPage of the same page): one node with the more specific type.
                $specific = in_array('WebPage', self::types($webPage), true) && count(self::types($webPage)) === 1;
                $webPage = self::merge($webPage, $node);
                if ($specific) $webPage['@type'] = $node['@type'];
                continue;
            } elseif (in_array('BreadcrumbList', $types, true)) {
                if ($crumbs === null) { $crumbs = $node; continue; }
            } elseif (array_intersect($types, self::ARTICLE_TYPES)) {
                $articles[] = $node;
                continue;
            }
            $other[] = $node;
        }

        // Organisation: the page's own, completed with the one from the profile (the homepage of the site), or that one.
        $profileOrg = is_array($profile['organization'] ?? null) ? $profile['organization'] : null;
        if ($org === null && $profileOrg !== null) $org = $profileOrg;
        elseif ($org !== null && $profileOrg !== null && self::sameThing($org, $profileOrg, $orgId)) $org = self::merge($org, $profileOrg);
        if ($org === null && ($profile['name'] ?? '') !== '') $org = ['@type' => 'Organization', 'name' => $profile['name'], 'url' => $base . '/'];
        if ($org !== null) {
            if (!isset($org['@id']) || self::sameThing($org, ['@id' => $orgId], $orgId)) $org['@id'] = $orgId;
            $orgId = (string) $org['@id'];
            $org += ['url' => $base . '/'];
            if (!isset($org['logo']) && is_array($profile['logo'] ?? null)) $org['logo'] = $profile['logo'];
        }

        // WebSite
        $profileSite = is_array($profile['website'] ?? null) ? $profile['website'] : null;
        if ($site === null) $site = $profileSite ?? ['@type' => 'WebSite'];
        elseif ($profileSite !== null) $site = self::merge($site, $profileSite);
        $site['@id'] = $site['@id'] ?? $siteId;
        $siteId = (string) $site['@id'];
        $site += ['url' => $base . '/', 'name' => (string) ($profile['name'] ?? ($org['name'] ?? ''))];
        if (!isset($site['inLanguage'])) {
            $languages = array_values(array_unique(array_filter(array_map('strval', (array) ($profile['languages'] ?? [$lang])))));
            if ($languages !== []) $site['inLanguage'] = count($languages) === 1 ? $languages[0] : $languages;
        }
        if ($org !== null && !isset($site['publisher'])) $site['publisher'] = ['@id' => $orgId];
        if ($site['name'] === '') unset($site['name']);

        // BreadcrumbList for every page below the homepage of its language.
        if ($crumbs === null) {
            $items = self::breadcrumbs($c['path'], $profile, $base, $c['title'], $c['page']);
            if (count($items) > 1) {
                $crumbs = ['@type' => 'BreadcrumbList', 'itemListElement' => []];
                foreach ($items as $i => $item) {
                    $crumbs['itemListElement'][] = ['@type' => 'ListItem', 'position' => $i + 1, 'name' => $item['name'], 'item' => $item['url']];
                }
            }
        }
        if ($crumbs !== null) $crumbs['@id'] = $crumbs['@id'] ?? $url . '#breadcrumb';

        // An article without its own schema: a page that says it is one (og_type article, or a date of publication in a
        // folder of posts) gets a BlogPosting.
        if ($articles === [] && $c['article']) {
            $articles[] = ['@type' => 'BlogPosting'];
        }
        $image = $c['image'];
        foreach ($articles as $i => $article) {
            $article['@id'] = $article['@id'] ?? $url . '#article';
            $article += ['headline' => self::headline($c), 'url' => $url];
            if (!isset($article['description']) && $c['description'] !== '') $article['description'] = $c['description'];
            if (!isset($article['image']) && $image !== null) $article['image'] = $image['url'];
            if (!isset($article['datePublished']) && ($d = self::date($c['page']['published'] ?? $c['page']['date'] ?? $c['meta']['article:published_time'] ?? null)) !== null) $article['datePublished'] = $d;
            if (!isset($article['dateModified']) && ($d = self::date($c['page']['modified'] ?? $c['page']['updated'] ?? $c['meta']['article:modified_time'] ?? null)) !== null) $article['dateModified'] = $d;
            if (!isset($article['dateModified']) && isset($article['datePublished'])) $article['dateModified'] = $article['datePublished'];
            if (!isset($article['author'])) {
                $author = self::author($c['page'], $profile, $base);
                if ($author !== null) $article['author'] = $author;
                elseif ($org !== null) $article['author'] = ['@id' => $orgId];
            }
            if (!isset($article['publisher']) && $org !== null) $article['publisher'] = ['@id' => $orgId];
            if (!isset($article['mainEntityOfPage'])) $article['mainEntityOfPage'] = ['@id' => $pageId];
            if (!isset($article['inLanguage']) && $lang !== '') $article['inLanguage'] = $lang;
            $articles[$i] = $article;
        }

        // WebPage: the page's own type when it has one (FAQPage, ProfilePage ...), otherwise WebPage.
        if ($webPage === null) $webPage = ['@type' => self::pageType($c['path'], $profile)];
        if (!isset($webPage['@id'])) $webPage['@id'] = $pageId;
        $pageId = (string) $webPage['@id'];
        foreach ($articles as $i => $article) {
            if (($article['mainEntityOfPage']['@id'] ?? null) === $url . '#webpage') $articles[$i]['mainEntityOfPage'] = ['@id' => $pageId];
        }
        $webPage += ['url' => $url];
        if (!isset($webPage['name']) && $c['title'] !== '') $webPage['name'] = $c['title'];
        if (!isset($webPage['description']) && $c['description'] !== '') $webPage['description'] = $c['description'];
        if (!isset($webPage['inLanguage']) && $lang !== '') $webPage['inLanguage'] = $lang;
        if (!isset($webPage['isPartOf'])) $webPage['isPartOf'] = ['@id' => $siteId];
        if ($crumbs !== null && !isset($webPage['breadcrumb'])) $webPage['breadcrumb'] = ['@id' => $crumbs['@id']];
        if ($image !== null && !isset($webPage['primaryImageOfPage'])) $webPage['primaryImageOfPage'] = ['@type' => 'ImageObject', 'url' => $image['url']]
            + (!empty($image['width']) ? ['width' => (int) $image['width'], 'height' => (int) $image['height']] : []);
        if (!isset($webPage['datePublished']) && ($d = self::date($c['page']['published'] ?? $c['page']['date'] ?? null)) !== null) $webPage['datePublished'] = $d;
        if (!isset($webPage['dateModified']) && ($d = self::date($c['page']['modified'] ?? $c['page']['updated'] ?? null)) !== null) $webPage['dateModified'] = $d;
        if ($articles !== [] && !isset($webPage['mainEntity'])) $webPage['mainEntity'] = ['@id' => $articles[0]['@id']];
        if ($org !== null && rtrim($url, '/') === rtrim($base, '/') && !isset($webPage['about'])) $webPage['about'] = ['@id' => $orgId];

        $graph = [];
        foreach ([$site, $org, $webPage, $crumbs] as $node) if ($node !== null) $graph[] = $node;
        foreach (array_merge($articles, $other) as $node) $graph[] = $node;
        return $graph;
    }

    /** Home > parent pages > this page, from the page titles in the profile (each language its own home). */
    private static function breadcrumbs(string $path, array $profile, string $base, string $title, array $page): array
    {
        $pages = is_array($profile['pages'] ?? null) ? $profile['pages'] : [];
        $languages = array_map('strval', (array) ($profile['languages'] ?? []));
        $segments = array_values(array_filter(explode('/', trim($path, '/')), 'strlen'));
        $home = '/';
        if ($segments !== [] && in_array($segments[0], $languages, true) && $segments[0] !== ($profile['language'] ?? '')) {
            $home = '/' . array_shift($segments) . '/';
        }
        if ($segments === []) return [['name' => '', 'url' => $base . $home]];
        $name = static function (string $p) use ($pages): ?string {
            foreach ([$p, rtrim($p, '/'), rtrim($p, '/') . '/'] as $key) {
                if (isset($pages[$key]['name']) && $pages[$key]['name'] !== '') return (string) $pages[$key]['name'];
            }
            return null;
        };
        $items = [['name' => (string) (($profile['name'] ?? '') !== '' ? $profile['name'] : 'Home'), 'url' => $base . $home]];
        $prefix = rtrim($home, '/');
        $last = count($segments) - 1;
        foreach ($segments as $i => $segment) {
            $prefix .= '/' . $segment;
            if ($i === $last) {
                $own = (string) ($page['breadcrumb'] ?? $page['nav_title'] ?? '');
                $items[] = ['name' => $own !== '' ? $own : ($name($prefix) ?? self::shortTitle($title, $profile)), 'url' => $base . $path];
                continue;
            }
            $n = $name($prefix);
            if ($n !== null) $items[] = ['name' => $n, 'url' => $base . (isset($pages[$prefix]) ? $prefix : $prefix . '/')];
        }
        return array_values(array_filter($items, static fn($item) => $item['name'] !== ''));
    }

    private static function pageType(string $path, array $profile): string
    {
        $types = is_array($profile['page_types'] ?? null) ? $profile['page_types'] : [];
        return (string) ($types[$path] ?? $types[rtrim($path, '/')] ?? 'WebPage');
    }

    private static function author(array $page, array $profile, string $base): ?array
    {
        $name = $page['author'] ?? null;
        if (is_array($name)) return $name;
        if (!is_string($name) || trim($name) === '') return null;
        return ['@type' => 'Person', 'name' => $name];
    }

    private static function headline(array $c): string
    {
        $page = $c['page'];
        $text = (string) ($page['heading'] ?? $page['title'] ?? '');
        if ($text === '') $text = self::shortTitle($c['title'], []);
        return mb_substr(self::text($text), 0, 110);
    }

    private static function shortTitle(string $title, array $profile): string
    {
        $name = (string) ($profile['name'] ?? '');
        if ($name !== '') $title = (string) preg_replace('~\s*[|·–—-]\s*' . preg_quote($name, '~') . '\s*$~u', '', $title);
        return trim($title);
    }

    private static function sameThing(array $a, array $b, string $id): bool
    {
        if (isset($a['@id'], $b['@id'])) return $a['@id'] === $b['@id'];
        if (isset($a['@id']) && $a['@id'] !== $id) return false;
        if (isset($b['@id']) && $b['@id'] !== $id) return false;
        $na = strtolower(trim((string) ($a['name'] ?? ''))); $nb = strtolower(trim((string) ($b['name'] ?? '')));
        return $na === '' || $nb === '' || $na === $nb;
    }

    /** $a wins; $b fills what $a lacks. A more specific @type of $b is kept next to that of $a only when $a had none. */
    private static function merge(array $a, array $b): array
    {
        foreach ($b as $key => $value) {
            if ($key === '@type' || $key === '@id') continue;
            if (!array_key_exists($key, $a)) $a[$key] = $value;
            elseif ($key === 'sameAs') $a[$key] = array_values(array_unique(array_merge((array) $a[$key], (array) $value)));
        }
        if (!isset($a['@type']) && isset($b['@type'])) $a['@type'] = $b['@type'];
        if (!isset($a['@id']) && isset($b['@id'])) $a['@id'] = $b['@id'];
        return $a;
    }

    private static function types(array $node): array
    {
        return array_map('strval', (array) ($node['@type'] ?? []));
    }

    // ── The page ────────────────────────────────────────────────────────────────────────────────────────────────────

    private static function isArticle(array $page, array $meta, string $path): bool
    {
        // og:type article counts only with a date of publication: a static page that calls itself an article (about,
        // privacy) is not a post.
        $dated = !empty($page['published']) || !empty($page['date']) || !empty($meta['article:published_time']);
        if (strtolower((string) ($meta['og:type'] ?? $page['og_type'] ?? '')) === 'article') return $dated;
        if (empty($page['published']) || in_array($page['type'] ?? '', ['page', 'website'], true)) return false;
        if (in_array($page['type'] ?? '', ['post', 'article'], true)) return true;
        // A dated page in a folder of pages (blog/..., /sv/blogg/...), not a page at the top of its language.
        $segments = array_values(array_filter(explode('/', trim($path, '/')), 'strlen'));
        if ($segments !== [] && preg_match('~^[a-z]{2}$~', $segments[0])) array_shift($segments);
        return count($segments) >= 2;
    }

    /** The share image: the page's own og:image, $page['image'], or the site's; with size and alt where known. */
    private static function pageImage(array $page, array $meta, array $profile, string $base, string $root): ?array
    {
        $url = null; $alt = ''; $width = null; $height = null;
        if (isset($meta['og:image']) && $meta['og:image'] !== '') {
            $url = self::absolute($meta['og:image'], $base);
            $alt = (string) ($meta['og:image:alt'] ?? $page['image_alt'] ?? '');
            $width = $meta['og:image:width'] ?? null; $height = $meta['og:image:height'] ?? null;
        } elseif (is_string($page['image'] ?? null) && $page['image'] !== '') {
            $url = self::absolute($page['image'], $base);
            $alt = (string) ($page['image_alt'] ?? '');
            $width = $page['image_width'] ?? null; $height = $page['image_height'] ?? null;
        } elseif (is_array($profile['image'] ?? null) && ($profile['image']['url'] ?? '') !== '') {
            return $profile['image'];
        } else {
            return null;
        }
        if ((!$width || !$height) && $root !== '' && $base !== '' && str_starts_with($url, $base . '/')) {
            $size = self::localImageSize($root, substr($url, strlen($base)), $profile);
            if ($size !== null) [$width, $height] = $size;
        }
        if ((!$width || !$height) && is_array($profile['image'] ?? null) && ($profile['image']['url'] ?? '') === $url) {
            $width = $profile['image']['width'] ?? null; $height = $profile['image']['height'] ?? null;
        }
        return ['url' => $url, 'alt' => self::text($alt), 'width' => $width ? (int) $width : null, 'height' => $height ? (int) $height : null];
    }

    private static function localImageSize(string $root, string $path, array $profile): ?array
    {
        $path = rawurldecode((string) parse_url($path, PHP_URL_PATH));
        if (isset($profile['image_sizes'][$path])) return $profile['image_sizes'][$path];
        if ($path === '' || str_contains($path, '..') || str_contains($path, "\0")) return null;
        $file = $root . $path;
        if (!is_file($file) || is_link($file)) return null;
        $real = realpath($file);
        if ($real === false || !str_starts_with($real, rtrim((string) realpath($root), '/') . '/')) return null;
        $size = @getimagesize($real);
        return is_array($size) && $size[0] > 0 ? [$size[0], $size[1]] : null;
    }

    private static function markdownPath(string $path, string $root): ?string
    {
        if (!class_exists(MarkdownExport::class, false)) {
            $file = __DIR__ . '/MarkdownExport.php';
            if (!is_file($file)) return null;
            require_once $file;
        }
        if (!method_exists(MarkdownExport::class, 'markdownPath')) return null;
        return MarkdownExport::markdownPath($path);
    }

    // ── HTML helpers ────────────────────────────────────────────────────────────────────────────────────────────────

    /** @return array{meta: array<string,string>, links: list<array<string,mixed>>, title: ?string} */
    public static function headTags(string $head): array
    {
        // Leave out what is inside <noscript>, <template> and comments: it is not part of the head as a browser reads it.
        $head = (string) preg_replace('~<!--.*?-->|<(noscript|template)\b.*?</\1>~is', '', $head);
        $meta = [];
        $links = [];
        $title = null;
        if (preg_match('~<title\b[^>]*>(.*?)</title>~is', $head, $m)) $title = $m[1];
        preg_match_all('~<(meta|link)\b([^>]*)>~i', $head, $all, PREG_SET_ORDER);
        foreach ($all as $tag) {
            $a = self::attributes($tag[2]);
            if (strtolower($tag[1]) === 'meta') {
                $key = strtolower((string) ($a['property'] ?? $a['name'] ?? ($a['http-equiv'] ?? '')));
                if ($key === '' || isset($meta[$key])) continue;
                $meta[$key] = html_entity_decode((string) ($a['content'] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            } else {
                $a['rel'] = array_values(array_filter(preg_split('~\s+~', strtolower((string) ($a['rel'] ?? ''))) ?: [], 'strlen'));
                if (isset($a['href'])) $a['href'] = html_entity_decode((string) $a['href'], ENT_QUOTES | ENT_HTML5, 'UTF-8');
                $links[] = $a;
            }
        }
        return ['meta' => $meta, 'links' => $links, 'title' => $title];
    }

    public static function attributes(string $source): array
    {
        $attributes = [];
        preg_match_all('~([^\s=/>"\']+)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>"\']+)))?~', $source, $all, PREG_SET_ORDER);
        foreach ($all as $a) {
            $name = strtolower($a[1]);
            if (isset($attributes[$name])) continue;
            $attributes[$name] = $a[2] ?? '';
            if (($a[3] ?? '') !== '') $attributes[$name] = $a[3];
            if (($a[4] ?? '') !== '') $attributes[$name] = $a[4];
        }
        return $attributes;
    }

    private static function hasMetaCharset(string $head): bool
    {
        return (bool) preg_match('~<meta\b[^>]*\bcharset\s*=~i', $head);
    }

    private static function firstLink(array $links, string $rel): ?string
    {
        foreach ($links as $link) if (in_array($rel, $link['rel'], true) && isset($link['href'])) return (string) $link['href'];
        return null;
    }

    private static function hasAlternateType(array $links, string $type): bool
    {
        foreach ($links as $link) {
            if (in_array('alternate', $link['rel'], true) && strtolower(trim((string) ($link['type'] ?? ''))) === $type) return true;
        }
        return false;
    }

    private static function metaTags(array $values, string $attribute): array
    {
        $out = [];
        foreach ($values as $key => $value) {
            if ($value === '' || $value === null) continue;
            $out[] = '<meta ' . $attribute . '="' . self::e((string) $key) . '" content="' . self::e((string) $value) . '">';
        }
        return $out;
    }

    private static function locale(string $code, array $profile): string
    {
        $code = strtolower($code);
        if (isset($profile['locales'][$code])) return (string) $profile['locales'][$code];
        if (preg_match('~^([a-z]{2,3})-([a-z]{2})$~', $code, $m)) return $m[1] . '_' . strtoupper($m[2]);
        return self::LOCALES[$code] ?? $code;
    }

    private static function absolute(string $url, string $base): string
    {
        $url = trim($url);
        if ($url === '' || preg_match('~^https?://~i', $url)) return $url;
        if (str_starts_with($url, '//')) return 'https:' . $url;
        if ($base === '') return $url;
        return $base . (str_starts_with($url, '/') ? $url : '/' . $url);
    }

    private static function normalPath(string $path): string
    {
        $path = '/' . ltrim($path, '/');
        $path = (string) preg_replace('~/{2,}~', '/', $path);
        if (preg_match('~^(.*?)/index(?:\.php)?$~', $path, $m)) $path = $m[1] . '/';
        $path = (string) preg_replace('~\.php$~', '', $path);
        // Percent-encode what is not allowed in a URL path (spaces, quotes), keep what is.
        return (string) preg_replace_callback('#[^A-Za-z0-9\-._~!$&\'()*+,;=:@/%]#', static fn($m) => rawurlencode($m[0]), $path);
    }

    private static function date(mixed $value): ?string
    {
        if (!is_string($value) || trim($value) === '') return null;
        $value = trim($value);
        if (preg_match('~^\d{4}-\d{2}-\d{2}$~', $value)) return $value;
        $time = strtotime($value);
        return $time === false ? null : date('c', $time);
    }

    private static function text(string $value): string
    {
        return trim((string) preg_replace('~\s+~u', ' ', html_entity_decode(strip_tags($value), ENT_QUOTES | ENT_HTML5, 'UTF-8')));
    }

    private static function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }

    private static function json(array $data): string
    {
        // "</" never ends the script element early.
        return str_replace('</', '<\/', (string) json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE));
    }

    private static function isHtmlResponse(): bool
    {
        $type = self::headerValue('Content-Type');
        return $type === null || stripos($type, 'text/html') !== false || stripos($type, 'application/xhtml') !== false;
    }

    private static function headerValue(string $name): ?string
    {
        $value = null;
        foreach (headers_list() as $header) {
            if (stripos($header, $name . ':') === 0) $value = trim(substr($header, strlen($name) + 1));
        }
        return $value;
    }
}
