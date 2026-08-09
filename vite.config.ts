import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Keep our own public/manifest.webmanifest; the plugin only builds the SW.
      manifest: false,
      includeAssets: ['favicon.svg', 'app-icon.svg'],
      workbox: {
        navigateFallback: '/index.html',
        // Precache the app shell only; images are runtime-cached on demand so
        // the initial SW install stays small.
        globPatterns: ['**/*.{js,css,html}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'generated-art',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          // Cache the public event details so previously loaded logistics read
          // offline. Public facts only — never caches personalized responses.
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/rpc/get_event'),
            handler: 'NetworkFirst',
            method: 'GET',
            options: {
              cacheName: 'public-event',
              expiration: { maxEntries: 1, maxAgeSeconds: 60 * 60 * 24 },
              networkTimeoutSeconds: 4,
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
