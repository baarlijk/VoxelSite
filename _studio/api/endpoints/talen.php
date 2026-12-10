<?php

declare(strict_types=1);

/**
 * Languages: what the translation of a multilingual site does, and the place to steer it.
 *
 * A site in more languages has `.vertaling/` in its root (zwerm-vertaal on the server). The Studio only reads that
 * folder and writes three things into it, never translations or round reports:
 *
 *   GET  /talen                 languages, per language the notes, the files and the last rounds
 *   GET  /talen/ronde?naam=…    one round report (brief, review, checks, changes)
 *   PUT  /talen/notities        save the notes of one language or the shared review checklist (with sha check)
 *   POST /talen/fout            report a translation error: a decision plus a lint rule in the notes of that language;
 *                               the next round retranslates every existing text that breaks the rule
 *   POST /talen/opnieuw         ask for pages to be translated again (a request file in .vertaling/verzoeken/)
 *
 * The translation service picks up a changed notes file or a request within a minute and does the work itself.
 * Viewers are refused by the router for every write; owners and editors may steer the translation.
 */

$method = $_REQUEST['_route_method'];
$path   = $_REQUEST['_route_path'];

const TALEN_MAX_NOTITIES = 262144;
const TALEN_TAAL_RE = '/^[a-z]{2}(-[a-z0-9]{2,8})?$/';
const TALEN_RONDE_RE = '/^\d{8}-\d{6}-[a-z]{2}(-[a-z0-9]{2,8})?$/';

$root = getenv('VS_TEST_DOC_ROOT') ?: dirname(__DIR__, 3);
$map  = $root . '/.vertaling';

/** Read a JSON file below .vertaling (no symlinks); null when absent or invalid. */
function talen_json(string $pad): ?array
{
    if (!is_file($pad) || is_link($pad) || filesize($pad) > 4194304) {
        return null;
    }
    $data = json_decode((string) file_get_contents($pad), true);
    return is_array($data) ? $data : null;
}

function talen_tekst(string $pad): string
{
    return (is_file($pad) && !is_link($pad)) ? (string) file_get_contents($pad) : '';
}

function talen_fout(string $code, string $bericht, int $status): void
{
    jsonResponse(['ok' => false, 'error' => ['code' => $code, 'message' => $bericht]], $status);
}

/** Write a file atomically next to its destination (same directory, then rename). */
function talen_schrijf(string $pad, string $inhoud): bool
{
    $dir = dirname($pad);
    if (!is_dir($dir) && !@mkdir($dir, 0755, true)) {
        return false;
    }
    if (is_link($pad) || is_link($dir)) {
        return false;
    }
    $tmp = $dir . '/.' . basename($pad) . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (@file_put_contents($tmp, $inhoud, LOCK_EX) !== strlen($inhoud)) {
        @unlink($tmp);
        return false;
    }
    @chmod($tmp, 0644);
    if (!@rename($tmp, $pad)) {
        @unlink($tmp);
        return false;
    }
    return true;
}

/**
 * Escape literal text as a regular expression that means the same in Python `re` (the translation service) and in
 * PCRE (the check here): a backslash before every ASCII character that is not a letter, digit or underscore. That
 * also keeps `-->` and `==>` out of the rule, so the HTML comment of the lint rule stays intact.
 */
function talen_regex_letterlijk(string $tekst): string
{
    return preg_replace('/[\x20-\x2F\x3A-\x40\x5B-\x5E\x60\x7B-\x7E]/', '\\\\$0', $tekst) ?? '';
}

/** Single line, no comment markers: safe inside the notes and inside the lint comment. */
function talen_regel(string $tekst, int $max): string
{
    $tekst = trim(preg_replace('/\s+/u', ' ', $tekst) ?? '');
    $tekst = str_replace(['-->', '<!--', '==>'], ['->', '<!-', '=>'], $tekst);
    return mb_substr($tekst, 0, $max);
}

