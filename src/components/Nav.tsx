import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { RELEASE } from '../lib/content'
import { ROUTES, home, url } from '../lib/paths'
import { CloseIcon, DownloadIcon, GithubIcon, MenuIcon } from '../ui/icons'
import { LiquidLens } from '../ui/LiquidLens'
import { LogoMark } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'

/* Absolute hrefs so every link works from /docs/, /privacy/ and /terms/. */
const LINKS = [
  { href: home('app'), label: 'Features', id: 'app' },
  { href: home('protocol'), label: 'How it connects', id: 'protocol' },
  { href: home('install'), label: 'Set up', id: 'install' },
  { href: ROUTES.docs, label: 'Docs', id: null },
]

/** What the bar is floating over, and which section is being read. */
function useGround() {
  const [onField, setOnField] = useState(true)
  const [section, setSection] = useState<string | null>(null)
  useEffect(() => {
    let frame = 0
    const read = () => {
      let field = false
      for (const el of document.querySelectorAll<HTMLElement>('[data-ground]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= 40 && r.bottom > 40) field = el.dataset.ground === 'field'
      }
      setOnField(field)
      const mid = window.innerHeight * 0.4
      const now = LINKS.find((l) => {
        const r = l.id ? document.getElementById(l.id)?.getBoundingClientRect() : null
        return r && r.top <= mid && r.bottom > mid
      })
      setSection(now?.id ?? null)
    }
    const queue = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  return { onField, section }
}

export function Nav() {
  const bar = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [lens, setLens] = useState<{ width: number; height: number } | null>(null)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const { onField, section } = useGround()
  const lit = hover ?? LINKS.find((l) => l.id && l.id === section)?.label ?? null

  useEffect(() => {
    const el = bar.current
    if (!el || !('userAgentData' in navigator)) return
    const ro = new ResizeObserver(() => setLens({ width: el.offsetWidth, height: el.offsetHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      menuButton.current?.focus()
    }
    const onFocus = (e: FocusEvent) => {
      if (!header.current?.contains(e.target as Node)) close()
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:font-semibold"
        style={{ color: 'var(--color-on-brand)' }}
      >
        Skip to content
      </a>
      {lens && <LiquidLens {...lens} />}

      <header ref={header} className="fixed inset-x-0 top-3 px-3 sm:px-6" style={{ zIndex: 'var(--z-nav)' }}>
        <div
          ref={bar}
          className={`glass mx-auto flex h-15 max-w-[77rem] items-center gap-3 rounded-full pr-2 pl-4 ${onField ? 'on-field' : ''} ${lens ? 'glass-lens' : ''}`}
        >
          <a href={ROUTES.home} className="flex items-center gap-2.5 rounded-full py-2 pr-2">
            {onField ? <LogoMark size={32} /> : <img src={url('/droiddock-icon.png')} alt="" width={32} height={32} />}
            <span className="display text-[1.375rem]">DroidDock</span>
          </a>

          <nav className="ml-auto hidden items-center lg:flex" aria-label="Main" onPointerLeave={() => setHover(null)}>
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onPointerEnter={() => setHover(l.label)}
                aria-current={l.id && l.id === section ? 'location' : undefined}
                className="relative rounded-full px-4 py-2 text-[1rem] font-medium text-fg"
              >
                {lit === l.label && (
                  <motion.span
                    layoutId="nav-drop"
                    className="glass-drop absolute inset-0 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <ThemeToggle className="hidden sm:flex" />
            <a
              href={RELEASE.repo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Source on GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-fg transition-transform duration-200 hover:scale-110 sm:flex"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={RELEASE.dmg}
              className="hidden h-11 items-center gap-2 rounded-full bg-brand px-5 font-semibold text-on-brand transition-[background-color,transform] duration-200 hover:bg-brand-hi active:scale-[0.97] sm:flex"
            >
              <DownloadIcon size={16} />
              Download
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-fg lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[77rem] origin-top overflow-y-auto rounded-[28px] border border-line bg-panel p-3 shadow-[0_30px_60px_-20px_rgb(20_14_90/0.5)] lg:hidden"
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6, transition: { duration: 0.14 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            >
              <nav className="flex flex-col" aria-label="Main">
                {LINKS.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display rounded-2xl px-4 py-3 text-[1.5rem] active:bg-panel-2">
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-2 flex items-center justify-between px-4 py-2">
                <span className="font-semibold text-fg">Theme</span>
                <ThemeToggle />
              </div>
              <div className="mt-2 grid gap-2">
                <a href={RELEASE.dmg} className="flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3.5 font-semibold text-on-brand">
                  <DownloadIcon /> Download for Mac
                </a>
                <a href={RELEASE.apk} className="flex items-center justify-center gap-2 rounded-full border-2 border-line-2 px-4 py-3 font-semibold text-fg">
                  Get the Android app
                </a>
                <a href={RELEASE.repo} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-2 py-3 font-medium text-fg">
                  <GithubIcon /> Source on GitHub
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
