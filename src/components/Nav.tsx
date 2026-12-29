import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { RELEASE } from '../lib/content'
import { ROUTES, home, url } from '../lib/paths'
import { CloseIcon, DownloadIcon, GithubIcon, MenuIcon } from '../ui/icons'
import { ThemeToggle } from '../ui/ThemeToggle'
import { LogoMark } from '../ui/Logo'
import { Readout } from '../ui/primitives'

/* Absolute hrefs so every link works from /docs/, /privacy/ and /terms/. */
const LINKS = [
  { href: home('app'), label: 'Features' },
  { href: home('protocol'), label: 'How it connects' },
  { href: home('install'), label: 'Set up' },
  { href: ROUTES.docs, label: 'Docs' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [lifted, setLifted] = useState(false)
  const [open, setOpen] = useState(false)
  const solid = lifted || open

  useMotionValueEvent(scrollY, 'change', (v) => setLifted(v > 24))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{ color: "var(--color-on-brand)" }}
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 transition-[background-color] duration-200 ${solid ? '' : 'on-field'}`}
        style={{
          zIndex: 'var(--z-nav)',
          background: solid ? 'var(--color-ink)' : 'transparent',
          borderBottom: `1px solid ${solid ? 'var(--color-line)' : 'transparent'}`,
        }}
      >
        <div className="mx-auto flex h-16 w-full max-w-[80rem] items-center gap-3 px-5 sm:px-8">
          <a href={ROUTES.home} className="flex items-center gap-2.5 py-2">
            {solid ? <img src={url('/droiddock-icon.png')} alt="" width={32} height={32} /> : <LogoMark size={32} />}
            <span className="display text-[1.375rem]">DroidDock</span>
          </a>

          <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Main">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[1rem] text-fg-2 transition-colors duration-200 hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-6">
            <ThemeToggle className="hidden sm:flex" />
            <a
              href={RELEASE.repo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Source on GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line-2 text-fg-2 transition-colors duration-200 hover:text-fg sm:flex"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={RELEASE.dmg}
              className="hidden items-center gap-2 rounded-full bg-brand px-4.5 py-2 text-[0.9375rem] font-semibold transition-colors duration-200 hover:bg-brand-hi sm:flex"
              style={{ color: "var(--color-on-brand)" }}
            >
              <DownloadIcon size={15} />
              Download
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-2 text-fg lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-ink lg:hidden"
            style={{ zIndex: 'var(--z-overlay)' }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col px-5 py-4" aria-label="Main">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/70 py-4 text-lg text-fg"
                >
                  {l.label}
                </a>
              ))}

              <div className="mt-6 flex items-center justify-between">
                <Readout className="text-fg-4">Theme</Readout>
                <ThemeToggle />
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={RELEASE.dmg}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3.5 font-semibold"
                  style={{ color: "var(--color-on-brand)" }}
                >
                  <DownloadIcon /> Download for macOS
                </a>
                <a
                  href={RELEASE.apk}
                  className="flex items-center justify-center gap-2 rounded-full border border-line-2 px-4 py-3.5 font-semibold text-fg"
                >
                  Get the Android APK
                </a>
                <a
                  href={RELEASE.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-center gap-2 py-2 text-fg-2"
                >
                  <GithubIcon /> View source on GitHub
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
