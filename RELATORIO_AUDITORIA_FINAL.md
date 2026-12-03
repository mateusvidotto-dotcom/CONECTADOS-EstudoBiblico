# Relatório de auditoria — CONECTADOS OMEGA

**Data:** 2 de dezembro de 2026  
**Repositório analisado:** <https://github.com/mateusvidotto-dotcom/CONECTADOS-EstudoBiblico>  
**Site publicado:** <https://mateusvidotto-dotcom.github.io/CONECTADOS-EstudoBiblico/>  
**Base identificada:** 0.3.0  
**Pacote preparado:** 1.0.0-pilot  
**Escopo de acesso:** leitura do repositório e dos arquivos; nenhuma escrita remota.

## 1. Resumo executivo

O CONECTADOS já tinha uma identidade própria e um núcleo funcional mais amplo do que um protótipo visual. O projeto reúne página inicial, páginas de conhecer Jesus e oração, leitor conectado à API Midvash, seleção e comparação de traduções, favoritos, destaques, anotações, busca de referência, cronologia, personagens, lugares, dicionário, biblioteca teológica, plano de leitura, questionário, backup local e integração Supabase opcional.

O principal problema não era a ausência de páginas, mas a distância entre algumas promessas de formação e o conteúdo realmente desenvolvido. O leitor tinha integração útil, mas não havia proteção temporal das requisições e o comparador usava posição de array. Os cursos eram listas de tópicos com checkbox, sem aula desenvolvida nem avaliação real. O primeiro login podia substituir os dados locais pelo conjunto remoto.

A entrega OMEGA preserva a aplicação existente e adiciona um módulo educacional independente com oito aulas-piloto, avaliações, progresso e reflexões locais. Também ajusta a tela antiga de cursos para que ela seja um catálogo de tópicos, preservando as marcações manuais antigas sem tratá-las como avaliação. No núcleo, acrescenta timeout/cancelamento, comparação por número de versículo e mesclagem dos dados local/remoto.

**O pacote é uma evolução utilizável em piloto, não a conclusão integral da plataforma.**

## 2. Método e limites da auditoria

Foram consultados o repositório público, a árvore recursiva da branch `main`, o README, o HTML principal, os arquivos JavaScript e CSS, os documentos de arquitetura/conteúdo/testes, o workflow do GitHub Actions, o exemplo de configuração Supabase e o SQL com as políticas RLS. A documentação da API Midvash foi consultada para confirmar endpoints e exigências de atribuição.

O site ao vivo não pôde ser inspecionado visualmente com navegador neste ambiente. Por isso, a avaliação de UI aqui se baseia no HTML/CSS existente, sem declarar teste visual real. Não houve execução no navegador, teste manual de login, chamadas automatizadas à API bíblica, teste de duas contas Supabase, auditoria formal WCAG ou teste de leitor de tela.

## 3. Diagnóstico do estado inicial

### Arquitetura

O projeto usa HTML/CSS estáticos e JavaScript ES Modules, sem pipeline de build. Isso é compatível com GitHub Pages e evita dependências desnecessárias. Em contrapartida, a lógica principal estava concentrada em `app.js` (aproximadamente 55 KB / 573 linhas, conforme a leitura do arquivo), enquanto conteúdo e catálogos estavam reunidos em `data.js`. A modularidade interna é limitada e alterações amplas exigem cuidado com pontos de integração.

### Leitor e pesquisa

A aplicação consulta versões em português, o catálogo de livros e capítulos sob demanda. Usa `/v1/parse` e `/v1/passages` para resolver referências. O comparador original percorria as duas listas pelo mesmo índice, o que podia parear itens diferentes caso uma fonte expusesse numeração divergente. A função de fetch não tinha timeout nem sinal de cancelamento.

A documentação atual da API Midvash confirma endpoints para versões, livros, capítulos, versículos, `parse` e `passages`; exige exibir `meta.copyright` com o texto e restringe conteúdo redistribuído a versões em domínio público ou licença aberta. A API pode resolver pedidos por versões reservadas para versões livres do mesmo idioma, portanto `data.version` precisa ser conferido. Isso não deve ser confundido com acesso legal à NVI/ARA/NVT ou outra tradução reservada. Fonte: <https://api.midvash.com/docs>.

