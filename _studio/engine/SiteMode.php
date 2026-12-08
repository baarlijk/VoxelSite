<?php
declare(strict_types=1);

namespace VoxelSite;

/**
 * How a site is edited and published.
 *
 *   direct  The site is plain PHP files. Whoever edits it (a person over FTP, git, rsync or an agent) writes the files in
 *           the site folder itself. There is no private draft, no change review, no revision history and no hashing of
 *           the site, so cost does not grow with the number of pages or the size of the media. `php _studio/site-mode.php build`
 *           makes the derived files (CSS, sitemap, robots, llms.txt) once after a batch of changes.
 *   studio  Edits go through the Studio: a private draft, reviewed change sets, history and rollback, and a publish step.
 *
 * A site without a setting is `studio`, as every release before this one behaved. A new installation is made `direct`.
 * Set it with the environment variable VS_SITE_MODE or the key "site_mode" in data/config.json
 * (`php _studio/site-mode.php direct|studio` does this, and takes the existing files over when it turns the Studio on).
 */
final class SiteMode
{
    public const DIRECT = 'direct';
    public const STUDIO = 'studio';
    private static ?string $mode = null;

    public static function current(): string
    {
        if (self::$mode !== null) return self::$mode;
        $mode = getenv('VS_SITE_MODE');
        if (!is_string($mode) || $mode === '') {
            $path = self::configPath();
            $config = is_file($path) ? json_decode((string) file_get_contents($path), true) : null;
            $mode = is_array($config) && is_string($config['site_mode'] ?? null) ? $config['site_mode'] : self::STUDIO;
        }
        return self::$mode = ($mode === self::DIRECT ? self::DIRECT : self::STUDIO);
    }

    public static function isDirect(): bool { return self::current() === self::DIRECT; }

    /** Store the mode in data/config.json. Callers that switch to studio must first take the existing files over. */
    public static function store(string $mode): void
    {
        if ($mode !== self::DIRECT && $mode !== self::STUDIO) throw new \InvalidArgumentException('Use "direct" or "studio".');
        $path = self::configPath();
        $config = is_file($path) ? json_decode((string) file_get_contents($path), true) : [];
        if (!is_array($config)) throw new \RuntimeException('config.json is corrupted or empty');
        $config['site_mode'] = $mode;
        $temporary = $path . '.' . bin2hex(random_bytes(4)) . '.tmp';
        if (file_put_contents($temporary, json_encode($config, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n", LOCK_EX) === false
            || !rename($temporary, $path)) {
            @unlink($temporary);
            throw new \RuntimeException('Cannot write config.json.');
        }
        self::$mode = null;
    }

    /** Studio-only operations (drafts, reviews, history, rollback) refuse clearly on a direct site. */
    public static function requireStudio(string $what): void
    {
        if (self::isDirect()) {
            throw new Agent\OperationException('feature_disabled', $what . ' is not available: this site is in direct mode and works like plain PHP. Edit its files in the site folder and run "php _studio/site-mode.php build"; turn on the Studio for this site with "php _studio/site-mode.php studio" when it needs drafts, reviews and rollback.');
        }
    }

    /** Forget the cached mode (tests and long-running processes). */
    public static function reset(): void { self::$mode = null; }

    private static function configPath(): string { return getenv('VS_TEST_SITE_CONFIG') ?: dirname(__DIR__) . '/data/config.json'; }
}
