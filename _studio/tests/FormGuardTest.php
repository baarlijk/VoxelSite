<?php
declare(strict_types=1);
/**
 * FormGuard: the local Friendly Captcha puzzle and its check, replay and expiry, the e-mail checks, the rejection count
 * and the language of the messages. Run: php _studio/tests/FormGuardTest.php
 */
require_once dirname(__DIR__) . '/engine/bootstrap.php';

use VoxelSite\FormGuard;

$checks = 0;
function fgCheck(bool $ok, string $label): void { global $checks; $checks++; if (!$ok) throw new RuntimeException('FAIL ' . $label); echo 'PASS ' . $label . "\n"; }

/** Solve a puzzle the way the widget does (blake2b-256 over the 120-byte input, first 4 bytes little-endian < threshold). */
function fgSolve(string $puzzle, ?int $count = null): string
{
    [$sig, $b64] = explode('.', $puzzle);
    $buf = base64_decode($b64);
    $n = $count ?? ord($buf[14]);
    $threshold = (int) floor(2 ** ((255.999 - ord($buf[15])) / 8.0));
    $input = str_pad($buf, 120, "\0");
    $out = '';
    for ($i = 0; $i < $n; $i++) {
        for ($k = 0; ; $k++) {
            $candidate = substr(chr($i) . pack('P', $k), 0, 8);
            if (unpack('V', substr(sodium_crypto_generichash($input . $candidate, '', 32), 0, 4))[1] < $threshold) { $out .= $candidate; break; }
        }
    }
    return $sig . '.' . $b64 . '.' . base64_encode($out) . '.AgAB';
}

$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$guard = new FormGuard($db, str_repeat('ab', 32));
$now = 1_800_000_000;

$puzzle = $guard->puzzle('203.0.113.7', $now);
fgCheck((bool) preg_match('/^[0-9a-f]{64}\.[A-Za-z0-9+\/=]+$/', $puzzle), 'Puzzle is signature.base64');
$buf = base64_decode(explode('.', $puzzle)[1]);
fgCheck(strlen($buf) === 32 && unpack('N', substr($buf, 0, 4))[1] === $now, 'Puzzle carries its time in 32 bytes');
fgCheck($guard->verify(null, $now) === 'captcha_missing', 'No solution is captcha_missing');
fgCheck($guard->verify('.UNSTARTED', $now) === 'captcha_pending', 'Widget placeholder is captcha_pending');
fgCheck($guard->verify('.HEADLESS_ERROR', $now) === 'captcha_invalid', 'Headless placeholder is refused');

$solution = fgSolve($puzzle);
$forged = ($solution[0] === '0' ? '1' : '0') . substr($solution, 1); // another first character, also when it already was 0
fgCheck($guard->verify($forged, $now + 5) === 'captcha_invalid', 'Forged signature is refused');
$parts = explode('.', $solution);
$wrong = $parts[0] . '.' . $parts[1] . '.' . base64_encode(str_repeat("\0", strlen(base64_decode($parts[2])))) . '.AgAB';
fgCheck($guard->verify($wrong, $now + 5) === 'captcha_invalid', 'Wrong solutions are refused');
$short = fgSolve($puzzle, max(1, ord($buf[14]) - 1));
fgCheck($guard->verify($short, $now + 5) === 'captcha_invalid', 'Too few solutions are refused');
$other = new FormGuard($db, str_repeat('cd', 32));
fgCheck($other->verify($solution, $now + 5) === 'captcha_invalid', 'A puzzle signed with another site secret is refused');
fgCheck($guard->verify($solution, $now + 3600 * 2) === 'captcha_expired', 'An old puzzle has expired');
fgCheck($guard->verify($solution, $now + 5) === null, 'The solved puzzle is accepted');
fgCheck($guard->verify($solution, $now + 6) === 'captcha_expired', 'The same solution cannot be used twice');

// check() only looks; consume() uses a solution up once. submit.php checks before the slow e-mail lookup and the rate
// limit, and consumes after the fields are valid.
$solution2 = fgSolve($guard->puzzle('203.0.113.8', $now));
fgCheck($guard->check($solution2, $now + 5) === null && $guard->check($solution2, $now + 6) === null, 'check() does not use the solution up');
fgCheck($guard->check($forged, $now + 5) === 'captcha_invalid' && $guard->check(null, $now) === 'captcha_missing', 'check() refuses what verify() refuses');
fgCheck($guard->consume($solution2, $now + 7) === true, 'consume() uses a checked solution');
fgCheck($guard->consume($solution2, $now + 8) === false, 'A solution is consumed once');
fgCheck($guard->check($solution2, $now + 8) === 'captcha_expired', 'check() refuses a consumed solution');

