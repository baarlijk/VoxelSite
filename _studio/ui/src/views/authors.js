/**
 * VoxelSite Studio — Authors View
 *
 * For a site with author profiles (zwerm-auteur: `_partials/auteurs.php` and `assets/data/auteurs.json`).
 * The site shows who wrote an article: a byline under the title, an author box under the text, an author
 * page and schema.org Person data for search engines. Here the owner keeps those profiles up to date:
 *
 *  - name, role, a short bio, the author page and links to public profiles;
 *  - a real portrait, cropped square in the browser and stored in several sizes;
 *  - which author is the default for articles that do not name one.
 *
 * Everything goes through the Studio's versioned workspace (the same file and asset services as the code
 * editor and Assets), so it works in direct mode and in Studio mode alike. On a translated site the
 * translation picks up the changed role and bio by itself.
 */

import { studioUrl, api } from '../../api.js';
import { store } from '../../state.js';
import { escapeHtml } from '../helpers.js';
import { showToast } from '../ui/toasts.js';
import { showConfirmModal, closeModal } from '../ui/modals.js';
import { readAuthoringFile, saveAuthoringFile } from '../authoring-workspace.js';
import { uploadReviewedAssets } from '../asset-workspace.js';

const DATA_PATH = 'assets/data/auteurs.json';
const PHOTO_DIR = 'assets/images/auteurs';
const SIZES = [96, 192, 400, 800];
const BIO_MAX = 320;
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;

const view = {
  source: null,      // the file as read: { content, content_sha256, draft_version }
  data: null,        // parsed JSON: { standaard, auteurs: [...] }
  pages: [],         // [{ url, title }]
  photos: {},        // id -> { files: [File], preview: objectURL } waiting for Save
  dirty: false,
  saving: false,
  error: null,
};

export function renderAuthorsView() {
  Object.assign(view, { source: null, data: null, photos: {}, dirty: false, saving: false, error: null });
  setTimeout(load, 0);
  // Leaving with unsaved changes asks first (the router runs these before it navigates).
  if (!window.__vsFlushCallbacks) window.__vsFlushCallbacks = new Map();
  window.__vsFlushCallbacks.set('authors', async () => {
    if (!authorsHaveUnsavedChanges()) return true;
    const leave = await showConfirmModal({
      title: 'Leave without saving?', description: 'Your changes to the authors are not saved yet.',
      confirmLabel: 'Leave', cancelLabel: 'Stay', danger: true,
    });
    if (leave) view.dirty = false;
    return leave;
  });
  return `
    <div id="vs-authors">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Authors</h1>
        <p class="vs-page-subtitle">Show readers who writes your articles. A real face, a clear role and a short, factual bio make your articles more trustworthy, for readers and for search engines.</p>
      </div>
      <div id="vs-auth-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading authors…</div>
      </div>
    </div>
  `;
}

// ── Data ──

async function load() {
  const body = document.getElementById('vs-auth-body');
  if (!body) return;
  const [file, pages] = await Promise.all([
    readAuthoringFile(DATA_PATH),
    api.get('/pages?flat=1', { silent: true }),
  ]);
  if (!document.getElementById('vs-auth-body')) return;
  if (!file.ok || typeof file.data?.content !== 'string') {
    body.innerHTML = `<div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">No author profiles yet</p>
      <p class="vs-empty-state-desc">${escapeHtml(file.error?.code === 'not_found'
        ? 'Author profiles are not set up on this site yet. Ask your web team to turn them on.'
        : (file.error?.message || 'The author profiles could not be loaded.'))}</p></div></div>`;
    return;
  }
  let data;
  try { data = JSON.parse(file.data.content); } catch { data = null; }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    body.innerHTML = `<div class="text-sm text-vs-error py-6">The author file (${DATA_PATH}) is not valid JSON. Fix it in the code editor first.</div>`;
    return;
  }
  if (!Array.isArray(data.auteurs)) data.auteurs = [];
  view.source = file.data;
  view.data = data;
  view.pages = (pages.ok && Array.isArray(pages.data?.pages) ? pages.data.pages : [])
    .map(p => {
      const file = String(p.file_path || p.path || '');
      let url = '/' + file.replace(/\.php$/, '').replace(/(^|\/)index$/, '$1');
      if (url !== '/' && url.endsWith('/')) url = url.slice(0, -1) || '/';
      return { url: url || '/', title: p.title || p.slug || url };
    })
    // On a translated site the pages under /<language>/ are translations of the same pages.
    .filter(p => !(store.get('multilingual') && /^\/[a-z]{2}(?:-[a-z0-9]+)?(?:\/|$)/.test(p.url)))
    .sort((a, b) => a.url.localeCompare(b.url));
  render();
}

