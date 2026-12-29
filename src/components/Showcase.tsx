import { useRef, useState, type KeyboardEvent } from 'react'
import { MacShot } from '../ui/Shot'
import { Container, Heading, Section } from '../ui/primitives'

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

export function Showcase() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const view = VIEWS[active]

  const onKeyDown = (e: KeyboardEvent) => {
    const last = VIEWS.length - 1
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <Section id="app">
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
                  onClick={() => setActive(i)}
                  className={`display cursor-pointer py-1 text-left text-[clamp(1.5rem,3.4vw,2.75rem)] transition-colors duration-200 ${
                    i === active ? '!text-brand-ink' : '!text-fg-4 hover:!text-fg'
                  }`}
                >
                  {v.tab}
                </button>
              ))}
            </div>
          </div>

          <div role="tabpanel" id="view-panel" aria-labelledby={`view-tab-${view.id}`} tabIndex={0} className="min-w-0 lg:col-span-8">
            <div className="field rounded-[clamp(14px,2.4vw,32px)] p-[clamp(0.75rem,3vw,2.5rem)]">
              <div className="pane relative rounded-[clamp(8px,1.4vw,18px)] p-[clamp(3px,0.5vw,7px)]">
                {VIEWS.map((v, i) => (
                  <div
                    key={v.id}
                    aria-hidden={i !== active}
                    className={`transition-opacity duration-300 ${i === 0 ? '' : 'absolute inset-0 p-[inherit]'} ${i === active ? 'opacity-100' : 'opacity-0'}`}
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
    </Section>
  )
}
