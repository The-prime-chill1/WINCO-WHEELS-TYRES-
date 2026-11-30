import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import staticPages from './build/staticPages.js';

export default defineConfig(({ mode }) => ({
  plugins: [react(), staticPages(loadEnv(mode, process.cwd(), 'WINCO_').WINCO_SITE_URL)],
}));
