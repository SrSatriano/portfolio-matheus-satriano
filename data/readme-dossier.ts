export const focusDirections = [
  {
    direction: "Cibersegurança por design",
    code: "Zero Trust, allowlist de protocolos, CSP/headers restritivos, RLS multi-tenant, DPAPI/Keychain e TDD com testes de abuso.",
  },
  {
    direction: "Baixa latência & Quant",
    code: "C++20, Rust, AVX-512, Risk Engine determinístico, zero look-ahead bias, Kill-Switch e benchmarks reproduzíveis.",
  },
  {
    direction: "IA local & Guardrails",
    code: "RAG offline, Ollama, servidor MCP, proteção anti-Prompt Injection e avaliação adversarial de alucinações.",
  },
  {
    direction: "Produto desktop & Web",
    code: "BibleCinemaOS Studio Pro, CortaLive Pro, Next.js 15, PySide6 sem UI freeze, acessibilidade WCAG 4.5:1 e releases SHA-256.",
  },
  {
    direction: "Infraestrutura soberana",
    code: "Docker, Ansible, eBPF, GitOps, logs Zstd e sistemas operáveis localmente sem dependência cega de nuvem.",
  },
];

export const engineeringLayers = [
  {
    layer: "Contratos",
    preference: "esqueleto, interfaces, DTOs e schemas validados antes de qualquer lógica (Anti-Vibe Coding)",
  },
  {
    layer: "Blindagem & TDD",
    preference: "suíte Red-Green-Refactor cobrindo caminho feliz, concorrência e vetores de abuso (XSS, NaN, cross-tenant, path traversal)",
  },
  {
    layer: "Core & Dados",
    preference: "código explícito com early returns, precisão decimal para dinheiro (zero float), SQLite WAL/FTS5 e Postgres/Redis quando a carga pede",
  },
  {
    layer: "Interface & A11y",
    preference: "Next.js, Ratatui, Jetpack Compose ou PySide6 — sem travar a UI thread e com Error Boundaries e contraste WCAG",
  },
  {
    layer: "IA & Risco",
    preference: "modelos sugerem; motores determinísticos validam schema, margem e limites antes de agir",
  },
  {
    layer: "Governança",
    preference: "CLI reproduzível, CI automatizado, SECURITY.md, zero segredos no bundle e memórias vivas em memorias/",
  },
];

export const lhnReadmeLayers = [
  {
    label: "01 · Ingestão",
    text: "Bybit V5 (REST + WebSocket) normalizado com heartbeat e chaves sem permissão de saque.",
  },
  {
    label: "02 · IA Local",
    text: "features causais (zero look-ahead bias), Keras/TensorFlow e sidecar LLM perto dos dados.",
  },
  {
    label: "03 · Risk Engine",
    text: "gatekeeper determinístico validando drawdown diário, margem, schema e trava Fat-Finger.",
  },
  {
    label: "04 · OMS & Operação",
    text: "execução idempotente, painel Next.js (:9090), LHN Mirror Android e Kill-Switch CLI.",
  },
  {
    label: "05 · Reconciliação",
    text: "workspace local com replay, backfill, auditoria append-only e telemetria contínua.",
  },
];

export const stackDossierGroups = [
  {
    label: "Linguagens e core",
    items: [
      "Python",
      "Rust",
      "C++20",
      "TypeScript",
      "Go",
      "Kotlin",
      "Java",
      "JavaScript",
      "Solidity",
      "Luau (--!strict)",
      "Bash",
      "MQL5",
      "SIMD / AVX-512",
      "CUDA",
    ],
  },
  {
    label: "Cibersegurança, testes & governança",
    items: [
      "OWASP Web / API / LLM / MASVS",
      "CSP & Headers Fail-Closed",
      "RLS Multi-Tenant",
      "HMAC-SHA256 & Idempotency-Key",
      "Windows DPAPI / Keystore",
      "ACID / Double-Entry",
      "TDD & Abuse Tests",
      "Pytest / Node Test",
      "GitHub Actions CI",
    ],
  },
  {
    label: "Web, APIs, desktop & mobile",
    items: [
      "FastAPI",
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Node.js",
      "Jetpack Compose",
      "PySide6",
      "Electron",
      "SQLite (FTS5/WAL)",
      "PostgreSQL",
      "Redis",
      "Pydantic",
      "WebSocket",
      "Recharts",
    ],
  },
  {
    label: "IA, mídia e automação",
    items: [
      "MCP (Model Context Protocol)",
      "Ollama",
      "vLLM",
      "Whisper",
      "FFmpeg",
      "LangChain",
      "TensorFlow / Keras",
      "PyTorch",
      "RAG offline",
      "OCR fiscal BR",
      "DaVinci Resolve (OTIO)",
    ],
  },
  {
    label: "Infra, mercado & Web3",
    items: [
      "Docker",
      "Ansible",
      "Linux",
      "Nginx",
      "GitOps",
      "eBPF",
      "QEMU/KVM",
      "Prometheus & Grafana",
      "Zstd",
      "Bybit V5",
      "Order Book / Risk Engine",
      "Hardhat & Circom (ZK)",
    ],
  },
];
