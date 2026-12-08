// Textos del idioma de la página para los scripts del navegador. Base.astro los deja en <script id="hive-i18n">.
import type { Dict } from '../i18n/ui/es';
import { stripLocale, type Locale } from '../i18n/config';

type ClientI18n = Dict['client'] & { locale: Locale; dateLocale: string; theApp: string };

function read(): ClientI18n {
  try {
    return JSON.parse(document.getElementById('hive-i18n')?.textContent || '');
  } catch {
    // Sin el bloque (no debería pasar): español mínimo para no romper nada.
    return { locale: 'es', dateLocale: 'es-MX', theApp: 'la app' } as ClientI18n;
  }
}

export const ct = read();

/** Ruta de la página sin prefijo de idioma (/en/juegos/ → /juegos/). */
export const pagePath = () => stripLocale(location.pathname);
