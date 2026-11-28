# 02 — Arquitetura técnica

## Arquitetura da versão 0.2.0

Aplicação estática baseada em HTML semântico, CSS e JavaScript ES Modules. Não requer build, pacote ou API para executar.

- `index.html`: shell, abertura, navegação e estrutura das páginas.
- `styles.css`: identidade visual, responsividade, estados e acessibilidade.
- `app.js`: navegação, leitura, pesquisa local, notas, progresso, favoritos e preferências.
- `data.js`: conteúdo editorial de demonstração.
- `assets/`: logotipo original fornecido e versão WebP otimizada.

A chave local `bsmo:v1` foi mantida para preservar compatibilidade com dados já salvos pelo MVP anterior no mesmo navegador.

## Evolução indicada

Quando forem necessários perfis, sincronização e gestão editorial, migrar gradualmente para uma aplicação com TypeScript e backend. Uma opção é Next.js com PostgreSQL e autenticação gerenciada por serviço como Supabase. A escolha final deve considerar custo, manutenção, política de privacidade, controle de acesso e possibilidade de exportação dos dados.

## Dados pessoais

Na versão atual, notas, orações, favoritos, destaques e progresso ficam no `localStorage`. Não há transmissão para servidores. Para uma versão com contas, implementar autorização por usuário, regras de acesso em todas as tabelas, exclusão de dados, backups, proteção contra abuso e política de privacidade antes da publicação.

## Segurança

Não colocar chaves privadas no frontend. Não adicionar integração com IA usando segredos no navegador. Não registrar conteúdo pessoal sem informar finalidade, retenção, fornecedor e controles de exclusão.
