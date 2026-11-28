# Documento 5 — Implementação

## Arquivos principais

- `index.html`: estrutura semântica, navegação e conteúdo-base das views.
- `styles.css`: design system, layout responsivo, tema escuro e preferência de movimento reduzido.
- `src/app.js`: controladores de navegação, estado, renderização, validações simples e persistência local.
- `src/data.js`: dados editoriais iniciais e conteúdo demonstrativo.

## Padrões usados

- JavaScript ES Modules, sem dependências de execução.
- Conteúdo editorial separado da lógica da interface.
- Escape de dados ao inserir conteúdo do usuário em HTML.
- `localStorage` com tratamento de erro básico.
- Backup JSON exportável/importável.
- Estados vazios e notificações para ações do usuário.

## Estado local

Chave de armazenamento: `bsmo:v1`.

Campos principais:

- `notes[]`
- `favorites[]`
- `highlights[]`
- `completedDays[]`
- `completedLessons[]`
- `theme`
- `largeText`

O formato pode evoluir, portanto versões futuras deverão incluir migração de esquema no importador.

## Como adicionar conteúdo com responsabilidade

1. Confirmar existência e forma da referência na edição escolhida.
2. Registrar procedência, edição e licença.
3. Separar texto bíblico de comentário autoral.
4. Revisar interpretação, contexto histórico e referências relacionadas.
5. Adicionar testes de integridade para IDs, referências e relações.
6. Publicar somente após revisão editorial.

## Integração futura com IA

A IA deve consultar somente um conjunto de documentos aprovados, retornar trechos curtos com metadados de fonte e não gerar uma citação quando a recuperação não encontrar evidência. Perguntas de alto grau de divergência devem exibir perspectivas identificadas. A chave de API nunca deve ficar no JavaScript do navegador.
