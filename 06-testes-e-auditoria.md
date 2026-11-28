# Documento 6 — Testes e auditoria

## Verificações executadas no MVP

- Sintaxe JavaScript validada com `node --check` nos módulos da aplicação e dos dados.
- Estrutura de navegação e nomes das views conferidos no código.
- Fluxos de persistência revisados para notas, favoritos, destaques, progresso e configurações.
- Caminhos relativos conferidos para hospedagem estática em subdiretório.

## Matriz de auditoria da versão 0.1.0

| Área | Status | Evidência / limite |
|---|---|---|
| Estrutura HTML e assets | Implementado | HTML, CSS, JS e favicon presentes |
| Navegação entre views | Implementado no código | Delegação de eventos por `data-view` |
| Leitor de demonstração | Implementado | Salmo 23; outras referências ficam sinalizadas |
| Texto bíblico integral | Pendente | Corpus não importado |
| Favoritos e destaques | Implementado localmente | `localStorage` |
| Notas | Implementado localmente | Criar, filtrar e excluir |
| Plano e cursos | Implementado localmente | Checkboxes e persistência local |
| Exportação/importação | Implementado no código | Backup JSON com validação estrutural básica |
| Login e sincronização | Não implementado | Requer backend e política de acesso |
| Assistente IA | Não implementado | Requer RAG, fontes curadas e serviço server-side |
| Mapas interativos | Não implementado | Existem fichas textuais de lugares |
| Acessibilidade WCAG formal | Pendente | Requer auditoria com tecnologias assistivas |
| Testes cross-browser automatizados | Pendente | Não há suíte Playwright/WebDriver incluída |
| Segurança de backend | Fora do escopo | Não existe backend nesta versão |

## Testes manuais recomendados antes de uma publicação pública

1. Abrir em celular estreito, tablet e desktop.
2. Navegar por todas as views usando mouse e teclado.
3. Criar nota, filtrar, excluir e recarregar a página.
4. Salvar favorito/destaque e confirmar persistência após recarregar.
5. Completar/reverter dias do plano e lições dos cursos.
6. Exportar backup, limpar dados e reimportar o arquivo.
7. Testar tema escuro, tamanho de texto e preferência por movimento reduzido.
8. Conferir referências e transcrição do Salmo 23 contra a fonte declarada.

## Problemas conhecidos

- Não há testes automatizados de interface executados em navegador real nesta entrega.
- O corpus é incompleto e a busca é limitada ao conteúdo local.
- Algumas áreas são catálogos demonstrativos e precisam de revisão acadêmica antes de serem divulgadas como conteúdo de referência.
