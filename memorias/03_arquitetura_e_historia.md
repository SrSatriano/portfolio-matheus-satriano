# Arquitetura e História — Portfólio Precision Cyber-Quant Lab

## 1. Visão Geral
Site estático interativo em **Next.js 14 (App Router, `output: "export"`)**, **TypeScript strict** e **Tailwind CSS**, projetado como um **Precision Cyber-Quant Lab** 100% técnico (sem anúncios comerciais e sem exposição de repositórios privados). Publicado em `https://srsatriano.github.io/portfolio-matheus-satriano/`.

## 2. Arquitetura de Componentes & Estado
```text
data/catalog.json (sincronizado com SrSatriano/SrSatriano -> 12 módulos MIT + 7 protocolos)
        │
        ▼
lib/security.ts         (allowlist URLs + serializeJsonLd anti-breakout)
lib/catalog-contract.ts (validateCatalogData + filterAndSortProjects)
        │
        ▼
app/layout.tsx (CSP estática + Bricolage Grotesque / IBM Plex Sans / JetBrains Mono)
        │
        ▼
LabProvider (Kill-Switch global, Burst/Toxic triggers, Command Palette ⌘K, Protocolo ativo)
  ├── Nav + CommandPalette (Ctrl+K / ⌘K)
  ├── HeroLab + MatchingEngineCanvas (Canvas 60 FPS + Risk Gatekeeper + Kill-Switch)
  ├── ProtocolWorkbench (7 protocolos: Invariantes | Contrato & Código | Testes Hostis TDD)
  ├── EngineeringBento (Shell interativo + Benchmark AVX-512 + Topologia 5 camadas)
  ├── ModuleRegistry (12 módulos MIT curados com Spotlight, busca e filtros)
  └── TechContact + Footer
```

## 3. Postura de Segurança Web (Protocolo P-02)
- **Zero Trust no cliente:** `safeExternalUrl()` em todos os links externos, `serializeJsonLd()` escapando `<`, `>`, `&` e separadores Unicode.
- **CSP e Referrer:** política restritiva (`object-src 'none'`, `base-uri 'self'`, `form-action 'none'`) e `strict-origin-when-cross-origin`.
- **Error Boundaries & Privacidade:** cada seção isolada por `ErrorBoundary`; testes automatizados garantem que nenhum dos 6 repositórios pessoais privatizados nem termos comerciais entrem no catálogo.
- **Performance:** animações nativas CSS + `requestAnimationFrame` sem overhead de Framer Motion (~115 kB First Load JS).
