<?php
/**
 * FormGuard — spam protection for the web forms on top of the honeypot and the timing check.
 *
 *  - A proof-of-work puzzle (Friendly Captcha, widget friendly-challenge 0.9.20, MIT). This server makes and verifies
 *    the puzzle itself, like the friendlycaptcha Drupal module with `api_endpoint: local` (PuzzleController and
 *    SiteVerify): no account, no outside call. Unlike that module, puzzles are signed with a private secret from the
 *    Studio settings (`forms.captcha_secret`, never in git), not with the public site key in the page.
 *  - An e-mail check like advanced_email_validation: syntax, an MX record for the domain, no disposable address.
 *
 * Agents can also submit through the site's MCP endpoint (/mcp.php, tool submit_form): no puzzle there (agents do not
 * solve one), but the same e-mail checks and the hourly limit. The owner can switch that channel off per site
 * (Studio > Forms, setting `forms.mcp_submissions`); submissions and refusals through MCP are counted apart
 * (mcpSummary), so misuse shows up in the Studio and on the server's health page.
 *
 * A rejected submission never reaches the inbox or the notification mail; it is only counted (table
 * form_rejections in _data/submissions.db), and the Studio shows that count per form. Messages for the visitor come in
 * the language of the page (nl, en, de, sv, el; English otherwise).
 */

declare(strict_types=1);

namespace VoxelSite;

final class FormGuard
{
    /** Public value for the widget's data-sitekey (the widget insists on one; it is not a secret). */
    public const SITEKEY = 'lokaal';
    /** The hidden field the widget writes its solution into. */
    public const SOLUTION_FIELD = 'frc-captcha-solution';
    /** The field the shipped form handler adds with the language of the page. */
    public const LANGUAGE_FIELD = '_lang';

    /** Puzzle requests per anonymised address in this window make the puzzle harder (as SiteVerify::SCALING). */
    private const SCALING_TTL = 1800;
    /** requests above threshold => [number of solutions, difficulty] */
    private const SCALING = [0 => [51, 122], 4 => [51, 130], 10 => [45, 141], 20 => [45, 149]];
    /** Puzzle lifetime in units of five minutes (12 = one hour), as SiteVerify::EXPIRY_TIMES_5_MINUTES. */
    private const EXPIRY_UNITS = 12;

    private const LANGUAGES = ['nl', 'en', 'de', 'sv', 'el'];

