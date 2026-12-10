/**
 * VoxelSite Studio — Redirects View
 *
 * The old addresses of this site and where they go. They live in one file in the site,
 * `_data/redirects.map` (in git), which the web server reads directly: a saved change works at once.
 *
 *  - 301 (moved for good), 302 (temporary) or 410 (gone, shows the 404 page with status 410);
 *    the visitor's query string is kept;
 *  - when a page disappears or gets another address (here, through the AI or an agent), the server
 *    adds a rule from the old address by itself, marked "automatic" — edit or remove it like any other;
 *  - read-only: other domains that lead here and the old addresses of translated pages.
 */

import { api } from '../../api.js';
import { escapeHtml } from '../helpers.js';
import { showToast } from '../ui/toasts.js';

const PAGE_SIZE = 200;

const view = {
  data: null,
  rules: [],
  dirty: false,
  filter: '',
  limit: PAGE_SIZE,
  errorRow: null,
  saving: false,
};

/** Rows from elsewhere (the SEO tab) that should be added when this view opens. */
let pendingAdd = null;
export function prefillRedirect(from, to = '') {
  pendingAdd = { from, to, status: to ? 301 : 410 };
}

export function renderRedirectsView() {
  view.data = null;
  view.rules = [];
  view.dirty = false;
  view.filter = '';
  view.limit = PAGE_SIZE;
  view.errorRow = null;
  setTimeout(() => load(), 0);
  return `
    <div id="vs-redirects">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Redirects</h1>
        <p class="vs-page-subtitle">Old addresses of this site and where visitors and search engines go instead. A saved change works at once. When a page is removed or gets another address, a redirect from the old address is added automatically.</p>
      </div>
      <div id="vs-redir-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading redirects…</div>
      </div>
    </div>
  `;
}

async function load() {
  const body = document.getElementById('vs-redir-body');
  if (!body) return;
  const { ok, data, error } = await api.get('/redirects', { silent: true });
  if (!document.getElementById('vs-redir-body')) return;
  if (!ok || !data) {
    body.innerHTML = `<div class="text-sm text-vs-error py-6">${escapeHtml(error?.message || 'Failed to load redirects.')}</div>`;
    return;
  }
  view.data = data;
  view.rules = (data.rules || []).map((r) => ({ ...r }));
  view.dirty = false;
  if (pendingAdd) {
    const existing = view.rules.find((r) => r.from === pendingAdd.from);
    if (existing) Object.assign(existing, { to: pendingAdd.to, status: pendingAdd.status, automatic: false });
    else view.rules.unshift({ ...pendingAdd, note: '', automatic: false, comments: [], fresh: true });
    view.filter = pendingAdd.from;
    view.dirty = true;
    pendingAdd = null;
  }
  render();
}

function render() {
  const body = document.getElementById('vs-redir-body');
  if (!body || !view.data) return;
  const d = view.data;
  const host = d.domain ? `https://${d.domain}` : '';
  body.innerHTML = `
    <section class="vs-card vs-lang-section">
      <div class="vs-redir-toolbar">
        <input type="search" class="vs-input vs-input-compact vs-redir-filter" id="vs-redir-filter" placeholder="Filter addresses…" value="${escapeHtml(view.filter)}" aria-label="Filter redirects">
        <span class="vs-lang-help" id="vs-redir-count" style="margin: 0 auto 0 0;"></span>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-add">Add redirect</button>
        <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" id="vs-redir-save" disabled>Save</button>
      </div>
      <div id="vs-redir-message"></div>
      <div class="vs-lang-table-wrap">
        <table class="vs-lang-table vs-redir-table">
          <thead><tr><th scope="col">Old address</th><th scope="col">Type</th><th scope="col">New address</th><th scope="col">Note</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody id="vs-redir-rows"></tbody>
        </table>
      </div>
      <div id="vs-redir-more"></div>
      <p class="vs-lang-help" style="margin: 12px 0 0;">
        <strong>301</strong> moved for good (search engines move the page's ranking), <strong>302</strong> temporary, <strong>410</strong> gone for good (visitors see the 404 page).
        The old address is a path such as <code>/old-page</code>; the new one a path or a full URL. Query strings are passed on.
        ${host ? `Test a rule by opening the old address on <a href="${escapeHtml(host)}" target="_blank" rel="noopener">${escapeHtml(d.domain)}</a>.` : ''}
      </p>
    </section>
    ${renderElsewhere(d)}
  `;
  document.getElementById('vs-redir-filter').addEventListener('input', (e) => {
    view.filter = e.target.value.trim();
    view.limit = PAGE_SIZE;
    renderRows();
  });
  document.getElementById('vs-redir-add').addEventListener('click', addRow);
  document.getElementById('vs-redir-save').addEventListener('click', save);
  renderRows();
}

