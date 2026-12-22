# Política de Segurança — Portfólio Matheus Rodrigues Satriano

Este site é construído segundo o **Protocolo P-02 (Engenharia Web Zero-Trust sem Docker)**:

- **Zero Trust no cliente:** todos os links externos passam por `safeExternalUrl()` (`lib/security.ts`), com allowlist restrita a `https:`, `http:` e `mailto:`, bloqueando vetores `javascript:`, `data:` e `vbscript:`.
- **Content Security Policy (CSP):** política restritiva aplicada em `app/layout.tsx` (`object-src 'none'`, `base-uri 'self'`, `form-action 'none'`), somada a `referrer: "strict-origin-when-cross-origin"`.
- **Serialização JSON-LD segura:** `serializeJsonLd()` escapa `<`, `>`, `&` e separadores Unicode para impedir *script-breakout XSS*.
- **Isolamento de falhas:** todas as seções principais são encapsuladas em `ErrorBoundary` com fallback seguro sem exposição de stack trace.
- **Zero segredos no bundle:** site 100% estático sem chaves privadas, tokens ou variáveis sensíveis expostas ao cliente.
- **Gates no CI:** nenhum deploy ocorre no GitHub Pages sem passar por `tsc --noEmit`, `next lint`, `npm test` (unitários + abuso XSS) e `next build`.

## Reportando vulnerabilidades

- **Contato privado:** `matheussatriano@hotmail.com`
