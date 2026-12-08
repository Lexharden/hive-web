// Índice de la documentación (/docs/), armado solo a partir de la colección `sdk`:
//   - una página por documento del SDK en el idioma principal; sus traducciones (x.en.md) la reemplazan en ese idioma;
//   - el menú se agrupa por sección (intro, carpetas como guias/, referencia) y se ordena por el número del archivo.
// Añadir una guía al SDK (guias/11-algo.md) la publica y la mete en el menú sin tocar la web.
import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n/config';
import { docOrder, FILES_PAGE } from './docs-paths';

type Entry = CollectionEntry<'sdk'>;
export type DocEntry = Entry & { data: Extract<Entry['data'], { kind: 'doc' }> };
export type FileEntry = Entry & { data: Extract<Entry['data'], { kind: 'file' }> };

export interface DocPage {
  url: string;
  section: string;
  order: number;
  /** Documento por idioma; siempre está el del idioma principal. */
  byLocale: Partial<Record<Locale, DocEntry>> & Record<typeof defaultLocale, DocEntry>;
}

/** Orden de las secciones del menú. Las carpetas que no estén aquí van entre las conocidas y la referencia. */
const SECTION_ORDER = ['intro', 'guias', '*', 'reference', 'files'];
const sectionRank = (s: string) => {
  const i = SECTION_ORDER.indexOf(s);
  return i >= 0 ? i : SECTION_ORDER.indexOf('*');
};

let cached: Promise<{ pages: DocPage[]; files: FileEntry[] }> | undefined;

export function docsIndex() {
  cached ??= (async () => {
    const all = await getCollection('sdk');
    const docs = all.filter((e): e is DocEntry => e.data.kind === 'doc');
    const files = all.filter((e): e is FileEntry => e.data.kind === 'file').sort((a, b) => a.data.path.localeCompare(b.data.path));
    const pages = docs
      .filter((d) => d.data.locale === defaultLocale)
      .map((d): DocPage => {
        const byLocale = { [defaultLocale]: d } as DocPage['byLocale'];
        for (const tr of docs) if (tr.data.source === d.data.path && tr.data.locale !== defaultLocale) byLocale[tr.data.locale as Locale] = tr;
        return { url: d.data.url, section: d.data.section, order: d.data.order, byLocale };
      })
      .sort((a, b) => sectionRank(a.section) - sectionRank(b.section) || a.order - b.order || a.url.localeCompare(b.url));
    return { pages, files };
  })();
  return cached;
}

/** Documento de una página en un idioma (o el original si no está traducido). */
export const docFor = (page: DocPage, locale: Locale): DocEntry => page.byLocale[locale] ?? page.byLocale[defaultLocale];

export interface NavItem {
  url: string;
  title: string;
  /** Número de guía, si el archivo lo lleva (04-…). */
  number?: number;
}
export interface NavGroup {
  section: string;
  items: NavItem[];
}

/** Menú lateral en un idioma, con la página de archivos al final. */
export async function docsNav(locale: Locale, labels: { intro: string; files: string }): Promise<NavGroup[]> {
  const { pages } = await docsIndex();
  const groups: NavGroup[] = [];
  for (const p of pages) {
    const d = docFor(p, locale);
    let g = groups.find((x) => x.section === p.section);
    if (!g) groups.push((g = { section: p.section, items: [] }));
    const n = docOrder(d.data.path);
    const title = p.section === 'intro' ? labels.intro : d.data.title;
    g.items.push({ url: p.url, title, number: n < 1000 && p.section !== 'intro' ? n : undefined });
  }
  groups.push({ section: 'files', items: [{ url: FILES_PAGE, title: labels.files }] });
  return groups;
}

/** Páginas anterior y siguiente en el orden del menú. */
export function neighbours(nav: NavGroup[], url: string): { prev?: NavItem; next?: NavItem } {
  const flat = nav.flatMap((g) => g.items);
  const i = flat.findIndex((x) => x.url === url);
  return i < 0 ? {} : { prev: flat[i - 1], next: flat[i + 1] };
}