/** Add lines at the end of a `## ` section of the notes (the section goes at the bottom when it is missing). */
function talen_sectie_aanvullen(string $tekst, string $kop, string $inleiding, array $regels): string
{
    if (!str_contains($tekst, "\n" . $kop . "\n") && !str_starts_with($tekst, $kop . "\n")) {
        $tekst = rtrim($tekst) . "\n\n" . $kop . "\n\n" . $inleiding . "\n";
    }
    $begin = strpos($tekst, $kop);
    $volgende = strpos($tekst, "\n## ", $begin + strlen($kop));
    $blok = implode("\n", $regels) . "\n";
    if ($volgende === false) {
        return rtrim($tekst) . "\n\n" . $blok;
    }
    return rtrim(substr($tekst, 0, $volgende)) . "\n\n" . $blok . substr($tekst, $volgende);
}

function talen_rondes(string $map, string $taal, int $max = 20): array
{
    $rondes = [];
    $namen = is_dir($map . '/rondes') ? scandir($map . '/rondes', SCANDIR_SORT_DESCENDING) : [];
    foreach ($namen ?: [] as $naam) {
        if (!preg_match(TALEN_RONDE_RE, $naam) || !str_ends_with($naam, '-' . $taal)) {
            continue;
        }
        $dir = $map . '/rondes/' . $naam;
        $s = talen_json($dir . '/samenvatting.json');
        if ($s === null) {
            // Rounds from before the summary: what the report itself says.
            $review = talen_tekst($dir . '/review.md');
            $controles = talen_tekst($dir . '/controles.md');
            preg_match_all('/^Verdict: (PASS|FAIL)\s*$/m', $review, $m);
            preg_match('/reden: (.*?)\.\n/', $controles, $r);
            $s = [
                'ronde' => $naam, 'taal' => $taal, 'reden' => $r[1] ?? null,
                'start' => DateTimeImmutable::createFromFormat('Ymd-His', substr($naam, 0, 15), new DateTimeZone('UTC'))?->format('c'),
                'gepubliceerd' => [], 'mislukt' => (object) [],
                'review' => $m[1] ? end($m[1]) : null,
                'tegengehouden' => substr_count($controles, ' tegengehouden, '),
                'handmatig' => substr_count($controles, 'handmatige aanpassing overgenomen'),
                'niet_gepubliceerd' => substr_count($controles, 'NIET gepubliceerd'),
            ];
        }
        unset($s['wijzigingen']);
        $s['verslagen'] = array_values(array_filter(['brief', 'review', 'controles', 'wijzigingen'],
            static fn(string $v): bool => is_file($dir . '/' . $v . '.md')));
        $rondes[] = $s;
        if (count($rondes) >= $max) {
            break;
        }
    }
    return $rondes;
}

$cfg = talen_json($map . '/talen.json');
if ($cfg === null || !is_array($cfg['subtalen'] ?? null) || !$cfg['subtalen']) {
    if ($method === 'GET' && $path === '/talen') {
        jsonResponse(['ok' => true, 'data' => ['actief' => false]]);
        return;
    }
    talen_fout('not_multilingual', 'This site is not translated into other languages.', 404);
    return;
}
$hoofdtaal = (string) ($cfg['hoofdtaal'] ?? 'nl');
$subtalen = array_values(array_filter($cfg['subtalen'], static fn($t): bool => is_string($t) && preg_match(TALEN_TAAL_RE, $t) && $t !== $hoofdtaal));
$overzicht = talen_json($map . '/overzicht.json') ?? [];
$status = talen_json($map . '/status.json') ?? [];

