<?php
declare(strict_types=1);
namespace VoxelSite\Agent;

/**
 * SHA-256 of a file, streamed from disk and remembered by what the file system says about it.
 *
 * The cache key is the file's identity (device and inode), the entry holds its size, mtime and hash. A hardlink is the same
 * file, so a media file that is shared between a draft, a staging tree and a retained copy is hashed once, not once per tree.
 * A file that changes gets a new mtime, size or inode and is hashed again. As in git's index, an entry only counts once the
 * file has been still for two seconds after it was hashed (the racy-timestamp rule). The file is never read into memory.
 */
final class FileHash
{
    /** @var array<string,array<string,array>> */
    private static array $caches = [];
    /** @var array<string,bool> */
    private static array $dirty = [];
    /** @var array<string,array<string,bool>> */
    private static array $used = [];
    private static bool $registered = false;
    /** Above this many entries, flushing drops the ones this process did not use. */
    private const KEEP_UNUSED_UP_TO = 100000;

    /** Null when the file does not exist. Throws when it is not a plain file or changes while it is read. */
    public static function of(string $absolute, ?string $cacheFile = null): ?string
    {
        clearstatcache(true, $absolute);
        $stat = @lstat($absolute);
        if ($stat === false) return null;
        if (($stat['mode'] & 0170000) !== 0100000) throw new OperationException('content_conflict', 'Cannot capture consistent file bytes.');
        $key = $stat['dev'] . ':' . $stat['ino'];
        if ($cacheFile !== null) {
            $entries = &self::load($cacheFile);
            self::$used[$cacheFile][$key] = true;
            $known = $entries[$key] ?? null;
            if (is_array($known) && $known[0] === $stat['size'] && $known[1] === $stat['mtime'] && $stat['mtime'] + 2 <= $known[3]) return $known[2];
        }
        $hash = hash_file('sha256', $absolute);
        clearstatcache(true, $absolute);
        $after = @lstat($absolute);
        if ($hash === false || $after === false || $after['ino'] !== $stat['ino'] || $after['size'] !== $stat['size'] || $after['mtime'] !== $stat['mtime']) {
            throw new OperationException('content_conflict', 'Cannot capture consistent file bytes.');
        }
        if ($cacheFile !== null) {
            self::$caches[$cacheFile][$key] = [$stat['size'], $stat['mtime'], $hash, time()];
            self::$dirty[$cacheFile] = true;
            if (!self::$registered) { self::$registered = true; register_shutdown_function([self::class, 'flush']); }
        }
        return $hash;
    }

    /** Start counting which entries a full inventory uses, so that flush(…, true) can drop the others. */
    public static function begin(string $cacheFile): void
    {
        self::$used[$cacheFile] = [];
    }

    /** Write what was learned to disk. With $prune the entries that were not used since begin() are dropped (files that are gone). */
    public static function flush(?string $only = null, bool $prune = false): void
    {
        foreach (array_keys(self::$caches) as $file) {
            if ($only !== null && $file !== $only) continue;
            $entries = self::$caches[$file];
            $drop = $prune || count($entries) > self::KEEP_UNUSED_UP_TO;
            if ($drop) {
                foreach (array_keys($entries) as $key) if (!isset(self::$used[$file][$key])) { unset($entries[$key]); self::$dirty[$file] = true; }
                self::$caches[$file] = $entries;
            }
            if (empty(self::$dirty[$file]) || !is_dir(dirname($file))) continue;
            $temporary = @tempnam(dirname($file), '.hash-');
            if ($temporary === false) continue;
            if (@file_put_contents($temporary, json_encode($entries)) === false || !@rename($temporary, $file)) @unlink($temporary);
            else self::$dirty[$file] = false;
        }
    }

    private static function &load(string $file): array
    {
        if (!isset(self::$caches[$file])) {
            $stored = is_file($file) ? json_decode((string) @file_get_contents($file), true) : null;
            self::$caches[$file] = is_array($stored) ? $stored : [];
        }
        return self::$caches[$file];
    }
}
