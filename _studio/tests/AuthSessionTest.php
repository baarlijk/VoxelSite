<?php
declare(strict_types=1);

// A password change ends every other session, and the public "forgot password" form cannot fill a mailbox.
require_once dirname(__DIR__) . '/engine/bootstrap.php';

use VoxelSite\Auth;
use VoxelSite\Database;
use VoxelSite\Migrator;

$failures = 0;
function sessionCheck(bool $ok, string $label): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    echo ($ok ? 'PASS ' : 'FAIL ') . $label . "\n";
}

$root = sys_get_temp_dir() . '/vs-auth-session-' . bin2hex(random_bytes(6));
mkdir($root, 0700);
Database::resetInstance();
$db = Database::getInstance($root . '/studio.db');
(new Migrator($db))->run();
$now = gmdate('Y-m-d\TH:i:s\Z');
$later = gmdate('Y-m-d\TH:i:s\Z', time() + 86400);
$userId = (int) $db->insert('users', ['name' => 'Owner', 'email' => 'owner@example.test',
    'password_hash' => password_hash('old password 1', PASSWORD_DEFAULT), 'role' => 'owner', 'created_at' => $now, 'updated_at' => $now]);
foreach (['mine', 'other'] as $id) {
    $db->insert('sessions', ['id' => $id, 'user_id' => $userId, 'ip_address' => '127.0.0.1', 'user_agent' => 'test',
        'expires_at' => $later, 'created_at' => $now]);
}
$auth = new Auth($db);
$_COOKIE['vs_session'] = 'mine';

sessionCheck(!$auth->updatePassword($userId, 'wrong', 'new password 2'), 'A wrong current password changes nothing');
sessionCheck((int) $db->scalar('SELECT COUNT(*) FROM sessions') === 2, 'Sessions stay after a refused change');
sessionCheck($auth->updatePassword($userId, 'old password 1', 'new password 2'), 'The password change succeeds');
sessionCheck($db->scalar('SELECT group_concat(id) FROM sessions') === 'mine', 'Only the session that changed it survives');

$dataDir = dirname(__DIR__, 2) . '/_data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0700);
}
$tokenFile = $dataDir . '/.reset-token';
$before = is_file($tokenFile) ? file_get_contents($tokenFile) : null;
try {
    $recent = json_encode(['email' => 'owner@example.test', 'token_hash' => 'x', 'expires_at' => time() + 3600 - 60]);
    file_put_contents($tokenFile, $recent);
    sessionCheck($auth->sendResetEmail('Owner@example.test')['ok'] === true && file_get_contents($tokenFile) === $recent,
        'A second reset request within the cooldown sends no new mail');
    $old = json_encode(['email' => 'owner@example.test', 'token_hash' => 'x', 'expires_at' => time() + 3600 - 900]);
    file_put_contents($tokenFile, $old);
    @$auth->sendResetEmail('owner@example.test');
    sessionCheck(!is_file($tokenFile) || file_get_contents($tokenFile) !== $old, 'After the cooldown a new request is handled');
    file_put_contents($tokenFile, $recent);
    $auth->updatePassword($userId, 'new password 2', 'new password 3');
    sessionCheck(!is_file($tokenFile), 'A password change revokes a pending reset link');
} finally {
    $before === null ? @unlink($tokenFile) : file_put_contents($tokenFile, $before);
    Database::resetInstance();
    array_map('unlink', glob($root . '/*'));
    rmdir($root);
}

exit($failures === 0 ? 0 : 1);
