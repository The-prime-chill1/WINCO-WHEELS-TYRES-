import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { businessEmail, phoneNumber, siteName } from '../src/data/business.js';
import { products } from '../src/data/catalogue.js';
import { canonicalUrl, defaultImage, defaultImageAlt, pageInfo, productMetadata } from '../src/data/metadata.js';
import { insertPage, servePreviewDirectories, serveRenderedPages, withPageRenderer } from './prerender.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function renderMetadata(template, metadata, base, siteUrl, route) {
  const { title, description, image = defaultImage, imageAlt = defaultImageAlt, noIndex } = metadata;
  const fullTitle = escapeHtml(`${title} | ${siteName}`);
  const imageUrl = new URL(`${base}images/${image}`, siteUrl).href;
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${fullTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + fullTitle)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(<meta property="og:image" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(imageUrl))
    .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(imageAlt));
  if (noIndex) return html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  const url = escapeHtml(canonicalUrl(`${base}${route}`, siteUrl));
  const head = [`<meta property="og:url" content="${url}" />`, `<link rel="canonical" href="${url}" />`];
  if (!route) {
    const organization = {
      '@type': 'Organization',
      '@id': `${url}#organization`,
      name: siteName,
      url,
      logo: new URL(`${base}images/winco-mark.webp`, siteUrl).href,
      email: businessEmail,
      telephone: phoneNumber,
    };
    const website = { '@type': 'WebSite', '@id': `${url}#website`, name: siteName, url, inLanguage: 'en-NG', publisher: { '@id': organization['@id'] } };
    const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website] }).replace(/</g, '\\u003c');
    head.push(`<script type="application/ld+json">${schema}</script>`);
  }
  return html.replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`);
}

export default function staticPages(siteUrl) {
  let config;
  return {
    name: 'winco-static-pages',
    configResolved(resolved) { config = resolved; },
    configureServer: serveRenderedPages,
    configurePreviewServer: servePreviewDirectories,
    async writeBundle() {
      const output = resolve(config.root, config.build.outDir);
      const template = await readFile(resolve(output, 'index.html'), 'utf8');
      const routes = [
        ['', pageInfo.home], ['about', pageInfo.about], ['products', pageInfo.products],
        ['contact', pageInfo.contact], ['404.html', pageInfo.missing],
        ...products.map((product) => [`products/${product.id}`, productMetadata(product)]),
      ];
      const sitemapUrl = new URL(`${config.base}sitemap.xml`, siteUrl).href;
      const entries = routes.filter(([, metadata]) => !metadata.noIndex).map(([route]) =>
        `  <url><loc>${escapeHtml(canonicalUrl(`${config.base}${route}`, siteUrl))}</loc></url>`);
      const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n');
      await withPageRenderer(config, (renderPage) => Promise.all([
        writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`),
        writeFile(resolve(output, 'sitemap.xml'), sitemap),
        ...routes.map(async ([route, metadata]) => {
          const file = metadata.noIndex ? resolve(output, route) : resolve(output, route, 'index.html');
          await mkdir(dirname(file), { recursive: true });
          const location = `${config.base}${route}`;
          const html = renderMetadata(template, metadata, config.base, siteUrl, route);
          await writeFile(file, insertPage(html, renderPage(location, config.base), location));
        }),
      ]));
    },
  };
}
