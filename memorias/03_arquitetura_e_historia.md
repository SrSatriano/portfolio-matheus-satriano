# Arquitetura e História — Portfólio Matheus Rodrigues Satriano

## 1. Visão Geral
Site estático interativo em **Next.js 14 (App Router, `output: "export"`)**, **TypeScript strict**, **Tailwind CSS** e **Framer Motion**, publicado em `https://srsatriano.github.io/portfolio-matheus-satriano/`.

## 2. Arquitetura de Rotas, Contratos e Componentes
```text
data/catalog.json (fonte única compartilhada com SrSatriano/SrSatriano)
        │
        ▼
lib/catalog-contract.ts (validateCatalogData + filterAndSortProjects)
lib/security.ts         (isSafeExternalUrl + safeExternalUrl + serializeJsonLd)
        │
        ▼
app/layout.tsx (CSP estática + Bricolage Grotesque / IBM Plex Sans / JetBrains Mono)
        │
        ▼
app/page.tsx (seções isoladas por ErrorBoundary)
  ├── Hero                 (workstation hero + Governance Console)
  ├── EngineeringProtocols (matriz interativa P-01..P-07 + Pipeline de 5 Fases)
  ├── EcosystemShowcase    (BibleCinemaOS Studio Pro v1.11 + LHN Nexus)
  ├── CortaLive            (fluxo, celular animado, Afiado Games em produção)
  ├── FlagshipLHN          (arquitetura em 5 camadas com Risk Engine Gatekeeper)
  ├── ProjectExplorer      (busca com '/', filtros, ordenação, 46 projetos)
  ├── Numbers              (KPIs, rosca por frente, linguagens, linha do tempo)
  ├── Chapters / About / Stack / Contact / Footer
```

## 3. Postura de Segurança Web (Protocolo P-02)
- **Allowlist de URLs:** todos os links externos são validados por `safeExternalUrl()` (`https:`, `http:`, `mailto:`).
- **CSP e Referrer:** `<meta httpEquiv="Content-Security-Policy">` restringe `default-src`, `object-src 'none'`, `base-uri 'self'` e `form-action 'none'`; `Referrer-Policy` definida como `strict-origin-when-cross-origin`.
- **Anti-XSS em JSON-LD:** `serializeJsonLd()` neutraliza `<`, `>`, `&` e separadores Unicode.
- **Error Boundaries:** isolamento de erro por seção sem vazamento de stack traces.

## 4. História da Implementação
- **Mai 2026:** Primeira versão do site com dossiê cinematográfico e módulos OSS.
- **Nov 2026:** Unificação com `catalog.json` (45 repositórios), CortaLive, explorador e seção "Em números".
- **Dez 2026:** Redesign Sovereign Systems (tipografia editorial `Bricolage Grotesque` + `IBM Plex Sans`), seção interativa dos 7 Protocolos AppSec, vitrines do BibleCinemaOS Studio Pro v1.11 e LHN Nexus, arquitetura em 5 camadas do LHN V90, hardening P-02, testes automatizados de segurança/contratos e governança `memorias/`.