function renderElsewhere(d) {
  const aliases = d.domain_aliases || [];
  const lang = d.language_addresses || [];
  if (!aliases.length && !lang.length) return '';
  return `
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Also redirected</h2>
      <p class="vs-lang-help">Set up on the server, not in the list above.</p>
      ${aliases.length ? `<p class="vs-lang-help" style="margin-bottom: 8px;"><strong>Other domains</strong> lead to ${escapeHtml(d.domain || 'this site')} with the same path: ${aliases.map((a) => `<code>${escapeHtml(a)}</code>`).join(', ')}.</p>` : ''}
      ${lang.length ? `
        <p class="vs-lang-help" style="margin-bottom: 6px;"><strong>Translated pages</strong> that got another address keep their old one (Languages):</p>
        <div class="vs-lang-table-wrap"><table class="vs-lang-table">
          <thead><tr><th scope="col">Old address</th><th scope="col">Page</th></tr></thead>
          <tbody>${lang.map((l) => `<tr><td><code>${escapeHtml(l.from)}</code></td><td><code>${escapeHtml(l.source)}</code> <span class="vs-lang-code">(${escapeHtml(l.language)})</span></td></tr>`).join('')}</tbody>
        </table></div>` : ''}
    </section>`;
}

function visibleRules() {
  const f = view.filter.toLowerCase();
  return view.rules
    .map((rule, index) => ({ rule, index }))
    .filter(({ rule }) => !f || rule.fresh || `${rule.from} ${rule.to} ${rule.note}`.toLowerCase().includes(f));
}

