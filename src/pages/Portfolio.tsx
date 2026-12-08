import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ChevronRight from '../components/ChevronRight'
import { useLanguage, type Lang } from '../i18n/LanguageContext'
import intelliforgeImg from '../imports/hero.webp'
import HomeShowcase from '../components/HomeShowcase'
import HeroShowreel from '../components/HeroShowreel'
import TitleStop from '../components/TitleStop'

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible, style: { opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 600ms ease-out, transform 600ms ease-out' } }
}

const copy = {
  en: {
    role: 'Lead UX/UI & Product Designer · Lisbon',
    titleLine1: 'Product systems for',
    titleLine2Pre: '',
    titleLine2Highlight: 'high-stakes',
    titleLine2Post: ' decisions',
    subtitle: 'I design the decision layer of complex enterprise products, so people always know the next step.',
    showreelLabel: 'Showreel of product work: a spiral of projects in banking, licensing, energy, workforce and real estate; a banking app with an AI assistant; a business licensing flow; design-system components; a persona and an affinity map; and skills organised by phase.',
    viewWork: 'See case studies',
    getInTouch: 'Get in touch',
    featuredLabel: 'Featured',
    featuredTitle: 'IntelliForge SR2R',
    featuredDesc: 'A control layer for a 10× bid.',
    seeCaseStudy: 'Read the case study',
    rows: [
      { to: '/work', label: 'Work', cta: 'See case studies', meta: '7 case studies', desc: 'Enterprise systems where the interface is only as good as the decisions underneath it.' },
      { to: '/journey', label: 'Journey', cta: 'See the journey', meta: '11 years, 4 studios', desc: 'From graphic design to leading product strategy, 11 years in.' },
      { to: '/about', label: 'About', cta: 'More about me', meta: 'Philosophy and curiosity', desc: 'How I think, what I believe about design, and what I do away from the screen.' },
    ],
    contactTitleLine1: 'Facing a hard decision?',
    contactTitleLine2: "Let's design it together",
    contactSubtitle: 'Based in Lisbon, working with teams anywhere.',
    emailMe: 'Email me',
  },
  pt: {
    role: 'Lead UX/UI & Product Designer · Lisboa',
    titleLine1: 'Sistemas de produto para decisões',
    titleLine2Pre: '',
    titleLine2Highlight: 'críticas',
    titleLine2Post: '',
    subtitle: 'Desenho a camada de decisão de produtos digitais complexos, para que o passo seguinte seja sempre evidente.',
    showreelLabel: 'Showreel de trabalho de produto: uma espiral de projetos em banca, licenciamento, energia, emprego e imobiliário; uma app bancária com assistente AI; um fluxo de licenciamento de empresas; componentes de um design system; uma persona e um mapa de afinidade; e competências organizadas por fase.',
    viewWork: 'Ver projetos',
    getInTouch: 'Contactar',
    featuredLabel: 'Em destaque',
    featuredTitle: 'IntelliForge SR2R',
    featuredDesc: 'Uma camada de controlo para uma proposta 10×.',
    seeCaseStudy: 'Ver caso de estudo',
    rows: [
      { to: '/work', label: 'Trabalho', cta: 'Ver projetos', meta: '7 casos de estudo', desc: 'Sistemas empresariais em que a interface vale o que valem as decisões que a sustentam.' },
      { to: '/journey', label: 'Percurso', cta: 'Ver o percurso', meta: '11 anos, 4 estúdios', desc: 'Do design gráfico à estratégia de produto, em 11 anos.' },
      { to: '/about', label: 'Sobre', cta: 'Saber mais', meta: 'Filosofia e curiosidade', desc: 'Como penso, em que acredito no design e o que me mantém curioso longe do ecrã.' },
    ],
    contactTitleLine1: 'Há uma decisão difícil pela frente?',
    contactTitleLine2: 'Vamos desenhá-la em conjunto',
    contactSubtitle: 'Baseado em Lisboa, a trabalhar com equipas de qualquer parte do mundo.',
    emailMe: 'Enviar email',
  },
}

