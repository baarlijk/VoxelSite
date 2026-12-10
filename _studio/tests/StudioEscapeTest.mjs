// Escaping in the Studio views: a quote in site data or in a 404 path from the access log must not close an attribute.
// Run: node --test _studio/tests/StudioEscapeTest.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { escapeHtml, escapeAttr } = await import('../ui/src/helpers.js');
const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** Attribute names a browser would see in the start tag of `html` (enough of the tokenizer for quoted values). */
function attributes(html) {
  const tag = html.slice(html.indexOf('<') + 1);
  const names = [];
  let i = tag.search(/\s/);
  while (i < tag.length && tag[i] !== '>') {
    while (/\s/.test(tag[i])) i++;
    if (tag[i] === '>' || tag[i] === '/' || i >= tag.length) break;
    let name = '';
    while (i < tag.length && !/[\s=>]/.test(tag[i])) name += tag[i++];
    names.push(name.toLowerCase());
    if (tag[i] === '=') {
      i++;
      const q = tag[i];
      if (q === '"' || q === "'") { i = tag.indexOf(q, i + 1) + 1; } else { while (i < tag.length && !/[\s>]/.test(tag[i])) i++; }
    }
  }
  return names;
}

const payloads = [
  '/x" onfocus="window.__xss=1" autofocus z="',
  "/x' onmouseover='window.__xss=1' z='",
  '/a"><img src=x onerror=alert(1)>',
];

test('escapeHtml escapes quotes, angle brackets and ampersands', () => {
  assert.equal(escapeHtml(`a&b<c>"d"'e'`), 'a&amp;b&lt;c&gt;&quot;d&quot;&#39;e&#39;');
  assert.equal(escapeHtml(''), '');
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
  assert.equal(escapeHtml(42), '42');
});

for (const payload of payloads) {
  test('a 404 path cannot add attributes to the Add redirect button: ' + payload, () => {
    for (const quote of ['"', "'"]) {
      const html = `<button type="button" data-redirect-from=${quote}${escapeHtml(payload)}${quote} data-redirect-to=${quote}${escapeAttr(payload)}${quote}>Add redirect</button>`;
      assert.deepEqual(attributes(html), ['type', 'data-redirect-from', 'data-redirect-to']);
    }
  });
}

test('the visual editor escapes quotes in attribute values', async () => {
  const source = await readFile(path.join(repository, '_studio/ui/visual-editor.js'), 'utf8');
  const body = source.match(/\nfunction escapeHtml\(s\) \{([^\n]*)\}\n/);
  assert.ok(body, 'escapeHtml in visual-editor.js');
  const escape = new Function('s', body[1]);
  assert.equal(escape('" onclick="x'), '&quot; onclick=&quot;x');
  assert.equal(escape("' onclick='x"), '&#39; onclick=&#39;x');
});

test('the shipped Studio bundle uses the quote-aware escape', async () => {
  const bundle = await readFile(path.join(repository, '_studio/ui/dist/studio.js'), 'utf8');
  assert.ok(!/textContent=\w+,\w+\.innerHTML\):""/.test(bundle), 'dist/studio.js still escapes by serialising a text node: rebuild it');
  assert.ok(bundle.includes('&quot;') && bundle.includes('&#39;'), 'dist/studio.js escapes quotes');
});