function authors() { return view.data?.auteurs || []; }
function defaultId() {
  const list = authors();
  const id = view.data?.standaard;
  return list.some(a => a.id === id) ? id : (list[0]?.id || '');
}

function markDirty() {
  view.dirty = true;
  const save = document.getElementById('vs-auth-save');
  if (save) save.disabled = view.saving;
  const status = document.getElementById('vs-auth-status');
  if (status) status.textContent = 'Unsaved changes';
}

// ── Render ──

function render() {
  const body = document.getElementById('vs-auth-body');
  if (!body) return;
  const list = authors();
  body.innerHTML = `
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">What makes a good author profile</h2>
      <ul class="vs-auth-tips">
        <li><strong>A real photo of you.</strong> Readers look at real people and skip stock photos. Never use a stock or AI-generated image. Face clearly visible, at least 800 pixels.</li>
        <li><strong>A short, factual bio.</strong> Two sentences: years of experience, what you do and test yourself. Facts build trust; enthusiasm alone does not.</li>
        <li><strong>An author page.</strong> Your name links to a page about you, such as your About page.</li>
      </ul>
    </section>
    <div id="vs-auth-list">
      ${list.length ? list.map((a, i) => renderAuthor(a, i)).join('') : `
        <div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">No authors yet</p>
        <p class="vs-empty-state-desc">Add the person who writes the articles on this site.</p></div></div>`}
    </div>
    <div class="vs-auth-bar">
      <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-auth-add">Add author</button>
      <span class="vs-lang-help" id="vs-auth-status">${view.dirty ? 'Unsaved changes' : ''}</span>
      <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" id="vs-auth-save" ${view.dirty && !view.saving ? '' : 'disabled'}>${view.saving ? 'Saving…' : 'Save'}</button>
    </div>
  `;
  bind();
}

