// Índice de la guía de uso (/guia/), armado a partir de la colección `guia`:
//   - una página por archivo de src/content/guia/es/; la misma ruta en en/ o pt/ la reemplaza en ese idioma;
//   - el menú se agrupa por `section` (en el orden de GUIDE_SECTIONS) y se ordena por `order`.
// Añadir una página es crear su .md con ese frontmatter: entra sola en el menú y en anterior/siguiente.
import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n/config';
import { GUIDE_SECTIONS, guideEntryPath, guideUrl } from './guide-paths';
import type { NavGroup } from './docs';

export type GuideEntry = CollectionEntry<'guia'>;

export interface GuidePage {
  url: string;
  slug: string;
  section: string;
  order: number;
  byLocale: Partial<Record<Locale, GuideEntry>> & Record<typeof defaultLocale, GuideEntry>;
}

let cached: Promise<GuidePage[]> | undefined;

export function guideIndex(): Promise<GuidePage[]> {
  cached ??= (async () => {
    const entries = await getCollection('guia');
    const bySlug = new Map<string, Partial<Record<Locale, GuideEntry>>>();
    for (const e of entries) {
      const { locale, slug } = guideEntryPath(e.id);
      bySlug.set(slug, { ...bySlug.get(slug), [locale]: e });
    }
    const pages: GuidePage[] = [];
    for (const [slug, byLocale] of bySlug) {
      const main = byLocale[defaultLocale];
      if (!main) throw new Error(`La página de la guía «${slug}» no tiene versión en ${defaultLocale}.`);
      pages.push({ url: guideUrl(slug), slug, section: main.data.section, order: main.data.order, byLocale: byLocale as GuidePage['byLocale'] });
    }
    const rank = (s: string) => GUIDE_SECTIONS.indexOf(s as (typeof GUIDE_SECTIONS)[number]);
    return pages.sort((a, b) => rank(a.section) - rank(b.section) || a.order - b.order || a.slug.localeCompare(b.slug));
  })();
  return cached;
}

/** Entrada de una página en un idioma (la original si aún no está traducida). */
export const guideFor = (page: GuidePage, locale: Locale): GuideEntry => page.byLocale[locale] ?? page.byLocale[defaultLocale];

/** Menú lateral de la guía en un idioma. */
export async function guideNav(locale: Locale): Promise<NavGroup[]> {
  const groups: NavGroup[] = [];
  for (const p of await guideIndex()) {
    let g = groups.find((x) => x.section === p.section);
    if (!g) groups.push((g = { section: p.section, items: [] }));
    const e = guideFor(p, locale);
    g.items.push({ url: p.url, title: e.data.navTitle ?? e.data.title });
  }
  return groups;
}
