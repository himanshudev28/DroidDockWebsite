import { useState, type ReactNode } from 'react'

export function Step({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="not-prose mb-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
      <span className="readout mt-1 text-brand-ink tabular-nums" aria-hidden="true">
        {n}
      </span>
      <p className="m-0 max-w-[62ch] text-fg-2">{children}</p>
    </div>
  )
}

export function Note({
  children,
  tone = 'info',
}: {
  children: ReactNode
  tone?: 'info' | 'warn'
}) {
  const warn = tone === 'warn'
  return (
    <aside
      className={`not-prose my-6 max-w-[70ch] rounded-lg border p-4 text-[0.9375rem] leading-relaxed ${
        warn ? 'border-brand/35 bg-brand/8' : 'border-line-2 bg-panel/60'
      }`}
    >
      <p className="readout mb-2 text-[0.8125rem] text-brand-ink">
        {warn ? 'Known gotcha' : 'Note'}
      </p>
      <div className="max-w-[62ch] text-fg-2 [&_strong]:font-semibold [&_strong]:text-fg">
        {children}
      </div>
    </aside>
  )
}

export function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* blocked clipboard — the text is still selectable */
    }
  }
  return (
    <div className="not-prose my-5 min-w-0 overflow-hidden rounded-xl border border-line-2 bg-panel-2">
      <div className="flex items-center justify-between border-b border-line/70 px-3 py-1.5">
        <span className="readout text-[0.8125rem] text-fg-4">shell</span>
        <button
          type="button"
          onClick={copy}
          className="rounded px-2 py-1 text-[0.6875rem] font-semibold text-fg-3 transition-colors duration-200 hover:text-brand-ink"
        >
          {copied ? 'copied' : 'copy'}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto px-3 py-3">
        <code className="font-mono text-[0.75rem] leading-relaxed text-fg-2">{children}</code>
      </pre>
    </div>
  )
}

/** A plain comparison table. The first column names the row. */
export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="not-prose my-6 min-w-0 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
      <table className={`w-full border-collapse text-left ${head.length > 2 ? 'min-w-[46rem]' : ''}`}>
        <thead>
          <tr className="border-b border-line-2 align-bottom">
            {head.map((h, i) => (
              <th key={i} scope="col" className="py-2 pr-5 text-[0.9375rem] font-semibold text-fg">
                {h || <span className="sr-only">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, ...cells]) => (
            <tr key={k} className="border-b border-line/60 align-top">
              <th scope="row" className="py-3 pr-5 text-[0.9375rem] font-semibold text-fg">{k}</th>
              {cells.map((c, i) => (
                <td key={i} className="py-3 pr-5 text-[0.9375rem] text-fg-2">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const PERMISSIONS = [
  ['Notification access', 'Mirrors phone notifications to the Mac, with inline reply'],
  ['SMS · Contacts · Calls', 'Messages, the contact list, and caller ID on incoming calls'],
  ['All-files access', 'The file browser and two-way transfer'],
  ['Accessibility service', 'Automatic phone → Mac clipboard, and every Mac-side tap, swipe and nav press'],
  ['Display over other apps', 'Auto Mirror — opens the capture prompt directly, with no notification to tap'],
  ['Camera · Microphone', 'Scanning the pairing QR, the phone camera feed, and phone audio on the Mac'],
  ['Battery — Unrestricted', 'Keeps the link alive while the screen is off'],
]

export function PermissionTable() {
  return (
    <div className="not-prose my-6 min-w-0 overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line-2">
            <th scope="col" className="readout py-2 pr-6 text-[0.8125rem] font-medium text-fg-4">
              Permission
            </th>
            <th scope="col" className="readout py-2 text-[0.8125rem] font-medium text-fg-4">
              What it buys
            </th>
          </tr>
        </thead>
        <tbody>
          {PERMISSIONS.map(([k, v]) => (
            <tr key={k} className="border-b border-line/60 align-top">
              <th scope="row" className="py-3 pr-6 text-[0.875rem] font-semibold text-fg">
                {k}
              </th>
              <td className="py-3 text-[0.875rem] text-fg-3">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
