// Short names for the "On this page" index, keyed by the full H2 text (EN and PT).
// Anything not listed falls back to the part before the dash.
const labels: Record<string, string> = {
  "Outlining the Research": "Research",
  "Define — Personas and Decision Maps": "Define",
  "Information Architecture — The 7-Tab Control Plane": "Information architecture",
  "Key Feature Decisions — and What We Rejected": "Key decisions",
  "Prototypes and Design Iterations — Three Rounds of Testing": "Prototypes and testing",
  "Concluding with Impact": "Impact",
  "The method behind it": "Method",
  "What's Next": "What's next",
  "Showcasing the Design Process": "Design process",
  "Design System First": "Design system",
  "Key Decisions — What We Rejected": "Key decisions",
  "The Redesigned Experience": "Redesign",
  "Aligning teams around the highest-impact opportunities": "Alignment",
  "Product Strategy — Four Annual Phases": "Product strategy",
  "Information Architecture — External Platform (7 Sections)": "Information architecture",
  "External Personas & Internal Roles": "Personas and roles",
  "Design System as Infrastructure": "Design system",
  "Final Solution — Today's Ecosystem": "Final solution",
  "Phase 1 — Building the Foundation": "Phase 1: Foundation",
  "Phase 2 — From Documentation to Agentic-Ready": "Phase 2: Agentic-ready",
  "Phase 2: from documentation to agent-ready": "Phase 2: Agentic-ready",
  "Fase 2: da documentação a pronto para agentes": "Fase 2: Pronto para agentes",
  "Validation and continuous iteration": "Validation",
  "Validação e iteração contínua": "Validação",
  "Where it has been used": "Where it's used",
  "Where it stands": "Status",
  "The system in numbers": "In numbers",
  "My Role — Lead UX/UI Designer": "My role",
  "Solution Highlights — 8 Core Product Areas": "Solution highlights",
  "RTL & Bidirectional Design": "RTL design",
  "Project at a Glance": "At a glance",
  "Two Phases of the Same Reimagine": "Two phases",
  "Success Metrics — Hypotheses": "Success metrics",
  "How I'd Validate This Next": "Validation",
  "Behind the Process": "Process",
  "O Ponto de Partida": "Ponto de partida",
  "Delinear a Investigação": "Investigação",
  "Definir — Personas e Mapas de Decisão": "Definir",
  "Arquitetura de Informação — O Control Plane de 7 Separadores": "Arquitetura de informação",
  "Decisões-Chave de Funcionalidades — e o Que Rejeitámos": "Decisões-chave",
  "Protótipos e Iterações de Design — Três Rondas de Testes": "Protótipos e testes",
  "Concluir com Impacto": "Impacto",
  "O método por trás": "Método",
  "O Que Vem a Seguir": "A seguir",
  "Mostrar o Processo de Design": "Processo de design",
  "Design System Primeiro": "Design system",
  "Decisões Chave — O Que Rejeitámos": "Decisões-chave",
  "A Experiência Redesenhada": "Redesenho",
  "Alinhar equipas à volta das oportunidades de maior impacto": "Alinhamento",
  "Estratégia de Produto — Quatro Fases Anuais": "Estratégia de produto",
  "Arquitetura de Informação — Plataforma Externa (7 Secções)": "Arquitetura de informação",
  "Personas Externas e Papéis Internos": "Personas e papéis",
  "Design System como Infraestrutura": "Design system",
  "Solução Final — O Ecossistema de Hoje": "Solução final",
  "Fase 1 — Construir a Fundação": "Fase 1: Fundação",
  "Fase 2 — De Documentação a Pronto para Agentes": "Fase 2: Pronto para agentes",
  "Onde já foi usado": "Onde é usado",
  "Em que ponto está": "Estado",
  "O sistema em números": "Em números",
  "A Minha Função — Lead UX/UI Designer": "A minha função",
  "Destaques da Solução — 8 Áreas de Produto Principais": "Destaques da solução",
  "Design RTL e Bidirecional": "Design RTL",
  "O Projeto em Resumo": "Em resumo",
  "Duas Fases da Mesma Reimaginação": "Duas fases",
  "Métricas de Sucesso — Hipóteses": "Métricas de sucesso",
  "Como Validaria Isto a Seguir": "Validação",
  "Por Trás do Processo": "Processo",
}

// Lookup ignores case and the dash/colon between title and subtitle, so heading copy can change without breaking the map.
const norm = (t: string) => t.toLowerCase().replace(/\s*[—–:]\s*/g, ' ').replace(/\s+/g, ' ').trim()
const byNorm: Record<string, string> = Object.fromEntries(Object.entries(labels).map(([k, v]) => [norm(k), v]))

export function tocLabel(text: string): string {
  const full = text.trim()
  const hit = byNorm[norm(full)]
  if (hit) return hit
  const parts = full.split(/\s[—–]\s|:\s/)
  if (parts.length > 1) return /^(phase|fase)\s*\d/i.test(parts[0]) ? parts[1] : parts[0]
  return full
}
