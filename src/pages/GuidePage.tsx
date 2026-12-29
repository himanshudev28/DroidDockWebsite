import type { ReactNode } from 'react'
import { Shell } from '../Shell'
import { RELEASE } from '../lib/content'
import { ROUTES } from '../lib/paths'
import { Container, Section } from '../ui/primitives'
import { PageIntro } from './PageIntro'
import { Note, Step, Table } from './docs-parts'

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
        Android may warn you about the app. <a href={`${ROUTES.docs}#install-android`}>Here's why</a>.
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
  calls: {
    title: 'Answer Android phone calls from your Mac',
    lede: 'See who is calling on your Mac, then answer, decline, mute or hang up from there. The voice stays on the phone.',
    body: (
      <>
        <p>
          DroidDock shows a pop-up on the Mac when your Android phone rings. You control the call
          from the Mac, but you talk and listen on the phone, its speaker, or whatever headset the
          phone is using. The call's sound does not move to the Mac.
        </p>
        <Setup />
        <h2>Turn on calls</h2>
        <Step n="1">
          In the Android app, grant the <strong>SMS · Contacts · Calls</strong> permissions. Without
          the Calls permission, the Answer button is greyed out.
        </Step>
        <Step n="2">
          For WhatsApp calls, also grant <strong>Notification access</strong>. Then turn on the{' '}
          <strong>Clipboard &amp; Screen Control</strong> accessibility service: it is what answers
          WhatsApp calls, and some phones, such as Samsung's, need it for the speaker button.
        </Step>
        {RESTRICTED}
        <Step n="3">
          When the phone rings, click <strong>Answer</strong> or <strong>Decline</strong> in the
          pop-up. The speaker button next to them answers straight onto the phone's speaker.
        </Step>
        <Step n="4">
          If you always want the speaker, turn on <strong>Answer on speaker</strong> in the Mac
          app's settings. It is off until you do.
        </Step>
        <h2>Call someone from the Mac</h2>
        <p>
          Open <strong>Calls</strong>, type a number or search your contacts, and click{' '}
          <strong>Call</strong>. The phone places the call with your normal SIM and plan.
        </p>
        <h2>WhatsApp and other internet calls</h2>
        <p>
          These show the caller's name too, and you can decline and hang up from the Mac. Answer
          works by pressing the real button on the phone.
        </p>
        <h2>What it can't do</h2>
        <ul>
          <li>Use the Mac's microphone and speakers for the call.</li>
          <li>
            Send keypad tones, such as “press 1 for support”, without ADB. Android only lets the
            phone's own dialer do that.
          </li>
          <li>
            Guarantee mute and speaker on every phone. The phone's dialer can override them, so the
            Mac shows what the phone reports back.
          </li>
        </ul>
      </>
    ),
  },
  sms: {
    title: 'Send SMS from a Mac with an Android phone',
    lede: 'Read and write your Android phone’s text messages in a Mac window. They go out from your own number.',
    body: (
      <>
        <p>
          The Messages app on a Mac works with an iPhone, not with an Android phone. Two free ways to text from a Mac with Android are Google Messages in a browser, or an app
          such as DroidDock.
        </p>
        <h2>Which one should you use?</h2>
        <p>
          <strong>Use{' '}
          <a href="https://support.google.com/messages/answer/7611075?hl=en" target="_blank" rel="noreferrer noopener">
            Google Messages for web
          </a></strong>{' '}
          if you only need texts, or if you use RCS chats. There is nothing to install on the Mac,
          but the phone has to use Google Messages and both sides need internet.
        </p>
        <p>
          <strong>Use DroidDock</strong> if you want SMS in a Mac app next to your phone's
          notifications, calls and files, over your own Wi-Fi and without signing in.
        </p>
        <Setup />
        <h2>Send a text from the Mac</h2>
        <Step n="1">
          In the Android app, grant the <strong>SMS · Contacts · Calls</strong> permissions.
        </Step>
        <Step n="2">
          On the Mac, open <strong>Messages</strong>. Your conversations load from the phone, and
          you can search them.
        </Step>
        <Step n="3">
          Pick a conversation, or press <strong>⌘N</strong> and type a name or number. Write your
          message and press Return.
        </Step>
        <p>
          The phone sends the message, so your carrier charges the same as if you had typed it
          there.
        </p>
        <h2>What it can't do</h2>
        <ul>
          <li>
            Show picture messages (MMS) or RCS chats in the Messages window. It is for SMS only.
          </li>
          <li>
            For those, grant <strong>Notification access</strong>. New ones then arrive on the Mac as
            notifications, and you can reply when the app on the phone allows it.
          </li>
        </ul>
      </>
    ),
  },
  phoneLink: {
    title: 'Phone Link for Mac: what to use instead',
    lede: 'Microsoft’s Phone Link needs a Windows PC. This is what does the same jobs for an Android phone and a Mac.',
    body: (
      <>
        <p>
          There is no Phone Link for Mac.{' '}
          <a href="https://support.microsoft.com/en-us/windows/apps/phonelink/phone-link-requirements-and-setup" target="_blank" rel="noreferrer noopener">
            Microsoft's requirements
          </a>{' '}
          ask for a PC with Windows 10 or 11. On a Mac you need a different app, and DroidDock is a
          free one that covers most of the same ground.
        </p>
        <h2>What you get on a Mac</h2>
        <Table
          head={['In Phone Link', 'In DroidDock on a Mac']}
          rows={[
            ['Notifications', 'Yes, with inline reply and dismiss'],
            ['Text messages', 'Yes, SMS only'],
            ['Calls', 'Answer, decline, dial, mute and hang up. You talk on the phone, not the Mac'],
            ['Recent photos', 'Yes, plus video and the phone’s files'],
            ['Using phone apps', 'Yes, by mirroring the phone’s screen. Opening one app in its own window needs ADB'],
            ['Shared clipboard', 'Yes, both ways for text'],
          ]}
        />
        <p>
          The biggest difference is calls. Phone Link can carry the call's sound to the PC. DroidDock
          can't carry it to the Mac.
        </p>
        <Setup />
        <h2>Other options</h2>
        <p>
          AirSync, KDE Connect and Google Messages can also do parts of this. See{' '}
          <a href={ROUTES.compare}>how they compare</a>.
        </p>
        <p>
          DroidDock is an independent project and has no connection to Microsoft. Phone Link is a
          Microsoft product.
        </p>
      </>
    ),
  },
  compare: {
    title: 'Android and Mac apps compared: DroidDock, AirSync, KDE Connect, Google Messages',
    lede: 'Four ways to connect an Android phone to a Mac, and when to choose each one. Checked in December 2026.',
    body: (
      <>
        <p>
          We make DroidDock, so read this with that in mind. The facts about the other apps come
          from their own websites, linked below. Where a site doesn't mention something, we say so
          instead of guessing.
        </p>
        <Table
          head={['', 'DroidDock', 'AirSync', 'KDE Connect', 'Google Messages']}
          rows={[
            ['Price', 'Free', 'Free, or AirSync+ at $2.49 a month or $50 once', 'Free', 'Free'],
            ['Android app from', 'GitHub download', 'Google Play', 'Google Play or F-Droid', 'Google Play'],
            ['Notifications', 'Yes, with reply', 'Yes, with reply', 'Yes', 'Its own messages only'],
            ['Text messages', 'SMS inbox', 'No inbox listed', 'Reply to texts', 'SMS and RCS'],
            ['Call controls', 'Yes', 'In AirSync+', 'Not listed', 'No'],
            ['Clipboard', 'Yes', 'Yes', 'Yes', 'No'],
            ['Screen mirroring', 'Yes', 'In AirSync+', 'Not listed', 'No'],
            ['Open source', 'Yes', 'Yes', 'Yes', 'No'],
          ]}
        />
        <h2>Choose DroidDock if</h2>
        <p>
          You want texts, call controls, files and mirroring together at no cost, and you're fine
          installing an app from GitHub. That is its weak point: Android warns you about it, and
          macOS asks you to allow it once.
        </p>
        <h2>Choose AirSync if</h2>
        <p>
          You want the Android app from Google Play. Notifications and clipboard are free. Mirroring,
          call controls and the file browser are in the paid version, or free if you build the app
          yourself. See <a href="https://sameerasw.com/airsync" target="_blank" rel="noreferrer noopener">AirSync's site</a>.
        </p>
        <h2>Choose KDE Connect if</h2>
        <p>
          You also use Linux or Windows, or want one long-running open project on every device. It
          has a Mac download too. See{' '}
          <a href="https://kdeconnect.kde.org/" target="_blank" rel="noreferrer noopener">KDE Connect's site</a>{' '}
          and its{' '}
          <a href="https://userbase.kde.org/KDEConnect" target="_blank" rel="noreferrer noopener">user guide</a>.
        </p>
        <h2>Choose Google Messages if</h2>
        <p>
          You only want to text. It opens in a browser, handles RCS, and needs no Mac app. Only one
          computer can be active at a time. See{' '}
          <a href="https://support.google.com/messages/answer/7611075?hl=en" target="_blank" rel="noreferrer noopener">
            Google's guide
          </a>.
        </p>
        <h2>Spotted a mistake?</h2>
        <p>
          Apps change. <a href={RELEASE.issues}>Tell us on GitHub</a> and we'll correct it.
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
