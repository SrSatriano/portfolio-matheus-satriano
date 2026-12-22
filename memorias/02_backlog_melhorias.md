# Backlog de Melhorias — Portfólio Matheus Rodrigues Satriano

## [PORT-01] Testes E2E de acessibilidade e navegação por teclado no CI
- **Contexto / Gargalo:** A suíte atual valida contratos, segurança XSS e motor de busca/filtro em Node; a validação visual e de teclado ainda ocorre manualmente ou em sessão local.
- **Abordagem Sugerida:** Adicionar checagem leve com Playwright contra `out/` verificando contraste, tabs de `EngineeringProtocols`, busca por `/` e ausência de erros de console.
- **Classificação de Risco / Impacto:** Baixo risco · Alto impacto em confiabilidade visual.

## [PORT-02] Alternância de idioma (PT-BR / EN) para recrutadores internacionais
- **Contexto / Gargalo:** Todo o conteúdo está em português brasileiro; recrutadores fora do Brasil podem se beneficiar de um resumo em inglês.
- **Abordagem Sugerida:** Introduzir dicionário tipado estático (`pt` / `en`) mantendo exportação estática sem custo de servidor.
- **Classificação de Risco / Impacto:** Baixo risco · Médio impacto em alcance global.

## [PORT-03] Filtro sincronizado por query string (`?cat=quant&q=rust`)
- **Contexto / Gargalo:** Ao clicar em uma frente na seção "Em números", o usuário navega para `#projetos` sem pré-selecionar automaticamente a categoria clicada.
- **Abordagem Sugerida:** Ler e atualizar parâmetros de hash/query de forma sanitizada (validando contra `CategoryId` allowlist) para permitir compartilhamento direto de filtros.
- **Classificação de Risco / Impacto:** Baixo risco · Médio impacto em UX.
