import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Small preview-server middleware so `vite preview` mirrors Vercel's cleanUrls
// behavior: serving /menu/index.html when a visitor directly loads or refreshes /menu.
function cleanUrlsPreviewPlugin() {
  return {
    name: 'clean-urls-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url || '/';
        const [pathname, query] = rawUrl.split('?');
        if (pathname === '/menu') {
          req.url = `/menu/index.html${query ? `?${query}` : ''}`;
        }
        next();
      });
    },
  };
}

// Vite configuration for Chaat Village website.
// Produces a clean static bundle in /dist that deploys directly to Vercel.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), cleanUrlsPreviewPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
});
