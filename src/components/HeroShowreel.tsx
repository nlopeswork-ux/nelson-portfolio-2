import { useEffect, useLayoutEffect, useRef } from 'react'
import showreelMp4 from '../imports/hero-showreel.mp4'
import showreelWebm from '../imports/hero-showreel.webm'
import showreelPoster from '../imports/hero-showreel-poster.jpg'

// Muted looping showreel (autoplay needs muted). Plays only while on screen,
// and stays on the poster frame when the visitor prefers reduced motion.
// The poster is the video's first frame, so the switch from poster to playback has no jump;
// preload="auto" because it sits in the hero, above the fold.
// `reveal` adds the hero entrance ("the dot opens the work") and the recede on scroll.
const REVEAL_START_MS = 300 // matches the delay of the clip circle in index.css

export default function HeroShowreel({ label, reveal = false }: { label: string; reveal?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { el.pause(); return }
    // Playback starts together with the reveal, not behind the closed circle.
    let revealed = !reveal
    let inView = false
    // Safari refuses play() while the video is not visible, and during the reveal the clip
    // circle is still closed: retry every 250 ms (up to ~5 s) until the circle has opened.
    let tries = 0
    let retryTimer = 0
    const sync = () => {
      clearTimeout(retryTimer)
      if (revealed && inView) {
        if (el.paused) el.play().then(() => { tries = 0 }, () => { if (tries++ < 20) retryTimer = window.setTimeout(sync, 250) })
      } else if (!el.paused) el.pause()
    }
    // A refused or interrupted play() (Safari energy saver, a page restored from the back/forward
    // cache, a background tab) used to leave the poster up for good: try again when the video can
    // play, when the page is shown again, and on the first interaction.
    el.muted = true; el.defaultMuted = true; el.setAttribute('muted', '')
    const retry = () => { if (!document.hidden) sync() }
    const media = ['loadeddata', 'canplay'] as const
    const page = ['pointerdown', 'keydown', 'touchstart'] as const
    media.forEach(t => el.addEventListener(t, retry))
    page.forEach(t => window.addEventListener(t, retry, { passive: true }))
    window.addEventListener('pageshow', retry)
    document.addEventListener('visibilitychange', retry)
    const unlisten = () => {
      media.forEach(t => el.removeEventListener(t, retry))
      page.forEach(t => window.removeEventListener(t, retry))
      window.removeEventListener('pageshow', retry)
      document.removeEventListener('visibilitychange', retry)
    }
    const timer = revealed ? 0 : window.setTimeout(() => { revealed = true; sync() }, REVEAL_START_MS)
    if (typeof IntersectionObserver === 'undefined') { inView = true; sync(); return () => { clearTimeout(timer); unlisten() } }
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() }, { threshold: 0.2 })
    // Observe the slot, not the video: the closed clip circle would report the video as off screen.
    io.observe(rootRef.current ?? el)
    return () => { clearTimeout(timer); clearTimeout(retryTimer); io.disconnect(); unlisten() }
  }, [reveal])

  // The ring has to end on the edge of the clip circle: circle(72%) is measured against the
  // slot's diagonal over √2, so the diameter follows the slot's size.
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!reveal || !root || typeof ResizeObserver === 'undefined') return
    const measure = () => root.style.setProperty('--reveal-d', `${(2 * 0.72 * Math.hypot(root.offsetWidth, root.offsetHeight)) / Math.SQRT2}px`)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [reveal])

  // The work recedes as the page leaves it: 0 to 60% of the viewport height, wide screens only.
  useEffect(() => {
    const root = rootRef.current
    if (!reveal || !root || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const wide = window.matchMedia('(min-width: 821px)')
    let frame = 0
    const apply = () => {
      frame = 0
      const p = wide.matches ? Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6))) : 0
      root.style.transform = p ? `scale(${1 - 0.1 * p})` : ''
      root.style.opacity = p ? String(1 - 0.35 * p) : ''
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(apply) }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reveal])

  return (
    <div ref={rootRef} className={reveal ? 'showreel showreel--reveal' : 'showreel'}>
      <div className="showreel-clip">
        <video ref={ref} aria-label={label} poster={showreelPoster} muted loop playsInline preload="auto" disablePictureInPicture>
          <source src={showreelWebm} type="video/webm" />
          <source src={showreelMp4} type="video/mp4" />
        </video>
      </div>
      {reveal && (
        <span className="showreel-fx" aria-hidden="true">
          <span className="showreel-ring" />
          <span className="showreel-seed" />
        </span>
      )}
    </div>
  )
}