    /** Visitor messages per language. Keys are stable; the reason codes in form_rejections use the same names. */
    private const MESSAGES = [
        'captcha_missing' => [
            'nl' => 'Je bericht is niet verstuurd: de controle tegen spam heeft JavaScript nodig. Zet JavaScript aan, laad de pagina opnieuw en probeer het nog eens.',
            'en' => 'Your message was not sent: the spam check needs JavaScript. Turn JavaScript on, reload the page and try again.',
            'de' => 'Deine Nachricht wurde nicht gesendet: Die Spam-Prüfung braucht JavaScript. Aktiviere JavaScript, lade die Seite neu und versuche es noch einmal.',
            'sv' => 'Ditt meddelande skickades inte: spamkontrollen behöver JavaScript. Slå på JavaScript, ladda om sidan och försök igen.',
            'el' => 'Το μήνυμά σου δεν στάλθηκε: ο έλεγχος για spam χρειάζεται JavaScript. Ενεργοποίησε τη JavaScript, φόρτωσε ξανά τη σελίδα και δοκίμασε πάλι.',
        ],
        'captcha_pending' => [
            'nl' => 'De controle tegen spam is nog bezig. Wacht een paar seconden en verstuur het formulier opnieuw.',
            'en' => 'The spam check is still running. Wait a few seconds and send the form again.',
            'de' => 'Die Spam-Prüfung läuft noch. Warte ein paar Sekunden und sende das Formular noch einmal.',
            'sv' => 'Spamkontrollen pågår fortfarande. Vänta några sekunder och skicka formuläret igen.',
            'el' => 'Ο έλεγχος για spam είναι ακόμα σε εξέλιξη. Περίμενε λίγα δευτερόλεπτα και στείλε ξανά τη φόρμα.',
        ],
        'captcha_invalid' => [
            'nl' => 'De controle tegen spam is mislukt. Laad de pagina opnieuw en probeer het nog eens.',
            'en' => 'The spam check failed. Reload the page and try again.',
            'de' => 'Die Spam-Prüfung ist fehlgeschlagen. Lade die Seite neu und versuche es noch einmal.',
            'sv' => 'Spamkontrollen misslyckades. Ladda om sidan och försök igen.',
            'el' => 'Ο έλεγχος για spam απέτυχε. Φόρτωσε ξανά τη σελίδα και δοκίμασε πάλι.',
        ],
        'captcha_expired' => [
            'nl' => 'De controle tegen spam is verlopen. Verstuur het formulier opnieuw; de controle start vanzelf.',
            'en' => 'The spam check has expired. Send the form again; the check starts by itself.',
            'de' => 'Die Spam-Prüfung ist abgelaufen. Sende das Formular noch einmal; die Prüfung startet von selbst.',
            'sv' => 'Spamkontrollen har gått ut. Skicka formuläret igen; kontrollen startar av sig själv.',
            'el' => 'Ο έλεγχος για spam έληξε. Στείλε ξανά τη φόρμα· ο έλεγχος ξεκινά μόνος του.',
        ],
        'email_syntax' => [
            'nl' => 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.',
            'en' => 'Enter a valid email address, for example name@example.com.',
            'de' => 'Gib eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.',
            'sv' => 'Ange en giltig e-postadress, till exempel namn@exempel.se.',
            'el' => 'Γράψε ένα έγκυρο email, για παράδειγμα name@example.gr.',
        ],
        'email_mx' => [
            'nl' => 'Op dit e-mailadres kan geen mail binnenkomen. Controleer het deel na de @.',
            'en' => 'This email address cannot receive mail. Check the part after the @.',
            'de' => 'An diese E-Mail-Adresse kann keine Mail zugestellt werden. Prüfe den Teil nach dem @.',
            'sv' => 'Den här e-postadressen kan inte ta emot e-post. Kontrollera delen efter @.',
            'el' => 'Αυτή η διεύθυνση email δεν μπορεί να λάβει μηνύματα. Έλεγξε το μέρος μετά το @.',
        ],
        'email_disposable' => [
            'nl' => 'Gebruik je vaste e-mailadres. Op een tijdelijk adres kunnen we niet reageren.',
            'en' => 'Use your regular email address. We cannot reply to a temporary address.',
            'de' => 'Nutze deine feste E-Mail-Adresse. Auf eine Wegwerfadresse können wir nicht antworten.',
            'sv' => 'Använd din vanliga e-postadress. Vi kan inte svara till en tillfällig adress.',
            'el' => 'Χρησιμοποίησε το μόνιμο email σου. Δεν μπορούμε να απαντήσουμε σε προσωρινή διεύθυνση.',
        ],
        'rejected' => [
            'nl' => 'Je bericht is niet verstuurd. Laad de pagina opnieuw en probeer het nog eens.',
            'en' => 'Your message was not sent. Reload the page and try again.',
            'de' => 'Deine Nachricht wurde nicht gesendet. Lade die Seite neu und versuche es noch einmal.',
            'sv' => 'Ditt meddelande skickades inte. Ladda om sidan och försök igen.',
            'el' => 'Το μήνυμά σου δεν στάλθηκε. Φόρτωσε ξανά τη σελίδα και δοκίμασε πάλι.',
        ],
        'too_fast' => [
            'nl' => 'Dat ging erg snel. Wacht een paar seconden en verstuur het formulier opnieuw.',
            'en' => 'That was very fast. Wait a few seconds and send the form again.',
            'de' => 'Das ging sehr schnell. Warte ein paar Sekunden und sende das Formular noch einmal.',
            'sv' => 'Det gick väldigt snabbt. Vänta några sekunder och skicka formuläret igen.',
            'el' => 'Αυτό έγινε πολύ γρήγορα. Περίμενε λίγα δευτερόλεπτα και στείλε ξανά τη φόρμα.',
        ],
        'rate_limit' => [
            'nl' => 'Er zijn te veel berichten verstuurd vanaf dit adres. Probeer het over een uur opnieuw.',
            'en' => 'Too many messages were sent from this address. Try again in an hour.',
            'de' => 'Von dieser Adresse wurden zu viele Nachrichten gesendet. Versuche es in einer Stunde noch einmal.',
            'sv' => 'För många meddelanden har skickats från den här adressen. Försök igen om en timme.',
            'el' => 'Στάλθηκαν πάρα πολλά μηνύματα από αυτή τη διεύθυνση. Δοκίμασε ξανά σε μία ώρα.',
        ],
    ];

