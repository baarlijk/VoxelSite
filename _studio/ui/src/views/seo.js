/**
 * VoxelSite Studio — SEO View
 *
 * The report of the weekly check of this site (zwerm-seo on the server), per page and language:
 * links (internal, images, anchors, external), title and description, one h1, alt texts,
 * canonical and hreflang, noindex, the sitemap, schema.org data and the share image; the 404s
 * visitors ran into, with a suggested redirect; and the figures from Google Search Console.
 *
 * Errors (something is broken) also show on the server's health page; warnings only here.
 */

import { api } from '../../api.js';
import { escapeHtml, formatRelativeTime } from '../helpers.js';
import { showToast } from '../ui/toasts.js';
import { prefillRedirect } from './redirects.js';

const POLL_MS = 15000;

const view = { data: null, filter: 'problems', lang: 'all', timer: null };

/** What each finding means, in plain words. `d` is the finding's detail. */
const CODES = {
  title_ontbreekt: () => 'No title of its own',
  title_lang: (d) => `Title is long (${d.lengte} characters; search results show about 60)`,
  title_kort: (d) => `Title is very short (${d.lengte} characters)`,
  title_dubbel: (d) => `Same title as ${list(d.ook)}`,
  description_ontbreekt: () => 'No meta description',
  description_lang: (d) => `Description is long (${d.lengte} characters; search results show about 160)`,
  description_kort: (d) => `Description is short (${d.lengte} characters)`,
  description_dubbel: (d) => `Same description as ${list(d.ook)}`,
  h1_ontbreekt: () => 'No h1 heading',
  h1_meer: (d) => `${d.aantal} h1 headings; use one`,
  alt_ontbreekt: (d) => `${d.aantal} image${d.aantal === 1 ? '' : 's'} without alt text: ${list(d.beelden)}`,
  noindex_onbewust: () => 'Hidden from search engines (noindex) but the page does not ask for it',
  canonical_meer: (d) => `${d.aantal} canonical links; use one`,
  canonical_ontbreekt: () => 'No canonical link',
  canonical_relatief: (d) => `Canonical is relative (${d.href}); use the full URL`,
  canonical_kapot: (d) => `Canonical points to ${d.naar}, which gives ${d.status}`,
  canonical_anders: (d) => `Canonical points to another page: ${d.naar}`,
  variant_canonical: (d) => `Variant of a page without a canonical to the page itself${d.canonical ? ` (${d.canonical})` : ''}`,
  hreflang_zelf: () => 'The language links (hreflang) do not include the page itself',
  hreflang_xdefault: () => 'No x-default language link',
  hreflang_code: (d) => `Unknown language code in hreflang: ${d.code}`,
  hreflang_kapot: (d) => `Language link ${d.taal} goes to ${d.naar}, which gives ${d.status}`,
  hreflang_terug: (d) => `The ${d.taal} version (${d.naar}) does not link back`,
  schema_json: (d) => `Schema block ${d.blok} is not valid JSON (${d.fout})`,
  schema_context: (d) => `Schema block ${d.blok} has no schema.org context`,
  schema_type: (d) => `Schema block ${d.blok} has no @type`,
  schema_velden: (d) => `${d.type} schema lacks ${list(d.velden)}`,
  deelbeeld_ontbreekt: () => 'No share image (og:image)',
  deelbeeld_relatief: (d) => `Share image is a relative URL (${d.src})`,
  deelbeeld_kapot: (d) => `Share image ${d.src} gives ${d.status}`,
  deelbeeld_geen_beeld: (d) => `Share image ${d.src} is not an image`,
  robots_verboden: () => 'Blocked by robots.txt but meant to be found',
  pagina_status: (d) => `The page gives ${d.status}`,
  sitemap_status: (d) => `The sitemap${d.url ? ` ${d.url}` : ''} gives ${d.status}`,
  sitemap_xml: (d) => `The sitemap is not valid XML (${d.fout})`,
  sitemap_niet_200: (d) => `In the sitemap but gives ${d.status}${d.naar ? ` (to ${d.naar})` : ''}: ${d.url}`,
  sitemap_noindex: (d) => `In the sitemap but noindex: ${d.url}`,
  sitemap_canonical: (d) => `In the sitemap but its canonical is ${d.canonical}: ${d.url}`,
  sitemap_mist: (d) => `Indexable page missing from the sitemap: ${d.url}`,
  robots_geen_sitemap: () => 'robots.txt does not name the sitemap',
  kop_ontbreekt: (d) => `The page head lacks ${list(d.velden)}`,
  markdown_kapot: (d) => `The Markdown version ${d.naar} gives ${d.status === -1 ? 'no Markdown' : d.status}`,
  schema_blokken: (d) => `${d.aantal} JSON-LD blocks; one @graph expected`,
  schema_graph: (d) => `The structured data lacks ${list(d.velden)}`,
  schema_dubbel: (d) => `The same schema node is described twice: ${list(d.ids)}`,
  bestand_status: (d) => `${d.bestand} gives ${d.status}`,
  bestand_type: (d) => `${d.bestand} is served as ${d.type || 'no type'}`,
  robots_sitemap_relatief: (d) => `The sitemap in robots.txt is not a full URL (${d.href})`,
  robots_signaal: () => 'robots.txt has no Content-Signal for search and AI use',
  sitemap_lastmod: (d) => `${d.aantal} address${d.aantal === 1 ? '' : 'es'} in the sitemap without lastmod`,
  sitemap_hreflang: (d) => `${d.aantal} address${d.aantal === 1 ? '' : 'es'} in the sitemap without their language versions: ${list(d.voorbeeld)}`,
  llms_opmaak: (d) => `${d.bestand} does not start with a # heading (llmstxt.org)`,
  llms_link_kapot: (d) => `${d.bestand} links ${d.aantal} page${d.aantal === 1 ? '' : 's'} that do not exist: ${list(d.voorbeeld)}`,
  security_velden: (d) => `security.txt lacks ${list(d.velden)}`,
  security_verloopt: (d) => `security.txt expires in ${d.dagen} days`,
  manifest_kapot: (d) => `The web app manifest ${d.url} gives ${d.status} or is not valid`,
  icoon_kapot: (d) => `Icon ${d.url} gives ${d.status} or is not an image`,
  feed_kapot: (d) => `Feed ${d.url} gives ${d.status} or is not valid XML`,
  redirect_over_pagina: (d) => `Redirect ${d.van} hides an existing page`,
  redirect_doel_kapot: (d) => `Redirect ${d.van} goes to ${d.doel}, which gives ${d.status}`,
  redirect_keten: (d) => `Redirect ${d.van} goes to ${d.doel}, which redirects again`,
  zc_sitemap_fouten: (d) => `Google reports ${d.aantal} error${d.aantal === 1 ? '' : 's'} in ${d.sitemap}`,
  zc_sitemap_waarschuwingen: (d) => `Google reports ${d.aantal} warning${d.aantal === 1 ? '' : 's'} in ${d.sitemap}`,
  zc_geen_sitemap: () => 'No sitemap submitted to Google',
  zc_ophalen: (d) => `Google could not fetch ${d.url} (${d.staat})`,
  zc_geblokkeerd: (d) => `Google may not index ${d.url} (${d.staat})`,
  zc_niet_geindexeerd: (d) => `Not in Google yet: ${d.url} (${d.staat})`,
};

