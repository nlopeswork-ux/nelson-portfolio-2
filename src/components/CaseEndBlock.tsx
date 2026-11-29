import { Link } from 'react-router-dom'
import ChevronRight from './ChevronRight'
import { useLanguage } from '../i18n/LanguageContext'
import { useEffect, useMemo, useRef } from 'react'
import { randomCases } from './relatedCases'

const copy = {
  en: {
    ctaTitle: "Facing a hard decision? Let's design it together.",
    ctaSub: 'Based in Lisbon, working with teams anywhere.',
    ctaButton: 'Get in touch',
    workTitle: "While you're here",
    workSub: 'Two case studies worth a look.',
    allWork: 'See all case studies',
  },
  pt: {
    ctaTitle: 'Há uma decisão difícil pela frente? Vamos desenhá-la em conjunto.',
    ctaSub: 'Baseado em Lisboa, a trabalhar com equipas de qualquer parte do mundo.',
    ctaButton: 'Contactar',
    workTitle: 'Já agora',
    workSub: 'Dois casos de estudo que vale a pena ver.',
    allWork: 'Ver todos os projetos',
  },
}

/**
 * Closing block for case studies and the Contact page: same treatment as the homepage Work card
 * (tinted surface, orange circle peeking from the bottom edge), laid out horizontally with two `.related-card`s,
 * the same cards used in the sidebar of the ERA and EDP case pages.
 * `withCta` = the page's single primary action (case studies). The Contact page already has its own primary.
 */
export default function CaseEndBlock({ slug = '', withCta = true }: { slug?: string; withCta?: boolean }) {
  const { lang } = useLanguage()
  const t = copy[lang]
  // random but stable for this page view; not the pair shown in the previous closing block
  const cases = useMemo(() => randomCases(slug, 2), [slug])
  const block = useRef<HTMLElement>(null)

  // The sun rises from the bottom edge once the block's bottom edge appears on screen (same as the homepage Work card).
  useEffect(() => {
    const el = block.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh - el.getBoundingClientRect().bottom) / (vh * 0.4)))
      el.style.setProperty('--orb-p', p.toFixed(3))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="ceb" ref={block}>
      <span className="ceb-circle" aria-hidden="true" />
      <div className="ceb-copy">
        <h2 className="ceb-title">{withCta ? t.ctaTitle : t.workTitle}</h2>
        <p className="ceb-sub">{withCta ? t.ctaSub : t.workSub}</p>
        <div className="ceb-actions">
          {withCta && <Link to="/contact" className="primary-btn">{t.ctaButton}</Link>}
          <Link to="/work" className="hs-cta" style={{ marginTop: 0, paddingTop: 0 }}>{t.allWork}<ChevronRight size={15} /></Link>
        </div>
      </div>
      <ul className="related-list ceb-cases">
        {cases.map(c => (
          <li key={c.slug}>
            <Link to={`/work/${c.slug}`} className="related-card">
              <img src={c.image} alt="" className="related-thumb" />
              <span className="related-title">{c.title}</span>
              <ChevronRight size={14} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
