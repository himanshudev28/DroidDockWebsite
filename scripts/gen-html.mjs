/* Generates the per-page HTML shells. One template, so the theme script,
   meta tags and font preloads can never drift between pages.
   Run: node scripts/gen-html.mjs */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const SITE = 'DroidDock'
const ORIGIN = process.env.SITE_ORIGIN ?? 'https://himanshudev28.github.io'
// Vite swaps %BASE_URL% for the deploy path, so these follow a repo rename.
const abs = (path = '') => `${ORIGIN}%BASE_URL%${path}`
const PAGES = [
  { out: 'index.html', entry: 'src/entries/home.tsx', title: 'DroidDock: Android notifications, clipboard and files on your Mac',
    desc: 'Free Mac app for Android phones. Get notifications, share the clipboard, move files, text, call and mirror your screen over Wi-Fi. No ADB, no account.', app: true },
  { out: 'docs/index.html', entry: 'src/entries/docs.tsx', title: 'Connect an Android phone to a Mac: DroidDock setup guide',
    desc: 'How to connect an Android phone to a Mac over Wi-Fi with DroidDock: install, permissions, pairing, clipboard, notifications, mirroring and fixes.' },
  { out: 'privacy/index.html', entry: 'src/entries/privacy.tsx', title: 'Privacy — DroidDock',
    desc: 'What DroidDock collects (nothing), what it connects to, and what this website loads.' },
  { out: 'terms/index.html', entry: 'src/entries/terms.tsx', title: 'Terms — DroidDock',
    desc: 'Terms of use for the DroidDock apps and this website, including warranty and licensing status.' },
  { out: 'android-notifications-on-mac/index.html', entry: 'src/entries/notifications.tsx', title: 'Get Android notifications on your Mac without ADB',
    desc: 'See and reply to Android notifications on a Mac over Wi-Fi. Free, with no ADB, cable or account. Setup steps and fixes when nothing shows up.' },
  { out: 'android-mac-clipboard/index.html', entry: 'src/entries/clipboard.tsx', title: 'Copy and paste between Android and Mac',
    desc: 'Share the clipboard between an Android or Samsung phone and a Mac over Wi-Fi. Free setup guide, with what Android 13 and One UI block and why.' },
  { out: 'mirror-android-to-mac/index.html', entry: 'src/entries/mirror.tsx', title: 'Mirror an Android screen to a Mac without ADB',
    desc: 'Show and control your Android phone in a Mac window over Wi-Fi, with no ADB or Developer Options, and when scrcpy is the better choice.' },
  { out: 'answer-android-calls-on-mac/index.html', entry: 'src/entries/calls.tsx', title: 'Answer Android phone calls from your Mac',
    desc: 'See who is calling on your Mac and answer, decline, mute or hang up your Android phone from there. Free, over Wi-Fi. The voice stays on the phone.' },
  { out: 'send-sms-from-mac-with-android/index.html', entry: 'src/entries/sms.tsx', title: 'Send SMS from a Mac with an Android phone',
    desc: 'Two free ways to text from a Mac with an Android phone: Google Messages for web or DroidDock. Setup steps, and what each one can and cannot do.' },
  { out: 'phone-link-for-mac/index.html', entry: 'src/entries/phoneLink.tsx', title: 'Phone Link for Mac: what to use with Android',
    desc: 'Microsoft Phone Link only runs on Windows. Here is a free way to get Android notifications, texts, call controls and photos on a Mac instead.' },
  { out: 'android-mac-apps-compared/index.html', entry: 'src/entries/compare.tsx', title: 'DroidDock vs AirSync vs KDE Connect on a Mac',
    desc: 'An honest comparison of DroidDock, AirSync, KDE Connect and Google Messages for using an Android phone with a Mac: price, texts, calls, mirroring.' },
  { out: '404.html', entry: 'src/entries/notfound.tsx', title: 'Not found — DroidDock', desc: 'That page does not exist.', noindex: true },
]

// Runs before first paint so a pinned theme never flashes the other one.
// Must stay in step with src/lib/theme.ts.
const THEME = `(function(){try{var t=localStorage.getItem('droiddock-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})()`

const pageUrl = (p) => abs(p.out.replace(/index\.html$/, ''))

// Only facts that are true of the shipping app. No ratings: there are none.
const APP = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE,
  description: PAGES[0].desc,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'macOS 14 or later, Android 8 or later',
  url: abs(),
  image: abs('og.jpg'),
  downloadUrl: 'https://github.com/himanshudev28/MacDroid/releases/latest',
  sameAs: 'https://github.com/himanshudev28/MacDroid',
  license: 'https://github.com/himanshudev28/MacDroid/blob/main/LICENSE',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Himanshu Singh', url: 'https://github.com/himanshudev28' },
}

const html = (p) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#6560f3" />
    <link rel="icon" type="image/png" href="/droiddock-icon.png" />
    <link rel="apple-touch-icon" href="/droiddock-icon.png" />

    <title>${p.title}</title>
    <meta name="description" content="${p.desc}" />
    ${p.noindex ? '<meta name="robots" content="noindex" />' : ''}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE}" />
    <meta property="og:title" content="${p.title}" />
    <meta property="og:description" content="${p.desc}" />
    <meta property="og:image" content="${abs('og.jpg')}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="DroidDock: your Android, on your Mac" />
    <meta name="twitter:card" content="summary_large_image" />
    ${p.noindex ? '' : `<link rel="canonical" href="${pageUrl(p)}" />
    <meta property="og:url" content="${pageUrl(p)}" />`}
    ${p.app ? `<script type="application/ld+json">${JSON.stringify(APP)}</script>` : ''}
    <noscript><style>#root [style*="opacity:0;"],#root [style$="opacity:0"],#root [style*="scaleX(0)"]{opacity:1!important;transform:none!important}</style></noscript>

    <link rel="preload" href="/fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin />

    <script>${THEME}</script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/${p.entry}"></script>
  </body>
</html>
`

for (const p of PAGES) {
  const file = resolve(process.cwd(), p.out)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html(p))
  console.log('wrote', p.out)
}
