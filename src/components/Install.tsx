import { useState, type CSSProperties } from 'react'
import { INSTALL_STEPS, RELEASE } from '../lib/content'
import { AndroidIcon, AppleIcon } from '../ui/icons'
import { Button, Container, Heading, Section } from '../ui/primitives'

export function Install() {
  return (
    <Section id="install">
      <Container>
        <Heading title="Set up in three steps" />
        <ol className="m-0 mt-[clamp(2rem,4vw,3.5rem)] grid list-none gap-x-12 gap-y-12 p-0 lg:grid-cols-3">
          {INSTALL_STEPS.map((step, i) => (
            <li key={step.title} data-reveal="" style={{ '--i': i } as CSSProperties} className="flex min-w-0 flex-col items-start">
              <span className="display text-[3rem] !text-brand-ink" aria-hidden="true">{i + 1}</span>
              <h3 className="display mt-2 text-[1.625rem]">{step.title}</h3>
              <p className="mt-3">{step.body}</p>
              <p className="mt-3 text-[1rem] text-fg-3">{step.aside}</p>
              {step.code && <CodeLine code={step.code} />}
              {i === 0 && <Button href={RELEASE.dmg} className="mt-6" icon={<AppleIcon size={18} />}>Download for Mac</Button>}
              {i === 1 && <Button href={RELEASE.apk} variant="outline" className="mt-6" icon={<AndroidIcon size={18} />}>Get the Android app</Button>}
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}

function CodeLine({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked: the text is still selectable */
    }
  }
  return (
    <div className="mt-4 flex w-full items-stretch overflow-hidden rounded-xl border border-line-2 bg-panel">
      <code tabIndex={0} aria-label="Terminal command" className="min-w-0 flex-1 overflow-x-auto px-3.5 py-3 font-mono text-[0.75rem] whitespace-pre text-fg-2">{code}</code>
      <button type="button" onClick={copy} className="shrink-0 cursor-pointer border-l border-line-2 px-4 text-[0.875rem] font-semibold text-brand-ink">
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}
