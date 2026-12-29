import type { ReactNode } from 'react'
import { Container } from '../ui/primitives'

/** The masthead every non-home page shares. */
export function PageIntro({ title, lede, meta }: { title: string; lede: ReactNode; meta?: ReactNode }) {
  return (
    <div className="field" data-ground="field">
      <Container className="on-field pt-32 pb-[clamp(3rem,6vw,5rem)]">
        <h1 className="display max-w-[18ch] text-[clamp(2.5rem,5.6vw,4.5rem)]">{title}</h1>
        <p className="measure mt-5 text-[1.125rem]">{lede}</p>
        {meta && <div className="mt-5">{meta}</div>}
      </Container>
    </div>
  )
}