// Puzzles get harder for an address that asks many
$first = ord(base64_decode(explode('.', $guard->puzzle('198.51.100.9', $now))[1])[15]);
for ($i = 0; $i < 25; $i++) $last = $guard->puzzle('198.51.100.9', $now + $i);
fgCheck(ord(base64_decode(explode('.', $last)[1])[15]) > $first, 'Many requests from one address make the puzzle harder');

// E-mail checks (MX lookup injected: no DNS in tests)
$mx = static fn(string $d): ?array => match ($d) { 'example.org' => ['mx.example.org'], 'nomail.example' => [], default => null };
fgCheck(FormGuard::emailProblem('jan@example.org', $mx) === null, 'A normal address passes');
fgCheck(FormGuard::emailProblem('jan@@example.org', $mx) === 'email_syntax', 'Two @ is a syntax error');
fgCheck(FormGuard::emailProblem('jan@example', $mx) === 'email_syntax', 'A domain without a dot is a syntax error');
fgCheck(FormGuard::emailProblem('jan@nomail.example', $mx) === 'email_mx', 'A domain without mail servers is refused');
fgCheck(FormGuard::emailProblem('jan@unknown.example', $mx) === null, 'A failed DNS lookup lets the address through');
fgCheck(FormGuard::emailProblem('jan@mailinator.com', $mx) === 'email_disposable', 'A disposable domain is refused');
fgCheck(FormGuard::emailProblem('jan@sub.mailinator.com', $mx) === 'email_disposable', 'A subdomain of a disposable domain is refused');
fgCheck(FormGuard::isEmailField(['name' => 'email', 'type' => 'text']) && FormGuard::isEmailField(['name' => 'x', 'type' => 'email'])
    && FormGuard::isEmailField(['name' => 'work_email', 'type' => 'text']) && FormGuard::isEmailField(['name' => 'mail', 'type' => 'text'])
    && !FormGuard::isEmailField(['name' => 'emailing_list', 'type' => 'checkbox']) && !FormGuard::isEmailField(['name' => 'mailing_list', 'type' => 'text'])
    && !FormGuard::isEmailField(['name' => 'newsletter_mail', 'type' => 'checkbox']), 'E-mail fields are recognised by type or name');

// Messages in the language of the page
fgCheck(FormGuard::message('captcha_missing', 'de') !== FormGuard::message('captcha_missing', 'en') && str_contains(FormGuard::message('captcha_missing', 'de'), 'JavaScript'), 'German message differs from English');
fgCheck(FormGuard::message('email_mx', 'xx') === FormGuard::message('email_mx', 'en'), 'Unknown language falls back to English');
foreach (['nl', 'en', 'de', 'sv', 'el'] as $lang) foreach (['captcha_missing', 'captcha_pending', 'captcha_invalid', 'captcha_expired', 'email_syntax', 'email_mx', 'email_disposable', 'rejected', 'too_fast', 'rate_limit'] as $key) {
    if (FormGuard::message($key, $lang) === '') fgCheck(false, "Message $key in $lang");
}
fgCheck(true, 'Every message exists in nl, en, de, sv and el');
fgCheck(FormGuard::language('/nonexistent', ['_lang' => 'sv']) === 'sv', 'The _lang field picks the language');
fgCheck(FormGuard::language('/nonexistent', ['_lang' => 'xx']) !== 'xx', 'An unknown _lang is ignored');

// Rejections are counted per form and reason
$root = sys_get_temp_dir() . '/vs-formguard-' . bin2hex(random_bytes(6));
mkdir($root . '/_data', 0700, true);
$file = new PDO('sqlite:' . $root . '/_data/submissions.db');
$file->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$g = new FormGuard($file, str_repeat('ef', 32));
$g->reject('contact', 'captcha_missing');
$g->reject('contact', 'captcha_missing');
$g->reject('contact', 'honeypot');
$g->reject('waitlist', 'email_disposable', 'mcp');
$sum = FormGuard::rejectionSummary($root);
fgCheck(($sum['contact']['total'] ?? 0) === 3 && ($sum['contact']['reasons']['captcha_missing'] ?? 0) === 2 && !isset($sum['waitlist']), 'Rejections are counted per form and reason');
// Through MCP: counted apart from the web forms, with the submissions that came in that way.
$mcp = FormGuard::mcpSummary($root);
fgCheck($mcp['rejected'] === 1 && $mcp['rejected_24h'] === 1 && ($mcp['reasons']['email_disposable'] ?? 0) === 1 && $mcp['submissions'] === 0, 'Refusals through MCP are counted apart');
fgCheck((int) $file->query('SELECT COUNT(*) FROM sqlite_master WHERE name = \'submissions\'')->fetchColumn() === 0, 'A rejection stores no submission');
unlink($root . '/_data/submissions.db'); rmdir($root . '/_data'); rmdir($root);

echo "OK {$checks} checks\n";
