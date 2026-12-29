import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useMedia } from '../lib/motion'
import { MacShot } from '../ui/Shot'
import { Container, Heading } from '../ui/primitives'

const VIEWS = [
  {
    id: 'call', tab: 'Call', file: 'mac-calls',
    caption: 'Dial, answer, decline and hang up from the Mac, with caller ID, mute and speaker.',
    alt: 'Calls in DroidDock for Mac, with a dial pad and the phone’s contacts',
  },
  {
    id: 'text', tab: 'Text', file: 'mac-messages',
    caption: 'Your texts in a proper two-pane chat, with search and live sync. Notifications from other apps can be answered inline too.',
    alt: 'Messages in DroidDock for Mac, listing SMS conversations next to the connected phone',
  },
  {
    id: 'files', tab: 'Drag files', file: 'mac-files',
    caption: 'Browse the phone’s storage like a Finder window. Drag files in or out, and open photos full size.',
    alt: 'An Android phone’s storage in a Finder-style list in DroidDock for Mac',
  },
  {
    id: 'mirror', tab: 'Mirror', file: 'mac-mirror',
    caption: 'Put the phone’s screen in a Mac window over Wi-Fi, then click, scroll and type in it. No ADB needed; the ADB modes are optional extras.',
    alt: 'The Mirror page in DroidDock for Mac, with Wi-Fi mirror and optional ADB modes',
  },
  {
    id: 'music', tab: 'Play music', file: 'mac-music',
    caption: 'See what is playing on the phone and control it, volume included.',
    alt: 'Now Playing in DroidDock for Mac, controlling a song on the phone',
  },
] as const

// Same condition as .pin-track in index.css.
const PINNED = '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)'

export function Showcase() {
  const track = useRef<HTMLElement>(null)
  const pinned = useMedia(PINNED)
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const view = VIEWS[active]

  // While pinned, the scroll position is the only source of truth.
  useEffect(() => {
    if (!pinned) return
    const read = () => {
      const r = track.current?.getBoundingClientRect()
      if (!r) return
      const p = -r.top / (r.height - window.innerHeight)
      setActive(Math.min(VIEWS.length - 1, Math.max(0, Math.floor(p * VIEWS.length))))
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [pinned])

  const show = (i: number) => {
    const el = track.current
    if (!pinned || !el) return setActive(i)
    const run = el.offsetHeight - window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (run * (i + 0.5)) / VIEWS.length })
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = VIEWS.length - 1
    // From the focused tab: while pinned, `active` trails the smooth scroll.
    const from = tabs.current.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (from === last ? 0 : from + 1)
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (from <= 0 ? last : from - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    show(next)
    tabs.current[next]?.focus({ preventScroll: true })
  }

  return (
    <section id="app" ref={track} className="pin-track relative max-lg:py-[clamp(4rem,9vw,8rem)]">
      <div className="pin-stage">
      <Container>
        <Heading title="Leave the phone where it is." />
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid items-center gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="What DroidDock does on the Mac"
              onKeyDown={onKeyDown}
              className="flex flex-wrap gap-x-5 gap-y-1 lg:flex-col lg:gap-2"
            >
              {VIEWS.map((v, i) => (
                <button
                  key={v.id}
                  ref={(el) => { tabs.current[i] = el }}
                  type="button"
                  role="tab"
                  id={`view-tab-${v.id}`}
                  aria-selected={i === active}
                  aria-controls="view-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => show(i)}
                  className={`display cursor-pointer py-1 text-left text-[clamp(1.5rem,3.4vw,2.75rem)] origin-left transition-[color,transform] duration-300 ${
                    i === active ? '!text-brand-ink lg:scale-110' : '!text-fg-4 hover:!text-fg'
                  }`}
                >
                  {v.tab}
                </button>
              ))}
            </div>
          </div>

          <div role="tabpanel" id="view-panel" aria-labelledby={`view-tab-${view.id}`} tabIndex={0} className="pin-shot min-w-0 lg:col-span-8">
            <div className="field rounded-[clamp(14px,2.4vw,32px)] p-[clamp(0.75rem,3vw,2.5rem)]">
              <div className="pane relative overflow-hidden rounded-[clamp(8px,1.4vw,18px)] p-[clamp(3px,0.5vw,7px)]">
                {VIEWS.map((v, i) => (
                  <div
                    key={v.id}
                    aria-hidden={i !== active}
                    className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${i === 0 ? '' : 'absolute inset-0 p-[inherit]'} ${i === active ? 'opacity-100' : i < active ? '-translate-y-8 opacity-0' : 'translate-y-8 opacity-0'}`}
                  >
                    <MacShot file={v.file} alt={v.alt} sizes="(min-width: 1024px) 740px, 88vw" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 min-h-[5rem]">
              {VIEWS.map((v, i) => (
                <p key={v.id} hidden={i !== active} className="measure">{v.caption}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
      </div>
    </section>
  )
}