function renderAuthor(a, i) {
  const id = a.id || '';
  const isNew = !!a.__new;
  const pending = view.photos[id];
  const photo = pending?.preview || photoUrl(a);
  const fallback = pending ? '' : photoFallback(a);
  const imgTag = photo ? `<img src="${escapeHtml(photo)}" alt=""${fallback ? ` data-fallback="${escapeHtml(fallback)}"` : ''}>` : `<span>${escapeHtml(initials(a.name))}</span>`;
  const summary = a.summary || '';
  const urlKnown = view.pages.some(p => p.url === (a.url || ''));
  const pageOptions = view.pages.map(p =>
    `<option value="${escapeHtml(p.url)}" ${p.url === a.url ? 'selected' : ''}>${escapeHtml(p.title)} (${escapeHtml(p.url)})</option>`).join('');
  return `
    <section class="vs-card vs-lang-section vs-auth-card" data-i="${i}">
      <div class="vs-auth-head">
        <div class="vs-auth-photo-col">
          <div class="vs-auth-photo">${imgTag}</div>
          <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-act="photo">${photo ? 'Change photo' : 'Add photo'}</button>
          ${pending ? '<span class="vs-lang-help" style="margin:0">New photo, saved with Save</span>' : ''}
        </div>
        <div class="vs-lang-form vs-auth-fields">
          <label>Name<input class="vs-input" data-f="name" value="${escapeHtml(a.name || '')}" maxlength="120" placeholder="First and last name"></label>
          <label>Role<input class="vs-input" data-f="title" value="${escapeHtml(a.title || '')}" maxlength="120" placeholder="For example: Founder and head baker"></label>
          <label>Short bio <span class="vs-lang-muted" data-count>${summary.length} / ${BIO_MAX}</span>
            <textarea class="vs-input vs-auth-bio" data-f="summary" rows="3" maxlength="${BIO_MAX + 200}" placeholder="Two sentences with facts: experience, what you do and test yourself.">${escapeHtml(summary)}</textarea></label>
          <label>Author page
            <select class="vs-input" data-f="url-select">
              <option value="">Choose a page…</option>
              ${pageOptions}
              <option value="__other" ${a.url && !urlKnown ? 'selected' : ''}>Other address…</option>
            </select>
            <input class="vs-input" data-f="url" value="${escapeHtml(a.url || '')}" placeholder="/about" ${a.url && !urlKnown ? '' : 'hidden'}>
          </label>
          <details class="vs-auth-more" ${(a.sameAs?.length || a.knowsAbout?.length || a.worksFor) ? 'open' : ''}>
            <summary>More (optional)</summary>
            <div class="vs-lang-form" style="margin-top:10px">
              <label>Profiles elsewhere <span class="vs-lang-muted">one https address per line, such as LinkedIn</span>
                <textarea class="vs-input" data-f="sameAs" rows="2" placeholder="https://www.linkedin.com/in/…">${escapeHtml((a.sameAs || []).join('\n'))}</textarea></label>
              <label>Expertise <span class="vs-lang-muted">comma separated</span>
                <input class="vs-input" data-f="knowsAbout" value="${escapeHtml((a.knowsAbout || []).join(', '))}" placeholder="Sourdough, Pastry"></label>
              <label>Company<input class="vs-input" data-f="worksFor" value="${escapeHtml(a.worksFor || '')}" maxlength="120"></label>
              ${isNew ? `<label>ID <span class="vs-lang-muted">used in articles to pick this author; lowercase letters, digits and dashes</span>
                <input class="vs-input" data-f="id" value="${escapeHtml(id)}" maxlength="40"></label>` : `<p class="vs-lang-help" style="margin:0">ID: <code>${escapeHtml(id)}</code></p>`}
            </div>
          </details>
        </div>
      </div>
      <div class="vs-auth-foot">
        <label class="vs-auth-default"><input type="radio" name="vs-auth-default" data-act="default" ${defaultId() === id ? 'checked' : ''}> Default author for articles</label>
        <div class="vs-auth-preview" aria-label="Preview">
          <div class="vs-auth-photo vs-auth-photo-sm">${imgTag}</div>
          <div><div>By <span class="vs-auth-link">${escapeHtml(a.name || 'Name')}</span></div><div class="vs-lang-muted">${escapeHtml(a.title || 'Role')}</div></div>
        </div>
        <button type="button" class="vs-btn vs-btn-ghost vs-btn-sm vs-lang-warn" data-act="remove">Remove</button>
      </div>
    </section>
  `;
}

/** The photo as the Studio shows draft files (in direct mode the draft is the live site). */
function previewUrl(path) {
  return studioUrl('api/router.php') + '?_path=%2Fpreview&path=' + encodeURI(path).replace(/[?#&]/g, encodeURIComponent);
}
function photoUrl(a) {
  const p = String(a.photo || '').replace(/^\/+/, '');
  return p ? previewUrl(p.replace(/\.(jpe?g|png|webp)$/i, '') + '-192.webp') : '';
}
/** Without WebP sizes (an older browser made the photo) the JPG itself. */
function photoFallback(a) {
  const p = String(a.photo || '').replace(/^\/+/, '');
  return p ? previewUrl(p) : '';
}

function initials(name) {
  return String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
}

function slugify(name) {
  return String(name || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').slice(0, 2).join('-').slice(0, 40);
}

// ── Events ──

function bind() {
  document.querySelectorAll('#vs-authors img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => { if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback; }, { once: true });
  });
  document.getElementById('vs-auth-add')?.addEventListener('click', () => {
    const list = authors();
    let id = 'author', n = 1;
    while (list.some(a => a.id === id)) id = `author-${++n}`;
    list.push({ id, name: '', title: '', summary: '', url: '', __new: true });
    if (!view.data.standaard) view.data.standaard = id;
    view.dirty = true;
    render();
    document.querySelector(`.vs-auth-card[data-i="${list.length - 1}"] [data-f="name"]`)?.focus();
  });
  document.getElementById('vs-auth-save')?.addEventListener('click', save);

  document.querySelectorAll('.vs-auth-card').forEach(card => {
    const a = authors()[Number(card.dataset.i)];
    if (!a) return;
    card.querySelectorAll('[data-f]').forEach(el => {
      el.addEventListener('input', () => onField(a, card, el));
      el.addEventListener('change', () => onField(a, card, el));
    });
    card.querySelector('[data-act="photo"]')?.addEventListener('click', () => choosePhoto(a));
    card.querySelector('[data-act="default"]')?.addEventListener('change', () => { view.data.standaard = a.id; markDirty(); });
    card.querySelector('[data-act="remove"]')?.addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Remove author?',
        description: `${a.name || 'This author'} will no longer appear on articles. Articles that name this author show the default author instead. The photo stays in Assets.`,
        confirmLabel: 'Remove', danger: true,
      });
      if (!ok) return;
      const list = authors();
      list.splice(list.indexOf(a), 1);
      delete view.photos[a.id];
      if (view.data.standaard === a.id) view.data.standaard = list[0]?.id || '';
      view.dirty = true;
      render();
    });
  });
}

