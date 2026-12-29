import { RELEASE } from '../lib/content'
import { ROUTES, home, url } from '../lib/paths'
import { AndroidIcon, AppleIcon } from '../ui/icons'
import { LogoMark } from '../ui/Logo'
import { Button, Container } from '../ui/primitives'

const COLUMNS = [
  { title: 'Guides', links: [
    { label: 'Android notifications on Mac', href: ROUTES.notifications },
    { label: 'Android and Mac clipboard', href: ROUTES.clipboard },
    { label: 'Mirror Android to Mac', href: ROUTES.mirror },
    { label: 'Answer Android calls on Mac', href: ROUTES.calls },
    { label: 'Send SMS from a Mac', href: ROUTES.sms },
    { label: 'Phone Link for Mac', href: ROUTES.phoneLink },
    { label: 'Apps compared', href: ROUTES.compare },
    { label: 'Documentation', href: ROUTES.docs },
  ] },
  { title: 'DroidDock', links: [
    { label: 'Everything it does', href: home('capabilities') },
    { label: 'How it connects', href: home('protocol') },
    { label: 'Set up', href: home('install') },
    { label: 'Limits', href: home('scope') },
  ] },
  { title: 'Project', links: [
    { label: 'Source on GitHub', href: RELEASE.repo },
    { label: 'Releases', href: RELEASE.releases },
    { label: 'Report a bug', href: RELEASE.issues },
    { label: 'Privacy', href: ROUTES.privacy },
    { label: 'Terms', href: ROUTES.terms },
  ] },
]

export function Footer() {
  return (
    <>
      <div className="field" data-ground="field">
        <Container className="on-field py-[clamp(4rem,9vw,8rem)] text-center">
          <div data-reveal=""><LogoMark size={120} className="mx-auto" /></div>
          <h2 data-reveal="" className="display mt-6 text-[clamp(2.75rem,7vw,5.5rem)]">Put the phone down.</h2>
          <p className="mx-auto mt-5 max-w-[44ch] text-[1.125rem]">
            Pair once and the two find each other whenever they're on the same Wi-Fi. Free and open
            source.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={RELEASE.dmg} icon={<AppleIcon size={18} />}>Download for Mac</Button>
            <Button href={RELEASE.apk} variant="outline" icon={<AndroidIcon size={18} />}>Get the Android app</Button>
          </div>
        </Container>
      </div>

      <footer>
        <Container className="py-14">
          <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
            <div>
              <div className="flex items-center gap-3">
                <img src={url('/droiddock-icon.png')} alt="" width={40} height={40} />
                <span className="display text-[1.5rem]">DroidDock</span>
              </div>
              <p className="mt-3 max-w-xs">Your Android and your Mac, working together on your own network.</p>
              <p className="readout mt-4">Tips by UPI: {RELEASE.upi}</p>
            </div>
            <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label="Footer">
              {COLUMNS.map((c) => (
                <div key={c.title}>
                  <p className="font-semibold text-fg">{c.title}</p>
                  <ul className="m-0 mt-2 list-none p-0">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} className="inline-block py-1.5 text-[1rem] hover:text-brand-ink hover:underline">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </Container>
      </footer>
    </>
  )
}
