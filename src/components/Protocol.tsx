import type { CSSProperties } from 'react'
import { NOT_NEEDED } from '../lib/content'
import { ROUTES } from '../lib/paths'
import { Container, Heading, Section } from '../ui/primitives'

export function Protocol() {
  return (
    <Section id="protocol">
      <Container>
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading title="Just the two of them." />
            <p className="measure mt-5 text-[1.125rem]">
              Your phone talks straight to your Mac over your own Wi-Fi. There is no DroidDock
              server in between and no account to make. The link is encrypted, files and mirror
              video included. Turn on Bluetooth fallback and notifications, calls and messages
              keep coming when Wi-Fi drops.
            </p>
            <p className="measure mt-4">
              Pair by scanning the QR code: if you type the address and token by hand instead, that
              first connection isn't encrypted. Both apps contact GitHub to check for
              updates.{' '}
              <a href={ROUTES.privacy} className="font-semibold text-brand-ink underline underline-offset-4">
                Everything it connects to
              </a>
            </p>
          </div>
          <dl className="self-center">
            {NOT_NEEDED.map((n, i) => (
              <div key={n.term} data-reveal="" style={{ '--i': i } as CSSProperties} className="grid gap-x-6 border-b border-line py-4 last:border-b-0 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold text-fg">{n.term}</dt>
                <dd>{n.instead}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  )
}
