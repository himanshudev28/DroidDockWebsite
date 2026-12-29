import { FEATURE_GROUPS } from '../lib/content'
import { Container, Heading, Section } from '../ui/primitives'

export function FeatureIndex() {
  return (
    <Section id="capabilities" className="bg-panel">
      <Container>
        <Heading title="Everything it does" lede="All of this is in the version you download today." />
        <div className="mt-[clamp(2rem,4vw,3rem)] border-b-2 border-line">
          {FEATURE_GROUPS.map((group, i) => (
            <details data-reveal="" key={group.id} open={i === 0} className="group border-t-2 border-line">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="display text-[clamp(1.75rem,3.4vw,2.5rem)] group-hover:text-brand-ink">{group.title}</h3>
                <span className="hidden sm:block">{group.note}</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="ml-auto shrink-0 text-brand-ink" aria-hidden="true">
                  <path d="M4 12h16" />
                  <path d="M12 4v16" className="group-open:hidden" />
                </svg>
              </summary>
              <dl className="grid gap-x-12 gap-y-7 pt-2 pb-10 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="font-semibold text-fg">{item.name}</dt>
                    <dd className="mt-1 text-[1rem]">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
