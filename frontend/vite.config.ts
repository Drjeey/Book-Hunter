import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const publicSite = loadEnv(mode, process.cwd(), 'VITE_').VITE_PUBLIC_SITE === 'true'
  return {
  plugins: [
    react(),
    tailwindcss(),
    ...(publicSite ? [{
      name: 'local-public-book-search',
      async configureServer(server) {
        // Netlify supplies this route after deployment. Vite supplies it locally.
        const moduleUrl = pathToFileURL(resolve(process.cwd(), '../backend/src/books/search.js')).href
        const { searchBooks, SearchProviderError } = await import(moduleUrl)
        server.middlewares.use('/api/v1/books', (request, response) => {
          const send = (status: number, data: unknown) => {
            response.statusCode = status
            response.setHeader('Content-Type', 'application/json; charset=utf-8')
            response.setHeader('Cache-Control', 'no-store')
            response.end(JSON.stringify(data))
          }
          if (request.method !== 'GET') { send(405, { error: 'Use GET to search books.' }); return }
          const url = new URL(request.url ?? '/', 'http://localhost')
          void searchBooks({ query: url.searchParams.get('query'), page: url.searchParams.get('page') })
            .then((result: unknown) => send(200, result))
            .catch((error: unknown) => {
              if (error instanceof SearchProviderError) {
                const providerError = error as Error & { status: number }
                send(providerError.status, { error: providerError.message })
                return
              }
              console.error('Local book search failed:', error)
              send(500, { error: 'Book search could not be completed.' })
            })
        })
      },
    } satisfies import('vite').Plugin] : []),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Keep the app's own pictures on the device, so they appear with the screen.
        globPatterns: ['**/*.{js,css,html,svg,webp}'],
        runtimeCaching: [
          {
            // Open Library covers take seconds to arrive, so each one is fetched once.
            urlPattern: /^https:\/\/covers\.openlibrary\.org\//,
            handler: 'CacheFirst',
            options: { cacheName: 'book-covers', expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 }, cacheableResponse: { statuses: [200] } },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\//,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'fonts', expiration: { maxEntries: 30 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
      manifest: {
        name: 'Book Hunter',
        short_name: 'Book Hunter',
        description: 'Your private reading companion',
        theme_color: '#faf5ec',
        background_color: '#faf5ec',
        display: 'standalone',
        icons: [{ src: '/book-hunt-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
  server: publicSite ? {} : { proxy: { '/api': 'http://127.0.0.1:8000' } },
  }
})