O repositório documenta que não há busca textual livre em toda a Bíblia. A busca temática existente é uma busca no catálogo editorial do próprio projeto, e referências bíblicas são resolvidas pela API. O pacote não anuncia busca global como funcionalidade.

### Conteúdo bíblico e teológico

O estudo editorial de maior profundidade encontrado é o Salmo 23. Para outras passagens, há recuperação do texto e um roteiro metodológico de observação; o próprio produto evita chamar isso de exegese pronta. Personagens, lugares, cronologia, dicionário e temas teológicos estão em formato introdutório e com ressalvas, não em padrão de enciclopédia acadêmica revisada.

O projeto registra orientação cristã sem atribuir automaticamente uma única interpretação a todas as tradições. O pacote novo mantém esse cuidado: aulas distinguem observação, interpretação, aplicação e limites de pesquisa, e identificam seu status editorial como piloto.

### Educação

Os quatro níveis de cursos já apareciam na interface, mas eram apresentados como listas de títulos e checkboxes. O progresso dependia de marcar uma caixa, não de demonstrar aprendizagem. Essa é a principal lacuna pedagógica do estado inicial. Na entrega OMEGA, a tela antiga permanece como catálogo de assuntos, sem checkboxes que sugiram conclusão pedagógica; o número de marcações antigas é exibido como registro manual preservado. O estudo com avaliação acontece na nova Escola.

### Persistência e segurança

Notas, favoritos, destaques e progresso são gravados no `localStorage` quando não há Supabase configurado. O próprio README alerta que esse armazenamento não é criptografado pelo aplicativo. O schema Supabase habilita RLS e limita operações ao `auth.uid()`, o que é uma boa base, mas a conexão real e o isolamento entre usuários não foram ensaiados.

O fluxo de recuperação de dados em nuvem substituía `state` pelo objeto remoto. Se o visitante acumulasse dados localmente antes de entrar, poderia perder esse conjunto na memória da aplicação. A correção OMEGA faz união por chaves e envia o estado mesclado.

### Acessibilidade e testes

O projeto já contém HTML semântico, rótulos ARIA em vários controles, foco visível, `prefers-reduced-motion` e layout responsivo no CSS. Há também abertura que pode ser pulada e controle de teclado básico. Não há evidência de auditoria WCAG ou testes com leitor de tela.

O workflow existente valida sintaxe de dois módulos e aspectos estáticos do HTML/arquivos. Não comprova funcionalidade do leitor, comparação, importação/exportação, sincronização ou adaptação visual real.

## 4. Alterações efetivamente desenvolvidas

| Área | Resultado nesta entrega | Limite |
|---|---|---|
| Formação | Escola com oito aulas substanciais, quatro níveis e três perguntas por aula | Piloto, não currículo integral |
| Catálogo antigo | Preservado como lista de tópicos; marcações manuais antigas visíveis como arquivo, não como nota | Não substitui aulas avaliadas |
| Avaliação | Exige pelo menos dois acertos e confirmação explícita para concluir | Não emite certificado |
| Reflexões | Caderno local por aula | Ainda não sincroniza com Supabase |
| Backup Escola | Exportação/importação com validação e preservação dos registros existentes | Não substitui o backup antigo do app |
| Leitor | Timeout de 15 s, AbortSignal e cancelamento ao mudar de capítulo | Ainda precisa teste de rede no navegador |
| Comparador | Une por número de versículo retornado, com indicação explícita de ausência | Itens em array de strings do capítulo completo usam sua ordem sequencial |
| Sincronização | União de listas locais e remotas por ID/referência antes de persistir | Precisa teste de ponta a ponta com duas contas |
| Offline | Service Worker para shell estático e aviso de API indisponível offline | Sem corpus bíblico offline |
| Instalação | Patcher idempotente, backup prévio, bloqueio de conflito | Exige base compatível com 0.3.0 |

## 5. Evidências dos testes executados nesta entrega

Foram executados testes automatizados locais do instalador. Os testes incluem:

- idempotência: aplicar o patch duas vezes mantém o mesmo resultado;
- presença dos novos pontos de segurança e mesclagem;
- alinhamento por número em vez de índice de array;
- sintaxe do JavaScript resultante em um fixture com as funções originais relevantes;
- inserção idempotente dos links para CSS e módulo;
- falha segura se o código de origem não contiver os pontos esperados.

