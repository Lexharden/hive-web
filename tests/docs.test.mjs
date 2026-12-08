import assert from 'node:assert/strict';
import { docUrl, docLocale, docOrder, sourceDoc, slugParam, rewriteHref, rewriteLinks } from '../src/lib/docs-paths.ts';

// URL de cada documento del SDK
assert.equal(docUrl('README.md'), '/docs/');
assert.equal(docUrl('PROTOCOL.md'), '/docs/protocolo/');
assert.equal(docUrl('PROFILES.md'), '/docs/perfiles/');
assert.equal(docUrl('CHANGES.md'), '/docs/changes/');
assert.equal(docUrl('guias/04-port-decomp.md'), '/docs/guias/port-decomp/');
assert.equal(docUrl('guias/04-port-decomp.en.md'), '/docs/guias/port-decomp/');
assert.equal(slugParam('/docs/'), undefined);
assert.equal(slugParam('/docs/guias/recomp/'), 'guias/recomp');

// traducciones y orden
assert.equal(docLocale('guias/01-conceptos.md', 'es'), 'es');
assert.equal(docLocale('guias/01-conceptos.en.md', 'es'), 'en');
assert.equal(sourceDoc('PROTOCOL.pt.md'), 'PROTOCOL.md');
assert.equal(docOrder('guias/10-publicar.md'), 10);
assert.ok(docOrder('PROTOCOL.md') < docOrder('PROFILES.md'));
assert.ok(docOrder('guias/10-publicar.md') < docOrder('PROTOCOL.md'));

// enlaces relativos de los Markdown del SDK
const ctx = {
  files: new Set(['README.md', 'PROTOCOL.md', 'guias/04-port-decomp.md', 'examples/cpp/hiveshock.hpp', 'schemas/gifts.schema.json', 'llms.txt']),
  sdkDir: 'sdk',
  repoUrl: 'https://github.com/o/r',
  branch: 'main',
};
assert.equal(rewriteHref('guias/04-port-decomp.md', 'README.md', ctx), '/docs/guias/port-decomp/');
assert.equal(rewriteHref('../PROTOCOL.md#puertos', 'guias/04-port-decomp.md', ctx), '/docs/protocolo/#puertos');
assert.equal(rewriteHref('PROTOCOL.md#par%C3%A1metros-_params', 'README.md', ctx), '/docs/protocolo/#par%C3%A1metros-_params');
assert.equal(rewriteHref('04-port-decomp.md', 'guias/02-x.md', ctx), '/docs/guias/port-decomp/');
assert.equal(rewriteHref('../examples/cpp/hiveshock.hpp', 'guias/04-port-decomp.md', ctx), '/sdk/examples/cpp/hiveshock.hpp');
assert.equal(rewriteHref('llms.txt', 'README.md', ctx), '/sdk/llms.txt');
assert.equal(rewriteHref('schemas', 'README.md', ctx), '/docs/archivos/#schemas');
assert.equal(rewriteHref('examples', 'README.md', ctx), '/docs/archivos/#examples');
assert.equal(rewriteHref('../profiles', 'README.md', ctx), 'https://github.com/o/r/tree/main/profiles');
assert.equal(rewriteHref('../../profiles', 'guias/04-port-decomp.md', ctx), 'https://github.com/o/r/tree/main/profiles');
assert.equal(rewriteHref('#unity', 'guias/04-port-decomp.md', ctx), '#unity');
assert.equal(rewriteHref('https://discord.gg/x', 'README.md', ctx), 'https://discord.gg/x');
assert.equal(rewriteHref('../../../fuera', 'guias/x.md', ctx), '../../../fuera');

// HTML: reescribe y abre fuera los externos
assert.equal(
  rewriteLinks('<p><a href="PROTOCOL.md">p</a> <a href="../profiles">x</a></p>', 'README.md', ctx),
  '<p><a href="/docs/protocolo/">p</a> <a href="https://github.com/o/r/tree/main/profiles" target="_blank" rel="noopener">x</a></p>',
);

console.log('docs ok');