function list(items) {
  const a = (items || []).map((x) => String(x));
  if (!a.length) return '';
  return a.slice(0, 3).join(', ') + (a.length > 3 ? ` and ${a.length - 3} more` : '');
}

function describe(p) {
  const fn = CODES[p.code];
  try { return fn ? fn(p.detail || {}) : p.code; } catch { return p.code; }
}

export function renderSeoView() {
  view.data = null;
  setTimeout(() => load(true), 0);
  return `
    <div id="vs-seo">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">SEO</h1>
        <p class="vs-page-subtitle">Every page in every language is checked weekly: links, titles and descriptions, headings, alt texts, canonical and language links, the page head (Open Graph, icons, Markdown version), structured data and share images; robots.txt, the sitemap, llms.txt, security.txt, the manifest and feeds; plus the figures from Google Search Console. Errors also go to the server's health page.</p>
      </div>
      <div id="vs-seo-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading the report…</div>
      </div>
    </div>
  `;
}

async function load(first = false) {
  const body = document.getElementById('vs-seo-body');
  if (!body) return stop();
  const { ok, data, error } = await api.get('/seo', { silent: true });
  if (!document.getElementById('vs-seo-body')) return stop();
  if (!ok || !data) {
    if (first) body.innerHTML = `<div class="text-sm text-vs-error py-6">${escapeHtml(error?.message || 'Failed to load the report.')}</div>`;
    return schedule();
  }
  const changed = !view.data || view.data.report?.gemaakt !== data.report?.gemaakt || view.data.requested !== data.requested;
  view.data = data;
  if (first || changed) render();
  if (data.requested) schedule(); else stop();
}

