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
  'answer-android-calls-on-mac/index.html': <GuidePage id="calls" />,
  'send-sms-from-mac-with-android/index.html': <GuidePage id="sms" />,
  'phone-link-for-mac/index.html': <GuidePage id="phoneLink" />,
  'android-mac-apps-compared/index.html': <GuidePage id="compare" />,
  '404.html': <NotFoundPage />,
}

export const files = Object.keys(PAGES)
export const base = import.meta.env.BASE_URL
export const render = (file: string) => renderToString(<StrictMode>{PAGES[file]}</StrictMode>)
