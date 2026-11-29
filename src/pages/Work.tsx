import { useEffect, useRef, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Quote from '../components/Quote'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import TitleStop from '../components/TitleStop'
import ChevronRight from '../components/ChevronRight'
import ChevronLeft from '../components/ChevronLeft'
import { useLanguage, type Lang } from '../i18n/LanguageContext'
import intelliforgeImg from '../imports/IntelliForge_SR2R.webp'
import onerakImg from '../imports/OneRAK_Portal_Revamp.webp'
import tamkeenImg from '../imports/National_Workforce_Digital_Platform.webp'
import dsImg from '../imports/Internal_DS.webp'
import agenticImg from '../imports/Agentic_UX_Flow.svg'
import edpAppPoster from '../imports/edp-card.webp'
import eraPoster from '../imports/era-card.webp'

type Category = 'all' | 'financial-services' | 'government' | 'internal-platform'

const categoryLabel: Record<Lang, Record<Category, string>> = {
  en: { all: 'All', 'financial-services': 'Financial Services', government: 'Government', 'internal-platform': 'Internal Platform' },
  pt: { all: 'Todos', 'financial-services': 'Serviços Financeiros', government: 'Setor Público', 'internal-platform': 'Plataforma Interna' },
}

const filterOptions: Category[] = ['all', 'financial-services', 'government', 'internal-platform']

const studiesBase = [
  { id: 'intelliforge', to: '/work/intelliforge', title: 'IntelliForge SR2R', category: 'financial-services' as Category, color: 'linear-gradient(135deg, #002FA7 0%, #3D63E0 100%)', initials: 'SR2R', image: intelliforgeImg },
  { id: 'onerak', to: '/work/onerak', title: 'OneRAK Portal Revamp', category: 'government' as Category, color: 'linear-gradient(135deg, #0F4C75 0%, #1B6CA8 100%)', initials: 'GEZ', image: onerakImg },
  { id: 'tamkeen', to: '/work/tamkeen', title: 'National Workforce Digital Platform', category: 'government' as Category, color: 'linear-gradient(135deg, #1E3A5F 0%, #2E6EA6 100%)', initials: 'NWP', image: tamkeenImg },
  { id: 'design-system', to: '/work/design-system', title: 'Internal Design System', category: 'internal-platform' as Category, color: 'linear-gradient(135deg, #2D2D2D 0%, #4A4A6A 100%)', initials: 'DS', image: dsImg },
]

const studiesText: Record<Lang, Record<string, { summary: string; quote: string | null; quoteAttribution: string | null }>> = {
  en: {
    intelliforge: { summary: 'Moved 200 manual close cycles into one controlled, auditable system.', quote: 'The confidence scoring changed how fast the team could move — cases that sat in review for a day now clear in minutes.', quoteAttribution: 'Head of Delivery, client side' },
    onerak: { summary: '18 of 18 services in one portal. 97.8% task success. 82% fewer support calls.', quote: 'What used to take a full audit cycle to trace, we can now walk through in one meeting.', quoteAttribution: 'Engagement Lead, KPMG' },
    tamkeen: { summary: 'Replaced a fully manual funding process with one digital platform.', quote: null, quoteAttribution: null },
    'design-system': { summary: 'One shared system across 15 projects. The flagship pilot shipped 25% faster.', quote: null, quoteAttribution: null },
  },
  pt: {
    intelliforge: { summary: '200 ciclos de fecho manuais passaram a um único sistema controlado e auditável.', quote: 'A pontuação de confiança mudou o ritmo da equipa: casos que ficavam um dia inteiro em revisão resolvem-se agora em minutos.', quoteAttribution: 'Head of Delivery, cliente' },
    onerak: { summary: '18 de 18 serviços unificados, 97,8% de sucesso nas tarefas e menos 82% de chamadas para o apoio.', quote: 'O que antes exigia um ciclo de auditoria inteiro para rastrear, agora revemos numa única reunião.', quoteAttribution: 'Engagement Lead, KPMG' },
    tamkeen: { summary: 'Um processo de financiamento totalmente manual deu lugar a um ecossistema unificado.', quote: null, quoteAttribution: null },
    'design-system': { summary: 'Uma base comum a 15 projetos, que permitiu entregar o piloto principal 25% mais depressa.', quote: null, quoteAttribution: null },
  },
}

const earlierWorkBase = [
  { id: 'edp-planeta-zero', to: '/work/edp-planeta-zero', poster: edpAppPoster },
  { id: 'era-revamp', to: '/work/era-revamp', poster: eraPoster },
]

const earlierWorkText: Record<Lang, Record<string, { title: string; description: string; tag: string; cta: string; alt: string }>> = {
  en: {
    'edp-planeta-zero': {
      title: 'EDP Planeta Zero',
      description: 'App and website for a gamified programme: customers earn Zs, level up and unlock rewards. It also has a CO₂ simulator and a community area.',
      tag: 'Energy',
      cta: 'Read the case study',
      alt: 'EDP Planeta Zero product film thumbnail',
    },
    'era-revamp': {
      title: 'ERA Digital Revamp',
      description: 'A new website with smarter search, favourites with notes and free home valuations.',
      tag: 'Real Estate',
      cta: 'Read the case study',
      alt: 'ERA Digital Revamp product film thumbnail',
    },
  },
  pt: {
    'edp-planeta-zero': {
      title: 'EDP Planeta Zero',
      description: 'App e website de um programa gamificado: os clientes ganham Zs, sobem de nível e desbloqueiam vantagens. Inclui um simulador de CO₂ e uma vertente de comunidade.',
      tag: 'Energia',
      cta: 'Ver caso de estudo',
      alt: 'Miniatura do filme de produto EDP Planeta Zero',
    },
    'era-revamp': {
      title: 'ERA Digital Revamp',
      description: 'Um novo website com pesquisa mais inteligente, favoritos com notas e avaliação gratuita de imóveis.',
      tag: 'Imobiliário',
      cta: 'Ver caso de estudo',
      alt: 'Miniatura do filme de produto ERA Digital Revamp',
    },
  },
}

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, style: { opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 600ms ease-out, transform 600ms ease-out' } }
}

function WorkFilterTabs({
  options, value, onChange, labels, ariaLabel, scrollLeftLabel, scrollRightLabel,
}: {
  options: Category[]
  value: Category
  onChange: (next: Category) => void
  labels: Record<Category, string>
  ariaLabel: string
  scrollLeftLabel: string
  scrollRightLabel: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollState = () => {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    updateScrollState()
    const el = trackRef.current
    if (!el) return
    const ro = new ResizeObserver(updateScrollState)
    ro.observe(el)
    window.addEventListener('resize', updateScrollState)
    return () => { ro.disconnect(); window.removeEventListener('resize', updateScrollState) }
  }, [options.length])

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.7, 240), behavior: 'smooth' })
  }

  const focusAndSelect = (index: number) => {
    const next = options[(index + options.length) % options.length]
    onChange(next)
    tabRefs.current[next]?.focus()
    tabRefs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (e.key) {
      case 'ArrowRight': e.preventDefault(); focusAndSelect(index + 1); break
      case 'ArrowLeft': e.preventDefault(); focusAndSelect(index - 1); break
      case 'Home': e.preventDefault(); focusAndSelect(0); break
      case 'End': e.preventDefault(); focusAndSelect(options.length - 1); break
    }
  }

  return (
    <div className="work-filter-wrap">
      <div
        className="work-filter-track"
        role="radiogroup"
        aria-label={ariaLabel}
        ref={trackRef}
        onScroll={updateScrollState}
      >
        {options.map((f, i) => (
          <button
            key={f}
            ref={el => { tabRefs.current[f] = el }}
            type="button"
            role="radio"
            aria-checked={value === f}
            tabIndex={value === f ? 0 : -1}
            className={`work-filter-tab${value === f ? ' is-active' : ''}`}
            onClick={() => onChange(f)}
            onKeyDown={e => onKeyDown(e, i)}
          >
            {labels[f]}
          </button>
        ))}
      </div>
      <div className={`work-filter-fade work-filter-fade-left${canScrollLeft ? ' visible' : ''}`} aria-hidden="true" />
      <div className={`work-filter-fade work-filter-fade-right${canScrollRight ? ' visible' : ''}`} aria-hidden="true" />
      {canScrollLeft && (
        <button type="button" className="work-filter-scroll work-filter-scroll-left" onClick={() => scrollBy(-1)} aria-label={scrollLeftLabel}>
          <ChevronLeft size={14} className="" />
        </button>
      )}
      {canScrollRight && (
        <button type="button" className="work-filter-scroll work-filter-scroll-right" onClick={() => scrollBy(1)} aria-label={scrollRightLabel}>
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  )
}

const pageCopy = {
  en: {
    title: 'Case studies from the decision layer',
    subtitle: 'Seven projects across finance, government and internal platforms, with the numbers behind each one.',
    readFull: 'Read the case study',
    moreInProgress: 'More case studies coming soon',
    filterLabel: 'Filter by category',
    scrollLeft: 'Scroll categories left',
    scrollRight: 'Scroll categories right',
    methodTitle: 'How I work with AI agents',
    methodCardTitle: 'Agentic UX Flow',
    methodCardSummary: 'A Claude Code plugin with two modes, Quick and Complete. I used it on IntelliForge, and it runs on the Internal Design System.',
    methodTag: 'Plugin · in development',
    earlierWorkTitle: 'Earlier work: UX/UI and product films',
    earlierWorkText: 'Digital experiences I designed end to end and presented in product films. I did the UX/UI, screens and graphics, and co-wrote the storyboard and script with a copywriter. A motion designer handled the animation.',
  },
  pt: {
    title: 'Casos de estudo da camada de decisão',
    subtitle: 'Sete projetos em finanças, setor público e plataformas internas, com os números de cada um.',
    readFull: 'Ver caso de estudo',
    moreInProgress: 'Mais casos a caminho',
    filterLabel: 'Filtrar por categoria',
    scrollLeft: 'Deslocar categorias para a esquerda',
    scrollRight: 'Deslocar categorias para a direita',
    methodTitle: 'Como trabalho com agentes de IA',
    methodCardTitle: 'Agentic UX Flow',
    methodCardSummary: 'Plugin para Claude Code com dois modos, Rápido e Completo, usado no caso IntelliForge e construído sobre o Design System Interno.',
    methodTag: 'Plugin · em desenvolvimento',
    earlierWorkTitle: 'Trabalho anterior: UX/UI e filmes de produto',
    earlierWorkText: 'Experiências digitais que desenhei de ponta a ponta e que foram apresentadas em filmes de produto. Fiz o UX/UI, os ecrãs e os grafismos, e escrevi o storyboard e o guião com um copywriter. A animação ficou a cargo de um motion designer.',
  },
}

export default function Work() {
  const { lang } = useLanguage()
  const p = pageCopy[lang]
  const [activeFilter, setActiveFilter] = useState<Category>('all')
  const list = useFadeIn()

  const studies = useMemo(() => studiesBase.map(s => ({ ...s, ...studiesText[lang][s.id] })), [lang])
  const earlierWork = useMemo(() => earlierWorkBase.map(w => ({ ...w, ...earlierWorkText[lang][w.id] })), [lang])

  const filtered = useMemo(() =>
    activeFilter === 'all' ? studies : studies.filter(s => s.category === activeFilter),
    [activeFilter, studies]
  )

  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: '#FFFFFF', minHeight: '100vh' }}>
      <Nav />

      {/* HEADER */}
      <div style={{ position: 'relative', padding: 'clamp(172px,15vw,188px) 20px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(30px,4vw,46px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 16px', maxWidth: 700 }}>
          {p.title}<TitleStop />
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: '#5A5F73', maxWidth: 600, margin: 0 }}>
          {p.subtitle}
        </p>
      </div>

      {/* FILTERS */}
      <div style={{ padding: '24px 32px 0', maxWidth: 1200, margin: '0 auto' }}>
        <WorkFilterTabs
          options={filterOptions}
          value={activeFilter}
          onChange={setActiveFilter}
          labels={categoryLabel[lang]}
          ariaLabel={p.filterLabel}
          scrollLeftLabel={p.scrollLeft}
          scrollRightLabel={p.scrollRight}
        />
      </div>

      {/* RESULTS */}
      <div ref={list.ref} style={{ position: 'relative', padding: '24px 32px 80px', maxWidth: 1200, margin: '0 auto', ...list.style }}>
        <div className="work-grid">
          {filtered.map(s => (
            <Link key={s.id} to={s.to} className="case-card interactive-card" style={{ display: 'block', textDecoration: 'none', borderRadius: 20, overflow: 'hidden', background: '#FFFFFF', border: '1px solid rgba(20,30,60,0.08)', boxShadow: '0 12px 32px rgba(120,150,255,0.08)', transition: 'transform 200ms ease-out, box-shadow 200ms ease-out' }}>
              <div style={{ padding: 12 }}>
                <div style={{
                  position: 'relative',
                  width: '100%',
                  borderRadius: 14,
                  overflow: 'hidden',
                  background: '#F5F7FC',
                  aspectRatio: '562 / 180',
                }}>
                  <img
                    src={s.image}
                    alt={s.title}
                    onError={e => { e.currentTarget.style.display = 'none' }}
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                </div>
              </div>
              <div style={{ padding: '8px 24px 24px' }}>
                <div className="hs-meta" style={{ marginBottom: 10 }}>{categoryLabel[lang][s.category]}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 6px' }}>{s.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: '#5A5F73', margin: '0 0 12px' }}>{s.summary}</p>
                {s.quote && <Quote text={s.quote} by={s.quoteAttribution} card />}
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 15, fontWeight: 600, color: '#002FA7' }}>{p.readFull}<ChevronRight size={15} /></div>
              </div>
            </Link>
          ))}
        </div>

      </div>

      {/* METHOD AND TOOLING */}
      <div style={{ position: 'relative', padding: 'clamp(40px,5vw,64px) 0 clamp(120px,11.3vw,144px)' }}>
        <div style={{ position: 'relative', padding: '0 32px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(18px,2.2vw,22px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 24px' }}>{p.methodTitle}</h2>
        <Link to="/work/agentic-ux-flow" className="case-card interactive-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24, textDecoration: 'none', borderRadius: 20, overflow: 'hidden', background: '#FFFFFF', border: '1px solid rgba(20,30,60,0.08)', boxShadow: '0 12px 32px rgba(120,150,255,0.08)', padding: 12 }}>
          <div style={{ flex: '1 1 320px', minWidth: 0, borderRadius: 14, overflow: 'hidden', background: '#F5F7FC', aspectRatio: '562 / 180' }}>
            <img src={agenticImg} alt="" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center' }} />
          </div>
          <div style={{ flex: '1 1 320px', padding: '8px 12px 12px' }}>
            <div className="hs-meta" style={{ marginBottom: 10 }}>{p.methodTag}</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 6px' }}>{p.methodCardTitle}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.5, color: '#5A5F73', margin: '0 0 14px' }}>{p.methodCardSummary}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 15, fontWeight: 600, color: '#002FA7' }}>{p.readFull}<ChevronRight size={15} /></div>
          </div>
        </Link>
        </div>
      </div>

      {/* EARLIER WORK */}
      <div style={{ padding: '0 32px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(22px,3vw,28px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 12px' }}>{p.earlierWorkTitle}</h2>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: '#5A5F73', maxWidth: 640, margin: '0 0 28px' }}>{p.earlierWorkText}</p>
        <div className="work-grid">
          {earlierWork.map((w, wi) => (
            <Link key={w.id} to={w.to} className="case-card interactive-card" style={{ display: 'block', textDecoration: 'none', borderRadius: 20, overflow: 'hidden', background: '#FFFFFF', border: '1px solid rgba(20,30,60,0.08)', boxShadow: '0 12px 32px rgba(120,150,255,0.08)', transition: 'transform 200ms ease-out, box-shadow 200ms ease-out' }}>
              <div style={{ padding: 12 }}>
                <div style={{ position: 'relative', width: '100%', borderRadius: 14, overflow: 'hidden', background: '#F5F7FC', aspectRatio: '562 / 180' }}>
                  <img
                    src={w.poster}
                    alt={w.alt}
                    onError={e => { e.currentTarget.style.display = 'none' }}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center' }}
                  />
                </div>
              </div>
              <div style={{ padding: '8px 24px 24px' }}>
                <div className="hs-meta" style={{ marginBottom: 10 }}>{w.tag}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 6px' }}>{w.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: '#5A5F73', margin: '0 0 12px' }}>{w.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 15, fontWeight: 600, color: '#002FA7' }}>{w.cta}<ChevronRight size={15} /></div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* PLACEHOLDER */}
      <div style={{ padding: '0 32px 120px', maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: '#6B7086' }}>{p.moreInProgress}</span>
      </div>

      <Footer />
    </div>
  )
}
