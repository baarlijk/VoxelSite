<?php
declare(strict_types=1);

// The size limits of a site are a switch, decided once per request before the first class constant is read.
//
//   off (default)  No fixed limits on files, bytes or storage. What the host can really do is the limit: PHP memory for
//                  what an operation holds in memory, free disk space for what it keeps on disk. An operation that does
//                  not fit stops early with a clear message instead of failing half way.
//   legacy         The numbers that shipped before (500 files and 32 MiB for a draft, 700 files for a publication, and
//                  so on), with their reservations. Used by the tests that exercise those limits.
//
// Set it with the environment variable VS_SITE_LIMITS or the key "site_limits" in data/config.json.
namespace {
if (!defined('VS_SITE_LIMITS_OFF')) {
    $vsMode = getenv('VS_SITE_LIMITS');
    if (!is_string($vsMode) || $vsMode === '') {
        $vsConfig = is_file(dirname(__DIR__) . '/data/config.json') ? file_get_contents(dirname(__DIR__) . '/data/config.json') : false;
        $vsConfig = is_string($vsConfig) ? json_decode($vsConfig, true) : null;
        $vsMode = is_array($vsConfig) && is_string($vsConfig['site_limits'] ?? null) ? $vsConfig['site_limits'] : 'off';
    }
    define('VS_SITE_LIMITS_OFF', $vsMode !== 'legacy');
    $vsMemory = trim((string) ini_get('memory_limit'));
    $vsBytes = $vsMemory === '-1' || $vsMemory === '' ? 1 << 50
        : max(33554432, (int) floor(((int) $vsMemory * match (strtolower(substr($vsMemory, -1))) {
            'g' => 1073741824, 'm' => 1048576, 'k' => 1024, default => 1,
        } - 33554432) / 3));
    define('VS_SITE_BYTES', $vsBytes);
    define('VS_SITE_MEMORY', $vsMemory === '-1' || $vsMemory === '' ? \PHP_INT_MAX : (int) $vsMemory * match (strtolower(substr($vsMemory, -1))) {
        'g' => 1073741824, 'm' => 1048576, 'k' => 1024, default => 1,
    });
    unset($vsMode, $vsConfig, $vsMemory, $vsBytes);
}
}

namespace VoxelSite {

final class Capacity
{
    /** True when no fixed limits apply and the host's own capacity decides. */
    public const OFF = \VS_SITE_LIMITS_OFF;
    /** Without limits a site may hold any number of files; this is only a finite stand-in that keeps arithmetic in integers. */
    public const FILES = 1 << 40;
    /** What an operation may hold in memory: a third of the PHP memory left after a fixed reserve, or "no limit" when PHP has none. */
    public const BYTES = \VS_SITE_BYTES;
    /** First reservation of a retained preparation or plan when limits are off; the real size is accounted when it is sealed. */
    public const INITIAL_RESERVATION = 16 * 1048576;
    /** Free disk space that must remain after a retained copy has been written. */
    public const DISK_MARGIN = 64 * 1048576;

    /** What a preparation reserves before its real size is known. */
    public static function reserve(int $legacyBytes): int
    {
        return self::OFF ? self::INITIAL_RESERVATION : $legacyBytes;
    }

    /** The cap on retained storage across preparations of one kind; without limits only the disk itself caps it. */
    public static function cap(int $legacyBytes): int
    {
        return self::OFF ? \PHP_INT_MAX : $legacyBytes;
    }

    /**
     * Stop early, with a message that names the cause, when a directory cannot hold what is about to be written.
     * With limits on this is the old fixed reservation; with limits off it is the real size plus a margin.
     */
    public static function requireDisk(string $directory, int $legacyBytes, string $what, int $actualBytes = 0): void
    {
        while ($directory !== '' && $directory !== '/' && !is_dir($directory)) $directory = dirname($directory);
        $free = $directory === '' ? false : @disk_free_space($directory);
        if ($free === false) {
            if (!self::OFF) throw new Agent\OperationException('host_capability_unavailable', 'Insufficient disk space for ' . $what . '.');
            return; // unknown host: let the write itself decide
        }
        $needed = self::OFF ? $actualBytes + self::DISK_MARGIN : $legacyBytes;
        if ($free < $needed) {
            throw new Agent\OperationException('host_capability_unavailable', self::OFF
                ? sprintf('%s needs about %d MiB of disk space and the host has %d MiB free. Free up space and try again.',
                    ucfirst($what), (int) ceil($actualBytes / 1048576), (int) floor($free / 1048576))
                : 'Insufficient disk space for ' . $what . '.');
        }
    }

    /**
     * Stop early when an operation that holds $bytes of site content will, with its copies, pass PHP's memory limit.
     * $copies is how many times the content is held at the peak (measured: a change about 1.3, a release about 10).
     */
    public static function requireMemory(int $bytes, float $copies, string $what): void
    {
        if (\VS_SITE_MEMORY === \PHP_INT_MAX) return;
        $needed = (int) ceil($bytes * $copies) + 33554432;
        if ($needed > \VS_SITE_MEMORY - memory_get_usage(true)) {
            throw new Agent\OperationException('host_capability_unavailable',
                sprintf('%s needs about %d MiB of PHP memory and this host allows %s. Raise memory_limit for the site or work in smaller steps.',
                    $what, (int) ceil($needed / 1048576), (string) ini_get('memory_limit')));
        }
    }
}
}