function schedule() {
  stop();
  view.timer = setTimeout(() => load(false), POLL_MS);
}

function stop() {
  if (view.timer) clearTimeout(view.timer);
  view.timer = null;
}

function when(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `<time datetime="${escapeHtml(iso)}" title="${escapeHtml(d.toLocaleString())}">${escapeHtml(String(formatRelativeTime(iso) || '').replace(/^Just now$/, 'just now'))}</time>`;
}

function badge(kind, text) {
  return `<span class="vs-badge vs-badge-${kind}">${escapeHtml(text)}</span>`;
}

function path(url, report) {
  try {
    const u = new URL(url);
    return report && u.host === report.domein ? u.pathname + u.search : url;
  } catch { return url; }
}

function render() {
  const body = document.getElementById('vs-seo-body');
  if (!body || !view.data) return;
  const r = view.data.report;
  const requested = view.data.requested;
  const head = `
    <section class="vs-card vs-lang-section">
      <div class="vs-lang-status-row">
        <div>
          <h2 class="vs-lang-h2">${r ? `Last check ${when(r.gemaakt)}` : 'No check yet'}</h2>
          <p class="vs-lang-help" style="margin: 0;">
            ${r ? `${r.samenvatting.paginas} pages checked on ${escapeHtml(r.domein)} in ${Math.round(r.duur_s)} seconds.` : 'The first weekly check has not run yet.'}
            ${r?.bewust_noindex ? ` This site is deliberately kept out of search engines: ${escapeHtml(r.bewust_noindex)}.` : ''}
            ${requested ? ' A new check was asked for and runs within a few minutes.' : ''}
          </p>
        </div>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-seo-check" ${requested ? 'disabled' : ''}>${requested ? 'Checking…' : 'Check again'}</button>
      </div>
    </section>`;
  if (!r) {
    body.innerHTML = head;
    bindCheck();
    return;
  }
  const s = r.samenvatting;
  body.innerHTML = `
    ${head}
    <div class="vs-seo-stats">
      ${stat(s.fouten, 'Errors', s.fouten ? 'error' : 'success')}
      ${stat(s.waarschuwingen, 'Warnings', s.waarschuwingen ? 'warning' : 'success')}
      ${stat(s.links_kapot, 'Broken links', s.links_kapot ? 'error' : 'success')}
      ${stat(s.voorstellen_404, 'Missed addresses', s.voorstellen_404 ? 'warning' : 'success')}
    </div>
    ${renderSearchConsole(r)}
    ${renderSiteWide(r)}
    ${renderLinks(r)}
    ${render404(r)}
    <section class="vs-card vs-lang-section" id="vs-seo-pages"></section>
  `;
  bindCheck();
  renderPages();
  body.querySelectorAll('[data-redirect-from]').forEach((btn) => btn.addEventListener('click', () => {
    prefillRedirect(btn.dataset.redirectFrom, btn.dataset.redirectTo || '');
    window.location.hash = '#/redirects';
  }));
}

