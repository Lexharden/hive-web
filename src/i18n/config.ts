// Idiomas del sitio. El español es el principal: vive en la raíz (/juegos/) y los demás llevan prefijo (/en/juegos/).
// Para añadir un idioma: agrégalo aquí, en astro.config.mjs (i18n.locales) y crea src/i18n/ui/<código>.ts.
// Las rutas (slugs) son las mismas en todos los idiomas para que los enlaces de las apps y las anclas no se rompan.

export const locales = ['es', 'en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; og: string; dateLocale: string; hreflang: string }> = {
  es: { label: 'Español', short: 'ES', htmlLang: 'es-MX', og: 'es_MX', dateLocale: 'es-MX', hreflang: 'es' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', og: 'en_US', dateLocale: 'en-US', hreflang: 'en' },
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-BR', og: 'pt_BR', dateLocale: 'pt-BR', hreflang: 'pt' },
};

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (locales as readonly string[]).includes(v);

/** Locale de la página actual (Astro.currentLocale), con el español como respaldo. */
export const toLocale = (v: unknown): Locale => (isLocale(v) ? v : defaultLocale);

/** Parámetro `lang` para getStaticPaths de las páginas en src/pages/[...lang]/ (undefined = español, sin prefijo). */
export const langParams = () => locales.map((l) => ({ params: { lang: l === defaultLocale ? undefined : l } }));

/** Rutas que no se traducen: archivos estáticos, el JSON público y las descargas del SDK (/sdk/…). */
const UNLOCALIZED = /^\/(img|brand|fonts|_astro|sdk)\/|\.(json|xml|txt|png|svg|webp|ico)$/i;

/** Quita el prefijo de idioma de una ruta: /en/juegos/ → /juegos/. */
export function stripLocale(path: string): string {
  const m = path.match(/^\/([a-z]{2})(\/|$)/);
  return m && isLocale(m[1]) && m[1] !== defaultLocale ? path.slice(3) || '/' : path;
}

/** Ruta interna en el idioma dado: ('/juegos/#x', 'en') → '/en/juegos/#x'. Enlaces externos y anclas no cambian. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || path.startsWith('//') || UNLOCALIZED.test(path.split(/[?#]/)[0])) return path;
  const clean = stripLocale(path);
  return locale === defaultLocale ? clean : `/${locale}${clean === '/' ? '/' : clean}`;
}

/** Reescribe los href internos de un fragmento HTML (textos del diccionario con enlaces). */
export const localizeHtml = (html: string, locale: Locale): string =>
  locale === defaultLocale ? html : html.replace(/href="(\/[^"]*)"/g, (_, p: string) => `href="${localizePath(p, locale)}"`);

/** Lo traducible de un objeto: campos en español + `i18n.<locale>` con los que cambian. Si falta, queda el español. */
export type Translatable<T> = T & { i18n?: Partial<Record<Locale, Partial<T>>> };
export function tr<O extends { i18n?: Partial<Record<Locale, object>> }>(obj: O, locale: Locale): Omit<O, 'i18n'> {
  const { i18n, ...base } = obj;
  return { ...base, ...(i18n?.[locale] ?? {}) };
}
