/**
 * Every fact here comes from the DroidDock README or its GitHub releases.
 * Nothing is invented — if it isn't true of the shipping app, it isn't on
 * the page. The download links always serve the newest release; bump
 * `version` when the text below has been checked against a new one.
 */

export const RELEASE = {
  version: '4.2.0',
  repo: 'https://github.com/himanshudev28/MacDroid',
  dmg: 'https://github.com/himanshudev28/MacDroid/releases/latest/download/DroidDock.dmg',
  apk: 'https://github.com/himanshudev28/MacDroid/releases/latest/download/DroidDock-Android.apk',
  releases: 'https://github.com/himanshudev28/MacDroid/releases',
  issues: 'https://github.com/himanshudev28/MacDroid/issues/new',
  port: '48484',
  upi: '9120741461@ybl',
} as const

/** The "what it doesn't need" strip. Each of these is a real prerequisite
 *  of every other Android-on-Mac workflow, and none of them apply here —
 *  paired with what DroidDock uses in its place. */
export const NOT_NEEDED = [
  { term: 'adb devices', instead: 'the same Wi-Fi link everything else uses' },
  { term: 'scrcpy', instead: 'the phone encodes its own screen, the Mac decodes it in hardware' },
  { term: 'Developer Options', instead: 'a QR scan, once' },
  { term: 'USB debugging', instead: 'Wi-Fi, with Bluetooth as the fallback' },
  { term: 'a cloud account', instead: 'a pairing token that never leaves your network' },
] as const

export type FeatureGroup = {
  id: string
  title: string
  note: string
  items: { name: string; detail: string }[]
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'sync',
    title: 'Sync',
    note: 'Moves on its own, both directions',
    items: [
      {
        name: 'Clipboard',
        detail:
          'Mac → phone automatically; phone → Mac on auto or manual. Reads copied text from accessibility events, so it works on Android 13+ and One UI where background clipboard reads are blocked. Images cross too: automatic from the Mac, on request from the phone.',
      },
      {
        name: 'Notifications',
        detail:
          'Phone notifications arrive on the Mac with inline reply and dismiss. Per-app muting, and a Copy code button when one carries a verification code.',
      },
      {
        name: 'Messages',
        detail:
          'Two-pane SMS chat — conversation list with avatar initials, search, day dividers, composer. Threads sync live.',
      },
      {
        name: 'Contacts',
        detail: "Browse and search the phone's address book from the Mac.",
      },
      {
        name: 'Calls',
        detail: 'Place, answer, decline and hang up calls from the Mac, with mute, speaker and caller ID.',
      },
      {
        name: 'Media remote',
        detail: 'Now-Playing card with transport controls and volume.',
      },
      {
        name: 'Clipboard history',
        detail:
          "This session's clips, both directions. Memory-only and capped on purpose — persisting it would be a plaintext log of passwords and OTPs.",
      },
    ],
  },
  {
    id: 'files',
    title: 'Files',
    note: 'Drag either way, no cable',
    items: [
      {
        name: 'Transfer',
        detail:
          'Drag onto the Mac window and it lands on the phone. Send from the phone and it lands in Downloads. Live progress, transfer speed, recent-transfer history.',
      },
      {
        name: 'Storage browser',
        detail: 'Browse, download, upload, rename, delete and search phone storage.',
      },
      {
        name: 'Photos & video',
        detail: 'Thumbnail grid, full-res in Preview or QuickTime, download originals.',
      },
      {
        name: 'Upload queue',
        detail:
          'The Android Files tab shows a live queue with progress bars, speed and percentage, plus colour-coded file-type badges.',
      },
    ],
  },
  {
    id: 'control',
    title: 'Control',
    note: 'The part that usually needs ADB',
    items: [
      {
        name: 'Screen mirror',
        detail:
          'MediaProjection + H.264 on the phone, hardware decoding on the Mac. Pops out into a phone-shaped always-on-top window. Save stills or record to MP4.',
      },
      {
        name: 'Input injection',
        detail:
          'Tap, swipe, scroll, type and use the nav bar from your Mac, injected back through the accessibility service.',
      },
      {
        name: 'Phone camera',
        detail: "Front or back camera as a live Mac feed, switchable mid-stream.",
      },
      {
        name: 'Desktop mode',
        detail: 'Mirror a virtual Android display, so the phone itself stays usable. An optional extra that needs ADB, scrcpy 3.0 and Android 11 or later.',
      },
      {
        name: 'Auto Mirror',
        detail:
          'Grant "Display over other apps" once and the camera starts instantly. For the screen, Android\'s own capture prompt opens directly, with no notification to tap first.',
      },
      {
        name: 'Apps grid',
        detail:
          'Every launchable app with its real icon and prefix-ranked search. Launch it on the phone, or in its own Mac window (the window option uses ADB and scrcpy).',
      },
    ],
  },
  {
    id: 'link',
    title: 'Link',
    note: 'Pair once, then forget about it',
    items: [
      {
        name: 'QR pairing',
        detail:
          'A custom scan screen with amber corner brackets, or manual IP and token entry if the camera is being difficult.',
      },
      {
        name: 'Bluetooth fallback',
        detail:
          'When Wi-Fi drops, notifications, calls and messages keep arriving over Bluetooth LE. The link moves back when Wi-Fi returns.',
      },
      {
        name: 'Encrypted link',
        detail:
          'TLS over Wi-Fi with nothing to switch on, covering files, photos and mirror video. The Bluetooth and USB links are encrypted too.',
      },
      {
        name: 'Reconnect',
        detail:
          'Auto-reconnect, a link-quality probe, and mDNS discovery as a third fallback.',
      },
      {
        name: 'Device management',
        detail: 'Remembered Macs, Quick Connect, switch between Macs, forget a Mac.',
      },
      {
        name: 'Pause',
        detail: 'Stop reconnect attempts for 1 hour, 8 hours, or until you resume — without unpairing.',
      },
      {
        name: 'Quick Settings tiles',
        detail: 'Toggle the connection and the accessibility service from the Android shade.',
      },
      {
        name: 'Self-updating',
        detail:
          'The Mac app updates in place. The APK is signed with a stable release key, so it updates too.',
      },
    ],
  },
]

