import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// base './' makes the build work under any GitHub Pages path (user.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'icon.svg'],
      manifest: {
        name: 'Interview Prep Notes',
        short_name: 'Prep Notes',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#0f172a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        // Notes are fetched at runtime: network first so new notes show up, cache for offline.
        runtimeCaching: [
          { urlPattern: /\/data\/.*\.(json|svg)$/, handler: 'NetworkFirst', options: { cacheName: 'notes' } },
        ],
      },
    }),
  ],
});