Também foram executadas verificações de sintaxe do `omega.js`, `sw.js`, scripts Python e testes Python. As nove provas automatizadas passaram após correções no fixture de teste. O teste integrado do instalador também executou o validador estático numa pasta temporária, verificando sintaxe, IDs e assets.

**Não foram executados contra a cópia real do repositório:** o validador completo de assets/IDs após a instalação, teste visual, E2E, chamadas ao Midvash, serviço de autenticação ou sincronização real. O pacote inclui `scripts/validar_omega.py` para executar essas verificações estáticas na cópia local depois da instalação.

## 6. Pontuação qualitativa do estado inicial

Escala de 0 a 10. São estimativas técnicas documentais, justificadas pela implementação lida; não são notas de auditoria presencial ou teste de usuário.

| Dimensão | Inicial | Justificativa resumida |
|---|---:|---|
| Identidade e coerência do produto | 8,0 | Marca, linguagem, abertura e caminhos centrais coerentes |
| Arquitetura e manutenção | 5,5 | Compatível com Pages, mas `app.js` concentra muitas responsabilidades |
| Leitor bíblico | 7,0 | API, versões e recursos úteis; faltavam timeout/cancelamento e alinhamento robusto |
| Pesquisa bíblica | 4,0 | Resolução de referências, sem busca global do corpus |
| Profundidade editorial | 5,5 | Salmo 23 mais desenvolvido; demais bibliotecas são amostras |
| Formação e avaliação | 3,0 | Cursos com tópicos e checkboxes, sem aula completa por item |
| Persistência e sincronização | 5,0 | localStorage e RLS base; risco de substituir dados locais no primeiro login |
| Acessibilidade comprovada | 5,5 | Boas práticas no código, sem auditoria formal e ensaios com tecnologia assistiva |
| Testes automatizados | 4,0 | CI estático existente, sem testes E2E ou cobertura de fluxos de negócio |

## 7. Estimativa após o pacote (somente código entregue)

| Dimensão | Estimativa do pacote | Por que não recebe nota máxima |
|---|---:|---|
| Formação e avaliação | 6,0 | Oito aulas com avaliação real, ainda em piloto e sem revisão externa |
| Leitor/comparador | 8,0 | Corrige dois comportamentos identificados, mas não foi ensaiado no navegador com todas as versões |
| Preservação de dados | 6,5 | Mesclagem implementada, ainda pendente teste de integração com Supabase |
| Offline | 5,0 | Shell cacheável, sem conteúdo bíblico offline e sem validação física |
| Instalação e documentação | 8,0 | Patcher conservador, backups e instruções; depende de compatibilidade com origem |

Não é adequado atribuir uma nota global de “plataforma completa” após este pacote: funções grandes exigidas pela missão continuam ausentes.

## 8. Próxima sequência recomendada

1. Instalar em uma cópia de teste, executar o validador e passar manualmente por cada item do manual.
2. Testar leitor e comparação com versões que tenham estruturas/numerações diferentes, incluindo limites de capítulo e livros curtos.
3. Validar Supabase com dados locais preexistentes e duas contas distintas; verificar também logout, falhas de rede e exclusão de conta.
4. Submeter as aulas a revisão bíblica, teológica, pedagógica e bibliográfica externa, incluindo conferência de edição e referências.
5. Escrever novos estudos editoriais em lotes pequenos, com autoria, revisão, data, versão e fontes rastreáveis.
6. Construir índice de busca textual apenas após selecionar corpus, licença, atribuição e mecanismo de atualização.
7. Projetar o RAG como serviço backend com corpus autorizado, logs mínimos, limites de uso e identificação explícita das fontes recuperadas.
8. Fazer testes E2E, testes visuais com dimensões reais e auditoria de acessibilidade antes de prometer conformidade.

## 9. Conclusão

O CONECTADOS já possuía uma base visual e técnica relevante. A intervenção mais responsável foi não substituí-la por um template ou reescrever toda a aplicação sem executar testes de regressão. O pacote acrescenta uma primeira camada de formação real e corrige riscos identificados no leitor e na sincronização, preservando a estrutura original.

A versão está preparada para ser instalada e revisada localmente. **Não foi enviada ao GitHub, não foi publicada e não deve ser divulgada como versão 1.0 completa.**