function renderRows() {
  const tbody = document.getElementById('vs-redir-rows');
  if (!tbody) return;
  const rows = visibleRules();
  const shown = rows.slice(0, view.limit);
  tbody.innerHTML = shown.length ? shown.map(({ rule, index }) => `
    <tr data-index="${index}" class="${view.errorRow === index ? 'vs-redir-error-row' : ''}">
      <td><input class="vs-input vs-input-compact vs-redir-input" data-field="from" value="${escapeHtml(rule.from || '')}" placeholder="/old-page" aria-label="Old address" spellcheck="false" autocapitalize="off"></td>
      <td>
        <select class="vs-input vs-input-compact" data-field="status" aria-label="Type">
          ${[301, 302, 410].map((s) => `<option value="${s}" ${Number(rule.status) === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </td>
      <td><input class="vs-input vs-input-compact vs-redir-input" data-field="to" value="${escapeHtml(rule.to || '')}" placeholder="${Number(rule.status) === 410 ? 'gone' : '/new-page'}" aria-label="New address" spellcheck="false" autocapitalize="off" ${Number(rule.status) === 410 ? 'disabled' : ''}></td>
      <td>
        ${rule.automatic ? `<span class="vs-badge vs-badge-neutral" title="${escapeHtml(rule.note || '')}">automatic</span> ` : ''}
        ${rule.shadows_page ? `<span class="vs-badge vs-badge-warning" title="A page exists at this address; the redirect hides it.">hides a page</span> ` : ''}
        <input class="vs-input vs-input-compact vs-redir-note" data-field="note" value="${escapeHtml(rule.automatic ? '' : (rule.note || ''))}" placeholder="${rule.automatic ? escapeHtml(rule.note || '') : 'Note (optional)'}" aria-label="Note">
      </td>
      <td class="vs-lang-row-actions"><button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-remove="${index}" aria-label="Remove redirect from ${escapeHtml(rule.from || 'new row')}">Remove</button></td>
    </tr>`).join('') : `<tr><td colspan="5" class="text-sm text-vs-text-ghost" style="padding: 16px 8px;">${view.rules.length ? 'No redirect matches the filter.' : 'No redirects yet.'}</td></tr>`;

  tbody.querySelectorAll('tr[data-index]').forEach((tr) => {
    const rule = view.rules[Number(tr.dataset.index)];
    tr.querySelectorAll('[data-field]').forEach((input) => {
      input.addEventListener('input', () => {
        const field = input.dataset.field;
        if (field === 'status') {
          rule.status = Number(input.value);
          const to = tr.querySelector('[data-field="to"]');
          to.disabled = rule.status === 410;
          to.placeholder = rule.status === 410 ? 'gone' : '/new-page';
        } else if (field === 'note') {
          rule.note = input.value;
          rule.automatic = false;
        } else {
          rule[field] = input.value.trim();
        }
        markDirty();
      });
    });
  });
  tbody.querySelectorAll('[data-remove]').forEach((btn) => btn.addEventListener('click', () => {
    view.rules.splice(Number(btn.dataset.remove), 1);
    view.errorRow = null;
    markDirty();
    renderRows();
  }));

  const count = document.getElementById('vs-redir-count');
  if (count) count.textContent = `${rows.length === view.rules.length ? view.rules.length : `${rows.length} of ${view.rules.length}`} redirect${view.rules.length === 1 ? '' : 's'}`;
  const more = document.getElementById('vs-redir-more');
  if (more) {
    more.innerHTML = rows.length > view.limit
      ? `<div style="text-align: center; margin-top: 10px;"><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-more-btn">Show ${Math.min(PAGE_SIZE, rows.length - view.limit)} more</button></div>`
      : '';
    document.getElementById('vs-redir-more-btn')?.addEventListener('click', () => { view.limit += PAGE_SIZE; renderRows(); });
  }
  updateSave();
}

function addRow() {
  view.rules.unshift({ from: '', to: '', status: 301, note: '', automatic: false, comments: [], fresh: true });
  markDirty();
  renderRows();
  document.querySelector('#vs-redir-rows tr[data-index="0"] [data-field="from"]')?.focus();
}

function markDirty() {
  view.dirty = true;
  updateSave();
}

function updateSave() {
  const btn = document.getElementById('vs-redir-save');
  if (btn) btn.disabled = !view.dirty || view.saving;
}

function showMessage(text, kind = 'error') {
  const el = document.getElementById('vs-redir-message');
  if (!el) return;
  el.innerHTML = text ? `<div class="vs-lang-conflict" role="alert" style="${kind === 'error' ? 'background: var(--vs-error-dim); color: var(--vs-error);' : ''}"><span>${escapeHtml(text)}</span>${kind === 'conflict' ? '<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-reload">Reload</button>' : ''}</div>` : '';
  document.getElementById('vs-redir-reload')?.addEventListener('click', () => load());
}

async function save() {
  if (view.saving) return;
  view.saving = true;
  updateSave();
  showMessage('');
  const rules = view.rules.map((r) => ({
    from: r.from, to: r.to, status: Number(r.status), comments: r.comments || [],
    note: r.note || '',
  }));
  const { ok, data, error } = await api.put('/redirects', { rules, sha: view.data.sha }, { silent: true });
  view.saving = false;
  if (!ok) {
    if (error?.code === 'conflict') {
      showMessage(error.message, 'conflict');
    } else {
      // Point at the row the server refused (it numbers rows as sent: the index in view.rules)
      const index = error?.rows?.[0]?.row;
      if (Number.isInteger(index)) {
        view.errorRow = index;
        view.filter = '';
        const f = document.getElementById('vs-redir-filter');
        if (f) f.value = '';
        view.limit = Math.max(view.limit, index + 1);
        renderRows();
        document.querySelector(`#vs-redir-rows tr[data-index="${index}"] input`)?.focus();
      }
      showMessage(error?.message || 'Could not save the redirects.');
    }
    updateSave();
    return;
  }
  view.data.sha = data.sha;
  view.dirty = false;
  view.errorRow = null;
  view.rules.forEach((r) => { delete r.fresh; });
  updateSave();
  showToast(`Redirects saved (${data.count}). They work at once.`, 'success');
  load();
}

