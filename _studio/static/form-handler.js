/**
 * VoxelSite Form Handler — shipped code, never AI-generated.
 *
 * Auto-binds to all forms targeting submit.php.
 * Features:
 *  - Studio preview detection (scoped — production iframes work fine)
 *  - AJAX submission with JSON response handling
 *  - Field-level error display with accessibility (aria-invalid, aria-live, focus)
 *  - Success redirect support (from schema success_redirect)
 *  - Non-AJAX fallback banners (form_success / form_error query params)
 *  - Loading state on submit button
 *  - Spam protection on every form: a Friendly Captcha puzzle (widget
 *    friendly-challenge, served from /_studio/static/friendly-challenge/,
 *    the puzzle made and verified by submit.php on this site; nothing from a
 *    CDN), solved in the background once the visitor starts on the form.
 *    The honeypot and timing fields in the form stay.
 *  - Texts in the language of the page (<html lang>: nl, en, de, sv, el)
 *  - A form with data-vx-own-submit is sent by the site's own script: it gets
 *    the captcha only (form.vxCaptcha: ready() resolves when solved, reset())
 */
(function() {
  'use strict';

  // ── Texts in the language of the page ──
  var TEXTS = {
    en: { sending: 'Sending…', waiting: 'One moment: the spam check is finishing…', check: 'Spam check',
      preview: '<strong>Preview</strong> — forms are not sent from the preview. On the live site this form works.',
      errors: 'There are errors in the form. Correct the marked fields and try again.',
      generic: 'Something went wrong. Please try again.', network: 'No connection. Check your internet connection and try again.',
      server: 'The server gave an unexpected answer (HTTP {status}). Please try again.', sent: 'Your message has been sent.',
      failed: 'The spam check could not finish. Reload the page and try again.' },
    nl: { sending: 'Versturen…', waiting: 'Even geduld: de controle tegen spam is bijna klaar…', check: 'Controle tegen spam',
      preview: '<strong>Preview</strong> — vanuit de preview worden formulieren niet verstuurd. Op de live site werkt dit formulier wel.',
      errors: 'Er staan fouten in het formulier. Verbeter de gemarkeerde velden en probeer het opnieuw.',
      generic: 'Er ging iets mis. Probeer het opnieuw.', network: 'Geen verbinding. Controleer je internetverbinding en probeer het opnieuw.',
      server: 'De server gaf een onverwacht antwoord (HTTP {status}). Probeer het opnieuw.', sent: 'Je bericht is verstuurd.',
      failed: 'De controle tegen spam kon niet worden afgerond. Laad de pagina opnieuw en probeer het nog eens.' },
    de: { sending: 'Wird gesendet…', waiting: 'Einen Moment: Die Spam-Prüfung ist gleich fertig…', check: 'Spam-Prüfung',
      preview: '<strong>Vorschau</strong> — aus der Vorschau werden keine Formulare gesendet. Auf der Live-Website funktioniert dieses Formular.',
      errors: 'Das Formular enthält Fehler. Korrigiere die markierten Felder und versuche es noch einmal.',
      generic: 'Etwas ist schiefgelaufen. Bitte versuche es noch einmal.', network: 'Keine Verbindung. Prüfe deine Internetverbindung und versuche es noch einmal.',
      server: 'Der Server hat unerwartet geantwortet (HTTP {status}). Bitte versuche es noch einmal.', sent: 'Deine Nachricht wurde gesendet.',
      failed: 'Die Spam-Prüfung konnte nicht abgeschlossen werden. Lade die Seite neu und versuche es noch einmal.' },
    sv: { sending: 'Skickar…', waiting: 'Ett ögonblick: spamkontrollen är snart klar…', check: 'Spamkontroll',
      preview: '<strong>Förhandsvisning</strong> — formulär skickas inte från förhandsvisningen. På den publicerade webbplatsen fungerar formuläret.',
      errors: 'Formuläret innehåller fel. Rätta de markerade fälten och försök igen.',
      generic: 'Något gick fel. Försök igen.', network: 'Ingen anslutning. Kontrollera din internetanslutning och försök igen.',
      server: 'Servern gav ett oväntat svar (HTTP {status}). Försök igen.', sent: 'Ditt meddelande har skickats.',
      failed: 'Spamkontrollen kunde inte slutföras. Ladda om sidan och försök igen.' },
    el: { sending: 'Αποστολή…', waiting: 'Μια στιγμή: ο έλεγχος για spam ολοκληρώνεται…', check: 'Έλεγχος για spam',
      preview: '<strong>Προεπισκόπηση</strong> — οι φόρμες δεν αποστέλλονται από την προεπισκόπηση. Στον δημοσιευμένο ιστότοπο η φόρμα λειτουργεί.',
      errors: 'Η φόρμα έχει λάθη. Διόρθωσε τα σημειωμένα πεδία και δοκίμασε ξανά.',
      generic: 'Κάτι πήγε στραβά. Δοκίμασε ξανά.', network: 'Δεν υπάρχει σύνδεση. Έλεγξε τη σύνδεσή σου στο διαδίκτυο και δοκίμασε ξανά.',
      server: 'Ο διακομιστής απάντησε απροσδόκητα (HTTP {status}). Δοκίμασε ξανά.', sent: 'Το μήνυμά σου στάλθηκε.',
      failed: 'Ο έλεγχος για spam δεν ολοκληρώθηκε. Φόρτωσε ξανά τη σελίδα και δοκίμασε πάλι.' }
  };
  var LANG = ((document.documentElement.getAttribute('lang') || 'en').toLowerCase().slice(0, 2));
  if (!TEXTS[LANG]) LANG = 'en';
  var T = TEXTS[LANG];

  // ── Friendly Captcha (puzzle and check on this site, see submit.php) ──
  var CAPTCHA_SCRIPT = '/_studio/static/friendly-challenge/widget.min.js?v=0.9.20';
  var CAPTCHA_SITEKEY = 'lokaal';
  var _captchaLoad = null;
  function loadCaptchaScript() {
    if (window.friendlyChallenge && window.friendlyChallenge.WidgetInstance) return Promise.resolve();
    if (_captchaLoad) return _captchaLoad;
    _captchaLoad = new Promise(function(resolve, reject) {
      var s = document.createElement('script');
      s.src = CAPTCHA_SCRIPT;
      s.async = true;
      s.onload = function() { resolve(); };
      s.onerror = function() { _captchaLoad = null; reject(new Error('captcha script')); };
      document.head.appendChild(s);
    });
    return _captchaLoad;
  }

  // Dark form background: the widget's own dark theme keeps its text readable.
  function isDarkBackground(el) {
    while (el && el.nodeType === 1) {
      var bg = window.getComputedStyle(el).backgroundColor || '';
      var m = bg.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
      if (m && (m[4] === undefined || parseFloat(m[4]) > 0.5)) {
        var lum = (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255;
        return lum < 0.45;
      }
      el = el.parentElement;
    }
    return false;
  }

  /**
   * Put the captcha on a form, before the row with the submit button. Returns a controller with
   * solution() (the current value), ready() (a promise for a solution) and reset().
   */
  function attachCaptcha(form, btn) {
    var box = document.createElement('div');
    box.className = 'frc-captcha vx-captcha';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', T.check);
    box.setAttribute('aria-live', 'polite');
    box.dataset.attached = '1';          // the widget's own auto-setup leaves it to us
    box.dataset.lang = LANG;
    box.dataset.sitekey = CAPTCHA_SITEKEY;
    box.dataset.start = 'focus';
    box.style.cssText = 'margin:0.25rem 0 0.75rem;';
    if (isDarkBackground(form)) box.classList.add('dark');
    var anchor = btn;
    while (anchor.parentNode && anchor.parentNode !== form) anchor = anchor.parentNode;
    // Before the row with the button; after it when the button shares its row with a field (an inline sign-up form)
    var inline = anchor !== btn && anchor.querySelector && anchor.querySelector('input:not([type="hidden"]):not([type="submit"]), select, textarea');
    if (anchor.parentNode !== form) form.appendChild(box);
    else if (inline) form.insertBefore(box, anchor.nextSibling);
    else form.insertBefore(box, anchor);

    var endpoint = '/submit.php';
    try { endpoint = new URL(form.getAttribute('action') || '/submit.php', window.location.href).pathname; } catch (_) {}

    var widget = null, waiters = [], failed = false;
    function settle(ok) {
      var list = waiters; waiters = [];
      list.forEach(function(w) { ok ? w.resolve() : w.reject(new Error('captcha')); });
    }
    var controller = {
      element: box,
      solution: function() {
        var input = box.querySelector('input[name="frc-captcha-solution"]');
        return input ? input.value : '';
      },
      solved: function() {
        var v = controller.solution();
        return v !== '' && v.charAt(0) !== '.';
      },
      ready: function(timeoutMs) {
        if (controller.solved()) return Promise.resolve();
        return new Promise(function(resolve, reject) {
          var w = { resolve: resolve, reject: reject };
          waiters.push(w);
          setTimeout(function() {
            var i = waiters.indexOf(w);
            if (i >= 0) { waiters.splice(i, 1); reject(new Error('timeout')); }
          }, timeoutMs || 90000);
          loadCaptchaScript().then(function() {
            if (!widget) return;
            var v = controller.solution();
            if (failed || v === '' || v === '.UNSTARTED' || v === '.EXPIRED' || v === '.ERROR') {
              failed = false;
              if (v === '.EXPIRED' || v === '.ERROR') widget.reset();
              widget.start();
            }
          }, function() { settle(false); });
        });
      },
      reset: function() { if (widget) { failed = false; widget.reset(); } }
    };

    loadCaptchaScript().then(function() {
      widget = new window.friendlyChallenge.WidgetInstance(box, {
        startMode: 'focus',
        language: LANG,
        sitekey: CAPTCHA_SITEKEY,
        puzzleEndpoint: endpoint,
        doneCallback: function() { settle(true); },
        errorCallback: function() { failed = true; settle(false); }
      });
      // The visitor already pressed send while the script was loading
      if (waiters.length) widget.start();
    }, function() { settle(false); /* script unavailable: the server will say what is missing */ });
    return controller;
  }

  // ── Robust form selector ──
  // Matches action="/submit.php", action='/submit.php', and variations
  // with trailing slashes or query strings.
  var forms = document.querySelectorAll(
    'form[data-voxelsite-preview-form], form[action="/submit.php"], form[action=\'/submit.php\'], form[action="/submit.php/"], form[action="/submit.php?"]'
  );
  // Fallback: also match forms whose action attribute contains submit.php
  if (forms.length === 0) {
    forms = document.querySelectorAll('form');
    forms = Array.prototype.filter.call(forms, function(f) {
      var action = (f.getAttribute('action') || '').replace(/^https?:\/\/[^/]+/, '');
      return action === '/submit.php' || action === '/submit.php/' || action.startsWith('/submit.php?');
    });
  }

  // ── Preview detection (scoped to Studio only) ──
  // Only block submissions when inside the Studio preview iframe,
  // not in any arbitrary iframe (production embeds should work fine).
  function isStudioPreview() {
    if (window.VoxelSitePreview && window.VoxelSitePreview.mode === 'preview') return true;
    try {
      // Studio adds a data attribute to its preview iframe
      if (window.frameElement && window.frameElement.hasAttribute('data-voxelsite-preview')) {
        return true;
      }
      // Fallback: check if parent has VoxelSite Studio markers
      if (window.self !== window.top && window.parent.document.getElementById('app')) {
        var studioMeta = window.parent.document.querySelector('meta[name="voxelsite-studio"]');
        if (studioMeta) return true;
      }
    } catch (_) {
      // Cross-origin iframe — not Studio preview, allow submission
    }
    return false;
  }

  var inPreview = isStudioPreview();

  // ── Non-AJAX fallback: render banners from query params ──
  var urlParams = new URLSearchParams(window.location.search);
  var formSuccess = urlParams.get('form_success');
  var formError = urlParams.get('form_error');

  if (formSuccess || formError) {
    // Find the form to show the banner near, or use the first form on page
    var targetForm = forms.length > 0 ? (forms[0].form || forms[0]) : null;
    if (targetForm || document.querySelector('main')) {
      var banner = document.createElement('div');
      banner.setAttribute('role', 'alert');
      banner.setAttribute('aria-live', 'assertive');

      if (formSuccess) {
        banner.className = 'form-banner form-banner-success';
        banner.style.cssText = 'margin:1rem auto;max-width:640px;padding:1.25rem 1.5rem;border:1px solid currentColor;border-radius:10px;font-size:0.95rem;line-height:1.5;text-align:center;display:flex;align-items:center;justify-content:center;gap:0.625rem;opacity:.65;';
        banner.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="currentColor" opacity=".08"/><path d="M7.5 12.25L10.5 15.25L17 8.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/></svg>';
      } else {
        banner.className = 'form-banner form-banner-error';
        banner.style.cssText = 'margin:1rem auto;max-width:640px;padding:1rem 1.25rem;background:#fef2f2;border:2px solid #ef4444;border-radius:10px;color:#991b1b;font-size:0.95rem;line-height:1.5;text-align:center;';
        banner.textContent = formError;
      }

      if (targetForm) {
        targetForm.parentNode.insertBefore(banner, targetForm);
      } else {
        var main = document.querySelector('main');
        if (main && main.firstChild) {
          main.insertBefore(banner, main.firstChild);
        }
      }

      // Clean URL without reloading
      var cleanUrl = window.location.pathname;
      urlParams.delete('form_success');
      urlParams.delete('form_error');
      var remaining = urlParams.toString();
      if (remaining) cleanUrl += '?' + remaining;
      window.history.replaceState(null, '', cleanUrl);
    }
  }

  // ── Form UI system ──
  // Uses an injected <style> for animations and pseudo-elements (can't do
  // these inline) and reads the computed font from a nearby styled element
  // so errors and success states match the site's typography on ANY theme.
  // The !important rules override whatever paragraph styles the
  // AI-generated CSS might apply.
  var _formStyled = false;
  function _injectFormCSS() {
    if (_formStyled) return;
    _formStyled = true;
    var s = document.createElement('style');
    s.id = 'vx-form-ui';
    s.textContent =
      // ── Error animations + styling ──
      '@keyframes vxErrIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}'
      + '.field-error{'
      +   'margin:8px 0 0!important;padding:0!important;'
      +   'background:none!important;border:none!important;box-shadow:none!important;'
      +   'font-size:0.8125rem!important;font-weight:500!important;'
      +   'line-height:1.4!important;letter-spacing:0.01em!important;'
      +   'color:#dc2626!important;'
      +   'display:flex!important;align-items:center!important;gap:6px!important;'
      +   'animation:vxErrIn .2s ease-out both!important;'
      +   'max-width:100%!important;box-sizing:border-box!important;'
      + '}'
      + '.field-error strong{font-weight:700!important}'
      + '.field-error::before{'
      +   'content:""!important;flex-shrink:0!important;'
      +   'width:6px!important;height:6px!important;'
      +   'border-radius:50%!important;background:currentColor!important;'
      + '}'
      // ── Success state ──
      // Choreography: circle scales in → checkmark draws → message fades up.
      // Every color uses currentColor so the component adapts to any theme:
      // dark backgrounds with light text, light backgrounds with dark text,
      // or anything in between. Opacity controls visual weight.
      + '@keyframes vxCircle{from{transform:scale(.85)}to{transform:scale(1)}}'
      + '@keyframes vxDraw{to{stroke-dashoffset:0}}'
      + '@keyframes vxFadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:.5;transform:translateY(0)}}'
      + '.form-success{'
      +   'display:flex!important;flex-direction:column!important;align-items:center!important;'
      +   'gap:2rem!important;padding:3.5rem 2rem!important;text-align:center!important;'
      + '}'
      // Circle: transform-only animation. Do NOT animate opacity here —
      // it would override the SVG element's inline opacity=".06",
      // turning the subtle tint into a solid disk.
      + '.form-success-circle{animation:vxCircle .5s cubic-bezier(.4,0,.2,1) both!important}'
      // Checkmark: stroke draws in after circle settles.
      // Like opacity, do NOT use !important on stroke-dashoffset —
      // it would block the animation's forwards fill from persisting.
      + '.form-success-check{'
      +   'stroke-dasharray:32!important;stroke-dashoffset:32;'
      +   'animation:vxDraw .5s .2s cubic-bezier(.4,0,.2,1) forwards!important;'
      + '}'
      // Message: inherits font from the form (set via inline style).
      // Starts invisible; the animation fades to 50% opacity and persists
      // via fill-mode:forwards. We intentionally do NOT set a static
      // opacity:0!important because that would override the animation fill.
      + '.form-success-msg{'
      +   'font-size:.9375rem!important;font-weight:400!important;'
      +   'line-height:1.65!important;letter-spacing:-.005em!important;'
      +   'color:currentColor!important;'
      +   'max-width:340px!important;'
      +   'opacity:0;'
      +   'animation:vxFadeUp .45s .65s cubic-bezier(.4,0,.2,1) forwards!important;'
      + '}';
    document.head.appendChild(s);
  }

  // Read the actual computed font from the form — VoxelSite sites apply
  // fonts via Tailwind classes (.font-body) on individual elements, not on
  // <body>, so `inherit` falls through to the browser's default serif.
  // We probe a label or input inside the form, then fall back to body.
  function _resolveFont(form) {
    var probe = form.querySelector('label') || form.querySelector('input') || document.body;
    return window.getComputedStyle(probe).fontFamily;
  }

  function createFieldError(message, id, form) {
    _injectFormCSS();
    var el = document.createElement('p');
    el.className = 'field-error';
    el.setAttribute('role', 'alert');
    if (id) el.id = id;
    // Bold the field name portion: "Email Address is required" → "<strong>Email Address</strong> is required"
    var parts = message.match(/^(.+?)(\s+(?:is|must|should|cannot|can't|has|are)\b.+)$/i);
    if (parts) {
      var strong = document.createElement('strong');
      strong.textContent = parts[1];
      el.appendChild(strong);
      el.appendChild(document.createTextNode(parts[2]));
    } else {
      el.textContent = message;
    }
    // Set the font explicitly — the only inline style we need.
    el.style.fontFamily = _resolveFont(form || document.body);
    return el;
  }

  // ── Bind AJAX submission to each form ──
  Array.prototype.forEach.call(forms, function(form) {
    // The language of the page, so submit.php answers in it
    if (!form.querySelector('input[name="_lang"]')) {
      var langField = document.createElement('input');
      langField.type = 'hidden';
      langField.name = '_lang';
      langField.value = LANG;
      form.appendChild(langField);
    }
    var submitBtn = form.querySelector('[type="submit"]');
    var captcha = submitBtn ? attachCaptcha(form, submitBtn) : null;
    // A form the site sends with its own script (data-vx-own-submit) gets only the captcha and the language field;
    // that script awaits form.vxCaptcha.ready() before sending and calls form.vxCaptcha.reset() on captcha_reset.
    form.vxCaptcha = captcha;
    if (form.hasAttribute('data-vx-own-submit')) return;

    // Create an aria-live region for screen readers
    var liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;';
    form.appendChild(liveRegion);

    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      if (!btn) return;
      var origText = btn.textContent;

      // Preview check (scoped to Studio)
      if (inPreview) {
        var existing = form.querySelector('.form-preview-notice');
        if (existing) existing.remove();
        var notice = document.createElement('div');
        notice.className = 'form-preview-notice';
        notice.setAttribute('role', 'status');
        notice.style.cssText = 'margin-top:1rem;padding:1rem 1.25rem;background:#fffbeb;border:2px solid #f59e0b;border-radius:10px;color:#92400e;font-size:0.9rem;line-height:1.5;';
        notice.innerHTML = T.preview;
        btn.after(notice);
        return;
      }

      btn.disabled = true;

      // Clear an earlier form-level message
      form.querySelectorAll('.vx-form-message').forEach(function(el) { el.remove(); });

      // The captcha must be solved before sending; it usually is by the time the visitor clicks.
      if (captcha && !captcha.solved()) {
        btn.textContent = T.sending;
        liveRegion.textContent = T.waiting;
        try {
          await captcha.ready();
        } catch (_) {
          var cErr = createFieldError(T.failed, null, form);
          cErr.classList.add('vx-form-message');
          cErr.style.setProperty('margin-top', '1rem', 'important');
          btn.parentNode.insertBefore(cErr, btn.nextSibling);
          btn.textContent = origText;
          btn.disabled = false;
          liveRegion.textContent = T.failed;
          return;
        }
      }

      btn.textContent = T.sending;

      // Clear previous errors + reset field styling
      form.querySelectorAll('.field-error').forEach(function(el) { el.remove(); });
      form.querySelectorAll('[aria-invalid]').forEach(function(el) {
        el.removeAttribute('aria-invalid');
        el.style.removeProperty('border-color');
      });

      try {
        var res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        var contentType = res.headers.get('content-type') || '';
        var data = null;

        if (contentType.includes('application/json')) {
          data = await res.json();
        } else if (res.ok) {
          // HTTP 200 but non-JSON (e.g. HTML or empty) — treat as success
          // since the server accepted the submission
          data = { success: true };
        } else {
          throw new Error(T.server.replace('{status}', res.status));
        }

        if (data.success) {
          // Check for redirect URL
          if (data.redirect) {
            window.location.href = data.redirect;
            return;
          }

          // ── Premium success state ──
          // Choreography: circle → checkmark draws → message fades up.
          // All colors use currentColor so this adapts to any theme.
          _injectFormCSS();
          var font = _resolveFont(form);
          var successDiv = document.createElement('div');
          successDiv.className = 'form-success';
          successDiv.setAttribute('role', 'status');
          successDiv.setAttribute('tabindex', '-1');
          successDiv.style.fontFamily = font;

          // Single circle + stroke-drawn checkmark.
          // Path length ≈ 31.1 (two line segments), dasharray 32 covers it.
          successDiv.innerHTML = ''
            + '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">'
            +   '<circle class="form-success-circle" cx="32" cy="32" r="30" fill="currentColor" opacity=".06"/>'
            +   '<path class="form-success-check" d="M22 33L29 40L44 25" '
            +     'stroke="currentColor" stroke-width="2.5" stroke-linecap="round" '
            +     'stroke-linejoin="round" opacity=".5"/>'
            + '</svg>';

          if (data.message) {
            var msgP = document.createElement('p');
            msgP.className = 'form-success-msg';
            msgP.textContent = data.message;
            successDiv.appendChild(msgP);
          }

          form.innerHTML = '';
          form.appendChild(successDiv);
          successDiv.focus();
          successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

          // Announce to screen readers
          liveRegion.textContent = data.message || T.sent;
        } else if (data.errors) {
          if (data.captcha_reset && captcha) captcha.reset();
          var firstErrorField = null;
          Object.entries(data.errors).forEach(function(entry) {
            var field = entry[0], msg = entry[1];
            var el = form.querySelector('[name="' + field + '"]');
            if (!el) {
              // Multiselect: checkboxes use name="field[]" in HTML
              el = form.querySelector('[name="' + field + '[]"]');
            }
            if (el) {
              el.setAttribute('aria-invalid', 'true');
              var isCheckable = (el.type === 'checkbox' || el.type === 'radio');
              if (!isCheckable) {
                el.style.borderColor = '#f87171';
              }
              var err = createFieldError(msg, 'error-' + field, form);
              el.setAttribute('aria-describedby', err.id);
              // For checkboxes/radios, insert after the entire group container
              // (fieldset or wrapping div), not after an individual label.
              var anchor = el;
              if (isCheckable) {
                anchor = el.closest('fieldset') || el.closest('[class*="group"]') || el.closest('div:has(input[type="' + el.type + '"])') || el.parentNode;
                // Walk up to the outermost wrapper that contains all same-name inputs
                while (anchor.parentNode && anchor.parentNode !== form && anchor.parentNode.querySelectorAll('[name="' + el.name + '"]').length > 0) {
                  anchor = anchor.parentNode;
                }
              }
              anchor.parentNode.insertBefore(err, anchor.nextSibling);
              if (!firstErrorField) firstErrorField = el;
            }
          });

          // Scroll to and focus the first error so the user sees what failed
          if (firstErrorField) {
            firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Delay focus slightly so scrollIntoView finishes first
            setTimeout(function() { firstErrorField.focus({ preventScroll: true }); }, 350);
          }

          btn.textContent = origText;
          btn.disabled = false;

          // Announce to screen readers
          liveRegion.textContent = T.errors;
        } else {
          if (data.captcha_reset && captcha) captcha.reset();
          var err = createFieldError(data.message || T.generic, null, form);
          err.classList.add('vx-form-message');
          err.style.setProperty('margin-top', '1rem', 'important');
          btn.parentNode.insertBefore(err, btn.nextSibling);
          btn.textContent = origText;
          btn.disabled = false;
          liveRegion.textContent = data.message || T.generic;
        }
      } catch (ex) {
        var msg = ex.message && !ex.message.includes('Failed to fetch')
          ? ex.message
          : T.network;
        var err = createFieldError(msg, null, form);
        err.classList.add('vx-form-message');
        err.style.setProperty('margin-top', '1rem', 'important');
        btn.parentNode.insertBefore(err, btn.nextSibling);
        btn.textContent = origText;
        btn.disabled = false;
      }
    });
  });
})();
