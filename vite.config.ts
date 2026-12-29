import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed to a GitHub Pages project site, so the default base is the repo
// sub-path. Override for a custom domain or a root-hosted deploy:
//   BASE_PATH=/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH ?? '/DroidDockWebsite/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    rollupOptions: {
      // A plain multi-page build: real URLs, no client-side router, works
      // on any static host without a rewrite rule.
      input: {
        main: resolve(__dirname, 'index.html'),
        docs: resolve(__dirname, 'docs/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
        notifications: resolve(__dirname, 'android-notifications-on-mac/index.html'),
        clipboard: resolve(__dirname, 'android-mac-clipboard/index.html'),
        mirror: resolve(__dirname, 'mirror-android-to-mac/index.html'),
        calls: resolve(__dirname, 'answer-android-calls-on-mac/index.html'),
        sms: resolve(__dirname, 'send-sms-from-mac-with-android/index.html'),
        phoneLink: resolve(__dirname, 'phone-link-for-mac/index.html'),
        compare: resolve(__dirname, 'android-mac-apps-compared/index.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
})