function stat(n, label, kind) {
  return `<div class="vs-card vs-seo-stat"><span class="vs-seo-stat-value vs-seo-${kind}">${Number(n || 0)}</span><span class="vs-seo-stat-label">${escapeHtml(label)}</span></div>`;
}

function bindCheck() {
  document.getElementById('vs-seo-check')?.addEventListener('click', async (e) => {
    e.currentTarget.disabled = true;
    const { ok, data, error } = await api.post('/seo/controle', {}, { silent: true });
    if (!ok) {
      showToast(error?.message || 'Could not ask for a check.', 'error');
      e.currentTarget.disabled = false;
      return;
    }
    showToast('Check requested. The report updates here within a few minutes.', 'success');
    view.data.requested = data.requested;
    render();
    schedule();
  });
}

function trend(now, before) {
  if (!before) return now ? '' : '';
  const pct = Math.round(((now - before) / before) * 100);
  const kind = pct > 0 ? 'success' : (pct < 0 ? 'error' : 'neutral');
  return ` <span class="vs-seo-${kind}">${pct > 0 ? '+' : ''}${pct}%</span>`;
}

function renderSearchConsole(r) {
  const z = r.zoekconsole;
  if (!z) return '';
  if (z.fout) {
    return `<section class="vs-card vs-lang-section"><h2 class="vs-lang-h2">Google Search Console</h2><p class="vs-lang-help" style="margin: 0;">${escapeHtml(z.fout)}</p></section>`;
  }
  const a = z.laatste_28 || {};
  const b = z.vorige_28 || {};
  const weeks = z.per_week || [];
  const max = Math.max(1, ...weeks.map((w) => w.vertoningen));
  const idx = z.index || [];
  return `
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Google Search Console <span class="vs-lang-code">${escapeHtml(z.property || '')}</span></h2>
      <p class="vs-lang-help">Last 28 days up to ${escapeHtml(z.tot || '')}, against the 28 days before. Updated ${when(z.gemaakt)}; Google's figures run 2–3 days behind.</p>
      <div class="vs-seo-gsc">
        <div><span class="vs-seo-stat-value">${Number(a.klikken || 0)}</span><span class="vs-seo-stat-label">Clicks${trend(a.klikken, b.klikken)}</span></div>
        <div><span class="vs-seo-stat-value">${Number(a.vertoningen || 0)}</span><span class="vs-seo-stat-label">Impressions${trend(a.vertoningen, b.vertoningen)}</span></div>
        <div><span class="vs-seo-stat-value">${a.ctr ?? 0}%</span><span class="vs-seo-stat-label">Click rate</span></div>
        <div><span class="vs-seo-stat-value">${a.positie || '–'}</span><span class="vs-seo-stat-label">Average position</span></div>
        <div><span class="vs-seo-stat-value">${z.geindexeerd ?? '–'}/${idx.length}</span><span class="vs-seo-stat-label">Sitemap pages in Google</span></div>
      </div>
      ${weeks.length ? `
        <div class="vs-seo-weeks" role="img" aria-label="Impressions per week: ${weeks.map((w) => `${w.week} ${w.vertoningen}`).join(', ')}">
          ${weeks.map((w) => `<div class="vs-seo-week" title="Week of ${escapeHtml(w.week)}: ${w.vertoningen} impressions, ${w.klikken} clicks"><span style="height: ${Math.max(2, Math.round((w.vertoningen / max) * 48))}px"></span></div>`).join('')}
        </div>
        <p class="vs-lang-help" style="margin: 4px 0 0;">Impressions per week, last ${weeks.length} weeks.</p>` : ''}
      ${(z.zoekwoorden || []).length ? `
        <details class="vs-seo-details"><summary>Top searches</summary>
          <div class="vs-lang-table-wrap"><table class="vs-lang-table">
            <thead><tr><th scope="col">Search</th><th scope="col">Clicks</th><th scope="col">Impressions</th><th scope="col">Position</th></tr></thead>
            <tbody>${z.zoekwoorden.map((q) => `<tr><td>${escapeHtml(q.zoekwoord)}</td><td>${q.klikken}</td><td>${q.vertoningen}</td><td>${q.positie}</td></tr>`).join('')}</tbody>
          </table></div>
        </details>` : ''}
      ${(z.sitemaps || []).length ? `<p class="vs-lang-help" style="margin: 8px 0 0;">Sitemaps: ${z.sitemaps.map((m) => `<code>${escapeHtml(path(m.pad, r))}</code> ${m.aantal} pages${m.fouten ? `, ${m.fouten} errors` : ''}${m.wacht ? ', waiting for Google' : ''}, read ${when(m.gelezen) || 'not yet'}`).join('; ')}.</p>` : ''}
      ${findings(z.problemen || [], r)}
    </section>`;
}

