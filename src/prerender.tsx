import { StrictMode, type ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { DocsPage } from './pages/DocsPage'
import { GuidePage } from './pages/GuidePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'

/** Built with `vite build --ssr` and called by scripts/prerender.mjs. */
const PAGES: Record<string, ReactNode> = {
  'index.html': <HomePage />,
  'docs/index.html': <DocsPage />,
  'privacy/index.html': <PrivacyPage />,
  'terms/index.html': <TermsPage />,
  'android-notifications-on-mac/index.html': <GuidePage id="notifications" />,
  'android-mac-clipboard/index.html': <GuidePage id="clipboard" />,
  'mirror-android-to-mac/index.html': <GuidePage id="mirror" />,
  '404.html': <NotFoundPage />,
}

export const files = Object.keys(PAGES)
export const base = import.meta.env.BASE_URL
export const render = (file: string) => renderToString(<StrictMode>{PAGES[file]}</StrictMode>)
