# Precision Cyber-Quant Lab — Portfólio Técnico (`@SrSatriano`)

Site técnico interativo em **Next.js (App Router, exportação estática)** focado exclusivamente em **engenharia de sistemas, baixa latência, IA local e cibersegurança por design**.

**No ar:** [srsatriano.github.io/portfolio-matheus-satriano](https://srsatriano.github.io/portfolio-matheus-satriano/)

## O que o laboratório entrega

| Módulo | O que oferece |
|---|---|
| **Hero Live Lab (Canvas 60 FPS)** | Simulador interativo de Order Book + curva de latência p99 + **Risk Engine Gatekeeper** com injeção de rajada (`+500 Burst`), ordem tóxica (`NaN`/negativo) e **Kill-Switch fail-closed** sincronizado com a barra global |
| **Command Palette (`Ctrl+K` / `⌘K`)** | Navegação instantânea por teclado para módulos, protocolos `P-01..P-07` e ações do laboratório |
| **Security & Governance Workbench** | Inspetor interativo dos **7 Protocolos AppSec** com 3 visões (`Invariantes`, `Contrato & Código` copiável e `Testes Hostis TDD`) + trilha do Pipeline de 5 Fases |
| **Interactive Engineering Bento** | Terminal interativo (`whoami`, `protocols`, `bench --avx512`, `audit`, `ls`), benchmark comparativo Scalar vs AVX-512 (8-wide) e topologia interativa em 5 camadas |
| **Open-Source Module Registry** | Vitrine cirúrgica dos **12 módulos MIT** curados com busca, filtros por frente e selos de CI |

## Segurança & Verificação (Protocolo P-02)

- Allowlist estrita de URLs (`lib/security.ts`), sanitização anti-*script-breakout* de JSON-LD, CSP estática em `app/layout.tsx` e `ErrorBoundary` por seção.
- Suíte automatizada em `tests/security-and-catalog.test.ts` validando segurança XSS, integridade de contratos, exclusão de repositórios privados pessoais e ausência total de conteúdo comercial.
- Governança persistente em [`SECURITY.md`](SECURITY.md) e [`memorias/`](memorias/).

## Comandos CLI

```bash
npm install
npm run dev        # http://localhost:3000
npm run verify     # typecheck + testes de segurança/contratos + build estático (out/)
```

MIT © Matheus Rodrigues Satriano
