import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { products } from '../src/data/catalogue.js';
import { defaultImage, defaultImageAlt, pageInfo, productMetadata, siteName } from '../src/data/metadata.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function renderMetadata(template, metadata, base, siteUrl, route) {
  const { title, description, image = defaultImage, imageAlt = defaultImageAlt } = metadata;
  const fullTitle = escapeHtml(`${title} | ${siteName}`);
  const asset = `${base}images/${image}`;
  const imageUrl = siteUrl ? new URL(asset, siteUrl).href : asset;
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${fullTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + fullTitle)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(<meta property="og:image" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(imageUrl))
    .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(imageAlt));
  if (!siteUrl || route === '404.html') return html;
  const url = escapeHtml(new URL(`${base}${route}`, siteUrl).href);
  return html.replace('</head>', () => `  <meta property="og:url" content="${url}" />\n    <link rel="canonical" href="${url}" />\n  </head>`);
}

export default function staticPages(siteUrl) {
  let config;
  return {
    name: 'winco-static-pages',
    apply: 'build',
    configResolved(resolved) { config = resolved; },
    async writeBundle() {
      const output = resolve(config.root, config.build.outDir);
      const template = await readFile(resolve(output, 'index.html'), 'utf8');
      const routes = [
        ['', pageInfo.home], ['about', pageInfo.about], ['products', pageInfo.products],
        ['contact', pageInfo.contact], ['404.html', pageInfo.missing],
        ...products.map((product) => [`products/${product.id}`, productMetadata(product)]),
      ];
      await Promise.all(routes.map(async ([route, metadata]) => {
        const file = resolve(output, route, route === '404.html' ? '' : 'index.html');
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, renderMetadata(template, metadata, config.base, siteUrl, route));
      }));
    },
  };
}
