import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { REDUCED } from '../lib/motion'
import { Container, Heading, Section } from '../ui/primitives'

type Clip = { id: number; text: string }

const SEED: Clip[] = [
  { id: 0, text: 'https://developer.android.com/' },
  { id: -1, text: 'Meet at 6pm at Lumen, table for four' },
]

/** A working demo: type on the phone pane and it lands on the Mac pane,
 *  with the app's own Auto and Manual modes. */
export function Clipboard() {
  const [mode, setMode] = useState<'auto' | 'manual'>('auto')
  const [draft, setDraft] = useState('')
  const [clips, setClips] = useState<Clip[]>(SEED)
  const seq = useRef(1)
  const demo = useRef<HTMLDivElement>(null)
  const typing = useRef(0)
  const [live, setLive] = useState(false)

  const send = (text: string) => {
    const value = text.trim()
    if (!value) return
    setDraft('')
    setClips((c) => [{ id: seq.current++, text: value }, ...c].slice(0, 4))
  }

  const seen = useRef(false)
  const stop = () => {
    window.clearInterval(typing.current)
    typing.current = 0
  }

  // Types one line by itself the first time it is seen, unless the visitor
  // gets there first.
  useEffect(() => {
    const el = demo.current
    if (!el || window.matchMedia(REDUCED).matches) return
    const line = 'Landing at 7, see you there'
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (seen.current) return
      let n = 0
      typing.current = window.setInterval(() => {
        setDraft(line.slice(0, ++n))
        if (n >= line.length) stop()
      }, 55)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => {
      io.disconnect()
      stop()
    }
  }, [])

  // The visitor's own text never mixes with the demo's half-typed line, and
  // screen readers only hear about clips the visitor sent.
  const takeOver = () => {
    if (typing.current) {
      stop()
      setDraft('')
    }
    seen.current = true
    setLive(true)
  }

  // Auto sends shortly after typing stops, standing in for "on copy".
  useEffect(() => {
    if (mode !== 'auto' || !draft.trim()) return
    const t = window.setTimeout(() => send(draft), 900)
    return () => window.clearTimeout(t)
  }, [draft, mode])

  return (
    <Section id="clipboard" className="bg-panel">
      <Container>
        <div className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <Heading title="Copy there. Paste here." />
            <p className="measure mt-5 text-[1.125rem]">
              Text and images you copy on the Mac are ready on the phone. Text you copy on the phone
              crosses on its own in Auto, or when you press send in Manual.
            </p>
            <p className="measure mt-4">
              Clipboard history stays in memory and is never written to disk, so your passwords and
              codes don't end up in a file.
            </p>
          </div>

          <div ref={demo} onPointerDown={takeOver} onFocus={takeOver} className="field min-w-0 rounded-[clamp(18px,2.4vw,32px)] p-[clamp(1.25rem,3vw,2.5rem)] lg:col-span-7">
            <div className="rounded-2xl bg-panel p-5 shadow-[0_30px_60px_-30px_rgb(20_14_90/0.6)] sm:mr-[18%] sm:pb-14">
              <p className="font-semibold text-fg">On your Mac</p>
              <ul className="m-0 mt-3 min-h-[13rem] list-none space-y-2 p-0" aria-live={live ? 'polite' : 'off'}>
                <AnimatePresence initial={false}>
                  {clips.map((c) => (
                    <motion.li
                      key={c.id}
                      layout
                      initial={{ opacity: 0, x: 90, y: 190, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                      className="truncate rounded-xl bg-panel-2 px-4 py-2.5 text-[1rem] text-fg"
                    >
                      {c.text}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="relative mt-4 rounded-2xl bg-panel p-5 shadow-[0_30px_60px_-20px_rgb(20_14_90/0.75)] sm:-mt-10 sm:ml-[32%]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label htmlFor="clip-input" className="font-semibold text-fg">On your phone</label>
                <div role="group" aria-label="How the phone sends text" className="flex rounded-full bg-panel-2 p-1">
                  {(['auto', 'manual'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => setMode(m)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-[0.875rem] font-semibold capitalize transition-colors ${mode === m ? 'bg-brand text-on-brand' : 'text-fg-2'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(draft) }}>
                <input
                  id="clip-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type something to copy"
                  maxLength={70}
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded-xl border-2 border-fg-4 bg-ink px-3.5 py-2.5 text-[1rem] text-fg placeholder:text-fg-3"
                />
                {mode === 'manual' && (
                  <button type="submit" disabled={!draft.trim()} className="cursor-pointer rounded-xl bg-brand px-5 font-semibold text-on-brand hover:bg-brand-hi disabled:cursor-not-allowed disabled:opacity-50">
                    Send
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
