import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import staticPages from './build/staticPages.js';
import { publicSiteUrl } from './src/data/business.js';

export default defineConfig(({ mode }) => {
  const siteUrl = new URL(loadEnv(mode, process.cwd(), 'WINCO_').WINCO_SITE_URL || publicSiteUrl).origin;
  return {
    define: { 'import.meta.env.WINCO_SITE_URL': JSON.stringify(siteUrl) },
    plugins: [react(), staticPages(siteUrl)],
  };
});