// ── Read ──
if ($method === 'GET' && $path === '/talen') {
    $talen = [];
    foreach ($subtalen as $taal) {
        $notities = talen_tekst($map . '/notities/' . $taal . '.md');
        $s = $status[$taal] ?? [];
        $talen[$taal] = [
            'naam' => $overzicht['namen'][$taal]['naam'] ?? ($cfg['talen'][$taal]['naam'] ?? $taal),
            'engels' => $overzicht['namen'][$taal]['engels'] ?? ($cfg['talen'][$taal]['engels'] ?? $taal),
            'notities' => $notities,
            'notities_sha' => hash('sha256', $notities),
            'bestanden' => $overzicht['talen'][$taal]['bestanden'] ?? [],
            'bezig' => (bool) ($s['bezig'] ?? false),
            'gestart' => $s['gestart'] ?? null,
            'laatste_ronde' => $s['laatste_ronde'] ?? null,
            'uitkomst' => $s['uitkomst'] ?? null,
            'review' => $s['review'] ?? null,
            'fouten' => $s['fouten'] ?? (object) [],
            'rondes' => talen_rondes($map, $taal),
        ];
    }
    $checklist = talen_tekst($map . '/notities/review-checklist.md');
    $wacht = 0;
    foreach (is_dir($map . '/verzoeken') ? (scandir($map . '/verzoeken') ?: []) : [] as $v) {
        $wacht += str_ends_with($v, '.json') ? 1 : 0;
    }
    jsonResponse(['ok' => true, 'data' => [
        'actief' => true,
        'hoofdtaal' => $hoofdtaal,
        'hoofdtaal_naam' => $overzicht['namen'][$hoofdtaal]['naam'] ?? ($cfg['talen'][$hoofdtaal]['naam'] ?? $hoofdtaal),
        'modus' => $overzicht['modus'] ?? null,
        'overzicht_bijgewerkt' => $overzicht['bijgewerkt'] ?? null,
        'talen' => (object) $talen,
        'checklist' => $checklist,
        'checklist_sha' => hash('sha256', $checklist),
        'verzoeken_wachtend' => $wacht,
    ]]);
    return;
}

if ($method === 'GET' && $path === '/talen/ronde') {
    $naam = (string) ($_GET['naam'] ?? '');
    if (!preg_match(TALEN_RONDE_RE, $naam) || !is_dir($map . '/rondes/' . $naam)) {
        talen_fout('not_found', 'This round report does not exist.', 404);
        return;
    }
    $verslagen = [];
    foreach (['brief', 'review', 'controles', 'wijzigingen'] as $soort) {
        $tekst = talen_tekst($map . '/rondes/' . $naam . '/' . $soort . '.md');
        if ($tekst !== '') {
            $verslagen[$soort] = mb_substr($tekst, 0, 200000);
        }
    }
    jsonResponse(['ok' => true, 'data' => ['ronde' => $naam, 'verslagen' => (object) $verslagen]]);
    return;
}

$body = getJsonBody();
$taal = (string) ($body['taal'] ?? '');

// ── Save notes ──
if ($method === 'PUT' && $path === '/talen/notities') {
    $isChecklist = $taal === 'review-checklist';
    if (!$isChecklist && !in_array($taal, $subtalen, true)) {
        talen_fout('invalid_language', 'Unknown language.', 422);
        return;
    }
    $inhoud = $body['inhoud'] ?? null;
    if (!is_string($inhoud) || strlen($inhoud) > TALEN_MAX_NOTITIES || !mb_check_encoding($inhoud, 'UTF-8')) {
        talen_fout('invalid_content', 'Send the notes as text of at most 256 KB.', 422);
        return;
    }
    $inhoud = rtrim(str_replace("\r\n", "\n", $inhoud)) . "\n";
    $pad = $map . '/notities/' . $taal . '.md';
    $huidig = talen_tekst($pad);
    if (hash('sha256', $huidig) !== (string) ($body['sha'] ?? '')) {
        jsonResponse(['ok' => false, 'error' => ['code' => 'content_conflict',
            'message' => 'These notes changed in the meantime (a round or someone else added to them). Reload and apply your change again.'],
            'data' => ['inhoud' => $huidig, 'sha' => hash('sha256', $huidig)]], 409);
        return;
    }
    if ($inhoud !== $huidig && !talen_schrijf($pad, $inhoud)) {
        talen_fout('write_failed', 'The notes could not be saved.', 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['sha' => hash('sha256', $inhoud), 'gewijzigd' => $inhoud !== $huidig]]);
    return;
}

