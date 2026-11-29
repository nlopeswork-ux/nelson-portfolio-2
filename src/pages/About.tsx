import { useEffect, useRef, useState, type ReactElement } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import TitleStop from '../components/TitleStop'
import ChevronRight from '../components/ChevronRight'
import { useSwipe } from '../components/useSwipe'
import { useLanguage } from '../i18n/LanguageContext'
import { TOOL_ICONS, ZEROHEIGHT_COLOR } from '../components/toolIcons'
import { squarify } from '../components/treemap'
import zeroheightLogo from '../imports/logos/zeroheight.png'
import profileImg from '../imports/c6037aa9-14d7-4c26-9a01-4a3a2bb1cf8d.webp'
import iadeLogo from '../imports/logos/iade.png'
import ecvLogo from '../imports/logos/ecv.png'
import ixdfLogo from '../imports/logos/ixdf.png'

const thumb = { width: 48, height: 48, borderRadius: 8, flexShrink: 0, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' } as const
const thumbImg = { width: '70%', height: '70%', objectFit: 'contain' } as const

const eyebrow = { fontSize: 14, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#001A5C' } as const
const eyebrowWithTitle = { ...eyebrow, marginBottom: 12 } as const
const eyebrowStandalone = { ...eyebrow, marginBottom: 20 } as const
const sectionTitle = { fontSize: 22, fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--ink-headline)', margin: '0 0 24px' } as const

// Tile weights set how big each tool is in the treemap. PROVISIONAL, to be confirmed by Nelson:
// 11 = main tool, 9 = near main, 2 = daily or frequent, 1 = occasional. The group title band
// takes space from small groups, so the main tool needs extra weight to stay visibly largest.
const TOOL_GROUPS = [
  { id: 'ai', tint: '#D6E0FA', tools: [{ key: 'claudecode', name: 'Claude Code', weight: 9 }, { key: 'claude', name: 'Claude', weight: 2 }, { key: 'figmamake', name: 'Figma Make', weight: 2 }, { key: 'cursor', name: 'Cursor', weight: 1 }, { key: 'chatgpt', name: 'ChatGPT', weight: 1 }, { key: 'notebooklm', name: 'NotebookLM', weight: 1 }, { key: 'v0', name: 'v0', weight: 1 }, { key: 'githubcopilot', name: 'GitHub Copilot', weight: 1 }, { key: 'perplexity', name: 'Perplexity', weight: 1 }] },
  { id: 'design', tint: '#E6ECFC', tools: [{ key: 'figma', name: 'Figma', weight: 11 }, { key: 'adobecreativecloud', name: 'Adobe Creative Cloud', weight: 2 }, { key: 'sketch', name: 'Sketch', weight: 1 }, { key: 'adobexd', name: 'Adobe XD', weight: 1 }] },
  { id: 'systems', tint: '#C9D7F7', tools: [{ key: 'storybook', name: 'Storybook', weight: 2 }, { key: 'zeroheight', name: 'Zeroheight', weight: 1 }] },
  { id: 'collab', tint: '#F0F4FD', tools: [{ key: 'miro', name: 'Miro', weight: 2 }, { key: 'jira', name: 'Jira', weight: 2 }, { key: 'confluence', name: 'Confluence', weight: 2 }, { key: 'notion', name: 'Notion', weight: 1 }] },
  { id: 'research', tint: '#DCE5FA', tools: [{ key: 'maze', name: 'Maze', weight: 1 }, { key: 'hotjar', name: 'Hotjar', weight: 1 }, { key: 'googleanalytics', name: 'Google Analytics', weight: 1 }] },
]

// Abstract 20 x 9 canvas (matches the CSS aspect-ratio). TITLE_H is the group label band.
const TM_W = 20
const TM_H = 9
const TITLE_H = 0.5
const TOOL_TREE = squarify(
  TOOL_GROUPS.map(g => ({ ...g, weight: g.tools.reduce((sum, tool) => sum + tool.weight, 0) })),
  { x: 0, y: 0, w: TM_W, h: TM_H },
).map(g => ({
  ...g,
  tools: squarify(g.tools, { x: 0, y: 0, w: g.w, h: g.h - TITLE_H }),
}))

// Optical sizing: every logo covers the same visual area (a 24px square), capped at 30px on its longest side.
function iconSize(box: string) {
  const [, , w, h] = box.split(' ').map(Number)
  const k = Math.min(Math.sqrt((24 * 24) / (w * h)), 30 / Math.max(w, h))
  return { ['--iw' as string]: Math.round(w * k * 10) / 10, ['--ih' as string]: Math.round(h * k * 10) / 10 } as React.CSSProperties
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`

const PHILOSOPHY_ANGLES = [-90, -18, 54, 126, 198]

function PhilosophyFlower({ label, hovered, onHover, size = 340 }: { label: [string, string]; hovered: number | null; onHover: (i: number | null) => void; size?: number }) {
  const cx = 180, cy = 180, R = 96, d = 74
  const order = [...PHILOSOPHY_ANGLES.map((_, i) => i)].sort((a, b) => (a === hovered ? 1 : b === hovered ? -1 : 0))
  return (
    <svg viewBox="0 0 360 360" width={size} height={size} style={{ flexShrink: 0, overflow: 'visible' }}>
      <defs>
        <filter id="philosophy-center-shadow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="4" stdDeviation="7" floodColor="rgba(20,30,60,0.22)" />
        </filter>
      </defs>
      <g style={{ mixBlendMode: 'multiply' }}>
        {order.map(i => {
          const rad = (PHILOSOPHY_ANGLES[i] * Math.PI) / 180
          const isHovered = hovered === i
          return (
            <circle
              key={i}
              cx={cx + d * Math.cos(rad)}
              cy={cy + d * Math.sin(rad)}
              r={R}
              fill={isHovered ? 'rgba(61,99,224,0.34)' : 'rgba(61,99,224,0.14)'}
              stroke={isHovered ? '#3D63E0' : '#9FB4F2'}
              strokeWidth={isHovered ? 2 : 1}
              style={{ cursor: 'pointer', transition: 'fill 160ms ease, stroke 160ms ease, stroke-width 160ms ease' }}
              onMouseEnter={() => onHover(i)}
              onMouseLeave={() => onHover(null)}
            />
          )
        })}
      </g>
      <circle cx={cx} cy={cy} r={66} fill="#FFFFFF" stroke="#DCE4F9" strokeWidth={1.5} filter="url(#philosophy-center-shadow)" style={{ pointerEvents: 'none' }} />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize={14} fontWeight={800} fill="#001A5C" fontFamily="Inter, sans-serif" style={{ pointerEvents: 'none' }}>{label[0]}</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fontSize={14} fontWeight={800} fill="#001A5C" fontFamily="Inter, sans-serif" style={{ pointerEvents: 'none' }}>{label[1]}</text>
      {PHILOSOPHY_ANGLES.map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const nd = d + R * 0.46
        const isHovered = hovered === i
        return (
          <text
            key={i}
            x={cx + nd * Math.cos(rad)}
            y={cy + nd * Math.sin(rad) + 5}
            textAnchor="middle"
            fontSize={isHovered ? 14 : 13}
            fontWeight={800}
            fill="#001A5C"
            fontFamily="Inter, sans-serif"
            style={{ pointerEvents: 'none', transition: 'font-size 160ms ease' }}
          >
            {String(i + 1).padStart(2, '0')}
          </text>
        )
      })}
    </svg>
  )
}

function iconProps(size: number) {
  return { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
}
function BulbIcon({ size = 22 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.44 1 1.14 1 1.9V16h5v-.2c0-.76.4-1.46 1-1.9A6 6 0 0 0 12 3Z" />
    </svg>
  )
}
function StairsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M4 20v-4h4v-4h4V8h4V4" />
    </svg>
  )
}
function RefreshIcon({ size = 22 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M4 11a8 8 0 0 1 14-5.2M20 4v4h-4" />
      <path d="M20 13a8 8 0 0 1-14 5.2M4 20v-4h4" />
    </svg>
  )
}
function ColumnsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16M15 4v16" />
    </svg>
  )
}
function FunnelIcon({ size = 22 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M4 5h16l-6 7.5V18l-4 2v-7.5Z" />
    </svg>
  )
}

const METHOD_VISUALS: Record<string, { Icon: (p: { size?: number }) => ReactElement; accent: string }> = {
  designThinking: { Icon: BulbIcon, accent: 'var(--color-index)' },
  waterfall: { Icon: StairsIcon, accent: 'var(--color-index)' },
  agile: { Icon: RefreshIcon, accent: 'var(--color-index)' },
  scrum: { Icon: ColumnsIcon, accent: 'var(--color-index)' },
  lean: { Icon: FunnelIcon, accent: 'var(--color-index)' },
}

const education = [
  { degreeKey: 'master', school: 'IADE – Creative University · 2017–2019', logo: iadeLogo },
  { degreeKey: 'bachelorGraphic', school: 'ECV – École de Création Visuelle · 2016', logo: ecvLogo },
  { degreeKey: 'bachelorDesign', school: 'IADE – Creative University · 2012–2015', logo: iadeLogo },
]

const certifications = [
  { title: 'Dynamic User Experience: Design and Usability', org: 'IxDF · Sep 2024', logo: ixdfLogo },
  { title: 'AI for Designers', org: 'IxDF · May 2026', logo: ixdfLogo },
  { title: 'Accessibility: How to Design for All', org: 'IxDF · Jan 2025', logo: ixdfLogo },
  { title: 'UX Management: Strategy and Tactics', org: 'IxDF · Sep 2024', logo: ixdfLogo },
  { title: 'User Research: Methods and Best Practices', org: 'IxDF · Sep 2023', logo: ixdfLogo },
]

const copy = {
  en: {
    title: 'Design as the common thread',
    bio: [
      "Design has connected everything I've done, even before I knew it would be my career.",
      "I started in graphic design, where I learned to care about visual communication, typography and the small details that shape how people read information. Over time, the people using an interface interested me more than the interface itself. That led me to UX, UI and then product design.",
      'Today I design enterprise products that make complex systems easier and faster to use. Looking back, each step widened the view: from visual execution to strategy, and from designing screens to designing products that work for people and for the business.',
      "Good design gets out of the way and helps people finish what they came to do.",
    ],
    bioNote: 'The work has taken me abroad too, with clients in utilities, retail, financial services and government.',
    howIThinkTitle: 'How I think',
    howIThink: [
      'Curiosity shapes how I approach design, and most other things.',
      "As a child I wanted to be a car designer. What pulled me in was the balance of engineering, looks and how a car feels to drive. Good design made something complex feel easy. I ended up in digital products, chasing the same idea: clarity and craft that serve a purpose.",
      "I start with questions: who the people are, what context they work in and what they're trying to solve. The product comes out of those answers.",
      "I stay calm in complex environments and like bringing clarity where things are vague. I think in systems: I link small details to the bigger picture and weigh user needs, business goals and technical limits.",
      'Good products come out of research and honest conversations between designers, engineers, product managers and stakeholders.',
      "A beautiful interface is what good decisions look like at the end of the process.",
    ],
    pullQuote: 'Understand first, then build it with the team.',
    beyondTitle: 'Beyond design',
    beyond: [
      'Away from the laptop.',
      "I spend a lot of time trying new technology, especially AI tools, and I like finding products that solve a problem simply. I get ideas from architecture, industrial design, photography and minimalist spaces. Just as often they come from everyday conversations and from watching how people deal with the world around them.",
      "Some of my best ideas come away from the screen: on a walk, in the pool, or while noticing small details most people miss. Nature gives me the clarity I want in design. The rhythm of the ocean, a long walk on the beach: nothing extra, nothing forced.",
      'Travelling has shown me how much a place shapes behaviour. Watching people keeps reminding me that small design decisions often have the biggest impact.',
    ],
    closingNote: "Technology changes fast. People change slowly. So understanding people is the skill I invest in most.",
    skillsEyebrow: 'Skills & Expertise',
    skillsTitle: 'Where I add the most value',
    skills: ['Product Design', 'UX Research', 'Design Systems', 'Accessibility', 'Strategy', 'Leadership', 'Visual Design', 'AI for Designers'],
    toolsEyebrow: 'Tools & Stack',
    toolsTitles: { ai: 'AI workflow', design: 'Design', systems: 'Design systems', collab: 'Collaboration', research: 'Research' } as Record<string, string>,
    toolsLegend: 'Tile size shows how often I use each tool. Hover over a logo to see its name.',
    methodologiesEyebrow: 'Methodologies',
    methodologies: [
      { key: 'designThinking', title: 'Design Thinking', subtitle: 'Discovery' },
      { key: 'waterfall', title: 'Waterfall', subtitle: 'Planned delivery' },
      { key: 'agile', title: 'Agile', subtitle: 'Adaptive delivery' },
      { key: 'scrum', title: 'Scrum', subtitle: 'Adaptive delivery' },
      { key: 'lean', title: 'Lean', subtitle: 'Efficiency & value' },
    ],
    philosophyLabel: ['DESIGN', 'PHILOSOPHY'] as [string, string],
    philosophyItems: [
      { n: '01', text: 'Clarity over decoration' },
      { n: '02', text: 'Research before assumptions' },
      { n: '03', text: 'Systems before screens' },
      { n: '04', text: 'Accessibility by default' },
      { n: '05', text: 'Products should absorb complexity' },
    ],
    processNote: 'Process matters as much as craft.',
    howIWorkEyebrow: 'How I Work',
    howIWorkTitle: 'From discovery to a shipped decision',
    methodLink: 'See how I turned this into a repeatable agent workflow: Agentic UX Flow',
    showLess: 'Show less',
    learnMore: 'Learn more',
    phaseQuestionLabel: 'The question',
    phaseDeliverablesLabel: 'Outputs',
    workPhases: [
      {
        id: 'discover', name: 'Discover',
        description: "Understanding what is happening before proposing what's next.",
        deliverables: ['Stakeholder interviews', 'Audit findings', 'Journey maps'],
        detail: "I start by shadowing the real workflow rather than the org chart's version of it. The project usually sits in the gap between the two. I look for the moment someone reaches for a spreadsheet or a workaround: that's the brief writing itself.",
        question: 'What is broken, and for whom?',
        proof: { label: 'See this in the OneRAK research phase', to: '/work/onerak' },
      },
      {
        id: 'define', name: 'Define',
        description: 'Turning findings into a brief the whole team can align behind.',
        deliverables: ['Personas', 'Problem statements', 'Success metrics'],
        detail: 'I write the problem statement before the persona. That keeps the persona tied to a real decision instead of a mood board. Each persona has to change at least one screen. If it does not, I drop it.',
        question: 'Whose definition of success are we designing for?',
        proof: { label: 'See this in the workforce-fund personas', to: '/work/tamkeen' },
      },
      {
        id: 'design', name: 'Design',
        description: 'Prototyping decisions.',
        deliverables: ['Wireframes', 'Prototypes', 'Design systems'],
        detail: 'Each screen answers one decision. I sketch the rejected direction next to the shipped one: arguing against my first idea is usually what gets me to a better second one.',
        question: 'Would this hold up under a live audit?',
        proof: { label: 'See this in the Design System key decisions', to: '/work/design-system' },
      },
      {
        id: 'deliver', name: 'Deliver',
        description: 'Handing over something a team can run.',
        deliverables: ['Dev handoff specs', 'QA passes', 'Rollout support'],
        detail: 'I stay through the first weeks of real use after the handoff meeting. Adoption problems show up as small hesitations, and catching them early is the difference between a shipped feature and a used one.',
        question: 'Did this change how people work?',
        proof: { label: 'See this in the IntelliForge results', to: '/work/intelliforge' },
      },
    ],
    educationEyebrow: 'Education',
    degree: {
      master: "Master's in Design Management",
      bachelorGraphic: 'BA in Graphic Design',
      bachelorDesign: 'BA in Design',
    },
    certificationsEyebrow: 'Certifications',
    languages: 'Fluent in Portuguese and English; working proficiency in Spanish and French.',
  },
  pt: {
    title: 'O design como fio condutor',
    bio: [
      'O design tem sido o fio condutor de tudo o que fiz, mesmo antes de saber que viria a ser a minha profissão.',
      'Comecei no design gráfico, onde ganhei um gosto especial pela comunicação visual, pela tipografia e pelos pequenos detalhes que moldam a forma como as pessoas percecionam a informação. Com o tempo, a interface em si passou a interessar-me menos do que as pessoas que a usam. Essa curiosidade levou-me naturalmente ao UX, ao UI e, por fim, ao design de produto.',
      'Hoje, desenho produtos empresariais que transformam sistemas complexos em experiências intuitivas e eficientes. Olhando para trás, cada passo alargou a perspetiva: da execução visual à estratégia, do desenho de ecrãs ao desenho de produtos que funcionam para as pessoas e para o negócio.',
      'O bom design passa despercebido e ajuda as pessoas a concluir aquilo que vieram fazer.',
    ],
    bioNote: 'Esse trabalho também me levou além-fronteiras, em projetos internacionais com clientes de energia, retalho, serviços financeiros e setor público, entre outros.',
    howIThinkTitle: 'Como penso',
    howIThink: [
      'A curiosidade sempre moldou a forma como encaro o design e a vida.',
      'Em criança, sonhava ser designer de automóveis. Não me fascinavam os carros em si, mas o equilíbrio entre engenharia, estética e experiência humana. Admirava a forma como um bom design consegue fazer algo complexo parecer simples. Apesar de o meu caminho me ter levado para os produtos digitais, percebi que estava a perseguir exatamente a mesma ideia: experiências em que a clareza e o rigor de execução servem um propósito, em vez de existirem por si só.',
      'Começo pelas perguntas: quem são as pessoas, em que contexto trabalham e o que estão a tentar resolver. O produto nasce dessas respostas.',
      'Sou naturalmente calmo em ambientes complexos e gosto de trazer clareza onde há ambiguidade. Penso em sistemas, ligando detalhes individuais ao panorama geral, equilibrando as necessidades das pessoas, os objetivos do negócio e as restrições técnicas.',
      'Os bons produtos nascem da investigação e de conversas francas entre designers, engenheiros, product managers e stakeholders.',
      'Uma interface bonita é o aspeto que as boas decisões têm no fim do processo.',
    ],
    pullQuote: 'Compreender primeiro, construir depois com a equipa.',
    beyondTitle: 'Para além do design',
    beyond: [
      'A curiosidade não para quando fecho o portátil.',
      'Estou sempre a explorar tecnologias emergentes, sobretudo inteligência artificial, e gosto de descobrir produtos que resolvem problemas com elegância e simplicidade. Encontro inspiração na arquitetura, no design industrial, na fotografia e na beleza discreta dos espaços minimalistas, mas também, muitas vezes, em momentos do dia a dia, em conversas e na forma natural como as pessoas interagem com o mundo à sua volta.',
      'Algumas das minhas melhores ideias não surgem à frente de um ecrã. Chegam durante um passeio, um mergulho na piscina, ou simplesmente ao reparar nos pequenos detalhes que a maioria das pessoas ignora. Há uma clareza particular que vem de estar na natureza — o ritmo do oceano, o silêncio de uma caminhada longa na praia — que espelha a mesma clareza que procuro no design: nada a mais, nada forçado.',
      'Viajar ensinou-me que cada ambiente molda o comportamento de forma diferente, e observar as pessoas lembra-me constantemente que as decisões de design mais pequenas são muitas vezes as que têm mais impacto.',
    ],
    closingNote: 'A tecnologia muda depressa. As pessoas mudam devagar. Por isso, compreender as pessoas é a competência em que mais invisto.',
    skillsEyebrow: 'Competências e Especialização',
    skillsTitle: 'Onde acrescento mais valor',
    skills: ['Design de Produto', 'Investigação UX', 'Design Systems', 'Acessibilidade', 'Estratégia', 'Liderança', 'Design Visual', 'IA para Designers'],
    toolsEyebrow: 'Ferramentas e Stack',
    toolsTitles: { ai: 'IA no fluxo de trabalho', design: 'Design', systems: 'Design systems', collab: 'Colaboração', research: 'Investigação' } as Record<string, string>,
    toolsLegend: 'O tamanho de cada mosaico reflete a frequência com que uso a ferramenta. Ao passar o rato sobre um logótipo, aparece o nome.',
    methodologiesEyebrow: 'Metodologias',
    methodologies: [
      { key: 'designThinking', title: 'Design Thinking', subtitle: 'Descoberta' },
      { key: 'waterfall', title: 'Waterfall', subtitle: 'Entrega planeada' },
      { key: 'agile', title: 'Agile', subtitle: 'Entrega adaptativa' },
      { key: 'scrum', title: 'Scrum', subtitle: 'Entrega adaptativa' },
      { key: 'lean', title: 'Lean', subtitle: 'Eficiência e valor' },
    ],
    philosophyLabel: ['FILOSOFIA', 'DE DESIGN'] as [string, string],
    philosophyItems: [
      { n: '01', text: 'Clareza antes da decoração' },
      { n: '02', text: 'Investigação antes de suposições' },
      { n: '03', text: 'Sistemas antes de ecrãs' },
      { n: '04', text: 'Acessibilidade de raiz' },
      { n: '05', text: 'Os produtos devem absorver a complexidade' },
    ],
    processNote: 'O processo importa tanto como o ofício.',
    methodLink: 'Ver como transformei isto num workflow de agente repetível: Agentic UX Flow',
    howIWorkEyebrow: 'Como Trabalho',
    howIWorkTitle: 'Da descoberta a uma decisão implementada',
    showLess: 'Mostrar menos',
    learnMore: 'Saber mais',
    phaseQuestionLabel: 'A pergunta',
    phaseDeliverablesLabel: 'Resultados',
    workPhases: [
      {
        id: 'discover', name: 'Descobrir',
        description: 'Perceber o que está a acontecer antes de propor o que vem a seguir.',
        deliverables: ['Entrevistas a stakeholders', 'Relatório de auditoria', 'Mapas de jornada'],
        detail: 'Começo por acompanhar o trabalho como é feito na prática, e não como o organograma o descreve. É normalmente nessa diferença que está o projeto. Procuro o momento em que alguém recorre a uma folha de cálculo ou a uma solução improvisada: a partir daí, o briefing quase se escreve sozinho.',
        question: 'O que não está a funcionar, e para quem?',
        proof: { label: 'Ver na fase de investigação do OneRAK', to: '/work/onerak' },
      },
      {
        id: 'define', name: 'Definir',
        description: 'Transformar descobertas num briefing com o qual toda a equipa se alinha.',
        deliverables: ['Personas', 'Declarações de problema', 'Métricas de sucesso'],
        detail: 'Escrevo a declaração do problema antes da persona. Isso mantém a persona ligada a uma decisão real, em vez de um mood board. Cada persona tem de mudar pelo menos um ecrã. Se não mudar, sai.',
        question: 'A definição de sucesso de quem estamos a desenhar?',
        proof: { label: 'Ver nas personas do fundo de força de trabalho', to: '/work/tamkeen' },
      },
      {
        id: 'design', name: 'Desenhar',
        description: 'Prototipar decisões.',
        deliverables: ['Wireframes', 'Protótipos', 'Design systems'],
        detail: 'Cada ecrã é construído à volta de uma decisão. Esboço a direção rejeitada ao lado da que foi lançada: argumentar contra a minha primeira ideia é normalmente o que me leva a uma segunda, melhor.',
        question: 'Isto resistiria a uma auditoria real?',
        proof: { label: 'Ver nas decisões-chave do Design System', to: '/work/design-system' },
      },
      {
        id: 'deliver', name: 'Entregar',
        description: 'Entregar algo que uma equipa consegue operar.',
        deliverables: ['Specs de handoff para dev', 'Ciclos de QA', 'Apoio ao lançamento'],
        detail: 'Mantenho-me presente nas primeiras semanas de uso real, depois da reunião de handoff. Os problemas de adoção aparecem como pequenas hesitações, e detetá-los cedo é a diferença entre uma funcionalidade lançada e uma funcionalidade usada.',
        question: 'Isto mudou a forma como as pessoas trabalham?',
        proof: { label: 'Ver isto nos resultados da IntelliForge', to: '/work/intelliforge' },
      },
    ],
    educationEyebrow: 'Formação Académica',
    degree: {
      master: 'Mestrado em Gestão de Design',
      bachelorGraphic: 'Licenciatura em Design Gráfico',
      bachelorDesign: 'Licenciatura em Design',
    },
    certificationsEyebrow: 'Certificações',
    languages: 'Fluente em português e inglês, com conhecimentos intermédios de espanhol e francês.',
  },
}

export default function About() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const [activePhase, setActivePhase] = useState(0)
  const [philosophyHover, setPhilosophyHover] = useState<number | null>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  // Scroll-linked brush: --brush-p (0 to 1) is set straight on the element, no re-render.
  // It draws in as the photo's bottom edge rises through the lower half of the viewport.
  useEffect(() => {
    const el = photoRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--brush-p', '1'); el.classList.add('brush-done'); return }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh - r.bottom) / (vh * 0.4)))
      el.style.setProperty('--brush-p', p.toFixed(3))
      el.classList.toggle('brush-done', p >= 0.999)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  const phaseCount = t.workPhases.length
  const phaseSwipe = useSwipe(() => setActivePhase(i => (i - 1 + phaseCount) % phaseCount), () => setActivePhase(i => (i + 1) % phaseCount))
  const onStepKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    setActivePhase(i => (i + (e.key === 'ArrowRight' ? 1 : -1) + phaseCount) % phaseCount)
  }

  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: '#FFFFFF', minHeight: '100vh' }}>
      <Nav />

      {/* ── ABOUT BIO ── */}
      <div style={{ position: 'relative', padding: 'clamp(172px,15vw,188px) 20px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(30px,4vw,46px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: '0 0 40px', maxWidth: 700 }}>
          {t.title}<TitleStop />
        </h1>

        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 320px', minWidth: 0 }}>
            {t.bio.map((p, i) => (
              <p key={i} style={{ fontSize: 18, lineHeight: 1.75, color: '#4A4F63', margin: '0 0 20px' }}>{p}</p>
            ))}
            <p style={{ fontSize: 16, lineHeight: 1.7, color: '#5A5F73', margin: 0 }}>{t.bioNote}</p>
          </div>
          <div className="about-photo-wrap" ref={photoRef}>
            <div className="about-photo" style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(120,150,255,0.18)', background: '#F2F6FF' }}>
              <img src={profileImg} alt="Nelson Lopes" width={1317} height={988} decoding="async" fetchPriority="high" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            {/* the thread: one brush stroke that starts on the photo's bottom-right corner and runs out onto the page; the orange dot arrives at its end */}
            <svg className="about-brush" viewBox="0 0 200 140" aria-hidden="true" focusable="false">
              <path d="M24 20C70 12 132 28 152 64C164 88 144 108 112 112" pathLength="1" fill="none" style={{ stroke: 'var(--color-thread)' }} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
              <circle className="about-brush-dot" cx="112" cy="112" r="8" />
            </svg>
          </div>
        </div>

        <div className="section-bar" aria-hidden="true" />

        <h2 style={sectionTitle}>{t.howIThinkTitle}</h2>
        <div style={{ columns: '2 340px', columnGap: 48 }}>
          {t.howIThink.map((p, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.75, color: '#4A4F63', margin: i === t.howIThink.length - 1 ? 0 : '0 0 20px' }}>{p}</p>
          ))}
        </div>

        <div aria-hidden="true" style={{ height: 80 }} />

        <div className="philosophy-layout">
          <PhilosophyFlower label={t.philosophyLabel} hovered={philosophyHover} onHover={setPhilosophyHover} />
          <div className="philosophy-list">
            {t.philosophyItems.map(({ n, text }, i) => {
              const isHovered = philosophyHover === i
              return (
                <div
                  key={n}
                  className="philosophy-row"
                  onMouseEnter={() => setPhilosophyHover(i)}
                  onMouseLeave={() => setPhilosophyHover(null)}
                  style={{
                    background: isHovered ? 'rgba(61,99,224,0.12)' : 'rgba(0,47,167,0.05)',
                    boxShadow: isHovered ? '0 6px 18px rgba(20,30,60,0.08)' : 'none',
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#001A5C', minWidth: 24, flexShrink: 0 }}>{n}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#12141F', minWidth: 0 }}>{text}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div aria-hidden="true" style={{ height: 80 }} />

        <div style={{ textAlign: 'center', maxWidth: 900, margin: '0 auto', padding: '24px 0' }}>
          <div aria-hidden="true" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 64, lineHeight: 1, color: 'var(--color-primary)', marginBottom: 4 }}>{'\u201C'}</div>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(22px,3vw,34px)', lineHeight: 1.35, letterSpacing: '-0.02em', color: 'var(--ink-headline)', margin: 0 }}>{t.pullQuote}</p>
        </div>

        <div className="section-bar" aria-hidden="true" />

        <h2 style={sectionTitle}>{t.beyondTitle}</h2>
        <div style={{ columns: '2 300px', columnGap: 40 }}>
          {t.beyond.map((p, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.75, color: '#4A4F63', margin: i === t.beyond.length - 1 ? 0 : '0 0 20px' }}>{p}</p>
          ))}
        </div>

        <div aria-hidden="true" style={{ height: 80 }} />

        <p style={{ textAlign: 'center', fontSize: 16, lineHeight: 1.7, color: '#5A5F73', maxWidth: 640, margin: '0 auto' }}>{t.closingNote}</p>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px 56px' }}><div className="section-bar" aria-hidden="true" style={{ margin: 0 }} /></div>

      {/* ── SKILLS ── */}
      <div style={{ position: 'relative', padding: '0 20px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={eyebrowWithTitle}>{t.skillsEyebrow}</div>
        <h2 style={sectionTitle}>{t.skillsTitle}</h2>
        <div className="skills-marquee">
          <div className="skills-marquee-track">
            <div className="skills-marquee-group">
              {t.skills.map(s => <span key={s} className="skills-card">{s}</span>)}
            </div>
            <div className="skills-marquee-group" aria-hidden="true">
              {t.skills.map(s => <span key={`${s}-dup`} className="skills-card">{s}</span>)}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 40 }}>
          <div style={{ ...eyebrow, marginBottom: 16 }}>{t.toolsEyebrow}</div>
          <div className="tm">
            {TOOL_TREE.map(g => (
              <section
                key={g.id}
                className="tm-group"
                style={{ ['--x' as string]: pct(g.x, TM_W), ['--y' as string]: pct(g.y, TM_H), ['--w' as string]: pct(g.w, TM_W), ['--h' as string]: pct(g.h, TM_H), ['--tint' as string]: g.tint } as React.CSSProperties}
              >
                <div className="tm-group-box">
                  <h3 className="tm-title">{t.toolsTitles[g.id]}</h3>
                  <ul className="tm-tools">
                    {g.tools.map(tool => {
                      const icon = TOOL_ICONS[tool.key]
                      return (
                        <li
                          key={tool.key}
                          className="tm-cell"
                          tabIndex={0}
                          style={{ ['--x' as string]: pct(tool.x, g.w), ['--y' as string]: pct(tool.y, g.h - TITLE_H), ['--w' as string]: pct(tool.w, g.w), ['--h' as string]: pct(tool.h, g.h - TITLE_H), ['--tool-color' as string]: icon ? icon.color : ZEROHEIGHT_COLOR } as React.CSSProperties}
                        >
                          <span className="tm-tile">
                            {icon ? (
                              <svg viewBox={icon.box} aria-hidden="true" className="tm-icon" style={iconSize(icon.box)}>
                                <path d={icon.path} fill="currentColor" />
                              </svg>
                            ) : (
                              <span aria-hidden="true" className="tm-icon tm-icon-mask" style={{ ['--tool-mask' as string]: `url(${zeroheightLogo})`, ['--iw' as string]: 24, ['--ih' as string]: 24 } as React.CSSProperties} />
                            )}
                            <span className="tm-name">{tool.name}</span>
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </section>
            ))}
          </div>
          <p className="tm-legend">{t.toolsLegend}</p>
        </div>
        <div style={{ marginTop: 40 }}>
          <div style={{ ...eyebrow, marginBottom: 16 }}>{t.methodologiesEyebrow}</div>
          <div className="methodologies-grid">
            {t.methodologies.map(m => {
              const v = METHOD_VISUALS[m.key]
              const { Icon } = v
              return (
                <div key={m.key} className="method-card" style={{ color: v.accent }}>
                  <Icon />
                  <div>
                    <div className="method-card-title">{m.title}</div>
                    <div className="method-card-subtitle">{m.subtitle}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 16, fontStyle: 'italic', color: '#5A5F73', maxWidth: 1200, margin: '0 auto 56px', padding: '0 20px' }}>{t.processNote}</p>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px 56px' }}><div className="section-bar" aria-hidden="true" style={{ margin: 0 }} /></div>

      {/* ── HOW I WORK ── */}
      <div style={{ position: 'relative', padding: '0 20px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={eyebrowWithTitle}>{t.howIWorkEyebrow}</div>
        <h2 style={sectionTitle}>{t.howIWorkTitle}</h2>
        <div className="phase-stepper">
          <div className="work-filter-track phase-track" role="tablist" aria-label={t.howIWorkTitle} onKeyDown={onStepKey}>
            {t.workPhases.map((phase, i) => (
              <button
                key={phase.id}
                type="button"
                role="tab"
                id={`phase-tab-${phase.id}`}
                aria-selected={i === activePhase}
                aria-controls="phase-panel"
                tabIndex={i === activePhase ? 0 : -1}
                className={`work-filter-tab${i === activePhase ? ' is-active' : ''}`}
                onClick={() => setActivePhase(i)}
              >
                <span className="phase-tab-n">{`0${i + 1}`}</span>{phase.name}
              </button>
            ))}
          </div>
          {(() => {
            const phase = t.workPhases[activePhase]
            return (
              <div {...phaseSwipe} id="phase-panel" role="tabpanel" aria-labelledby={`phase-tab-${phase.id}`} className={`${phaseSwipe.className} phase-panel`} key={phase.id}>
                <div className="phase-panel-main">
                  <div className="phase-label">{t.phaseQuestionLabel}</div>
                  <p className="phase-panel-q">{phase.question}</p>
                  <p className="phase-panel-body"><span className="phase-lead">{phase.description}</span> {phase.detail}</p>
                </div>
                <div className="phase-panel-side">
                  <div className="phase-label">{t.phaseDeliverablesLabel}</div>
                  <ul className="phase-panel-list">
                    {phase.deliverables.map(d => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="phase-panel-links">
                    <Link to={phase.proof.to} className="hs-cta">{phase.proof.label}<ChevronRight size={15} /></Link>
                    {phase.id === 'define' && (
                      <Link to="/work/agentic-ux-flow" className="hs-cta">{t.methodLink}<ChevronRight size={15} /></Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px 56px' }}><div className="section-bar" aria-hidden="true" style={{ margin: 0 }} /></div>

      {/* ── EDUCATION ── */}
      <div style={{ position: 'relative', padding: '0 20px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={eyebrowStandalone}>{t.educationEyebrow}</div>
        <div className="rg-edu" style={{ marginBottom: 60 }}>
          {education.map(({ degreeKey, school, logo }) => (
            <div key={degreeKey} style={{ display: 'flex', alignItems: 'center', gap: 14, borderRadius: 16, padding: 22, background: 'rgba(0, 47, 167, 0.05)' }}>
              <div style={thumb}><img src={logo} alt="" style={thumbImg} /></div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#12141F', marginBottom: 4 }}>{t.degree[degreeKey as keyof typeof t.degree]}</div>
                <div style={{ fontSize: 14, color: '#5A5F73' }}>{school}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CERTIFICATIONS */}
        <div style={eyebrowStandalone}>{t.certificationsEyebrow}</div>
        <div className="cert-marquee">
          <div className="cert-marquee-track">
            {[0, 1].map(dup => (
              <div className="cert-marquee-group" key={dup} aria-hidden={dup === 1}>
                {certifications.map(({ title, org }) => (
                  <div key={title} className="cert-card">
                    <div>
                      <div className="cert-title">{title}</div>
                      <div style={{ fontSize: 14, color: '#5A5F73' }}>{lang === 'pt' ? org.replace('Sep','set.').replace('May','mai.').replace('Jan','jan.') : org}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: '#5A5F73' }}>
          {t.languages}
        </div>
      </div>

      <Footer />
    </div>
  )
}