function onField(a, card, el) {
  const f = el.dataset.f;
  const v = el.value;
  if (f === 'url-select') {
    const other = card.querySelector('[data-f="url"]');
    if (v === '__other') { other.hidden = false; other.focus(); return; }
    other.hidden = true; other.value = v; a.url = v;
  } else if (f === 'sameAs') {
    a.sameAs = v.split(/\s+/).map(s => s.trim()).filter(Boolean);
  } else if (f === 'knowsAbout') {
    a.knowsAbout = v.split(',').map(s => s.trim()).filter(Boolean);
  } else if (f === 'id') {
    const old = a.id;
    a.id = v.trim();
    if (view.data.standaard === old) view.data.standaard = a.id;
    if (view.photos[old]) { view.photos[a.id] = view.photos[old]; delete view.photos[old]; }
  } else {
    a[f] = v;
    if (f === 'name' && a.__new && !a.__idTouched) {
      const s = slugify(v);
      if (s && !authors().some(o => o !== a && o.id === s)) {
        if (view.data.standaard === a.id) view.data.standaard = s;
        if (view.photos[a.id]) { view.photos[s] = view.photos[a.id]; delete view.photos[a.id]; }
        a.id = s;
        const idInput = card.querySelector('[data-f="id"]');
        if (idInput) idInput.value = s;
      }
    }
    if (f === 'summary') {
      const c = card.querySelector('[data-count]');
      if (c) { c.textContent = `${v.length} / ${BIO_MAX}`; c.classList.toggle('vs-lang-warn', v.length > BIO_MAX); }
    }
    if (f === 'name' || f === 'title') {
      const prev = card.querySelector('.vs-auth-preview');
      if (prev) {
        prev.querySelector('.vs-auth-link').textContent = a.name || 'Name';
        prev.querySelector('.vs-lang-muted').textContent = a.title || 'Role';
      }
    }
  }
  if (f === 'id') a.__idTouched = true;
  markDirty();
}

// ── Photo: choose, crop square, render the sizes ──

function choosePhoto(a) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/jpeg,image/png,image/webp';
  input.onchange = () => { const file = input.files?.[0]; if (file) openCropper(a, file); };
  input.click();
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This file is not an image the browser can read. Use a JPG, PNG or WebP photo.')); };
    img.src = url;
  });
}

