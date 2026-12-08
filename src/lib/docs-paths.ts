// Rutas de la documentación: cómo un archivo del SDK se convierte en una URL de la web y cómo se reescriben sus
// enlaces relativos. Sin dependencias (lo usan el loader, las páginas y las pruebas).
//
//   README.md                  → /docs/
//   PROTOCOL.md                → /docs/protocolo/          (nombres en rootSlugs)
//   guias/04-port-decomp.md    → /docs/guias/port-decomp/  (el número solo ordena)
//   guias/04-port-decomp.en.md → la misma página, en inglés
//   cualquier otro archivo     → /sdk/<ruta> (descarga tal cual)
//   una carpeta del SDK        → /docs/archivos/#<carpeta>
//   algo fuera del SDK         → el repo público en GitHub

export const DOCS_BASE = '/docs/';
export const FILES_BASE = '/sdk/';
export const FILES_PAGE = '/docs/archivos/';

/** Nombres de URL para los documentos de la raíz del SDK. Los demás usan su nombre en minúsculas. */
export const rootSlugs: Record<string, string> = { README: '', PROTOCOL: 'protocolo', PROFILES: 'perfiles' };

export const isDoc = (path: string) => path.toLowerCase().endsWith('.md');

const LOCALE_SUFFIX = /\.([a-z]{2})\.md$/i;

/** Idioma de un documento: `x.en.md` → en; `x.md` → el idioma principal. */
export function docLocale(path: string, defaultLocale: string): string {
  return path.match(LOCALE_SUFFIX)?.[1].toLowerCase() ?? defaultLocale;
}

/** Ruta del documento original de una traducción: `guias/01-x.en.md` → `guias/01-x.md`. */
export const sourceDoc = (path: string) => path.replace(LOCALE_SUFFIX, '.md');

/**
 * Número de orden del nombre (`04-port-decomp.md` → 4). Los documentos de la raíz siguen el orden de `rootSlugs`
 * (protocolo antes que perfiles); el resto sin número va al final.
 */
export function docOrder(path: string): number {
  const name = sourceDoc(path).replace(/\.md$/i, '');
  const root = Object.keys(rootSlugs).indexOf(name);
  if (root >= 0) return 1000 + root;
  const n = name.split('/').pop()!.match(/^(\d+)-/);
  return n ? Number(n[1]) : 2000;
}

/** URL (sin idioma) de un documento del SDK. */
export function docUrl(path: string): string {
  const parts = sourceDoc(path).replace(/\.md$/i, '').split('/');
  if (parts.length === 1) {
    const slug = rootSlugs[parts[0]] ?? parts[0].toLowerCase();
    return slug ? `${DOCS_BASE}${slug}/` : DOCS_BASE;
  }
  return `${DOCS_BASE}${parts.map((p) => p.replace(/^\d+-/, '').toLowerCase()).join('/')}/`;
}

/** `/docs/guias/port-decomp/` → `guias/port-decomp` (parámetro de la ruta [...slug]); la portada → undefined. */
export const slugParam = (url: string): string | undefined => url.slice(DOCS_BASE.length).replace(/\/$/, '') || undefined;

/** Une una ruta relativa a la carpeta de un archivo. Devuelve null si sale de la raíz del repo. */
export function resolvePath(fromFile: string, target: string): string | null {
  const out = fromFile.split('/').slice(0, -1);
  for (const seg of target.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      if (!out.length) return null;
      out.pop();
    } else out.push(seg);
  }
  return out.join('/');
}

export interface LinkContext {
  /** Rutas de todos los archivos del SDK (relativas a la carpeta del SDK). */
  files: Set<string>;
  /** Carpeta del SDK dentro del repo público (`sdk`). */
  sdkDir: string;
  /** URL del repo público (`https://github.com/owner/repo`) y su rama. */
  repoUrl: string;
  branch: string;
}

/** Destino web de un enlace relativo de un documento del SDK. Los absolutos y las anclas no cambian. */
export function rewriteHref(href: string, fromFile: string, ctx: LinkContext): string {
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(href)) return href;
  const [rawPath, hash = ''] = href.split('#');
  const anchor = hash ? `#${hash}` : '';
  let path: string;
  try {
    path = decodeURI(rawPath);
  } catch {
    path = rawPath;
  }
  if (path.startsWith('/')) return href;
  // Relativo al repo: el SDK vive en <sdkDir>/, así que «../profiles» desde la raíz del SDK es <repo>/profiles.
  const inRepo = resolvePath(`${ctx.sdkDir}/${fromFile}`, path);
  if (inRepo === null) return href;
  const prefix = `${ctx.sdkDir}/`;
  if (inRepo === ctx.sdkDir || inRepo.startsWith(prefix)) {
    const rel = inRepo === ctx.sdkDir ? '' : inRepo.slice(prefix.length);
    if (ctx.files.has(rel)) return isDoc(rel) ? `${docUrl(rel)}${anchor}` : `${FILES_BASE}${rel}`;
    if (rel === '' || [...ctx.files].some((f) => f.startsWith(`${rel}/`))) {
      return rel === '' ? FILES_PAGE : `${FILES_PAGE}#${folderId(rel)}`;
    }
  }
  // Fuera del SDK (perfiles oficiales, etc.): el repo público.
  const kind = /\.[a-z0-9]+$/i.test(inRepo) ? 'blob' : 'tree';
  return `${ctx.repoUrl}/${kind}/${ctx.branch}/${inRepo}${anchor}`;
}

/** Reescribe los href de un HTML ya renderizado. */
export const rewriteLinks = (html: string, fromFile: string, ctx: LinkContext): string =>
  html.replace(/(<a\s[^>]*?href=")([^"]*)(")/g, (_, a: string, href: string, b: string) => {
    const out = rewriteHref(href.replace(/&amp;/g, '&'), fromFile, ctx);
    const external = /^https?:/.test(out);
    return `${a}${out.replace(/&/g, '&amp;')}${b}${external ? ' target="_blank" rel="noopener"' : ''}`;
  });

/** Id de ancla de una carpeta en la página de archivos (`examples/cpp` → `examples-cpp`). */
export const folderId = (folder: string) => folder.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'raiz';