/** Reverse direction — the phone gets the Mac, not just the other way round. */
export const REVERSE = [
  { k: 'Battery & charging', v: "The Mac's level and charge state on the phone's home screen" },
  { k: 'Now Playing', v: 'Album art and working transport keys that drive any Mac app' },
  { k: 'Volume & brightness', v: 'Both driven from the phone' },
  { k: 'Screensaver & lock', v: 'Put the Mac to sleep from across the room' },
]

export const INSTALL_STEPS = [
  {
    n: '01',
    title: 'Install on the Mac',
    body: `Download the .dmg and drag DroidDock to Applications. On macOS 15 or later, open it once, click Done, then go to System Settings → Privacy & Security → Open Anyway. On macOS 14, right-click the app → Open → Open.`,
    aside: `You only do this once. The app isn't notarised, because that needs a paid Apple Developer account. If neither way works, clear the download flag instead.`,
    code: 'xattr -dr com.apple.quarantine /Applications/DroidDock.app',
  },
  {
    n: '02',
    title: 'Install on the phone',
    body: `Download the APK and sideload it. Android will ask you to allow installs from unknown apps.`,
    aside: `Grant notification access, SMS/contacts/calls, all-files access, the "Clipboard & Screen Control" accessibility service, and unrestricted battery when the app asks. Each one maps to a feature; skip one and that feature is off.`,
    code: null,
  },
  {
    n: '03',
    title: 'Pair them',
    body: `Put both on the same Wi-Fi. On the Mac, open Pair Device — it shows a QR code. On the phone, tap Pair with Mac and scan it.`,
    aside: `They auto-reconnect from then on. There is no account to make, and your phone data stays on your network.`,
    code: null,
  },
]

/** The honesty section. AI-written landing pages never ship one of these,
 *  which is exactly why it belongs here. All of it is in the README. */
export const SCOPE = [
  {
    title: 'The first launch takes an extra step',
    body: "The app is signed with DroidDock's own certificate, not Apple's paid Developer ID, so macOS asks you to allow it once in Privacy & Security. Updates after that install from inside the app.",
  },
  {
    title: 'Some extras still use ADB',
    body: 'Clipboard, notifications, messages, calls, files, mirroring and camera need no ADB. Opening a phone app in its own Mac window, desktop mode and keypad tones during a call do. The USB link needs USB debugging.',
  },
  {
    title: 'One copy at a time',
    body: `Two instances compete for port ${RELEASE.port} and the loser can never accept a phone. The app tells you instead of looking healthy and doing nothing.`,
  },
  {
    title: 'Android asks before every screen capture',
    body: 'Android requires a consent prompt before screen capture. Auto Mirror removes the notification tap and reuses the session across reconnects where it can, but the system dialog itself cannot be removed.',
  },
  {
    title: 'Clipboard images are automatic one way',
    body: 'Mac → phone is automatic. From the phone you send an image with the tile, the widget or the share sheet, because Android blocks background clipboard reads.',
  },
  {
    title: 'You sideload the Android app',
    body: 'It is an APK from GitHub, not a Play Store app. On Android 13 and later you also have to allow restricted settings before the accessibility service will turn on.',
  },
]
