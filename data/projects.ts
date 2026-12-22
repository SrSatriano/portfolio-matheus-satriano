const GH = "https://github.com/SrSatriano";

export function githubUrl(slug: string) {
  return `${GH}/${slug}`;
}

/** Sistema principal — LHN Sovereign V90 */
export const flagshipLHN = {
  slug: "LHN-V90-IA",
  title: "LHN Sovereign V90",
  subtitle: "Terminal quantitativo em 5 camadas com Risk Engine determinístico",
  tagline:
    "Estação local para pesquisa, backtest sem viés e execução controlada em perpétuos Bybit V5 — FastAPI, Next.js, IA local (Keras/TensorFlow) e gatekeeper de risco com Kill-Switch.",
  url: `${GH}/LHN-V90-IA`,
  license: "Source-available · PolyForm Noncommercial",
  stack: [
    "Python",
    "FastAPI",
    "Next.js",
    "Bybit V5",
    "WebSocket",
    "Risk Engine",
    "TensorFlow",
    "SQLite",
  ],
  features: [
    "Arquitetura em 5 camadas: Ingestão → IA Local → Risk Engine → OMS → Reconciliação",
    "Risk Engine como gatekeeper obrigatório: drawdown diário, margem, trava Fat-Finger e Kill-Switch",
    "Feeds Bybit V5 REST + WebSocket com chaves sem permissão de saque e heartbeat ativo",
    "Painel Next.js (:9090) + backend FastAPI (:9002) + app Android LHN Mirror na rede local",
    "Replay, backfill, auditoria local em workspace versionável e escudo C++ opcional",
  ],
  ports: { frontend: 9090, backend: 9002 },
};

export const lhnNexusMeta = {
  title: "Ecossistema LHN Nexus",
  url: "https://lhnnexus.com/pt",
  launchLabel: "15 fev 2027 · 00h (Brasília)",
  fronts: [
    {
      name: "LHN Holding",
      href: "https://lhnnexus.com/pt",
      summary: "Visão institucional do grupo, pilares e governança das frentes.",
      status: "Vitrine publicada",
      accent: "#fbbf24",
    },
    {
      name: "LHN Finance",
      href: "https://lhnnexus.com/pt/finance",
      summary: "Mesa analítica com simuladores de alocação, dividendos, risco e notícias.",
      status: "Demonstração",
      accent: "#22d3ee",
    },
    {
      name: "Nexus CRM",
      href: "https://lhnnexus.com/pt/nexus",
      summary: "Pipeline comercial com automação e arquitetura multiagente.",
      status: "Liberação no lançamento",
      accent: "#a78bfa",
    },
    {
      name: "CortaLive Pro",
      href: "https://lhnnexus.com/pt/cortalive",
      summary: "Gravação de lives, cortes verticais até 4K com IA e publicação agendada.",
      status: "Em produção",
      accent: "#f472b6",
    },
  ],
  engineering: ["Next.js 15", "React 19", "TypeScript", "CSP fail-closed", "9 idiomas", "Vercel"],
};

export const profile = {
  name: "Matheus Rodrigues Satriano",
  role: "Engenheiro de Software · Back-End, Quant & Cibersegurança",
  headline: "Back-End · Sistemas Quant · IA Local · Cibersegurança por Design",
  bio: "Graduando em Ciência da Computação. Projeto sistemas sob contratos formais, TDD com testes hostis e segurança por design: LHN Sovereign V90, ecossistema LHN Nexus, BibleCinemaOS Studio Pro, CortaLive Pro e 46 repositórios públicos em pt-BR.",
  email: "matheussatriano@hotmail.com",
  linkedin: "https://www.linkedin.com/in/matheus-rodrigues-satriano",
  github: "https://github.com/SrSatriano",
  gdev: "https://g.dev/satriano",
  buymeacoffee: "https://www.buymeacoffee.com/matheussatriano",
  portfolioUrl: "https://srsatriano.github.io/portfolio-matheus-satriano/",
  lhnNexusUrl: "https://lhnnexus.com/pt",
};
