// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL permite cambiar el dominio sin tocar código (p. ej. en GitHub Pages sin dominio propio).
const site = process.env.SITE_URL || 'https://hive.yafel.dev';

// Idiomas: deben coincidir con `locales` de src/i18n/config.ts. El español va sin prefijo (/), el resto con /en/, /pt/.
const locales = ['es', 'en', 'pt'];
const untranslatedDocs = ['en', 'pt'];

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
      // La documentación del SDK solo existe en español: /en/docs/ y /pt/docs/ muestran el original con su canonical
      // apuntando a /docs/. Cuando el SDK tenga traducciones (guias/x.en.md), quita ese idioma de esta lista.
      filter: (page) => !untranslatedDocs.some((l) => new URL(page).pathname.startsWith(`/${l}/docs/`)),
    }),
  ],
  build: { format: 'directory' },
});
