/**
 * VoxelSite Studio — Languages View
 *
 * For a site that is translated into other languages (zwerm-vertaal, `.vertaling/` in the site root).
 * The translation runs on the server; this view shows what it did and is the place to steer it:
 *
 *  - the translation notes per language (terms, tone, lint rules) and the shared review checklist,
 *    editable here so the translator does not repeat the same mistake;
 *  - "Report a translation error": wrong → right becomes a decision and a lint rule, and the next
 *    round translates every existing text that still has the error again;
 *  - per page: whether the translation is current, held back or edited by hand, with "Edit" (code
 *    editor) and "Translate again";
 *  - the last rounds with their reports (brief, review, checks, changes).
 */

import { api } from '../../api.js';
import { escapeHtml, formatRelativeTime } from '../helpers.js';
import { showToast } from '../ui/toasts.js';
import { showConfirmModal } from '../ui/modals.js';
import { openCodeEditorModal } from './editor.js';

const POLL_MS = 8000;

const view = {
  data: null,
  taal: null,
  timer: null,
  notesDirty: false,
  checklistDirty: false,
  conflict: null,      // 'notes' | 'checklist' when the server copy changed under an edit
  selected: new Set(),
  openRound: null,
  reports: {},
};

export function renderLanguagesView() {
  view.data = null;
  view.notesDirty = false;
  view.checklistDirty = false;
  view.conflict = null;
  view.selected = new Set();
  view.openRound = null;
  setTimeout(() => load(true), 0);

  return `
    <div id="vs-languages">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Languages</h1>
        <p class="vs-page-subtitle">This site is translated automatically from its main language. Edit the main language as usual; the translations follow within a few minutes. Steer the translation here.</p>
      </div>
      <div id="vs-lang-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading languages…</div>
      </div>
    </div>
  `;
}

// ── Data ──

async function load(first = false) {
  const body = document.getElementById('vs-lang-body');
  if (!body) return stopPolling();
  const { ok, data, error } = await api.get('/talen', { silent: true });
  if (!document.getElementById('vs-lang-body')) return stopPolling();
  if (!ok || !data) {
    if (first) body.innerHTML = `<div class="text-sm text-vs-error py-6">${escapeHtml(error?.message || 'Failed to load languages.')}</div>`;
    return schedule();
  }
  if (!data.actief) {
    body.innerHTML = `<div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">One language</p>
      <p class="vs-empty-state-desc">This site is not translated into other languages.</p></div></div>`;
    return stopPolling();
  }
  const talen = Object.keys(data.talen || {});
  if (!view.taal || !talen.includes(view.taal)) view.taal = talen[0];
  const previous = view.data;
  view.data = data;
  if (first || !previous) {
    renderAll();
  } else {
    renderStatus();
    renderPages();
    renderRounds();
    refreshEditors();
  }
  schedule();
}

function schedule() {
  stopPolling();
  view.timer = setTimeout(() => load(false), POLL_MS);
}

function stopPolling() {
  if (view.timer) clearTimeout(view.timer);
  view.timer = null;
}

function lang() {
  return view.data?.talen?.[view.taal] || null;
}

// ── Rendering ──

function renderAll() {
  const body = document.getElementById('vs-lang-body');
  if (!body || !view.data) return;
  const talen = Object.entries(view.data.talen);
  body.innerHTML = `
    ${talen.length > 1 ? `
      <div class="vs-lang-tabs" role="tablist" aria-label="Languages">
        ${talen.map(([code, t]) => `
          <button type="button" role="tab" class="vs-lang-tab" data-taal="${escapeHtml(code)}" aria-selected="${code === view.taal}">
            ${escapeHtml(t.naam)} <span class="vs-lang-code">${escapeHtml(code)}</span>
          </button>`).join('')}
      </div>` : ''}
    <section class="vs-card vs-lang-section" id="vs-lang-status"></section>
    <div class="vs-lang-grid">
      <section class="vs-card vs-lang-section" id="vs-lang-notes"></section>
      <section class="vs-card vs-lang-section" id="vs-lang-report"></section>
    </div>
    <section class="vs-card vs-lang-section" id="vs-lang-pages"></section>
    <section class="vs-card vs-lang-section" id="vs-lang-rounds"></section>
    <details class="vs-card vs-lang-section" id="vs-lang-checklist"></details>
  `;
  body.querySelectorAll('.vs-lang-tab').forEach((tab) => tab.addEventListener('click', () => switchLanguage(tab.dataset.taal)));
  renderStatus();
  renderNotes();
  renderReport();
  renderPages();
  renderRounds();
  renderChecklist();
}

