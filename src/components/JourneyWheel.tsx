import { useEffect, useRef } from 'react'

export interface WheelItem { period: string; company: string }

// Time wheel for the Journey page: a light-blue half circle fixed to the left edge.
// Scrolling turns it; the role whose row sits at the reading line comes to rest at 3 o'clock.
// The scroll position is written straight to CSS variables (no re-render), like the Work card circle.
// It repeats what the timeline rows already say, so it is hidden from assistive tech.
export default function JourneyWheel({ items }: { items: WheelItem[] }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = Array.from(el.querySelectorAll<HTMLElement>('.jw-item'))
    const rows = () => Array.from(document.querySelectorAll<HTMLElement>('[data-role-row]'))
    let raf = 0

    const update = () => {
      raf = 0
      const list = rows()
      if (list.length < 2) return
      const vh = window.innerHeight
      const ref = vh * 0.42
      const centres = list.map(r => { const b = r.getBoundingClientRect(); return b.top + b.height / 2 })
      let f = 0
      if (ref >= centres[centres.length - 1]) f = list.length - 1
      else if (ref > centres[0]) {
        const i = centres.findIndex((c, k) => ref >= c && ref < centres[k + 1])
        f = i + (ref - centres[i]) / (centres[i + 1] - centres[i])
      }
      if (reduce) f = Math.round(f)
      el.style.setProperty('--f', f.toFixed(3))
      nodes.forEach((n, i) => {
        const d = Math.abs(i - f)
        n.style.opacity = String(Math.max(0, 1 - d * 0.55))
        // perspective: the selected role keeps full size, neighbours shrink with distance
        n.style.setProperty('--s', Math.max(0.5, 1 - d * 0.26).toFixed(3))
        n.classList.toggle('active', d < 0.5)
      })
      const first = list[0].getBoundingClientRect()
      const last = list[list.length - 1].getBoundingClientRect()
      el.classList.toggle('shown', first.top < vh * 0.75 && last.bottom > vh * 0.25)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [items])

  return (
    <div ref={root} className="jw" aria-hidden="true">
      <div className="jw-disc">
        <div className="jw-ticks" />
      </div>
      {items.map((it, i) => (
        <div key={i} className="jw-item" style={{ ['--i' as string]: i }}>
          <span className="jw-dot" />
          <div className="jw-label">
            <span className="jw-period">{it.period}</span>
            <span className="jw-company">{it.company}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
