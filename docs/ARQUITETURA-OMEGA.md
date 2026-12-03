# Arquitetura da camada OMEGA

## Princípio de integração

A evolução é aditiva. `index.html` continua sendo a entrada, `app.js` continua responsável pelas áreas antigas e `data.js` continua fornecendo seus catálogos. O módulo `omega.js` inicializa depois do aplicativo principal, acrescenta um botão de navegação e cria uma nova `section.view` dentro de `#content`. Ele não importa nem altera o estado interno do app por referência direta.

O patcher faz apenas pontos de integração necessários:

- `index.html`: referência a `omega.css` e `omega.js`;
- `app.js`: timeout/cancelamento da API, comparação por número, tela de catálogo antigo sem checkboxes de conclusão e mesclagem de dados Supabase.

## Estado local da Escola

| Chave | Estrutura | Conteúdo |
|---|---|---|
| `conectados:omega:progress:v1` | `{completed: { [lessonId]: {score, completedAt, version} }}` | Conclusões que passaram no critério de avaliação |
| `conectados:omega:reflections:v1` | `{ [lessonId]: string }` | Reflexões locais, limitadas a 3.000 caracteres por aula |

As duas chaves são separadas de `bsmo:v1`. O backup OMEGA exporta/importa somente esse estado. A importação só aceita identificadores de aula conhecidos e notas de avaliação entre 2 e 3.

## Fluxo pedagógico

1. A pessoa abre uma aula.
2. O módulo apresenta objetivos, introdução, blocos de explicação, referências bíblicas, exercício, aplicação, revisão e fontes.
3. A avaliação apresenta três perguntas com feedback após cada resposta.
4. Com pelo menos dois acertos, a tela oferece registro explícito da conclusão.
5. O resultado e a data são guardados localmente.

As aulas são originais e permanecem identificadas como piloto. Metadados editoriais não inventam um revisor: declaram que o conteúdo foi elaborado com assistência de IA e que a revisão humana ainda não foi designada.

## Requisições bíblicas

`apiJson(url, options)` define timeout de 15 segundos e aceita `AbortSignal`. `renderReader()` cancela a solicitação anterior quando um novo capítulo é iniciado. Cache em memória existente continua por chave `versão:livro:capítulo`.

O comparador cria mapas por número de versículo e monta a união ordenada dos números presentes nas duas respostas. Se a API não devolver um número em uma versão, a lacuna aparece naquela coluna em vez de deslocar os textos seguintes.

## Mesclagem Supabase

Ao recuperar uma conta, os arrays locais e remotos são unidos:

- notas: ID ou combinação de título/referência/data;
- favoritos e destaques: referência bíblica;
- dias e aulas antigos: união de valores únicos;
- histórico de leitura: referência, preservando o registro mais recente;
- histórico de busca: strings únicas, priorizando as locais.

A união é gravada localmente e enviada ao Supabase. RLS existente continua sendo a barreira de autorização por usuário; a lógica cliente não substitui as políticas do banco. É obrigatório testar com duas contas antes de habilitar em produção.

## Cache e privacidade

`sw.js` armazena somente shell/ativos locais de mesma origem. Ignora requisições externas, rotas `/v1/` e `/auth/`. Não coloca textos bíblicos remotos, tokens, sessões nem dados pessoais no Cache API. `localStorage` não é criptografado pelo módulo; em dispositivos compartilhados, não registrar informações sensíveis.

## Extensões futuras

Uma evolução futura deve separar o app em módulos próprios (roteador, leitor, pesquisa, persistência, autenticação, biblioteca, conteúdo editorial e testes), mantendo contratos de dados versionados. Busca textual global exige corpus licenciado, índice, atribuição e política de atualização. A IA deverá residir em backend/função segura com RAG, fontes identificáveis, limites de uso e avaliação contra respostas inventadas.