    private static ?array $disposable = null;

    public function __construct(private \PDO $db, private string $secret)
    {
        self::ensureTables($db);
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  The secret (Studio settings, never in git)
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** The signing secret of this site; made on first use. */
    public static function secret(?Settings $settings = null): string
    {
        $settings ??= new Settings();
        $secret = (string) $settings->get('forms.captcha_secret', '');
        if (strlen($secret) >= 32) {
            return $secret;
        }
        $settings->set('forms.captcha_secret', bin2hex(random_bytes(32)));
        $settings->clearCache();
        return (string) $settings->get('forms.captcha_secret', '');
    }

    /** A new secret: puzzles handed out before stop working (a visitor then gets a fresh puzzle). */
    public static function rotateSecret(?Settings $settings = null): void
    {
        $settings ??= new Settings();
        $settings->set('forms.captcha_secret', bin2hex(random_bytes(32)));
        $settings->set('forms.captcha_secret_rotated_at', date('c'));
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Puzzle (GET /submit.php?sitekey=…)
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** A signed puzzle string `<hmac>.<base64 buffer>`, harder when one address asks for many in half an hour. */
    public function puzzle(string $ip, ?int $now = null): string
    {
        $now ??= time();
        $requests = $this->countPuzzleRequest(self::anonymizeIp($ip), $now);
        [$solutions, $difficulty] = self::SCALING[0];
        foreach (self::SCALING as $threshold => $scale) {
            if ($requests > $threshold) {
                [$solutions, $difficulty] = $scale;
            }
        }
        // 32 bytes: time (4), account (4), app (4), version (1), expiry (1), solutions (1), difficulty (1),
        // reserved (8), nonce (8). Offsets 13/14/15 are what the widget and verify() read.
        $buffer = pack('N', $now) . pack('N', 1) . pack('N', 1) . chr(1) . chr(self::EXPIRY_UNITS) . chr($solutions)
            . chr($difficulty) . str_repeat("\0", 8) . random_bytes(8);
        return hash_hmac('sha256', $buffer, $this->secret) . '.' . base64_encode($buffer);
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Verification
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /**
     * Check the widget's solution and use it up. Returns null when it is valid, otherwise the reason:
     * captcha_missing (no field: no JavaScript or a bot), captcha_pending (the widget had not finished),
     * captcha_expired (too old or used before), captcha_invalid (anything else).
     */
    public function verify(mixed $solution, ?int $now = null): ?string
    {
        $reason = $this->check($solution, $now);
        if ($reason !== null) {
            return $reason;
        }
        return $this->consume($solution, $now) ? null : 'captcha_expired';
    }

    /**
     * verify() without using the solution up: the signature, expiry, proof of work and whether it was used before, with
     * no database write. A form checks this before its slow work (the MX lookup of an e-mail address), so a request
     * without a solved puzzle never gets that far, and uses the solution up with consume() once the fields are valid
     * (a typo does not cost the visitor a new puzzle).
     */
    public function check(mixed $solution, ?int $now = null): ?string
    {
        $now ??= time();
        if (!is_string($solution)) {
            return 'captcha_missing';
        }
        $solution = trim($solution);
        if ($solution === '') {
            return 'captcha_missing';
        }
        // The widget's own placeholders while it works or after it failed.
        if (in_array($solution, ['.UNSTARTED', '.UNFINISHED', '.FETCHING', '.UNCONFIGURED'], true)) {
            return 'captcha_pending';
        }
        if ($solution === '.EXPIRED') {
            return 'captcha_expired';
        }
        if (strlen($solution) > 4096) {
            return 'captcha_invalid';
        }
        $parts = explode('.', $solution);
        if (count($parts) < 3) {
            return 'captcha_invalid';
        }
        [$signature, $puzzle, $solutions] = $parts;
        $buffer = base64_decode($puzzle, true);
        if ($buffer === false || strlen($buffer) < 32 || !preg_match('/^[0-9a-f]{64}$/', $signature)) {
            return 'captcha_invalid';
        }
        if (!hash_equals(hash_hmac('sha256', $buffer, $this->secret), $signature)) {
            return 'captcha_invalid';
        }
        $issued = unpack('N', substr($buffer, 0, 4))[1];
        $expiry = ord($buffer[13]) * 300;
        $count = ord($buffer[14]);
        $difficulty = ord($buffer[15]);
        if ($issued > $now + 300 || ($expiry !== 0 && $now - $issued > $expiry)) {
            return 'captcha_expired';
        }
        $answers = base64_decode($solutions, true);
        if ($answers === false || $count < 1 || strlen($answers) < $count * 8) {
            return 'captcha_invalid';
        }
        $threshold = (int) floor(2 ** ((255.999 - $difficulty) / 8.0));
        $input = str_pad($buffer, 120, "\0");
        $seen = [];
        for ($i = 0; $i < $count; $i++) {
            $answer = substr($answers, $i * 8, 8);
            if (isset($seen[$answer])) {
                return 'captcha_invalid';
            }
            $seen[$answer] = true;
            $hash = sodium_crypto_generichash($input . $answer, '', 32);
            if (unpack('V', substr($hash, 0, 4))[1] >= $threshold) {
                return 'captcha_invalid';
            }
        }
        if ($this->wasUsed(bin2hex($buffer), $now)) {
            return 'captcha_expired';
        }
        return null;
    }

    /**
     * Use up a solution that check() accepted: one use per solved puzzle (replay), remembered as long as it could be
     * valid. The insert is atomic, so of two requests racing with the same solution only one gets through.
     */
    public function consume(mixed $solution, ?int $now = null): bool
    {
        $now ??= time();
        $parts = is_string($solution) ? explode('.', trim($solution)) : [];
        $buffer = count($parts) >= 3 ? base64_decode($parts[1], true) : false;
        if ($buffer === false || strlen($buffer) < 32) {
            return false;
        }
        $issued = unpack('N', substr($buffer, 0, 4))[1];
        $expiry = ord($buffer[13]) * 300;
        return $this->markUsed(bin2hex($buffer), $issued + max($expiry, 300), $now);
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  E-mail
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** Whether a schema field holds an e-mail address: type email, or a name like email, e_mail, contact_email. */
    public static function isEmailField(array $field): bool
    {
        $type = (string) ($field['type'] ?? 'text');
        if ($type === 'email') {
            return true;
        }
        // A text field named for an address: email, e-mail, mail, work_email, mail_address (not mailing_list or a checkbox)
        $name = (string) ($field['name'] ?? '');
        return in_array($type, ['text', ''], true) && preg_match('/(^|[_-])(e[_-]?)?mail($|[_-])/i', $name) === 1;
    }

    /**
     * What is wrong with an address: email_syntax, email_mx (the domain takes no mail) or email_disposable; null when
     * it is fine. A DNS lookup that fails (timeout, server error) does not count against the visitor.
     */
    public static function emailProblem(string $email, ?callable $mxLookup = null): ?string
    {
        $email = trim($email);
        if ($email === '' || strlen($email) > 254 || substr_count($email, '@') !== 1) {
            return 'email_syntax';
        }
        [$local, $domain] = explode('@', $email);
        $domain = rtrim(strtolower($domain), '.');
        $ascii = $domain;
        if (preg_match('/[^\x00-\x7f]/', $domain) && function_exists('idn_to_ascii')) {
            $ascii = (string) idn_to_ascii($domain, IDNA_DEFAULT, INTL_IDNA_VARIANT_UTS46);
        }
        if ($local === '' || strlen($local) > 64 || $ascii === '' || !str_contains($ascii, '.')
            || filter_var($local . '@' . $ascii, FILTER_VALIDATE_EMAIL, FILTER_FLAG_EMAIL_UNICODE) === false
            || !preg_match('/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/', $ascii)) {
            return 'email_syntax';
        }
        if (self::isDisposable($ascii)) {
            return 'email_disposable';
        }
        $mx = ($mxLookup ?? [self::class, 'mxRecords'])($ascii);
        if ($mx === null) {
            return null; // lookup failed: do not hold it against the visitor
        }
        // No MX record, or only the "null MX" (RFC 7505: this domain takes no mail).
        $real = array_filter($mx, static fn($host) => $host !== '' && $host !== '.');
        return $real === [] ? 'email_mx' : null;
    }

    /** MX hosts of a domain, [] when it has none (or does not exist), null when the lookup itself failed. */
    public static function mxRecords(string $domain): ?array
    {
        $records = @dns_get_record($domain . '.', DNS_MX);
        if ($records === false) {
            return null;
        }
        return array_map(static fn($r) => rtrim((string) ($r['target'] ?? ''), '.') ?: '.', $records);
    }

    /** A known disposable domain, or a subdomain of one (list: disposable-email-domains, CC0). */
    public static function isDisposable(string $domain): bool
    {
        if (self::$disposable === null) {
            self::$disposable = [];
            $file = __DIR__ . '/data/disposable-email-domains.txt';
            foreach (is_file($file) ? (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: []) : [] as $line) {
                $line = strtolower(trim($line));
                if ($line !== '' && $line[0] !== '#') {
                    self::$disposable[$line] = true;
                }
            }
        }
        $parts = explode('.', strtolower($domain));
        for ($i = 0; $i < count($parts) - 1; $i++) {
            if (isset(self::$disposable[implode('.', array_slice($parts, $i))])) {
                return true;
            }
        }
        return false;
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Rejections (counted, never stored as a submission)
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    public function reject(string $formId, string $reason, string $source = 'web'): void
    {
        try {
            $this->db->prepare('INSERT INTO form_rejections (form_id, reason, source, created_at) VALUES (?, ?, ?, ?)')
                ->execute([mb_substr($formId, 0, 80), $reason, $source, date('c')]);
            if (random_int(1, 200) === 1) {
                $this->db->exec("DELETE FROM form_rejections WHERE created_at < '" . date('c', time() - 400 * 86400) . "'");
            }
        } catch (\Throwable) {
            // Counting is best effort; the rejection itself stands.
        }
    }

    /**
     * Rejections per form over the last $days days: [form_id => ['total' => n, 'reasons' => [reason => n]]].
     * Reads _data/submissions.db of the site; [] when it has none yet.
     */
    public static function rejectionSummary(string $siteRoot, int $days = 30): array
    {
        $file = $siteRoot . '/_data/submissions.db';
        if (!is_file($file)) {
            return [];
        }
        try {
            $db = new \PDO('sqlite:' . $file);
            $db->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
            $exists = $db->query("SELECT 1 FROM sqlite_master WHERE type='table' AND name='form_rejections'")->fetchColumn();
            if (!$exists) {
                return [];
            }
            // The web forms' spam count; refusals through MCP are counted apart (mcpSummary).
            $stmt = $db->prepare("SELECT form_id, reason, COUNT(*) AS n FROM form_rejections WHERE created_at >= ? AND source <> 'mcp' GROUP BY form_id, reason");
            $stmt->execute([date('c', time() - $days * 86400)]);
            $out = [];
            foreach ($stmt->fetchAll(\PDO::FETCH_ASSOC) as $row) {
                $id = (string) $row['form_id'];
                $out[$id] ??= ['total' => 0, 'reasons' => []];
                $out[$id]['total'] += (int) $row['n'];
                $out[$id]['reasons'][$row['reason']] = (int) $row['n'];
            }
            return $out;
        } catch (\Throwable) {
            return [];
        }
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Submissions by AI agents (MCP, tool submit_form)
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /** The Studio setting that allows form submissions through MCP; on unless the owner switched it off. */
    public const MCP_SETTING = 'forms.mcp_submissions';

    /** Whether agents may submit forms through MCP on this site. A settings store that cannot be read means on. */
    public static function mcpEnabled(?Settings $settings = null): bool
    {
        try {
            $settings ??= new Settings();
            return $settings->get(self::MCP_SETTING, true) !== false;
        } catch (\Throwable) {
            return true;
        }
    }

    public static function setMcpEnabled(bool $enabled, ?Settings $settings = null): void
    {
        $settings ??= new Settings();
        $settings->set(self::MCP_SETTING, $enabled);
        $settings->set(self::MCP_SETTING . '_changed_at', date('c'));
    }

    /**
     * Submissions and refusals through MCP: over the last $days days and the last 24 hours, with the refusal reasons.
     * Reads _data/submissions.db of the site; zeros when there is none yet.
     *
     * @return array{submissions:int, rejected:int, reasons:array<string,int>, submissions_24h:int, rejected_24h:int, last_at:?string}
     */
    public static function mcpSummary(string $siteRoot, int $days = 30): array
    {
        $out = ['submissions' => 0, 'rejected' => 0, 'reasons' => [], 'submissions_24h' => 0, 'rejected_24h' => 0, 'last_at' => null];
        $file = $siteRoot . '/_data/submissions.db';
        if (!is_file($file)) {
            return $out;
        }
        try {
            $db = new \PDO('sqlite:' . $file);
            $db->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
            $tables = $db->query("SELECT name FROM sqlite_master WHERE type='table'")->fetchAll(\PDO::FETCH_COLUMN);
            $since = date('c', time() - $days * 86400);
            $day = date('c', time() - 86400);
            if (in_array('submissions', $tables, true)) {
                $stmt = $db->prepare("SELECT COUNT(*), SUM(created_at >= ?), MAX(created_at) FROM submissions WHERE source = 'mcp' AND created_at >= ?");
                $stmt->execute([$day, $since]);
                [$total, $recent, $last] = $stmt->fetch(\PDO::FETCH_NUM);
                $out['submissions'] = (int) $total;
                $out['submissions_24h'] = (int) $recent;
                $out['last_at'] = $last ?: null;
            }
            if (in_array('form_rejections', $tables, true)) {
                $stmt = $db->prepare("SELECT reason, COUNT(*), SUM(created_at >= ?) FROM form_rejections WHERE source = 'mcp' AND created_at >= ? GROUP BY reason");
                $stmt->execute([$day, $since]);
                foreach ($stmt->fetchAll(\PDO::FETCH_NUM) as [$reason, $n, $recent]) {
                    $out['reasons'][(string) $reason] = (int) $n;
                    $out['rejected'] += (int) $n;
                    $out['rejected_24h'] += (int) $recent;
                }
            }
        } catch (\Throwable) {
            // A summary is best effort; the Studio then shows zeros.
        }
        return $out;
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Language of the visitor's messages
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    /**
     * The language of the page the form was on: the field the form handler adds, the language of a translated page
     * (zwerm-vertaal: /<taal>/submit.php), the main language of the site, the Studio's site language; English last.
     */
    public static function language(string $siteRoot, array $post = [], ?Settings $settings = null): string
    {
        $candidates = [];
        if (isset($post[self::LANGUAGE_FIELD]) && is_string($post[self::LANGUAGE_FIELD])) {
            $candidates[] = $post[self::LANGUAGE_FIELD];
        }
        if (defined('ZWERM_TAAL')) {
            $candidates[] = (string) constant('ZWERM_TAAL');
        }
        $talen = $siteRoot . '/.vertaling/talen.json';
        if (is_file($talen) && !is_link($talen)) {
            $config = json_decode((string) file_get_contents($talen), true);
            if (is_array($config) && is_string($config['hoofdtaal'] ?? null)) {
                $candidates[] = $config['hoofdtaal'];
            }
        }
        try {
            $candidates[] = (string) ($settings ?? new Settings())->get('site_language', '');
        } catch (\Throwable) {
        }
        foreach ($candidates as $candidate) {
            $code = strtolower(substr(trim($candidate), 0, 2));
            if (in_array($code, self::LANGUAGES, true)) {
                return $code;
            }
        }
        return 'en';
    }

    public static function message(string $key, string $language): string
    {
        $set = self::MESSAGES[$key] ?? self::MESSAGES['rejected'];
        return $set[$language] ?? $set['en'];
    }

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
    //  Storage
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

    public static function ensureTables(\PDO $db): void
    {
        $db->exec('CREATE TABLE IF NOT EXISTS form_rejections (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            form_id TEXT NOT NULL,
            reason TEXT NOT NULL,
            source TEXT NOT NULL DEFAULT \'web\',
            created_at TEXT NOT NULL
        )');
        $db->exec('CREATE INDEX IF NOT EXISTS idx_form_rejections_created ON form_rejections(created_at)');
        $db->exec('CREATE TABLE IF NOT EXISTS captcha_requests (address TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL)');
        $db->exec('CREATE TABLE IF NOT EXISTS captcha_used (puzzle TEXT PRIMARY KEY, expires INTEGER NOT NULL)');
    }

    private function countPuzzleRequest(string $address, int $now): int
    {
        $this->db->prepare('DELETE FROM captcha_requests WHERE address = ? AND expires < ?')->execute([$address, $now]);
        $this->db->prepare('INSERT INTO captcha_requests (address, count, expires) VALUES (?, 1, ?)
            ON CONFLICT(address) DO UPDATE SET count = count + 1, expires = excluded.expires')->execute([$address, $now + self::SCALING_TTL]);
        $stmt = $this->db->prepare('SELECT count FROM captcha_requests WHERE address = ?');
        $stmt->execute([$address]);
        if (random_int(1, 100) === 1) {
            $this->db->prepare('DELETE FROM captcha_requests WHERE expires < ?')->execute([$now]);
            $this->db->prepare('DELETE FROM captcha_used WHERE expires < ?')->execute([$now]);
        }
        return (int) $stmt->fetchColumn();
    }

    /** True when this puzzle was used before (and is still within its lifetime). Read only. */
    private function wasUsed(string $puzzleHex, int $now): bool
    {
        $stmt = $this->db->prepare('SELECT 1 FROM captcha_used WHERE puzzle = ? AND expires >= ?');
        $stmt->execute([$puzzleHex, $now]);
        return $stmt->fetchColumn() !== false;
    }

    /** False when this puzzle was used before (and is still within its lifetime). */
    private function markUsed(string $puzzleHex, int $expires, int $now): bool
    {
        $this->db->prepare('DELETE FROM captcha_used WHERE puzzle = ? AND expires < ?')->execute([$puzzleHex, $now]);
        $stmt = $this->db->prepare('INSERT OR IGNORE INTO captcha_used (puzzle, expires) VALUES (?, ?)');
        $stmt->execute([$puzzleHex, $expires]);
        return $stmt->rowCount() === 1;
    }

    /** As SiteVerify::anonymizeIp: the last IPv4 octet, the last two IPv6 groups. */
    public static function anonymizeIp(string $ip): string
    {
        return (string) preg_replace(['/\.\d*$/', '/[\da-f]*:[\da-f]*$/i'], ['.XXX', 'XXXX:XXXX'], $ip);
    }
}
