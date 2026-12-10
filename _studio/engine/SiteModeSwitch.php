<?php
declare(strict_types=1);

namespace VoxelSite;

use VoxelSite\Agent\{OperationActor, OperationException, PublishPlanService, WorkspaceFiles};

/**
 * Switch a site between direct and Studio mode (php _studio/site-mode.php direct|studio --confirm).
 *
 * To Studio: the site folder is taken over as the private draft (SiteAdoption) and a first draft snapshot marks that point in
 * the history. To direct: the open draft is kept as a snapshot first, so unpublished work can still be restored later; the
 * private authoring context of the draft (memory and design intelligence, never published) goes back into the site folder;
 * reviews prepared in Studio mode stop applying. Neither switch runs while a website change is unfinished.
 */
final class SiteModeSwitch
{
    public static function toStudio(Database $db): array
    {
        if (!SiteMode::isDirect()) throw new \LogicException('The site is already in Studio mode.');
        $workspace = new SiteWorkspace($db);
        self::assertSettled($db);
        $result = (new SiteAdoption($db, $workspace))->run();
        SiteMode::reset();
        try { $result['snapshot_id'] = self::capture($db, 'Switched to Studio mode'); }
        catch (\Throwable $error) { $result['snapshot_id'] = null; $result['snapshot_error'] = $error->getMessage(); }
        return $result;
    }

    public static function toDirect(Database $db): array
    {
        if (SiteMode::isDirect()) throw new \LogicException('The site is already in direct mode.');
        $workspace = new SiteWorkspace($db);
        $lock = SiteMutationLock::acquire($workspace->mutationLockPath(), $db);
        self::assertSettled($db);
        $workspace->assertReady();
        // Unpublished draft work does not go live, but it is kept: restore this snapshot later to get it back.
        $snapshot = self::capture($db, 'Draft when switching to direct mode');
        $site = $workspace->publishedRoot();
        $draft = $workspace->draftRoot();
        $context = [];
        foreach (PublishPlanService::AUTHORING_ONLY as $path) {
            $from = $draft . '/' . $path;
            if (!is_file($from) || is_link($from)) continue;
            $bytes = file_get_contents($from);
            if (!is_string($bytes)) throw new \RuntimeException('Cannot read ' . $path . ' from the draft.');
            self::writeInto($site, $path, $bytes);
            $context[] = $path;
        }
        SiteMode::store(SiteMode::DIRECT);
        SiteMode::reset();
        // Reviews and plans prepared against the Studio draft must not apply to the site folder.
        $db->update('site_workspace_state', ['format' => SiteWorkspace::FORMAT,
            'draft_version' => (int) $db->scalar('SELECT draft_version FROM site_workspace_state WHERE id = 1') + 1, 'updated_at' => time()], 'id = 1');
        return ['snapshot_id' => $snapshot, 'private_context' => $context];
    }

    /** No mode switch while a website operation is half-applied or awaits recovery. */
    private static function assertSettled(Database $db): void
    {
        $open = (int) $db->scalar("SELECT COUNT(*) FROM agent_operations WHERE state IN ('applying','recovery_required')");
        if ($open > 0) {
            throw new OperationException('site_busy', 'A website change is still unfinished (' . $open . '). Finish or recover it in the Studio before switching the site mode.');
        }
        SiteRecovery::assertWritable($db);
    }

    /** A draft snapshot in the website history, made as the site owner. Null when the site has no owner or nothing to keep. */
    private static function capture(Database $db, string $label): ?string
    {
        $ownerId = $db->scalar("SELECT id FROM users WHERE role = 'owner' ORDER BY id LIMIT 1");
        if ($ownerId === null || $ownerId === false) return null;
        $actor = new OperationActor('user', (int) $ownerId, null, [], 'studio_configured', null);
        $history = new WebsiteHistoryService($db, new SiteWorkspace($db));
        $request = ['operation_id' => 'mode_switch_' . bin2hex(random_bytes(12)), 'domain' => 'draft', 'label' => $label];
        $result = $history->capture($actor, $request);
        for ($i = 0; ($result['status'] ?? '') === 'applying' && $i < 10000; $i++) {
            $result = $history->capture($actor, $request + ['checkpoint' => $result['checkpoint']]);
        }
        if (($result['status'] ?? '') !== 'succeeded') {
            throw new \RuntimeException('Could not capture a draft snapshot: ' . ($result['result']['error']['message'] ?? $result['status'] ?? 'unknown') . '.');
        }
        return $result['result']['snapshot_id'];
    }

    private static function writeInto(string $root, string $path, string $bytes): void
    {
        $target = SiteWorkspace::resolveWithin($root, $path);
        if (is_link($target)) throw new \RuntimeException('Refusing to write through a symlink: ' . $path);
        if (!is_dir(dirname($target)) && !mkdir(dirname($target), 0755, true)) throw new \RuntimeException('Cannot create ' . dirname($path) . '.');
        WorkspaceFiles::write($root, $path, $bytes);
        @chmod($target, 0644);
        if (function_exists('posix_geteuid') && posix_geteuid() === 0) {
            @chown($target, (int) fileowner($root)); @chgrp($target, (int) filegroup($root));
        }
    }
}