function findings(items, r) {
  if (!items.length) return '';
  return `<ul class="vs-seo-findings">${items.map((p) => `<li>${badge(p.soort === 'fout' ? 'error' : (p.soort === 'info' ? 'neutral' : 'warning'), p.soort === 'fout' ? 'error' : (p.soort === 'info' ? 'info' : 'warning'))} ${escapeHtml(shorten(describe(p), r))}</li>`).join('')}</ul>`;
}

function shorten(text, r) {
  return r?.domein ? text.split(`https://${r.domein}`).join('') : text;
}

function renderSiteWide(r) {
  const items = [...(r.sitemap?.problemen || []), ...(r.redirects || [])];
  if (!items.length) return '';
  return `<section class="vs-card vs-lang-section"><h2 class="vs-lang-h2">Site files and redirects</h2>${findings(items, r)}</section>`;
}

function renderLinks(r) {
  const links = r.links || [];
  if (!links.length) return '';
  const kinds = { intern: 'Link', beeld: 'Image', anker: 'Anchor', extern: 'External link', bestand: 'File' };
  return `
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Links</h2>
      <p class="vs-lang-help">Broken links and images, links to an address that redirects, and anchors (#…) that do not exist on the page. External links are checked politely and twice before they count as broken.</p>
      <div class="vs-lang-table-wrap"><table class="vs-lang-table">
        <thead><tr><th scope="col"></th><th scope="col">To</th><th scope="col">Status</th><th scope="col">On</th></tr></thead>
        <tbody>${links.map((l) => `<tr>
          <td>${badge(l.ernst === 'fout' ? 'error' : 'warning', kinds[l.soort] || l.soort)}</td>
          <td><code class="vs-seo-url">${escapeHtml(path(l.naar, r))}</code>${l.eind ? ` <span class="vs-lang-code">→ ${escapeHtml(path(l.eind, r))}</span>` : ''}</td>
          <td>${escapeHtml(String(l.status ?? (l.fout || '')))}</td>
          <td>${(l.op || []).slice(0, 4).map((u) => `<a href="${escapeHtml(u)}" target="_blank" rel="noopener"><code>${escapeHtml(path(u, r))}</code></a>`).join(', ')}${(l.op || []).length > 4 ? ` and ${l.op.length - 4} more` : ''}</td>
        </tr>`).join('')}</tbody>
      </table></div>
    </section>`;
}

function render404(r) {
  const items = r.voorstellen_404 || [];
  if (!items.length) return '';
  return `
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Addresses visitors could not find</h2>
      <p class="vs-lang-help">404s of the last 7 days that came from a link or a search engine (scanners and bots looking for weaknesses are left out). Add a redirect to send these visitors to the right page.</p>
      <div class="vs-lang-table-wrap"><table class="vs-lang-table">
        <thead><tr><th scope="col">Address</th><th scope="col">Times</th><th scope="col">Came from</th><th scope="col">Suggested</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
        <tbody>${items.map((v) => `<tr>
          <td><code class="vs-seo-url">${escapeHtml(v.pad)}</code></td>
          <td>${v.aantal}${v.zoekmachine ? ' <span class="vs-lang-code">(search engine)</span>' : ''}</td>
          <td>${(v.verwijzers || []).slice(0, 2).map((u) => `<span class="vs-seo-url">${escapeHtml(shorten(u, r))}</span>`).join('<br>') || '<span class="vs-lang-muted">–</span>'}</td>
          <td>${v.voorstel ? `<code>${escapeHtml(v.voorstel)}</code>` : '<span class="vs-lang-muted">–</span>'}</td>
          <td class="vs-lang-row-actions"><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-redirect-from="${escapeHtml(v.pad)}" data-redirect-to="${escapeHtml(v.voorstel || '')}">Add redirect</button></td>
        </tr>`).join('')}</tbody>
      </table></div>
    </section>`;
}

