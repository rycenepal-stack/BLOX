import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: 3000 },
  // The order endpoint runs in the Worker: `npm run worker` next to `npm run dev`.
  vite: { server: { proxy: { '/api': 'http://localhost:8787' } } },
});
