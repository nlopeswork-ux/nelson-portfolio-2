import { useEffect, useRef, useState } from 'react'

interface ParsedValue {
  prefix: string
  suffix: string
  target: number
  group: string // thousands separator as written: ',' (EN), '.' (PT) or ''
  decimalSep: string // decimal separator as written: '.' (EN) or ',' (PT)
  decimals: number
}

const NUMBER_PATTERN = /^(\D*)(\d[\d.,]*\d|\d)(.*)$/

// Reads "1,000+", "1.000+", "97.8%" and "97,8%" in the format they were written.
// A comma followed by 1 or 2 digits at the end of the number is a decimal comma (PT).
function parseValue(raw: string): ParsedValue | null {
  const match = raw.match(NUMBER_PATTERN)
  if (!match) return null
  const [, prefix, numStr, suffix] = match
  let group = '', decimalSep = '.', decimals = 0, canonical = numStr
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(numStr)) {
    group = ','
    canonical = numStr.replace(/,/g, '')
  } else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(numStr)) {
    group = '.'
    decimalSep = ','
    canonical = numStr.replace(/\./g, '').replace(',', '.')
  } else if (/^\d+,\d{1,2}$/.test(numStr)) {
    decimalSep = ','
    canonical = numStr.replace(',', '.')
  } else if (!/^\d+(\.\d+)?$/.test(numStr)) {
    return null
  }
  const target = parseFloat(canonical)
  if (Number.isNaN(target)) return null
  if (canonical.includes('.')) decimals = canonical.split('.')[1].length
  return { prefix, suffix, target, group, decimalSep, decimals }
}

function formatNumber(n: number, { group, decimalSep, decimals }: ParsedValue): string {
  const rounded = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString()
  const [intPart, decPart] = rounded.split('.')
  const grouped = group ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, group) : intPart
  return decPart ? `${grouped}${decimalSep}${decPart}` : grouped
}

const DURATION = 700
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Counter({ value }: { value: string }) {
  const parsed = useRef(parseValue(value)).current
  const elRef = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const [display, setDisplay] = useState(() => {
    if (!parsed) return value
    return prefersReducedMotion() ? formatNumber(parsed.target, parsed) : formatNumber(0, parsed)
  })

  useEffect(() => {
    if (!parsed || prefersReducedMotion()) return
    const el = elRef.current
    if (!el) return

    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started.current) return
      started.current = true
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION)
        setDisplay(formatNumber(parsed.target * easeOutCubic(t), parsed))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      obs.disconnect()
    }, { threshold: 0.4 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [parsed])

  if (!parsed) return <span>{value}</span>
  return (
    <span ref={elRef}>
      {parsed.prefix}{display}{parsed.suffix}
    </span>
  )
}
