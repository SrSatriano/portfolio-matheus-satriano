# Histórico de Atualizações — Portfólio Matheus Rodrigues Satriano

## [2026-12-22 - PORTFOLIO-GOV-01] Redesign Sovereign Systems, 7 Protocolos AppSec, BibleCinemaOS e Hardening Web (P-02)

- **Arquivos Afetados:**
  - `data/catalog.json`, `data/catalog.ts`, `data/projects.ts`, `data/readme-dossier.ts`
  - `lib/security.ts`, `lib/catalog-contract.ts`
  - `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `tailwind.config.ts`
  - `components/EngineeringProtocols.tsx`, `components/EcosystemShowcase.tsx`, `components/ErrorBoundary.tsx`
  - `components/Hero.tsx`, `components/Nav.tsx`, `components/CortaLive.tsx`, `components/FlagshipLHN.tsx`, `components/ProjectExplorer.tsx`, `components/ProjectCard.tsx`, `components/Numbers.tsx`, `components/About.tsx`, `components/Contact.tsx`, `components/Footer.tsx`, `components/Icon.tsx`
  - `tests/security-and-catalog.test.ts`, `tsconfig.test.json`, `package.json`, `.github/workflows/deploy-pages.yml`, `SECURITY.md`, `.gitignore`
- **O que foi feito:**
  - **Identidade Visual & Tipografia:** migração para `Bricolage Grotesque` + `IBM Plex Sans` + `JetBrains Mono`, paleta Obsidian/Cyan/Emerald/Amber harmonizada com a fotografia hero, bordas especulares (`specular-top`), hover elevation e anéis de foco acessíveis.
  - **Seção Interativa dos 7 Protocolos (`EngineeringProtocols.tsx`):** matriz interativa (`role="tablist"` / `role="tabpanel"`) cobrindo `P-01` a `P-07` com invariantes de segurança, bateria TDD/abuso, links diretos para repositórios reais e o **Pipeline Governado de 5 Fases**.
  - **Ecossistema Completo (`EcosystemShowcase.tsx` + `CortaLive.tsx` + `FlagshipLHN.tsx`):** inclusão do **BibleCinemaOS Studio Pro v1.11.0** (com selos de auditoria desktop DPAPI/anti-`../`/WCAG 4.5:1), portal **LHN Nexus (`lhnnexus.com`)**, prova em produção do **CortaLive Pro (Afiado Games)** e arquitetura em **5 camadas com Risk Engine Gatekeeper** no LHN Sovereign V90.
  - **Hardening Web (Protocolo P-02):** `lib/security.ts` (allowlist de URLs + `serializeJsonLd` anti-breakout), validação runtime de contratos em `lib/catalog-contract.ts`, CSP estática + `strict-origin-when-cross-origin` em `app/layout.tsx`, `ErrorBoundary` por seção, busca com atalho `/`, ordenação e limite defensivo de entrada.
  - **TDD & CI:** 10 testes em `tests/security-and-catalog.test.ts` (sem dependências extras, rodando em Node nativo) e gates obrigatórios (`typecheck` → `test` → `build`) antes do deploy no GitHub Pages.
- **Motivo / Demanda:**
  - Aplicar integralmente os fundamentos de engenharia, cibersegurança e governança no portfólio e elevar o visual e a interatividade com dados atualizados de dezembro de 2026.
- **Impactos / Breaking Changes:**
  - Nenhum breaking change; exportação estática `out/` continua compatível com GitHub Pages em `/portfolio-matheus-satriano`.
- **Validação de Segurança Web:**
  - Allowlist bloqueia `javascript:`, `data:`, `vbscript:` e caracteres de controle em todos os links externos.
  - `serializeJsonLd()` neutraliza `</script>` no bloco JSON-LD.
  - Zero segredos ou variáveis privadas no bundle; `.gitignore` bloqueia `.env`, chaves e `.test-dist`.