export default function Portfolio() {
  const { lang } = useLanguage()
  const t = copy[lang as Lang]
  const contact = useFadeIn()
  // EN and PT build the title differently, so a language switch remounts the highlight and the stop:
  // once the entrance is over they must not play again.
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 1400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: '#FFFFFF', minHeight: '100vh' }}>
      <Nav />

      {/* HERO */}
      <div className="hv1-hero" style={{ position: 'relative', padding: 'clamp(100px,15vw,150px) 20px var(--section-gap)' }}>

        {/* geometric accents */}

        <div className="hv1-hero-grid">
        <div className="hv1-hero-copy">
          <div className="hero-rise" style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', lineHeight: 1.5, textWrap: 'balance', textTransform: 'uppercase', color: '#001A5C', marginBottom: 24 }}>{t.role}</div>
          {/* Each line group rises from its own mask; the orange stop lands last (see "Hero entrance" in index.css) */}
          <h1 className={entered ? 'hero-title hero-title--done' : 'hero-title'} style={{ textWrap: 'balance', fontSize: lang === 'pt' ? 'clamp(30px,3.6vw,50px)' : 'clamp(30px,4vw,51px)', lineHeight: 1.06, color: 'var(--ink-headline)', margin: '0 0 28px' }}>
            <span className="hero-line"><span className="hero-line-in">{t.titleLine1}</span></span>{' '}
            <span className="hero-line"><span className="hero-line-in">
              {t.titleLine2Pre}{t.titleLine2Post
                ? <><span style={{ whiteSpace: 'nowrap' }}><span className="hero-highlight">{t.titleLine2Highlight}</span></span>{' '}<span style={{ whiteSpace: 'nowrap' }}>{t.titleLine2Post.trim()}<TitleStop /></span></>
                : <span style={{ whiteSpace: 'nowrap' }}><span className="hero-highlight">{t.titleLine2Highlight}</span><TitleStop /></span>}
            </span></span>
          </h1>
          <p className="hero-rise" style={{ animationDelay: '260ms', fontSize: 'clamp(16px, 2vw, 20px)', lineHeight: 1.6, fontWeight: 400, color: '#5A5F73', maxWidth: 520, margin: '0 0 36px' }}>
            {t.subtitle}
          </p>
          <div className="hero-rise hv1-hero-actions" style={{ animationDelay: '340ms' }}>
            <Link to="/work" className="primary-btn">
              {t.viewWork}<ChevronRight />
            </Link>
            <Link to="/contact" className="secondary-btn">
              {t.getInTouch}
            </Link>
          </div>
        </div>
        <div className="hv1-hero-media">
          <HeroShowreel reveal label={t.showreelLabel} />
        </div>
        </div>
      </div>

      {/* WORK / JOURNEY / ABOUT showcase */}
      {/* No fade here: the top of the cards, peeking under the hero, is the cue to scroll */}
      <div>
        <HomeShowcase
          items={t.rows}
          featured={{ to: '/work/intelliforge', label: t.featuredLabel, title: t.featuredTitle, desc: t.featuredDesc, img: intelliforgeImg, alt: 'IntelliForge SR2R desktop preview' }}
        />
      </div>

      {/* CONTACT CTA */}
      <div id="contact" ref={contact.ref} style={{ position: 'relative', padding: '0 32px var(--section-gap)', maxWidth: 1200, margin: '0 auto', ...contact.style }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', padding: '0 24px' }}>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,36px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 20px', lineHeight: 1.2, textWrap: 'balance' }}>
              {t.contactTitleLine1}<br />{t.contactTitleLine2}<TitleStop />
            </h2>
            <p style={{ fontSize: 17, color: '#5A5F73', margin: '0 0 36px' }}>{t.contactSubtitle}</p>
            <a href="mailto:nlopes.nl@gmail.com" className="hs-cta" style={{ marginTop: 0, paddingTop: 0 }}>{t.emailMe}<ChevronRight size={15} /></a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
