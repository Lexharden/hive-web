import { site, type AppInfo } from '../config/site';
import type { RepoReleases } from './releases';
import { platformNames } from './assets';
import { defaultLocale, localizePath, localeMeta, tr, type Locale } from '../i18n/config';

export function softwareJsonLd(app: AppInfo, data: RepoReleases, locale: Locale = defaultLocale) {
  const rel = data.latest;
  const page = `${site.url}${localizePath(`/${app.id}/`, locale)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: app.platforms.map((p) => platformNames[p]).join(', '),
    description: tr(app, locale).summary,
    url: page,
    downloadUrl: `${page}#descargar`,
    softwareVersion: rel?.version,
    datePublished: rel?.publishedAt,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'MXN' },
    author: { '@type': 'Person', name: site.owner },
    inLanguage: localeMeta[locale].htmlLang,
  };
}
