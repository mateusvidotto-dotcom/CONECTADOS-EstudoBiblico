# Arquitetura técnica — CONECTADOS 1.0
- Frontend estático: HTML semântico, CSS e JavaScript ES Modules.
- Leitor: API Midvash v1, versão Almeida 1911, catálogo de livros, capítulos e versículos sob demanda.
- Cache em memória por capítulo; não cria corpus local nem distribui cópia offline.
- Persistência local: localStorage para uso sem conta.
- Conta opcional: Supabase Auth por magic link; Postgres JSONB com Row Level Security por user_id.
- Segredos: apenas URL e publishable key no browser; nunca service_role/secret.
- Conteúdo editorial: data.js permanece como material introdutório e não deve ser tratado como enciclopédia acadêmica revisada.
- Limite: sincronização só funciona depois da configuração do projeto Supabase e aplicação do SQL schema.
