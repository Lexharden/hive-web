// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { markdownExtras } from './src/lib/markdown-extras.mjs';

// SITE_URL permite cambiar el dominio sin tocar código (p. ej. en GitHub Pages sin dominio propio).
const site = process.env.SITE_URL || 'https://hive.yafel.dev';

// Idiomas: deben coincidir con `locales` de src/i18n/config.ts. El español va sin prefijo (/), el resto con /en/, /pt/.
const locales = ['es', 'en', 'pt'];
// Idiomas que aún no tienen traducción en cada sección de ayuda (ver el filtro del sitemap).
const untranslated = { docs: ['en', 'pt'], guia: ['en', 'pt'] };

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  i18n: {
    locales,
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Cada URL lista sus versiones en otros idiomas (xhtml:link hreflang) para que Google no las vea duplicadas.
      i18n: { defaultLocale: 'es', locales: { es: 'es-MX', en: 'en', pt: 'pt-BR' } },
      // El SDK (/docs/) y la guía (/guia/) solo existen en español: /en/… y /pt/… muestran el original con su canonical
      // apuntando a la versión en español. Cuando una sección esté traducida a un idioma, quítalo de `untranslated`.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !Object.entries(untranslated).some(([section, langs]) => langs.some((l) => path.startsWith(`/${l}/${section}/`)));
      },
    }),
  ],
  markdown: { processor: satteri({ hastPlugins: [markdownExtras] }) },
  build: { format: 'directory' },
});
