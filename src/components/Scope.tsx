import type { CSSProperties } from 'react'
import { RELEASE, SCOPE } from '../lib/content'
import { Container, Heading, Section } from '../ui/primitives'

export function Scope() {
  return (
    <Section id="scope" className="bg-panel">
      <Container>
        <Heading title="Good to know first" lede="The limits, before you download rather than after." />
        <dl className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {SCOPE.map((s, i) => (
            <div key={s.title} data-reveal="" style={{ '--i': i % 3 } as CSSProperties}>
              <dt className="text-[1.125rem] font-semibold text-fg">{s.title}</dt>
              <dd className="mt-2">{s.body}</dd>
            </div>
          ))}
        </dl>
        <p className="measure mt-10">
          Found another one?{' '}
          <a href={RELEASE.issues} target="_blank" rel="noreferrer noopener" className="font-semibold text-brand-ink underline underline-offset-4">
            Open an issue
          </a>{' '}
          with your Android and macOS versions.
        </p>
      </Container>
    </Section>
  )
}
