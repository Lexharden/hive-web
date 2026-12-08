import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { guideEntryPath, guideUrl, GUIDE_SECTIONS } from '../src/lib/guide-paths.ts';
import { toCallout, toFigure } from '../src/lib/markdown-extras.mjs';

// Rutas de la guía
assert.deepEqual(guideEntryPath('es/index'), { locale: 'es', slug: '' });
assert.deepEqual(guideEntryPath('es'), { locale: 'es', slug: '' });
assert.deepEqual(guideEntryPath('es/instalar'), { locale: 'es', slug: 'instalar' });
assert.deepEqual(guideEntryPath('en/instalar.md'), { locale: 'en', slug: 'instalar' });
assert.equal(guideUrl(''), '/guia/');
assert.equal(guideUrl('primer-directo'), '/guia/primer-directo/');

// Cada página en español tiene sección válida, orden único dentro de su sección y capturas que existen
const dir = new URL('../src/content/guia/es/', import.meta.url);
const seen = new Set();
for (const file of readdirSync(dir)) {
  const src = readFileSync(new URL(file, dir), 'utf8');
  const section = src.match(/^section:\s*(\S+)/m)?.[1];
  const order = src.match(/^order:\s*(\d+)/m)?.[1];
  assert.ok(GUIDE_SECTIONS.includes(section), `${file}: sección «${section}» desconocida`);
  assert.ok(!seen.has(`${section}/${order}`), `${file}: orden ${order} repetido en ${section}`);
  seen.add(`${section}/${order}`);
  for (const [, img] of src.matchAll(/!\[[^\]]*\]\(([^ )]+)/g)) {
    assert.doesNotThrow(() => readFileSync(new URL(img, new URL(file, dir))), `${file}: falta la captura ${img}`);
  }
}

// Avisos: > [!TIP] → aside.callout--tip, sin la marca
const t = (value) => ({ type: 'text', value });
const el = (tagName, children, properties = {}) => ({ type: 'element', tagName, properties, children });
const callout = toCallout(el('blockquote', [t('\n'), el('p', [t('[!TIP]\nUsa '), el('strong', [t('esto')])]), t('\n')]));
assert.deepEqual(callout.properties.className, ['callout', 'callout--tip']);
assert.equal(callout.tagName, 'aside');
assert.equal(callout.children[0].children[0].value, 'Usa ');
assert.equal(toCallout(el('blockquote', [el('p', [t('Una cita normal')])])), null);
// La marca sola en su párrafo no deja un <p> vacío
const solo = toCallout(el('blockquote', [el('p', [t('[!WARNING]')]), el('p', [t('Texto')])]));
assert.equal(solo.children.length, 1);
assert.equal(solo.children[0].children[0].value, 'Texto');

// Capturas: imagen sola con título → figure + figcaption; sin título se queda igual
const img = (title) => el('img', [], { src: 'a.webp', alt: 'A', ...(title ? { title } : {}) });
const fig = toFigure(el('p', [img('Pie')]));
assert.equal(fig.tagName, 'figure');
assert.equal(fig.children[0].properties.title, undefined);
assert.equal(fig.children[1].children[0].value, 'Pie');
assert.equal(toFigure(el('p', [img()])), null);
assert.equal(toFigure(el('p', [t('texto '), img('Pie')])), null);

console.log('guide ok');
