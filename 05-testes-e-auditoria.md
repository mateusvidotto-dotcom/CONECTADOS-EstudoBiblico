# 05 — Testes e auditoria

## Verificações realizadas nesta entrega

- Sintaxe dos módulos JavaScript verificada com `node --check`.
- Estrutura HTML analisada com parser: sem IDs duplicados.
- Todos os `data-view` da navegação possuem uma seção `view-*` correspondente.
- Arquivos locais referenciados pelo HTML conferidos.
- Referências de DOM ausentes identificadas apenas para elementos criados dinamicamente no fluxo do leitor (`goStudyFromEmpty` e `text-source-link`).
- Estrutura do CSS submetida a análise sintática.

## Pendências

- Testes completos de interface em navegadores e dispositivos reais.
- Testes de teclado e leitores de tela.
- Auditoria formal WCAG.
- Testes de importação e exportação com dados anteriores.
- Testes de desempenho e SEO após hospedagem definitiva.
- Auditoria bíblica e bibliográfica de cada novo conteúdo adicionado.

## Critério de conclusão

Uma área só deve ser marcada como funcional quando seus controles realizarem as ações anunciadas e os resultados forem testados. Conteúdo de demonstração deve permanecer rotulado como demonstração.
