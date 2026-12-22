# Portfólio — Matheus Rodrigues Satriano

Site estático em **Next.js (App Router)** que reúne meus **7 Protocolos de Engenharia & Cibersegurança**, o **BibleCinemaOS Studio Pro**, o **ecossistema LHN Nexus**, o **CortaLive Pro**, o **LHN Sovereign V90** e todos os **46 repositórios públicos** no GitHub.

**No ar:** [srsatriano.github.io/portfolio-matheus-satriano](https://srsatriano.github.io/portfolio-matheus-satriano/)

## O que tem na página

| Seção | O que mostra |
|---|---|
| Abertura | identidade, console de governança, métricas atualizadas e atalho para lançamentos |
| Protocolos AppSec | matriz interativa dos 7 domínios (SaaS, Web, FinTech, IA/Quant, Mobile, Desktop, Luau) + pipeline de 5 fases |
| Ecossistema | BibleCinemaOS Studio Pro v1.11.0 (hardening desktop DPAPI/WCAG) e portal LHN Nexus (`lhnnexus.com`) |
| CortaLive | fluxo de corte, celular animado, prova em produção (Afiado Games), Básico × Pro e downloads |
| LHN V90 | arquitetura em 5 camadas com Risk Engine Gatekeeper e Kill-Switch |
| Projetos | todos os 46 repositórios públicos com busca (`/`), filtro por frente, atalhos e ordenação |
| Em números | KPIs, distribuição por frente, linguagens e linha do tempo (2023–2026) |
| Sobre, Stack, Contato | princípios de engenharia, ferramentas e canais verificados |

## Engenharia, Segurança & Governança (Protocolo P-02)

- **Allowlist de URLs & Anti-XSS:** `lib/security.ts` restringe links externos a `https:`, `http:` e `mailto:` e sanitiza JSON-LD contra *script-breakout*.
- **Contratos validados em runtime:** `lib/catalog-contract.ts` valida schema, datas ISO, duplicidade e segurança de URLs de `data/catalog.json`.
- **CSP e Error Boundaries:** política CSP estática + `Referrer-Policy` em `app/layout.tsx` e isolamento por seção via `components/ErrorBoundary.tsx`.
- **Testes automatizados (TDD & abuso):** `tests/security-and-catalog.test.ts` rodando nativamente em Node (`npm test`) sem dependências extras.
- **Memórias persistentes:** governança viva em [`memorias/`](memorias/) e política em [`SECURITY.md`](SECURITY.md).

## De onde vêm os dados

`data/catalog.json` é a mesma base que gera o README do perfil ([SrSatriano/SrSatriano](https://github.com/SrSatriano/SrSatriano) → `data/projects.json`). Cards, filtros, protocolos, contagens, gráficos e linha do tempo são derivados diretamente dele (`data/catalog.ts`).

## Comandos CLI

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm test           # testes unitários + segurança XSS/contratos
npm run build      # exportação estática em out/
```

## Deploy

Push na `main` dispara `.github/workflows/deploy-pages.yml` com gates obrigatórios de `typecheck`, `test` e `build` antes do deploy no GitHub Pages.

MIT © Matheus Rodrigues Satriano