async function switchLanguage(taal) {
  if (taal === view.taal) return;
  if (view.notesDirty && !(await showConfirmModal({
    title: 'Unsaved notes',
    description: 'Your changes to the notes of this language are not saved. Switch language and discard them?',
    confirmLabel: 'Discard and switch',
    danger: true,
  }))) return;
  view.taal = taal;
  view.notesDirty = false;
  view.conflict = null;
  view.selected = new Set();
  view.openRound = null;
  renderAll();
}

function badge(kind, text) {
  return `<span class="vs-badge vs-badge-${kind}">${escapeHtml(text)}</span>`;
}

function when(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  // Used inside sentences: "Last round 5m ago", "started just now".
  const rel = String(formatRelativeTime(iso) || '').replace(/^Just now$/, 'just now');
  return `<time datetime="${escapeHtml(iso)}" title="${escapeHtml(d.toLocaleString())}">${escapeHtml(rel)}</time>`;
}

function renderStatus() {
  const el = document.getElementById('vs-lang-status');
  const t = lang();
  if (!el || !t) return;
  const files = t.bestanden || [];
  const done = files.filter((f) => f.vertaald).length;
  const waiting = files.filter((f) => f.wacht).length;
  const failed = Object.keys(t.fouten || {}).length;
  let state;
  if (t.bezig) state = badge('accent', 'Translating…');
  else if (failed || t.uitkomst === 'fout') state = badge('error', 'Needs attention');
  else if (waiting) state = badge('warning', 'Changes waiting');
  else state = badge('success', 'Up to date');
  const last = t.rondes?.[0];
  el.innerHTML = `
    <div class="vs-lang-status-row">
      <div>
        <h2 class="vs-lang-h2">${escapeHtml(view.data.hoofdtaal_naam)} → ${escapeHtml(t.naam)} <span class="vs-lang-code">/${escapeHtml(view.taal)}/</span></h2>
        <p class="vs-lang-help" style="margin: 0;">
          ${done} of ${files.length} files translated${waiting ? `, ${waiting} waiting for the next round` : ''}.
          ${t.bezig ? `A round is running, started ${when(t.gestart)}.` : (last ? `Last round ${when(last.start)}${last.review ? `, review ${escapeHtml(last.review)}` : ''}.` : '')}
          ${view.data.modus === 'studio' ? 'Translations are made in the draft and go live when you publish.' : ''}
        </p>
      </div>
      <div>${state}</div>
    </div>
    ${failed ? `<p class="vs-lang-help vs-lang-warn">Held back: ${Object.entries(t.fouten).map(([f, why]) =>
      `<strong>${escapeHtml(f)}</strong> (${escapeHtml(summarizeErrors(why))})`).join('; ')}. The previous translation stays online. Fix the wording in the notes or report the error below; the next round tries again.</p>` : ''}
  `;
}

// What held a file back, by kind: the layout check in WebKit, the rendered page, the file itself, or the lint rules.
const ERROR_KINDS = { opmaak: 'Layout', weergave: 'Rendering', bestand: 'File' };

function summarizeErrors(why) {
  if (typeof why === 'string') return why.slice(0, 160);
  try {
    const all = Object.entries(why || {}).flatMap(([kind, list]) =>
      [].concat(list).map((x) => (ERROR_KINDS[kind] ? `${ERROR_KINDS[kind]}: ${x}` : String(x))));
    return [...new Set(all)].slice(0, 3).join(', ').slice(0, 240);
  } catch {
    return '';
  }
}

