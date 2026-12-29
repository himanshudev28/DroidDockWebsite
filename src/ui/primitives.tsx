import type { ReactNode } from 'react'

export function Readout({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`readout ${className}`}>{children}</span>
}

export function Section({ id, children, className = '' }: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`relative py-[clamp(4rem,9vw,8rem)] ${className}`}>
      {children}
    </section>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[80rem] px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Heading({ title, lede, className = '' }: {
  title: ReactNode
  lede?: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <h2 className="display text-[clamp(2.25rem,5vw,4rem)]">{title}</h2>
      {lede && <p className="measure mt-5 text-[1.125rem] text-fg-2">{lede}</p>}
    </div>
  )
}

/** Two weights. Both invert by themselves inside `.on-field`. */
export function Button({ href, children, variant = 'solid', icon, className = '' }: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline'
  icon?: ReactNode
  className?: string
}) {
  const skin =
    variant === 'solid'
      ? 'bg-brand text-on-brand hover:bg-brand-hi'
      : 'border-2 border-line-2 text-fg hover:border-brand-ink'
  return (
    <a
      href={href}
      className={`inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${skin} ${className}`}
    >
      {icon}
      {children}
    </a>
  )
}
