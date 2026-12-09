import { useEffect, useRef } from 'react'

export interface WheelItem { period: string; company: string }

// Time wheel for the Journey page: a light-blue half circle fixed to the left edge.
// Scrolling turns it; the role whose row sits at the reading line comes to rest at 3 o'clock.
// The scroll position is written straight to CSS variables (no re-render), like the Work card circle.
// The labels are buttons: each one scrolls its role's title to the middle of the screen.
export default function JourneyWheel({ items, label }: { items: WheelItem[]; label: string }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = Array.from(el.querySelectorAll<HTMLElement>('.jw-item'))
    // each role is tracked by its title line (the first visible line of its row)
    const rows = () => Array.from(document.querySelectorAll<HTMLElement>('[data-role-row] h3'))
    const refY = () => window.innerHeight * 0.5 // the wheel's 3 o'clock sits on the viewport's middle
    let raf = 0

    const update = () => {
      raf = 0
      const list = rows()
      if (list.length < 2) return
      const vh = window.innerHeight
      const ref = refY()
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
        n.style.opacity = String(Math.max(0, 1 - d * 0.4))
        // perspective: the selected role keeps full size, neighbours shrink with distance
        n.style.setProperty('--s', Math.max(0.5, 1 - d * 0.26).toFixed(3))
        n.classList.toggle('active', d < 0.5)
        const btn = n.querySelector<HTMLElement>('.jw-label')
        if (btn) {
          // faded-out labels leave the tab order and cannot be clicked
          btn.style.visibility = d >= 2.5 ? 'hidden' : 'visible'
          if (d < 0.5) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current')
        }
      })
      const last = list[list.length - 1].getBoundingClientRect()
      // the labels are there from the start (a preview of the dates and places to come); the ring and dots arrive as the page heading leaves
      const h = document.querySelector<HTMLElement>('.journey-head h1')
      const vTop = h ? 1 - Math.min(1, Math.max(0, (h.getBoundingClientRect().bottom - 80) / 240)) : 1
      const vEnd = Math.min(1, Math.max(0, (last.bottom - vh * 0.15) / (vh * 0.15)))
      el.style.setProperty('--jw-v', vTop.toFixed(3))
      el.style.setProperty('--jw-e', vEnd.toFixed(3))
      el.style.visibility = vEnd <= 0 ? 'hidden' : 'visible'
      // the wheel lives only between the page heading and the footer: clip it top and bottom
      const head = document.querySelector<HTMLElement>('.journey-head')
      const foot = document.querySelector<HTMLElement>('.journey-page > :last-child')
      const wr = el.getBoundingClientRect()
      const ct = head ? Math.min(wr.height, Math.max(0, head.getBoundingClientRect().bottom - wr.top)) : 0
      const cb = foot ? Math.min(wr.height, Math.max(0, wr.bottom - foot.getBoundingClientRect().top)) : 0
      el.style.setProperty('--jw-ct', ct.toFixed(1) + 'px')
      el.style.setProperty('--jw-cb', cb.toFixed(1) + 'px')
      // the line: an arc around the circle's centre (left edge, middle), cut 1px inside the clip so its round caps show
      const arc = el.querySelector<SVGPathElement>('.jw-arc path')
      if (arc) {
        const R = wr.width, rc = R - 19, half = 11
        const y1 = ct + half + 1, y2 = wr.height - cb - half - 1
        const x = (y: number) => Math.sqrt(Math.max(0, rc * rc - (y - R) * (y - R)))
        const clampY = (y: number) => Math.min(R + rc, Math.max(R - rc, y))
        if (y2 - y1 < 1) arc.setAttribute('d', '')
        else {
          const a = clampY(y1), b = clampY(y2)
          arc.setAttribute('d', `M ${x(a).toFixed(1)} ${a.toFixed(1)} A ${rc} ${rc} 0 0 1 ${x(b).toFixed(1)} ${b.toFixed(1)}`)
        }
      }
    }
    // give the first and last title room to reach the middle of the screen, so the dot is on line at both ends
    const layout = () => {
      const tl = document.querySelector<HTMLElement>('.journey-timeline')
      if (!tl) return
      tl.style.removeProperty('--tl-pt'); tl.style.removeProperty('--tl-pb')
      if (!window.matchMedia('(min-width: 1100px)').matches) return
      const list = rows()
      if (!list.length) return
      const mid = (e: HTMLElement) => { const b = e.getBoundingClientRect(); return b.top + window.scrollY + b.height / 2 }
      const vh = window.innerHeight
      const pt = 40 + Math.max(0, vh * 0.5 - mid(list[0]))
      const below = document.documentElement.scrollHeight - mid(list[list.length - 1])
      const pb = 140 + Math.max(0, vh * 0.5 - below)
      tl.style.setProperty('--tl-pt', pt + 'px'); tl.style.setProperty('--tl-pb', pb + 'px')
      onScroll()
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    layout()
    document.fonts?.ready.then(layout)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', layout)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', layout); if (raf) cancelAnimationFrame(raf) }
  }, [items])

  const goTo = (i: number) => {
    const h = document.querySelectorAll<HTMLElement>('[data-role-row] h3')[i]
    if (!h) return
    const b = h.getBoundingClientRect()
    const y = b.top + window.scrollY + b.height / 2 - window.innerHeight * 0.5
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <nav ref={root} className="jw" aria-label={label}>
      <svg className="jw-arc" aria-hidden="true"><path /></svg>
      {items.map((it, i) => (
        <div key={i} className="jw-item" style={{ ['--i' as string]: i }}>
          <span className="jw-dot" aria-hidden="true" />
          <button type="button" className="jw-label" onClick={() => goTo(i)}>
            <span className="jw-period">{it.period}</span>
            <span className="jw-company">{it.company}</span>
          </button>
        </div>
      ))}
    </nav>
  )
}
