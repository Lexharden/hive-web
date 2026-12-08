// Punto de entrada de i18n para páginas y componentes .astro.
//   const { t, locale, url } = useI18n(Astro);
//   <a href={url('/juegos/')}>{t.common.games}</a>
import { es, type Dict } from './ui/es';
import { en } from './ui/en';
import { pt } from './ui/pt';
import { localeMeta, localizePath, toLocale, type Locale } from './config';

export * from './config';
export type { Dict };

export const dictionaries: Record<Locale, Dict> = { es, en, pt };

export function useI18n(astro: { currentLocale?: string }) {
  const locale = toLocale(astro.currentLocale);
  return {
    locale,
    t: dictionaries[locale],
    meta: localeMeta[locale],
    /** Ruta interna en el idioma de la página. */
    url: (path: string) => localizePath(path, locale),
  };
}