async function openCropper(a, file) {
  if (file.size > 25 * 1024 * 1024) return showToast('This photo is larger than 25 MB. Choose a smaller one.', 'error');
  let loaded;
  try { loaded = await loadImage(file); } catch (e) { return showToast(e.message, 'error'); }
  const { img, url } = loaded;
  const W = img.naturalWidth, H = img.naturalHeight, short = Math.min(W, H);
  if (short < 400) { URL.revokeObjectURL(url); return showToast(`This photo is too small (${W} × ${H}). Use a photo of at least 800 pixels.`, 'error'); }

  const V = 280;
  const s0 = V / short;
  const st = { z: 1, ox: 0, oy: 0 };
  const scale = () => s0 * st.z;
  const clamp = () => {
    const s = scale();
    st.ox = Math.min(0, Math.max(V - W * s, st.ox));
    st.oy = Math.min(0, Math.max(V - H * s, st.oy));
  };
  // Start centred, a little above the middle (faces are usually in the upper part of a portrait).
  st.ox = V / 2 - 0.5 * W * scale();
  st.oy = V / 2 - 0.38 * H * scale();
  clamp();

  const overlay = document.createElement('div');
  overlay.className = 'vs-modal-overlay';
  overlay.innerHTML = `
    <div class="vs-modal" style="max-width: 420px;">
      <div class="vs-modal-header"><h3 class="vs-modal-title">Crop photo</h3></div>
      <div class="vs-modal-body">
        <p class="vs-lang-help">Drag to place your face in the middle and zoom if needed. The photo is shown as a circle on the site.</p>
        <div class="vs-auth-crop" style="width:${V}px;height:${V}px"><img src="${url}" alt="" draggable="false"><div class="vs-auth-crop-ring"></div></div>
        <label class="vs-auth-zoom">Zoom <input type="range" min="1" max="4" step="0.01" value="1"></label>
        <p class="vs-lang-help" data-q></p>
      </div>
      <div class="vs-modal-footer">
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-x="cancel">Cancel</button>
        <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" data-x="ok">Use photo</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('is-visible'));
  const box = overlay.querySelector('.vs-auth-crop');
  const pic = box.querySelector('img');
  const zoom = overlay.querySelector('input[type="range"]');
  const q = overlay.querySelector('[data-q]');
  const draw = () => {
    const s = scale();
    pic.style.width = `${W * s}px`;
    pic.style.height = `${H * s}px`;
    pic.style.transform = `translate(${st.ox}px, ${st.oy}px)`;
    const side = Math.round(V / s);
    q.textContent = side < 800 ? `The crop is ${side} pixels wide; a larger photo or less zoom gives a sharper result.` : '';
    q.classList.toggle('vs-lang-warn', side < 400);
  };
  draw();

  let drag = null;
  box.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ox: st.ox, oy: st.oy }; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (!drag) return; st.ox = drag.ox + e.clientX - drag.x; st.oy = drag.oy + e.clientY - drag.y; clamp(); draw(); });
  box.addEventListener('pointerup', () => { drag = null; });
  box.addEventListener('pointercancel', () => { drag = null; });
  zoom.addEventListener('input', () => {
    const before = scale();
    const cx = (V / 2 - st.ox) / before, cy = (V / 2 - st.oy) / before;   // image point in the centre
    st.z = Number(zoom.value);
    const s = scale();
    st.ox = V / 2 - cx * s; st.oy = V / 2 - cy * s;
    clamp(); draw();
  });

  const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
  document.addEventListener('keydown', onKey);
  const close = () => { document.removeEventListener('keydown', onKey); closeModal(overlay); setTimeout(() => URL.revokeObjectURL(url), 400); };
  overlay.querySelector('[data-x="cancel"]').onclick = close;
  overlay.querySelector('[data-x="ok"]').onclick = async () => {
    const s = scale();
    const crop = { x: -st.ox / s, y: -st.oy / s, side: V / s };
    if (crop.side < 400) return showToast('Zoom out a little: the crop must be at least 400 pixels wide.', 'error');
    try {
      const files = await renderSizes(img, crop, a.id);
      const old = view.photos[a.id];
      if (old?.preview) URL.revokeObjectURL(old.preview);
      view.photos[a.id] = { files, preview: URL.createObjectURL(files.find(f => f.name.endsWith('.jpg'))) };
      close();
      view.dirty = true;
      render();
    } catch (e) {
      showToast(e.message || 'The photo could not be prepared.', 'error');
    }
  };
}

function toBlob(canvas, type, quality) {
  return new Promise(resolve => canvas.toBlob(resolve, type, quality));
}

/** Square sizes as WebP (when the browser can make WebP) plus an 800 px JPG for search engines and sharing. */
async function renderSizes(img, crop, id) {
  const stamp = Date.now().toString(36);
  const base = `${id}-${stamp}`;
  const files = [];
  const canvasFor = px => {
    const c = document.createElement('canvas');
    c.width = px; c.height = px;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.fillStyle = '#fff'; g.fillRect(0, 0, px, px);
    g.drawImage(img, crop.x, crop.y, crop.side, crop.side, 0, 0, px, px);
    return c;
  };
  const jpg = await toBlob(canvasFor(800), 'image/jpeg', 0.86);
  if (!jpg) throw new Error('The browser could not prepare the photo.');
  files.push(new File([jpg], `${base}.jpg`, { type: 'image/jpeg' }));
  for (const px of SIZES) {
    const webp = await toBlob(canvasFor(px), 'image/webp', 0.82);
    if (!webp || webp.type !== 'image/webp') break;   // no WebP in this browser: the site uses the JPG
    files.push(new File([webp], `${base}-${px}.webp`, { type: 'image/webp' }));
  }
  return files;
}

// ── Save ──

function validate() {
  const list = authors();
  const ids = new Set();
  for (const a of list) {
    const who = a.name || a.id || 'An author';
    if (!ID_RE.test(a.id || '')) return `${who}: the ID may only contain lowercase letters, digits and dashes.`;
    if (ids.has(a.id)) return `Two authors have the ID “${a.id}”.`;
    ids.add(a.id);
    if (!String(a.name || '').trim()) return 'Every author needs a name.';
    if (!String(a.title || '').trim()) return `${who}: add a role.`;
    if (!String(a.summary || '').trim()) return `${who}: add a short bio.`;
    if (String(a.summary).length > BIO_MAX) return `${who}: keep the short bio under ${BIO_MAX} characters.`;
    if (!String(a.url || '').trim()) return `${who}: choose an author page.`;
    if (!/^(\/|https:\/\/)/.test(a.url)) return `${who}: the author page must start with / or https://.`;
    for (const u of a.sameAs || []) if (!/^https:\/\/\S+$/.test(u)) return `${who}: “${u}” is not an https address.`;
  }
  return null;
}

