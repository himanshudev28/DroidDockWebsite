import { useEffect, useSyncExternalStore } from 'react'

/** Live media query. The server snapshot is `false`, so prerendered HTML
 *  and the first client render always agree. */
export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const REDUCED = '(prefers-reduced-motion: reduce)'
export const HOVER = '(hover: hover) and (pointer: fine)'

/** Scroll reveals for every `[data-reveal]`. The HTML ships visible; only
 *  what is still below the fold when the page starts gets hidden, so text
 *  is never lost to a crawler or a failed script. */
export function useReveals() {
  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue
          e.target.setAttribute('data-reveal', 'in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    for (const el of document.querySelectorAll('[data-reveal]')) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue
      el.setAttribute('data-reveal', 'wait')
      io.observe(el)
    }
    return () => {
      io.disconnect()
      document.querySelectorAll('[data-reveal="wait"]').forEach((el) => el.setAttribute('data-reveal', ''))
    }
  }, [])
}

/** Feeds `--px` / `--py` to the light that follows the pointer over every
 *  violet field. One listener for the page. */
export function useFieldGlow() {
  useEffect(() => {
    if (!window.matchMedia(HOVER).matches || window.matchMedia(REDUCED).matches) return
    let frame = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        for (const el of document.querySelectorAll<HTMLElement>('.field, .glass')) {
          const r = el.getBoundingClientRect()
          if (r.bottom < 0 || r.top > window.innerHeight) continue
          el.style.setProperty('--px', `${e.clientX - r.left}px`)
          el.style.setProperty('--py', `${e.clientY - r.top}px`)
        }
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])
}