// ── Report a translation error ──
if ($method === 'POST' && $path === '/talen/fout') {
    if (!in_array($taal, $subtalen, true)) {
        talen_fout('invalid_language', 'Unknown language.', 422);
        return;
    }
    $fout = talen_regel((string) ($body['fout'] ?? ''), 120);
    $goed = talen_regel((string) ($body['goed'] ?? ''), 200);
    $uitleg = talen_regel((string) ($body['uitleg'] ?? ''), 300);
    if (mb_strlen($fout) < 2 || $goed === '') {
        talen_fout('invalid_input', 'Give the wrong text (at least two characters) and what it should be.', 422);
        return;
    }
    if ($fout === $goed) {
        talen_fout('invalid_input', 'The wrong and the right text are the same.', 422);
        return;
    }
    $kern = talen_regex_letterlijk($fout);
    $voor = preg_match('/^[\p{L}\p{N}_]/u', $fout) ? '(?<![\w-])' : '';
    $na = preg_match('/[\p{L}\p{N}_]$/u', $fout) ? '(?![\w-])' : '';
    // Case-insensitive, unless the right text itself would then break the rule (BTW → btw).
    $regex = null;
    foreach (['(?i)', ''] as $vlag) {
        $kandidaat = $vlag . $voor . $kern . $na;
        // Every '/' in the text is escaped already, so '/' works as delimiter.
        if (@preg_match('/' . $kandidaat . '/u', $goed) === 0) {
            $regex = $kandidaat;
            break;
        }
    }
    if ($regex === null) {
        talen_fout('invalid_input', 'The right text contains the wrong text, so a check on it would also reject the right text. Report a longer wrong text.', 422);
        return;
    }
    $pad = $map . '/notities/' . $taal . '.md';
    $huidig = talen_tekst($pad);
    if (str_contains($huidig, '<!-- lint-error: ' . $regex . ' ==>')) {
        jsonResponse(['ok' => true, 'data' => ['al_bekend' => true, 'regel' => $regex]]);
        return;
    }
    $datum = (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d');
    $wie = talen_regel((string) ($_REQUEST['_user']['name'] ?? $_REQUEST['_user']['email'] ?? 'Studio'), 80);
    $uitleg_zin = $uitleg !== '' ? ' ' . rtrim($uitleg, '.') . '.' : '';
    $regels = [
        "- {$datum} ({$wie}, Studio): niet “{$fout}”, maar “{$goed}”.{$uitleg_zin}",
        "  <!-- lint-error: {$regex} ==> Gebruik “{$goed}” en niet “{$fout}” (gemeld in de Studio op {$datum}). -->",
    ];
    $nieuw = talen_sectie_aanvullen($huidig, '## Gemelde vertaalfouten',
        'Fouten die in de Studio zijn gemeld (Languages > Report a translation error). Elke melding is een besluit en een '
        . 'lintregel: een vertaling die de fout nog bevat, wordt tegengehouden en opnieuw vertaald, ook bestaande tekst.', $regels);
    if (!talen_schrijf($pad, $nieuw)) {
        talen_fout('write_failed', 'The report could not be saved.', 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['regel' => $regex, 'sha' => hash('sha256', $nieuw), 'notities' => $nieuw]]);
    return;
}

// ── Translate pages again ──
if ($method === 'POST' && $path === '/talen/opnieuw') {
    if (!in_array($taal, $subtalen, true)) {
        talen_fout('invalid_language', 'Unknown language.', 422);
        return;
    }
    $bekend = array_column($overzicht['talen'][$taal]['bestanden'] ?? [], 'bron');
    $bestanden = array_values(array_unique(array_filter((array) ($body['bestanden'] ?? []), 'is_string')));
    if (!$bestanden || count($bestanden) > 200 || array_diff($bestanden, $bekend)) {
        talen_fout('invalid_input', 'Choose one or more pages of this site.', 422);
        return;
    }
    $verzoek = [
        'soort' => 'opnieuw', 'taal' => $taal, 'bestanden' => $bestanden,
        'door' => (int) ($_REQUEST['_user']['id'] ?? 0),
        'tijd' => (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('c'),
    ];
    $naam = gmdate('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.json';
    if (!talen_schrijf($map . '/verzoeken/' . $naam, json_encode($verzoek, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT) . "\n")) {
        talen_fout('write_failed', 'The request could not be saved.', 500);
        return;
    }
    jsonResponse(['ok' => true, 'data' => ['verzoek' => $naam, 'bestanden' => $bestanden]]);
    return;
}

talen_fout('not_found', 'Languages endpoint not found.', 404);
