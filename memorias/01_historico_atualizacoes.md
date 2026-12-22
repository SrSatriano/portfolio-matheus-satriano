# Histórico de Atualizações — Portfólio Matheus Rodrigues Satriano

## [2026-12-22 - PORTFOLIO-GOV-03] Síntese Benchmark (Dark/Light, PT/EN, Dossiês Privados, Radar 6 Eixos, Slide-Over Drawer & Atalhos)

- **Arquivos Afetados:**
  - Novos componentes: `components/ConstellationBg.tsx`, `components/TechMarquee.tsx`, `components/CaseStudiesSection.tsx`, `components/ProjectDrawer.tsx`, `components/CapabilityRadar.tsx`, `components/ShortcutsModal.tsx`
  - Atualizados: `app/globals.css`, `app/page.tsx`, `components/LabContext.tsx`, `components/Nav.tsx`, `components/HeroLab.tsx`, `components/MatchingEngineCanvas.tsx`, `components/ProtocolWorkbench.tsx`, `components/EngineeringBento.tsx`, `components/ModuleRegistry.tsx`, `components/TechContact.tsx`, `components/CommandPalette.tsx`, `components/Footer.tsx`, `components/Icon.tsx`, `data/catalog.json`, `data/catalog.ts`, `lib/catalog-contract.ts`, `tests/security-and-catalog.test.ts`
- **O que foi feito:**
  - **Estudos de Caso Privados (`CaseStudiesSection.tsx` + `ProjectDrawer.tsx`):** 4 dossiês arquiteturais (`CS-01`..`CS-04`) com diagramas SVG de 5 estágios (`FIG. 01`..`FIG. 04`), seção explícita de *Desafio* e *Hardening*, badge `Private Core` e gaveta lateral slide-over sem expor links ou slugs de repositórios privados.
  - **Tema Dark (`Obsidian`) / Light (`Swiss Technical Paper`) + Bilíngue `PT`/`EN`:** controles na barra superior e atalhos globais (`T` para tema, `L` para idioma, `?` para guia de atalhos, `Ctrl+K` para Command Palette), preservando consoles de código, canvas e diagramas como ilhas escuras de alto contraste (`.console-island`).
  - **Visual & Interatividade Elevada:** fundo de constelação interativa no Hero (`ConstellationBg`), faixa contínua de stack (`TechMarquee`), **Radar de Capacidades em 6 Eixos (`CapabilityRadar`)** no Bento 7/5 + 5/7, comando `cases` no terminal interativo, **Ficha Técnica** e bloco de **Leituras & Referências Core** (*DDIA*, *Systems Performance*, *OWASP*, *C++ Concurrency in Action*).
- **Validação:**
  - `npm run verify`: `tsc --noEmit`, 9/9 testes passando (`case_studies`, `readings`, segurança P-02, privacidade e anti-comercial) e build estático em `129 kB` First Load JS.

## [2026-12-22 - PORTFOLIO-GOV-02] Redesign Precision Cyber-Quant Lab, Limpeza Comercial e Remoção de Framer Motion Stall

- **Arquivos Afetados:**
  - `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `tailwind.config.ts`
  - `components/LabContext.tsx`, `components/SpotlightCard.tsx`, `components/MatchingEngineCanvas.tsx`, `components/HeroLab.tsx`, `components/Nav.tsx`, `components/CommandPalette.tsx`, `components/ProtocolWorkbench.tsx`, `components/EngineeringBento.tsx`, `components/ModuleRegistry.tsx`, `components/TechContact.tsx`, `components/Footer.tsx`, `components/ErrorBoundary.tsx`, `components/cinematic/ScrollProgress.tsx`
  - `data/catalog.json`, `data/catalog.ts`, `data/projects.ts`, `lib/catalog-contract.ts`, `tests/security-and-catalog.test.ts`, `README.md`
  - Removidos todos os componentes comerciais/legados (`CortaLive.tsx`, `EcosystemShowcase.tsx`, `FlagshipLHN.tsx`, `Chapters.tsx`, `About.tsx`, `Numbers.tsx`, `Stack.tsx`, `ProjectExplorer.tsx`, `ProjectCard.tsx`, `data/readme-dossier.ts`).
- **O que foi feito:**
  - **Estética Precision Cyber-Quant Lab:** paleta `#040508` Obsidian & Tungsten + Phosphor Emerald / Signal Amber / Rose, mouse-tracking spotlight cards e zero cards genéricos repetitivos.
  - **Live Matching Engine & Risk Gatekeeper (`MatchingEngineCanvas.tsx`):** simulador 60 FPS em `<canvas>` com Depth Book, latência p99, `+500 Burst`, injeção de `Toxic Order` (`NaN`/negativo) bloqueada ao vivo e `KILL-SWITCH` fail-closed sincronizado com a barra de status global (`ARMED` / `HALTED`).
  - **Command Palette (`⌘K` / `Ctrl+K`):** navegação por teclado para módulos, protocolos `P-01..P-07` e ações do laboratório com captura global de `Escape`.
  - **Security & Governance Workbench (`ProtocolWorkbench.tsx`):** inspetor IDE dos 7 protocolos com abas `Invariantes`, `Contrato & Código` copiável e `Testes Hostis (TDD)` + trilha de 5 fases.
  - **Interactive Engineering Bento (`EngineeringBento.tsx`):** terminal interativo real (`whoami`, `protocols`, `bench --avx512`, `audit`, `ls`), benchmark comparativo Scalar vs AVX-512 e topologia clicável em 5 camadas.
  - **Curadoria 100% Técnica:** somente os 12 módulos open-source MIT (0 anúncios de venda, 0 Buy Me a Coffee, 0 repositórios pessoais privados).
  - **Fix de Hidratação/Performance:** substituídas animações `framer-motion@12` que travavam em `opacity: 0` no React 18 por CSS/RAF nativo — First Load JS reduzido de `174 kB` para `115 kB` (-34%).
- **Validação de Segurança & QA:**
  - 9/9 testes passando em `npm test` (incluindo guarda anti-vazamento de repos privados e anti-termos comerciais).
  - QA completo no navegador (desktop 1440px e mobile 390px): 0 erros de console, 0 violações CSP, 0 overflow, Canvas + Kill-Switch + `⌘K` + Terminal + Workbench verificados.

## [2026-12-22 - PORTFOLIO-GOV-01] Fundação de Segurança P-02, Testes e Memórias
- Introdução de `lib/security.ts`, `lib/catalog-contract.ts`, CSP estática, `ErrorBoundary`, `SECURITY.md` e `memorias/`.
