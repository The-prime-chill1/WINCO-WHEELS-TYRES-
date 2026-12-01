import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

export async function withPageRenderer(config, run) {
  // Load the shared React entry during the build without opening an HTTP listener.
  const server = await createServer({
    configFile: false,
    root: config.root,
    base: config.base,
    cacheDir: resolve(config.cacheDir, 'static-renderer'),
    plugins: [react()],
    server: { middlewareMode: true, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    appType: 'custom',
  });
  try {
    const { renderPage } = await server.ssrLoadModule('/src/entry-static.jsx');
    return await run(renderPage);
  } finally {
    await server.close();
  }
}

export function insertPage(html, body, location) {
  const attribute = location.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return html.replace('<div id="root"></div>', () => `<div id="root" data-prerender-location="${attribute}">${body}</div>`);
}

function pageRequest(request, base) {
  if (!['GET', 'HEAD'].includes(request.method) || !request.url) return null;
  const location = new URL(request.url, 'http://localhost');
  if (!location.pathname.startsWith(base)) return null;
  const route = location.pathname.slice(base.length).replace(/\/$/, '');
  return /^(?:|about|contact|products(?:\/[a-z0-9-]+)?)$/.test(route) ? location : null;
}

export function serveRenderedPages(server) {
  const { base, root } = server.config;
  server.middlewares.use(async (request, response, next) => {
    const page = pageRequest(request, base);
    if (!page || !request.headers.accept?.includes('text/html')) {
      next();
      return;
    }

    try {
      const [template, { renderPage }] = await Promise.all([
        readFile(resolve(root, 'index.html'), 'utf8'),
        server.ssrLoadModule('/src/entry-static.jsx'),
      ]);
      const location = page.pathname + page.search;
      const html = await server.transformIndexHtml(location, template);
      response.setHeader('Content-Type', 'text/html; charset=utf-8');
      response.end(insertPage(html, renderPage(location, base), location));
    } catch (error) {
      server.ssrFixStacktrace(error);
      next(error);
    }
  });
}

export function servePreviewDirectories(server) {
  server.middlewares.use((request, _response, next) => {
    const page = pageRequest(request, server.config.base);
    if (page && !page.pathname.endsWith('/')) request.url = `${page.pathname}/${page.search}`;
    next();
  });
}
