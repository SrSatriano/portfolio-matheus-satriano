# Arquitetura e História — Portfólio Precision Cyber-Quant Lab

## 1. Visão Geral
Site estático interativo em **Next.js 14 (App Router, `output: "export"`)**, **TypeScript strict** e **Tailwind CSS**, projetado como um **Precision Cyber-Quant Lab** 100% técnico (sem anúncios comerciais e sem exposição de repositórios privados). Publicado em `https://srsatriano.github.io/portfolio-matheus-satriano/`.

## 2. Arquitetura de Componentes & Estado
```text
data/catalog.json (sincronizado com SrSatriano/SrSatriano -> 12 módulos MIT + 4 escopos privados + 7 protocolos + 4 leituras)
        │
        ▼
lib/security.ts         (allowlist URLs + serializeJsonLd anti-breakout)
lib/catalog-contract.ts (validateCatalogData + filterAndSortProjects)
        │
        ▼
app/layout.tsx (CSP estática + Bricolage Grotesque / IBM Plex Sans / JetBrains Mono)
        │
        ▼
LabProvider (Dark/Light [T], PT/EN [L], Kill-Switch, Burst/Toxic, Palette [⌘K], Shortcuts [?], ProjectDrawer)
  ├── Nav + CommandPalette + ProjectDrawer + ShortcutsModal
  ├── HeroLab (ConstellationBg + MatchingEngineCanvas 60 FPS + Risk Gatekeeper)
  ├── TechMarquee (faixa infinita de stack core)
  ├── CaseStudiesSection (4 dossiês Private Core com diagramas SVG 5 estágios -> ProjectDrawer)
  ├── ProtocolWorkbench (7 protocolos: Invariantes | Contrato & Código | Testes Hostis TDD)
  ├── EngineeringBento (Shell interativo + Benchmark AVX-512 + CapabilityRadar 6 eixos + Topologia 5 camadas)
  ├── ModuleRegistry (12 módulos MIT curados com Spotlight, filtros e inspeção no Drawer)
  └── TechContact (Ficha Técnica + Leituras Core + Contato Direto) + Footer
```

## 3. Postura de Segurança Web (Protocolo P-02)
- **Zero Trust no cliente:** `safeExternalUrl()` em todos os links externos, `serializeJsonLd()` escapando `<`, `>`, `&` e separadores Unicode.
- **CSP e Referrer:** política restritiva (`object-src 'none'`, `base-uri 'self'`, `form-action 'none'`) e `strict-origin-when-cross-origin`.
- **Error Boundaries & Privacidade:** cada seção isolada por `ErrorBoundary`; testes automatizados garantem que nenhum dos 6 repositórios pessoais privatizados nem termos comerciais entrem no catálogo.
- **Performance:** animações nativas CSS + `requestAnimationFrame` sem overhead de Framer Motion (~115 kB First Load JS).
