// Colecciones de contenido:
//   - `sdk`: la documentación y los archivos del SDK de HiveShock, leídos al compilar (ver lib/sdk-source.ts).
//     Cada .md se convierte en una página de /docs/ y el resto de archivos se publican tal cual en /sdk/.
//   - `guia`: la guía de uso de la app (/guia/), escrita aquí en src/content/guia/<idioma>/ (ver lib/guide.ts).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { fileURLToPath } from 'node:url';
import { sdkSource } from './config/site';
import { defaultLocale } from './i18n/config';
import { loadSdk } from './lib/sdk-source';
import { docLocale, docOrder, docUrl, FILES_BASE, isDoc, rewriteLinks, sourceDoc } from './lib/docs-paths';
import { GUIDE_SECTIONS } from './lib/guide-paths';

/** Título (el primer `# …`, sin el número de guía) y el resto del Markdown. */
function splitTitle(md: string, fallback: string): { title: string; body: string } {
  const m = md.match(/^\s*#\s+(.+)\s*$/m);
  if (!m || md.slice(0, m.index).trim()) return { title: fallback, body: md };
  return { title: m[1].replace(/^\d+\.\s*/, '').replace(/`/g, '').trim(), body: md.slice(m.index! + m[0].length) };
}

/** Primer párrafo en texto plano, para la meta descripción. */
function firstParagraph(md: string): string {
  const para = md
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|\||>|-|\*|\d+\.|<)/.test(p));
  const text = (para ?? '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text;
}

/** Sección del menú: README es la introducción, las carpetas agrupan (guias/…) y la raíz es referencia. */
const sectionOf = (path: string) => (path.includes('/') ? path.split('/')[0] : sourceDoc(path) === 'README.md' ? 'intro' : 'reference');

const sdk = defineCollection({
  loader: {
    name: 'hiveshock-sdk',
    load: async ({ store, logger, renderMarkdown, generateDigest, config }) => {
      const snapshot = fileURLToPath(new URL('./src/data/sdk/', config.root));
      const { files, origin } = await loadSdk(sdkSource, snapshot);
      logger.info(`${files.length} archivos del SDK (${origin})`);
      const ctx = {
        files: new Set(files.map((f) => f.path)),
        sdkDir: sdkSource.dir,
        repoUrl: `https://github.com/${sdkSource.repo}`,
        branch: sdkSource.branch,
      };
      store.clear();
      for (const f of files) {
        const digest = generateDigest(f.content);
        if (!isDoc(f.path)) {
          store.set({
            id: f.path,
            digest,
            data: { kind: 'file', path: f.path, url: `${FILES_BASE}${f.path}`, size: Buffer.byteLength(f.content), content: f.content },
          });
          continue;
        }
        const { title, body } = splitTitle(f.content, f.path);
        const rendered = await renderMarkdown(body);
        store.set({
          id: f.path,
          digest,
          data: {
            kind: 'doc',
            path: f.path,
            source: sourceDoc(f.path),
            url: docUrl(f.path),
            locale: docLocale(f.path, defaultLocale),
            section: sectionOf(f.path),
            order: docOrder(f.path),
            title,
            description: firstParagraph(body),
          },
          rendered: { ...rendered, html: rewriteLinks(rendered.html, f.path, ctx) },
        });
      }
    },
  },
  schema: z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('file'), path: z.string(), url: z.string(), size: z.number(), content: z.string() }),
    z.object({
      kind: z.literal('doc'),
      path: z.string(),
      source: z.string(),
      url: z.string(),
      locale: z.string(),
      section: z.string(),
      order: z.number(),
      title: z.string(),
      description: z.string(),
    }),
  ]),
});

const guia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guia' }),
  schema: z.object({
    title: z.string(),
    /** Título más corto para el menú lateral (si no, el título). */
    navTitle: z.string().optional(),
    /** Meta descripción y resumen: una o dos frases. */
    description: z.string().max(200),
    section: z.enum(GUIDE_SECTIONS),
    /** Posición dentro de su sección. */
    order: z.number(),
  }),
});

export const collections = { sdk, guia };
