// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL permite cambiar el dominio sin tocar código (p. ej. en GitHub Pages sin dominio propio).
const site = process.env.SITE_URL || 'https://hive.yafel.dev';

// Idiomas: deben coincidir con `locales` de src/i18n/config.ts. El español va sin prefijo (/), el resto con /en/, /pt/.
const locales = ['es', 'en', 'pt'];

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
    }),
  ],
  build: { format: 'directory' },
});