function renderNotes() {
  const el = document.getElementById('vs-lang-notes');
  const t = lang();
  if (!el || !t) return;
  el.innerHTML = `
    <h2 class="vs-lang-h2">Translation notes · ${escapeHtml(t.naam)}</h2>
    <p class="vs-lang-help">The translator and the reviewer follow these notes in every round: terms, tone of voice, what to leave untranslated.
      A line <code>&lt;!-- lint-error: pattern ==&gt; explanation --&gt;</code> blocks a translation that matches the pattern
      (<code>lint-warn</code> only warns). Saving starts a new round; existing text that breaks an error rule is translated again.</p>
    <div id="vs-lang-notes-conflict"></div>
    <textarea id="vs-lang-notes-text" class="vs-input vs-lang-notes" spellcheck="false" aria-label="Translation notes for ${escapeHtml(t.naam)}"></textarea>
    <div class="vs-lang-actions">
      <span id="vs-lang-notes-state" class="vs-lang-help" style="margin: 0;"></span>
      <button type="button" id="vs-lang-notes-reset" class="vs-btn vs-btn-ghost vs-btn-sm" disabled>Discard changes</button>
      <button type="button" id="vs-lang-notes-save" class="vs-btn vs-btn-primary vs-btn-sm" disabled>Save notes</button>
    </div>
  `;
  const area = el.querySelector('#vs-lang-notes-text');
  area.value = t.notities || '';
  area.dataset.sha = t.notities_sha;
  area.addEventListener('input', () => { view.notesDirty = area.value !== (lang()?.notities || ''); updateNotesState(); });
  el.querySelector('#vs-lang-notes-reset').addEventListener('click', () => {
    area.value = lang()?.notities || '';
    area.dataset.sha = lang()?.notities_sha || '';
    view.notesDirty = false;
    view.conflict = null;
    renderConflict('notes');
    updateNotesState();
  });
  el.querySelector('#vs-lang-notes-save').addEventListener('click', () => saveNotes(view.taal, area, 'notes'));
  updateNotesState();
}

function updateNotesState() {
  const save = document.getElementById('vs-lang-notes-save');
  const reset = document.getElementById('vs-lang-notes-reset');
  const state = document.getElementById('vs-lang-notes-state');
  if (save) save.disabled = !view.notesDirty;
  if (reset) reset.disabled = !view.notesDirty;
  if (state) state.textContent = view.notesDirty ? 'Unsaved changes' : '';
}

function refreshEditors() {
  // A round can add to the notes (hand edits, reported errors). Show that, unless someone is editing.
  const area = document.getElementById('vs-lang-notes-text');
  const t = lang();
  if (area && t && !view.notesDirty && area.dataset.sha !== t.notities_sha) {
    area.value = t.notities || '';
    area.dataset.sha = t.notities_sha;
  }
  const check = document.getElementById('vs-lang-checklist-text');
  if (check && !view.checklistDirty && check.dataset.sha !== view.data.checklist_sha) {
    check.value = view.data.checklist || '';
    check.dataset.sha = view.data.checklist_sha;
  }
}

async function saveNotes(taal, area, kind, force = false) {
  const btn = document.getElementById(kind === 'notes' ? 'vs-lang-notes-save' : 'vs-lang-checklist-save');
  if (btn) btn.disabled = true;
  let sha = area.dataset.sha;
  if (force) {
    const fresh = await api.get('/talen', { silent: true });
    if (fresh.ok && fresh.data?.actief) {
      view.data = fresh.data;
      sha = kind === 'notes' ? fresh.data.talen?.[taal]?.notities_sha : fresh.data.checklist_sha;
    }
  }
  const { ok, data, error } = await api.put('/talen/notities', { taal, inhoud: area.value, sha });
  if (!ok) {
    if (error?.code === 'content_conflict') {
      view.conflict = kind;
      renderConflict(kind);
    } else {
      showToast(error?.message || 'The notes could not be saved.', 'error');
    }
    if (btn) btn.disabled = false;
    return;
  }
  area.dataset.sha = data.sha;
  view.conflict = null;
  renderConflict(kind);
  if (kind === 'notes') {
    view.notesDirty = false;
    if (lang()) { lang().notities = area.value.replace(/\s*$/, '') + '\n'; lang().notities_sha = data.sha; }
    area.value = lang()?.notities ?? area.value;
    updateNotesState();
  } else {
    view.checklistDirty = false;
    view.data.checklist = area.value.replace(/\s*$/, '') + '\n';
    view.data.checklist_sha = data.sha;
    area.value = view.data.checklist;
    updateChecklistState();
  }
  showToast(data.gewijzigd ? 'Saved. The next round uses the new notes.' : 'No changes.', 'success');
}