function renderPages() {
  const el = document.getElementById('vs-seo-pages');
  const r = view.data?.report;
  if (!el || !r) return;
  const langs = [...new Set((r.paginas || []).map((p) => p.taal).filter(Boolean))];
  let pages = (r.paginas || []).filter((p) => !p.variant || (p.problemen || []).length);
  if (view.lang !== 'all') pages = pages.filter((p) => p.taal === view.lang);
  const errors = (p) => (p.problemen || []).filter((x) => x.soort === 'fout').length;
  const warnings = (p) => (p.problemen || []).filter((x) => x.soort === 'waarschuwing').length;
  const all = pages.length;
  if (view.filter === 'errors') pages = pages.filter(errors);
  else if (view.filter === 'problems') pages = pages.filter((p) => errors(p) || warnings(p));
  pages.sort((a, b) => errors(b) - errors(a) || warnings(b) - warnings(a) || String(a.url).localeCompare(String(b.url)));
  el.innerHTML = `
    <div class="vs-redir-toolbar">
      <h2 class="vs-lang-h2" style="margin: 0 auto 0 0;">Pages</h2>
      ${langs.length > 1 ? `<select class="vs-input vs-input-compact" id="vs-seo-lang" aria-label="Language">
        <option value="all">All languages</option>${langs.map((l) => `<option value="${escapeHtml(l)}" ${view.lang === l ? 'selected' : ''}>${escapeHtml(l)}</option>`).join('')}
      </select>` : ''}
      <select class="vs-input vs-input-compact" id="vs-seo-filter" aria-label="Show">
        <option value="problems" ${view.filter === 'problems' ? 'selected' : ''}>With findings</option>
        <option value="errors" ${view.filter === 'errors' ? 'selected' : ''}>With errors</option>
        <option value="all" ${view.filter === 'all' ? 'selected' : ''}>All pages (${all})</option>
      </select>
    </div>
    ${pages.length ? `<ul class="vs-seo-pages">${pages.map((p) => `
      <li>
        <div class="vs-seo-page-head">
          <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener"><code class="vs-seo-url">${escapeHtml(path(p.url, r))}</code></a>
          ${p.taal && langs.length > 1 ? `<span class="vs-lang-code">${escapeHtml(p.taal)}</span>` : ''}
          ${p.status !== 200 ? badge('error', String(p.status)) : ''}
          ${p.noindex ? badge('neutral', 'noindex') : ''}
        </div>
        ${p.titel ? `<div class="vs-seo-page-title">${escapeHtml(p.titel)}</div>` : ''}
        ${(p.problemen || []).length ? `<ul class="vs-seo-findings">${p.problemen.map((x) => `<li>${badge(x.soort === 'fout' ? 'error' : 'warning', x.soort === 'fout' ? 'error' : 'warning')} ${escapeHtml(shorten(describe(x), r))}</li>`).join('')}</ul>` : '<p class="vs-lang-help" style="margin: 4px 0 0;">No findings.</p>'}
      </li>`).join('')}</ul>` : `<p class="vs-lang-help" style="margin: 0;">${view.filter === 'all' ? 'No pages.' : 'No page has findings here.'}</p>`}
  `;
  document.getElementById('vs-seo-filter')?.addEventListener('change', (e) => { view.filter = e.target.value; renderPages(); });
  document.getElementById('vs-seo-lang')?.addEventListener('change', (e) => { view.lang = e.target.value; renderPages(); });
}
