# CHANGELOG — CONECTADOS OMEGA

**Data do pacote:** 2 de dezembro de 2026  
**Versão de entrega:** 1.0.0-pilot  
**Base analisada:** repositório público `mateusvidotto-dotcom/CONECTADOS-EstudoBiblico`, branch `main`, estado identificado como 0.3.0.

## Estado inicial observado

- Aplicação estática em HTML, CSS e JavaScript ES Modules, publicada pela raiz do GitHub Pages.
- Página inicial e identidade própria; logotipo WebP otimizado já usado na interface, com PNG original preservado no repositório.
- Leitor consulta versões, livros, capítulos e passagens pela API Midvash; possui seleção de tradução, comparação, favoritos, destaques, anotações e histórico.
- A pesquisa combina catálogo editorial local e resolução de referências pela API; não há índice de pesquisa textual integral na Bíblia.
- O estudo exegético editorial aprofundado encontrado na aplicação é o Salmo 23. Para outras referências, o projeto declara que fornece texto e roteiro de observação, não exegese revisada.
- Os cursos existentes possuem listas de tópicos e registro por checkbox, sem aulas completas e avaliação formativa em cada unidade.
- Personagens, lugares, cronologia, dicionário e teologia são coleções introdutórias, não enciclopédias completas.
- Dados pessoais são mantidos localmente sem criptografia do aplicativo quando o Supabase não está configurado.
- A sincronização Supabase é opcional; o schema contém RLS com `auth.uid() = user_id`, mas a configuração de produção não foi verificada.
- O workflow já valida sintaxe de `app.js`/`data.js`, IDs repetidos e assets locais. Isso é validação estática, não teste E2E.

## Arquivos novos

| Caminho | Função |
|---|---|
| `omega.js` | Escola CONECTADOS com oito aulas-piloto e avaliação formativa |
| `omega.css` | Estilos da Escola, responsividade, foco e movimento reduzido |
| `sw.js` | Cache do shell estático; não armazena respostas bíblicas nem dados pessoais |
| `scripts/instalar_omega.py` | Patcher local idempotente com backup e detecção de conflito |
| `scripts/validar_omega.py` | Validação estática local dos módulos, IDs e assets |
| `tests/test_instalador.py` | Testes do patcher, fixture JavaScript e instalação idempotente |
| `README.md` | Visão do pacote, escopo e limitações |
| `INSTALACAO_CONECTADOS.md` | Procedimento didático para instalação e publicação pelo proprietário |
| `RELATORIO_AUDITORIA_FINAL.md` | Diagnóstico, evidências, pontuações e pendências |

## Arquivos existentes modificados pelo instalador

| Caminho | Alteração |
|---|---|
| `index.html` | Acrescenta `omega.css` e `omega.js` sem substituir o HTML da plataforma |
| `app.js` | Timeout/cancelamento de fetch, comparador alinhado por número de versículo e mesclagem não destrutiva de dados locais/remotos |

O instalador salva cópias originais de `app.js` e `index.html` em `backups/CONECTADOS-pre-OMEGA-<data-hora>/`. Se já houver arquivos OMEGA no destino, o instalador só os substitui quando reconhece os marcadores do próprio pacote; em caso de conflito, interrompe.

## Funcionalidades implementadas no pacote

- Escola com 8 aulas, distribuídas em 4 níveis.
- A tela antiga de cursos passa a apresentar o catálogo de tópicos sem checkboxes que simulavam conclusão; marcações existentes continuam preservadas e identificadas como registros manuais históricos.
- Cada aula exibe identificador, autoria transparente (assistência de IA; revisor humano ainda não designado), data, versão, enquadramento teológico e estado de revisão.
- Objetivos, explicações em seções, leituras, exercícios, aplicação, revisão, fontes e 3 questões por aula.
- Conclusão condicionada a pelo menos 2/3 acertos e confirmação explícita.
- Reflexões locais e backup JSON da Escola com validação de formato e limites de tamanho.
- Integração das referências de leitura com a área de estudo por passagem existente.
- Cache do shell estático e aviso claro quando offline.
- Timeout e cancelamento das consultas da API Midvash iniciadas pelo leitor.
- Comparação alinhada por chave de versículo retornada; faltas explícitas não deslocam a coluna seguinte.
- Mesclagem de conjuntos de dados entre dispositivo e conta ao sincronizar, preservando ambos os lados por ID/referência.

## Dependências adicionadas

Nenhuma dependência de build ou pacote NPM foi adicionada. A Escola utiliza JavaScript nativo. O cache usa Service Worker nativo do navegador. O leitor continua com a dependência já existente da API Midvash; autenticação permanece dependente da configuração opcional do Supabase e da biblioteca Supabase JS carregada pelo código existente.

## O que não foi alterado

- Logotipo, nome, slogan e propósito cristocêntrico.
- A estrutura principal das páginas existentes, navegação e dados originais.
- Chave de armazenamento local original `bsmo:v1`.
- Configurações, credenciais e schema Supabase existentes.
- Repositório remoto, branches, commits, workflows e publicação do GitHub Pages.

## Limitações restantes

- A Escola é um piloto com oito aulas, não o currículo completo de fundamentos a acadêmico.
- O conteúdo novo não passou por revisão editorial/pastoral/acadêmica externa.
- A API Midvash não oferece no contrato consultado busca textual global no corpus; a pesquisa atual continua limitada ao catálogo local e referências.
- Não foram construídos corpus local licenciado, RAG, assistente de IA, CMS, mapas interativos ou enciclopédias completas.
- Service Worker não foi ensaiado em navegador real neste ambiente; primeiro acesso e atualização de cache devem ser testados no site após instalação.
- A integração Supabase foi corrigida no código, mas precisa ser testada com duas contas e dados reais em ambiente de teste.
- Não foram executados testes visuais cross-browser, testes manuais em celulares, leitor de tela ou auditoria formal WCAG.

## Transparência de versão

O pacote pode ser instalado e validado localmente, mas não foi enviado à branch `main`. A versão pública permanece inalterada até que o responsável decida aplicar e publicar as mudanças.