function renderConflict(kind) {
  const el = document.getElementById(kind === 'notes' ? 'vs-lang-notes-conflict' : 'vs-lang-checklist-conflict');
  if (!el) return;
  if (view.conflict !== kind) { el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="vs-lang-conflict" role="alert">
      <span>These notes changed in the meantime (a round adds hand edits, or someone else saved).</span>
      <button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-act="latest">Load latest version</button>
      <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-act="mine">Save mine anyway</button>
    </div>`;
  el.querySelector('[data-act="latest"]').addEventListener('click', async () => {
    await load(false);
    const area = document.getElementById(kind === 'notes' ? 'vs-lang-notes-text' : 'vs-lang-checklist-text');
    if (kind === 'notes') { view.notesDirty = false; area.value = lang()?.notities || ''; area.dataset.sha = lang()?.notities_sha || ''; updateNotesState(); }
    else { view.checklistDirty = false; area.value = view.data.checklist || ''; area.dataset.sha = view.data.checklist_sha; updateChecklistState(); }
    view.conflict = null;
    renderConflict(kind);
  });
  el.querySelector('[data-act="mine"]').addEventListener('click', () => {
    const area = document.getElementById(kind === 'notes' ? 'vs-lang-notes-text' : 'vs-lang-checklist-text');
    saveNotes(kind === 'notes' ? view.taal : 'review-checklist', area, kind, true);
  });
}

function renderReport() {
  const el = document.getElementById('vs-lang-report');
  const t = lang();
  if (!el || !t) return;
  el.innerHTML = `
    <h2 class="vs-lang-h2">Report a translation error</h2>
    <p class="vs-lang-help">Seen the same mistake in the ${escapeHtml(t.engels)} text? Report it once. It is added to the notes as a
      decision with a check, and every page that still has it is translated again in the next round.</p>
    <form id="vs-lang-report-form" class="vs-lang-form">
      <label><span>Wrong text</span><input class="vs-input" name="fout" maxlength="120" required placeholder="As it appears in the translation"></label>
      <label><span>Should be</span><input class="vs-input" name="goed" maxlength="200" required></label>
      <label><span>Why <span class="vs-lang-muted">(optional)</span></span><input class="vs-input" name="uitleg" maxlength="300"></label>
      <div class="vs-lang-actions"><button type="submit" class="vs-btn vs-btn-primary vs-btn-sm">Report error</button></div>
    </form>
  `;
  const form = el.querySelector('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    const input = Object.fromEntries(new FormData(form).entries());
    const { ok, data, error } = await api.post('/talen/fout', { taal: view.taal, ...input });
    btn.disabled = false;
    if (!ok) {
      showToast(error?.message || 'The error could not be reported.', 'error');
      return;
    }
    if (data.al_bekend) {
      showToast('This error was already reported. The next round handles it.', 'success');
    } else {
      showToast('Reported. Pages that still have this error are translated again within a few minutes.', 'success', 5000);
      if (lang()) { lang().notities = data.notities; lang().notities_sha = data.sha; }
      if (!view.notesDirty) refreshEditors();
    }
    form.reset();
  });
}

function fileState(f) {
  if (!f.vertaald) return badge('neutral', 'Not translated yet');
  if (f.fout) return badge('error', 'Held back');
  if (f.wacht) return badge('warning', 'Waiting');
  if (f.omgebouwd) return badge('accent', 'Edited by hand');
  return badge('success', 'Current');
}

function renderPages() {
  const el = document.getElementById('vs-lang-pages');
  const t = lang();
  if (!el || !t) return;
  const files = t.bestanden || [];
  const sel = view.selected;
  el.innerHTML = `
    <h2 class="vs-lang-h2">Pages and files</h2>
    <p class="vs-lang-help">Each file of the main language has its translation next to it. You can edit a translation yourself with
      <em>Edit</em>: a changed sentence stays as you wrote it while the original sentence stays the same, and the notes record it.
      A file whose layout you changed (<em>Edited by hand</em>) no longer follows the main language until you translate it again.</p>
    <p class="vs-lang-help">Every round checks what it translated before it goes live: the PHP, the lint rules in the notes, each page as
      it renders, and the layout in WebKit at 320, 390 and 1280 px wide. A translation that makes a page scroll sideways, overlap or cut
      off text where the main language does not is held back; the previous translation stays online. The <em>Checks</em> report of each
      round lists what was measured.</p>
    ${files.length ? `
    <div class="vs-lang-table-wrap">
      <table class="vs-lang-table">
        <thead><tr>
          <th scope="col"><span class="sr-only">Select</span></th>
          <th scope="col">Page</th><th scope="col">Translation</th><th scope="col">Texts</th><th scope="col">Status</th><th scope="col"></th>
        </tr></thead>
        <tbody>
          ${files.map((f) => `
            <tr>
              <td><input type="checkbox" data-bron="${escapeHtml(f.bron)}" ${sel.has(f.bron) ? 'checked' : ''} aria-label="Select ${escapeHtml(f.bron)}"></td>
              <td>${f.pagina !== null && f.pagina !== undefined ? `<span title="${escapeHtml(f.bron)}">${escapeHtml(f.pagina || '/')}</span>` : `<span class="vs-lang-muted">${escapeHtml(f.bron)}</span>`}</td>
              <td><code>${escapeHtml(f.doel)}</code></td>
              <td>${f.eenheden}${f.handmatig ? ` <span class="vs-lang-muted">(${f.handmatig} by hand)</span>` : ''}</td>
              <td>${fileState(f)}</td>
              <td class="vs-lang-row-actions">
                ${f.vertaald && /\.(php|json|js|css)$/.test(f.doel) ? `<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-edit="${escapeHtml(f.doel)}">Edit</button>` : ''}
                ${f.vertaald && f.pagina !== null && f.pagina !== undefined ? `<a class="vs-btn vs-btn-ghost vs-btn-sm" href="/${encodeURI(view.taal)}${encodeURI(f.pagina)}" target="_blank" rel="noopener">View</a>` : ''}
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="vs-lang-actions">
      <span class="vs-lang-help" style="margin: 0;">${sel.size ? `${sel.size} selected` : 'Select files to translate them again from scratch.'}</span>
      <button type="button" id="vs-lang-again" class="vs-btn vs-btn-secondary vs-btn-sm" ${sel.size ? '' : 'disabled'}>Translate again</button>
    </div>` : '<p class="vs-lang-help">The translation overview is not available yet. It appears after the next round.</p>'}
  `;
  el.querySelectorAll('input[type="checkbox"][data-bron]').forEach((box) => box.addEventListener('change', () => {
    if (box.checked) view.selected.add(box.dataset.bron); else view.selected.delete(box.dataset.bron);
    renderPages();
  }));
  el.querySelectorAll('[data-edit]').forEach((btn) => btn.addEventListener('click', () => openCodeEditorModal(btn.dataset.edit)));
  el.querySelector('#vs-lang-again')?.addEventListener('click', translateAgain);
}

async function translateAgain() {
  const files = [...view.selected];
  if (!files.length) return;
  const hand = (lang()?.bestanden || []).filter((f) => view.selected.has(f.bron) && (f.handmatig || f.omgebouwd)).length;
  if (hand && !(await showConfirmModal({
    title: 'Translate again',
    description: `${hand} of these files contain text that was edited by hand. Translating again replaces that text with a fresh translation.`,
    confirmLabel: 'Translate again',
    danger: true,
  }))) return;
  const btn = document.getElementById('vs-lang-again');
  if (btn) btn.disabled = true;
  const { ok, error } = await api.post('/talen/opnieuw', { taal: view.taal, bestanden: files });
  if (!ok) {
    showToast(error?.message || 'The request could not be saved.', 'error');
    if (btn) btn.disabled = false;
    return;
  }
  view.selected = new Set();
  renderPages();
  showToast(`Requested. ${files.length} file${files.length === 1 ? ' is' : 's are'} translated again within a few minutes.`, 'success', 5000);
}

function renderRounds() {
  const el = document.getElementById('vs-lang-rounds');
  const t = lang();
  if (!el || !t) return;
  const rounds = t.rondes || [];
  el.innerHTML = `
    <h2 class="vs-lang-h2">What the translator did</h2>
    <p class="vs-lang-help">Every round translates only what changed, has a separate reviewer check it and publishes it only when all checks pass.</p>
    ${rounds.length ? `<ul class="vs-lang-rounds">
      ${rounds.map((r) => {
        const failed = Object.keys(r.mislukt || {}).length + (r.niet_gepubliceerd || 0);
        const published = (r.gepubliceerd || []).length;
        return `
        <li>
          <div class="vs-lang-round">
            <div>
              <div>${when(r.start)} <span class="vs-lang-muted">· ${escapeHtml(r.reden || '')}</span></div>
              <div class="vs-lang-help" style="margin: 2px 0 0;">
                ${published ? `${published} file${published === 1 ? '' : 's'} updated` : (r.alleen_controles ? 'Checks only' : 'No files changed')}
                ${r.tegengehouden ? ` · ${r.tegengehouden} text${r.tegengehouden === 1 ? '' : 's'} held back and retranslated` : ''}
                ${r.handmatig ? ` · ${r.handmatig} hand edit${r.handmatig === 1 ? '' : 's'} kept` : ''}
                ${failed ? ` · <span class="vs-lang-warn">${failed} not published</span>` : ''}
              </div>
            </div>
            <div class="vs-lang-row-actions">
              ${r.review ? badge(r.review === 'PASS' ? 'success' : 'error', `Review ${r.review}`) : ''}
              ${(r.verslagen || []).length ? `<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-round="${escapeHtml(r.ronde)}" aria-expanded="${view.openRound === r.ronde}">Report</button>` : ''}
            </div>
          </div>
          ${view.openRound === r.ronde ? `<div class="vs-lang-report-box" id="vs-lang-round-${escapeHtml(r.ronde)}">${renderReportBox(r.ronde)}</div>` : ''}
        </li>`;
      }).join('')}
    </ul>` : '<p class="vs-lang-help">No rounds yet.</p>'}
  `;
  el.querySelectorAll('[data-round]').forEach((btn) => btn.addEventListener('click', () => toggleRound(btn.dataset.round)));
  el.querySelectorAll('[data-report-tab]').forEach((btn) => btn.addEventListener('click', () => {
    view.reports[view.openRound].tab = btn.dataset.reportTab;
    renderRounds();
  }));
}

const REPORT_LABELS = { brief: 'Translator', review: 'Review', controles: 'Checks', wijzigingen: 'Changes' };

function renderReportBox(name) {
  const rep = view.reports[name];
  if (!rep) return '<div class="vs-lang-help">Loading report…</div>';
  if (rep.error) return `<div class="vs-lang-help vs-lang-warn">${escapeHtml(rep.error)}</div>`;
  const kinds = Object.keys(rep.verslagen || {});
  const tab = kinds.includes(rep.tab) ? rep.tab : kinds[0];
  return `
    <div class="vs-lang-tabs" role="tablist" style="margin-bottom: 8px;">
      ${kinds.map((k) => `<button type="button" role="tab" class="vs-lang-tab" data-report-tab="${k}" aria-selected="${k === tab}">${REPORT_LABELS[k] || k}</button>`).join('')}
    </div>
    <pre class="vs-lang-pre">${escapeHtml(rep.verslagen?.[tab] || '')}</pre>`;
}

async function toggleRound(name) {
  view.openRound = view.openRound === name ? null : name;
  renderRounds();
  if (view.openRound && !view.reports[name]) {
    const { ok, data, error } = await api.get(`/talen/ronde?naam=${encodeURIComponent(name)}`, { silent: true });
    view.reports[name] = ok ? { verslagen: data.verslagen || {}, tab: data.verslagen?.brief ? 'brief' : null } : { error: error?.message || 'Failed to load the report.' };
    renderRounds();
  }
}

function renderChecklist() {
  const el = document.getElementById('vs-lang-checklist');
  if (!el) return;
  el.innerHTML = `
    <summary class="vs-lang-h2" style="cursor: pointer;">Review checklist <span class="vs-lang-muted">(all languages)</span></summary>
    <p class="vs-lang-help" style="margin-top: 8px;">What the reviewer checks in every round, for every language.</p>
    <div id="vs-lang-checklist-conflict"></div>
    <textarea id="vs-lang-checklist-text" class="vs-input vs-lang-notes" style="min-height: 220px;" spellcheck="false" aria-label="Review checklist"></textarea>
    <div class="vs-lang-actions">
      <span id="vs-lang-checklist-state" class="vs-lang-help" style="margin: 0;"></span>
      <button type="button" id="vs-lang-checklist-save" class="vs-btn vs-btn-primary vs-btn-sm" disabled>Save checklist</button>
    </div>
  `;
  const area = el.querySelector('#vs-lang-checklist-text');
  area.value = view.data.checklist || '';
  area.dataset.sha = view.data.checklist_sha;
  area.addEventListener('input', () => { view.checklistDirty = area.value !== (view.data.checklist || ''); updateChecklistState(); });
  el.querySelector('#vs-lang-checklist-save').addEventListener('click', () => saveNotes('review-checklist', area, 'checklist'));
}

function updateChecklistState() {
  const save = document.getElementById('vs-lang-checklist-save');
  const state = document.getElementById('vs-lang-checklist-state');
  if (save) save.disabled = !view.checklistDirty;
  if (state) state.textContent = view.checklistDirty ? 'Unsaved changes' : '';
}