async function uploadPhoto(id, files, version) {
  const token = store.get('sessionToken');
  const headers = token ? { 'X-VS-Token': token } : {};
  const account = store.get('user')?.id;
  return uploadReviewedAssets(files, version, account, async (file, fields) => {
    const form = new FormData();
    form.append('file', file);
    for (const [key, value] of Object.entries(fields)) form.append(key, value);
    form.append('path', `${PHOTO_DIR}/${file.name}`);
    try {
      const resp = await fetch(studioUrl('api/router.php') + '?_path=%2Fassets%2Fupload', {
        method: 'POST', body: form, credentials: 'same-origin', headers,
      });
      return await resp.json();
    } catch {
      return { ok: false, error: { code: 'network_error', message: 'The upload response was lost. Press Save again to retry safely.' } };
    }
  }, sessionStorage, () => store.get('user')?.id);
}

async function save() {
  if (view.saving) return;
  const problem = validate();
  if (problem) return showToast(problem, 'error');
  view.saving = true;
  render();
  try {
    let version = view.source.draft_version;
    for (const a of authors()) {
      const pending = view.photos[a.id];
      if (!pending) continue;
      const result = await uploadPhoto(a.id, pending.files, version);
      if (!result.ok) throw new Error(result.error?.message || 'The photo could not be uploaded.');
      version = result.data.draft_version;
      a.photo = `/${PHOTO_DIR}/${pending.files[0].name}`;
      URL.revokeObjectURL(pending.preview);
      delete view.photos[a.id];
    }
    const out = {
      ...view.data,
      standaard: defaultId(),
      auteurs: authors().map(a => {
        const c = {};
        for (const [k, v] of Object.entries(a)) {
          if (k.startsWith('__')) continue;
          if (Array.isArray(v) && !v.length) continue;
          if (v === '' && !['name', 'title', 'summary', 'url'].includes(k)) continue;
          c[k] = typeof v === 'string' ? v.trim() : v;
        }
        return c;
      }),
    };
    const content = JSON.stringify(out, null, 4) + '\n';
    const result = await saveAuthoringFile({ path: DATA_PATH, content, base_draft_version: version }, view.source);
    if (!result.ok) {
      throw new Error(result.error?.code === 'content_conflict'
        ? 'Someone else changed the authors in the meantime. Reload this page and make your change again.'
        : (result.error?.message || 'Saving failed.'));
    }
    view.source = { content, content_sha256: result.data.content_sha256, draft_version: result.data.draft_version };
    authors().forEach(a => { delete a.__new; delete a.__idTouched; });
    view.dirty = false;
    showToast(store.get('multilingual') ? 'Authors saved. The translations follow within a few minutes.' : 'Authors saved.', 'success');
  } catch (e) {
    showToast(e.message || 'Saving failed.', 'error');
  } finally {
    view.saving = false;
    render();
  }
}

/** Leaving with unsaved changes: the router asks before it navigates away. */
export function authorsHaveUnsavedChanges() {
  return view.dirty && !!document.getElementById('vs-authors');
}
