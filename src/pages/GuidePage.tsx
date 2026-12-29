import type { ReactNode } from 'react'
import { Shell } from '../Shell'
import { RELEASE } from '../lib/content'
import { ROUTES } from '../lib/paths'
import { Container, Section } from '../ui/primitives'
import { PageIntro } from './PageIntro'
import { Note, Step } from './docs-parts'

/** How-to pages for one job each. Same rule as the rest of the site: only
 *  what the shipping app does, including where it falls short. */
type Guide = { title: string; lede: string; body: ReactNode }

function Setup() {
  return (
    <>
      <h2>Set up DroidDock first</h2>
      <Step n="1">
        Download <a href={RELEASE.dmg}>DroidDock for Mac</a> (macOS 14 or later, Apple Silicon or
        Intel) and the <a href={RELEASE.apk}>Android app</a> (Android 8 or later). Both are free.
      </Step>
      <Step n="2">
        macOS blocks the first launch because the app isn't notarised by Apple. Allow it once in{' '}
        <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>. The{' '}
        <a href={`${ROUTES.docs}#install-mac`}>install guide</a> has the details.
      </Step>
      <Step n="3">
        Put both devices on the same Wi-Fi. On the Mac open <strong>Pair Device</strong>, then on
        the phone tap <strong>Pair with Mac</strong> and scan the QR code.
      </Step>
    </>
  )
}

const RESTRICTED = (
  <Note tone="warn">
    On Android 13 and later, the accessibility switch is blocked for apps installed outside the
    Play Store. Open <strong>Settings → Apps → DroidDock → ⋮ → Allow restricted settings</strong>{' '}
    first. Reinstalling the app turns the service off again.
  </Note>
)

export const GUIDES = {
  notifications: {
    title: 'Get Android notifications on your Mac',
    lede: 'See and answer your Android phone’s notifications on a Mac over Wi-Fi, with no ADB, no cable and no account.',
    body: (
      <>
        <p>
          macOS has no built-in way to show notifications from an Android phone. You need one app on
          the phone to read them and one on the Mac to show them. DroidDock is both halves.
        </p>
        <Setup />
        <h2>Turn on notifications</h2>
        <Step n="1">
          In the Android app, grant <strong>Notification access</strong>. This is the permission
          that lets it read what arrives.
        </Step>
        <Step n="2">
          On the Mac, open <strong>System Settings → Notifications → DroidDock</strong> and turn on{' '}
          <strong>Allow Notifications</strong>.
        </Step>
        <Step n="3">
          On the phone, set DroidDock's battery use to <strong>Unrestricted</strong>, so Android
          doesn't stop it when the screen is off.
        </Step>
        <h2>What you can do from the Mac</h2>
        <ul>
          <li>Reply inline and dismiss, without picking up the phone.</li>
          <li>Mute individual apps.</li>
          <li>Copy a verification code with one click when a message contains one.</li>
          <li>See who is calling, then answer or decline.</li>
        </ul>
        <h2>If nothing shows up</h2>
        <p>
          Check both switches above: the phone's Notification access and the Mac's Allow
          Notifications. If it stops when the phone's screen turns off, it is the battery setting.
          To keep notifications coming when
          Wi-Fi drops, turn on <strong>Bluetooth fallback</strong> in the app's settings.
        </p>
      </>
    ),
  },
  clipboard: {
    title: 'Copy and paste between Android and Mac',
    lede: 'Copy text on your Android phone and paste it on your Mac, or the other way round, over your own Wi-Fi.',
    body: (
      <>
        <p>
          Apple's Universal Clipboard only works between Apple devices. DroidDock does the same job
          for an Android phone and a Mac, including Samsung phones.
        </p>
        <Setup />
        <h2>Mac to Android</h2>
        <p>
          Nothing to do. Copy text or an image on the Mac and it is ready to paste on the phone.
        </p>
        <h2>Android to Mac</h2>
        <Step n="1">
          Turn on the <strong>Clipboard &amp; Screen Control</strong> accessibility service when the
          Android app asks.
        </Step>
        <Step n="2">
          Choose <strong>Auto</strong> to send text as soon as you copy it, or{' '}
          <strong>Manual</strong> to send only when you say so.
        </Step>
        {RESTRICTED}
        <h2>Why it needs an accessibility service</h2>
        <p>
          Android 13+ and Samsung's One UI stop apps from reading the clipboard in the background.
          DroidDock listens for the event Android sends when you copy text instead. That event
          carries no pictures, so images go from the phone only when you send them with the tile,
          the widget or the share sheet.
        </p>
        <h2>Is it private?</h2>
        <p>
          Your clipboard goes straight between your two devices, not through a server. The history
          is kept in memory only and is never written to disk. More in{' '}
          <a href={ROUTES.privacy}>Privacy</a>.
        </p>
      </>
    ),
  },
  mirror: {
    title: 'Mirror an Android screen to a Mac without ADB',
    lede: 'Show your Android phone’s screen in a Mac window and control it with your mouse and keyboard, with no Developer Options.',
    body: (
      <>
        <p>
          Most ways to mirror Android on a Mac start with USB debugging. DroidDock can do it over
          Wi-Fi with a normal app on each side.
        </p>
        <Setup />
        <h2>Start mirroring</h2>
        <Step n="1">
          On the Mac, open <strong>Mirror</strong> and click <strong>Start mirroring</strong> under
          Wi-Fi mirror.
        </Step>
        <Step n="2">
          Tap the notification on the phone and approve Android's screen capture prompt. Grant{' '}
          <strong>Display over other apps</strong> once and the prompt opens by itself next time.
        </Step>
        <Step n="3">
          To click and type from the Mac, turn on the{' '}
          <strong>Clipboard &amp; Screen Control</strong> accessibility service on the phone.
          Without it you can watch but not control.
        </Step>
        {RESTRICTED}
        <h2>When scrcpy is the better choice</h2>
        <p>
          If you already use USB debugging and want the best picture and the lowest delay,{' '}
          <a href="https://github.com/Genymobile/scrcpy" target="_blank" rel="noreferrer noopener">
            scrcpy
          </a>{' '}
          is excellent and free. DroidDock can use it too, for its optional ADB mirror and desktop
          mode. Wi-Fi mirror is for when you don't want to set any of that up.
        </p>
        <h2>What you can't remove</h2>
        <p>
          Android always asks before an app captures the screen. No app installed the normal way can
          skip that prompt.
        </p>
      </>
    ),
  },
} satisfies Record<string, Guide>

export function GuidePage({ id }: { id: keyof typeof GUIDES }) {
  const g = GUIDES[id]
  return (
    <Shell>
      <PageIntro title={g.title} lede={g.lede} />
      <Section>
        <Container>
          <div className="prose-doc min-w-0 max-w-none lg:max-w-[68ch]">
            {g.body}
            <h2>More guides</h2>
            <ul>
              {(Object.keys(GUIDES) as (keyof typeof GUIDES)[])
                .filter((k) => k !== id)
                .map((k) => (
                  <li key={k}>
                    <a href={ROUTES[k]}>{GUIDES[k].title}</a>
                  </li>
                ))}
              <li>
                <a href={ROUTES.docs}>Full documentation and troubleshooting</a>
              </li>
            </ul>
          </div>
        </Container>
      </Section>
    </Shell>
  )
}
