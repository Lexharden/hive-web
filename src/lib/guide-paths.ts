// Rutas de la guía de uso (/guia/). Puro, sin Astro: lo usan la colección, las páginas y las pruebas.
//   src/content/guia/es/index.md       → /guia/
//   src/content/guia/es/instalar.md    → /guia/instalar/
//   src/content/guia/en/instalar.md    → la misma página en /en/guia/instalar/
// El idioma es la primera carpeta; el resto de la ruta es la URL, igual en todos los idiomas.

export const GUIDE_BASE = '/guia/';

/** Secciones del menú, en orden. El `section` de cada página tiene que ser una de estas. */
export const GUIDE_SECTIONS = ['empezar', 'configurar', 'directo', 'mas'] as const;
export type GuideSection = (typeof GUIDE_SECTIONS)[number];

/** Idioma y slug de una entrada a partir de su id (`es/instalar`, `es/index`). */
export function guideEntryPath(id: string): { locale: string; slug: string } {
  const [locale, ...rest] = id.replace(/\.md$/i, '').split('/');
  const slug = rest.join('/').replace(/(^|\/)index$/, '');
  return { locale, slug };
}

/** URL sin idioma de un slug (`` → /guia/, `instalar` → /guia/instalar/). */
export const guideUrl = (slug: string) => (slug ? `${GUIDE_BASE}${slug}/` : GUIDE_BASE);
