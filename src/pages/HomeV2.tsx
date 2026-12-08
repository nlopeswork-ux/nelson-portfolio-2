import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ChevronRight from '../components/ChevronRight'
import { useLanguage, type Lang } from '../i18n/LanguageContext'
import HomeShowcase from '../components/HomeShowcase'
import HeroShowreel from '../components/HeroShowreel'
import intelliforgeImg from '../imports/hero.webp'

const copy = {
  en: {
    role: 'Lead UX/UI & Product Designer · Lisbon',
    title: 'Product systems for high-stakes decisions.',
    subtitle: 'I design the decision layer of complex enterprise products, so people always know the next step.',
    viewWork: 'See case studies', showreelLabel: 'Showreel of product work: a spiral of projects in banking, licensing, energy, workforce and real estate; a banking app with an AI assistant; a business licensing flow; design-system components; a persona and an affinity map; and skills organised by phase.',
    getInTouch: 'Get in touch',
    featuredLabel: 'Featured',
    featuredTitle: 'IntelliForge SR2R',
    featuredDesc: 'A control layer for a 10× bid.',
    seeCaseStudy: 'Read the case study',
    index: [
      { to: '/work', label: 'Work', cta: 'See case studies', meta: '7 case studies', desc: 'Enterprise systems where the interface is only as good as the decisions underneath it.' },
      { to: '/journey', label: 'Journey', cta: 'See the journey', meta: '11 years, 4 studios', desc: 'From graphic design to leading product strategy, 11 years in.' },
      { to: '/about', label: 'About', cta: 'More about me', meta: 'Philosophy and curiosity', desc: 'How I think, what I believe about design, and what I do away from the screen.' },
    ],
    contactTitleLine1: "Let's build something",
    contactTitleLine2: 'thoughtful together.',
    contactSubtitle: 'Based in Lisbon, open to select global opportunities.',
    emailMe: 'Email me',
  },
  pt: {
    role: 'Lead UX/UI & Product Designer · Lisboa',
    title: 'Sistemas de produto para decisões críticas.',
    subtitle: 'Desenho a camada de decisão de produtos digitais complexos, para que o passo seguinte seja sempre evidente.',
    viewWork: 'Ver projetos', showreelLabel: 'Showreel de trabalho de produto: uma espiral de projetos em banca, licenciamento, energia, emprego e imobiliário; uma app bancária com assistente AI; um fluxo de licenciamento de empresas; componentes de um design system; uma persona e um mapa de afinidade; e competências organizadas por fase.',
    getInTouch: 'Contactar',
    featuredLabel: 'Em destaque',
    featuredTitle: 'IntelliForge SR2R',
    featuredDesc: 'Uma camada de controlo para uma proposta 10×.',
    seeCaseStudy: 'Ver caso de estudo',
    index: [
      { to: '/work', label: 'Trabalho', cta: 'Ver projetos', meta: '7 casos de estudo', desc: 'Sistemas empresariais em que a interface vale o que valem as decisões que a sustentam.' },
      { to: '/journey', label: 'Percurso', cta: 'Ver o percurso', meta: '11 anos, 4 estúdios', desc: 'Do design gráfico à estratégia de produto, em 11 anos.' },
      { to: '/about', label: 'Sobre', cta: 'Saber mais', meta: 'Filosofia e curiosidade', desc: 'Como penso, em que acredito no design e o que me mantém curioso longe do ecrã.' },
    ],
    contactTitleLine1: 'Vamos construir algo',
    contactTitleLine2: 'cuidado, juntos.',
    contactSubtitle: 'Vivo em Lisboa, disponível para oportunidades globais selecionadas.',
    emailMe: 'Enviar email',
  },
}

export default function HomeV2() {
  const { lang } = useLanguage()
  const t = copy[lang as Lang]

  return (
    <div className="hv2-page">
      <Nav />

      {/* HERO: asymmetric, left-aligned display type */}
      <section className="hv2-hero">
        <div className="hv2-hero-grid">
          <div className="hv2-hero-copy">
            <div className="hero-reveal hv2-eyebrow" style={{ transitionDelay: '0ms' }}>{t.role}</div>
            <h1 className={`hero-reveal hv2-title${lang === 'pt' ? ' hv2-title-pt' : ''}`} style={{ transitionDelay: '60ms' }}>{t.title}</h1>
            <p className="hero-reveal hv2-subtitle" style={{ transitionDelay: '120ms' }}>{t.subtitle}</p>
            <div className="hero-reveal hv2-actions" style={{ transitionDelay: '180ms' }}>
              <Link to="/work" className="primary-btn">{t.viewWork}<ChevronRight /></Link>
              <Link to="/contact" className="secondary-btn">{t.getInTouch}</Link>
            </div>
          </div>
          <div className="hero-reveal hv1-hero-media" style={{ transitionDelay: '240ms' }}>
            <HeroShowreel label={t.showreelLabel} />
          </div>
        </div>
      </section>

      {/* WORK / JOURNEY / ABOUT showcase */}
      <HomeShowcase
        items={t.index}
        featured={{ to: '/work/intelliforge', label: t.featuredLabel, title: t.featuredTitle, desc: t.featuredDesc, img: intelliforgeImg, alt: 'IntelliForge SR2R desktop preview' }}
      />

      {/* CONTACT: same centred block as v1 */}
      <div id="contact" style={{ position: 'relative', padding: '0 32px var(--section-gap)', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', padding: '0 24px' }}>
            <h2 style={{ fontSize: 'clamp(26px,3.2vw,36px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 20px', lineHeight: 1.2 }}>
              {t.contactTitleLine1}<br />{t.contactTitleLine2}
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
