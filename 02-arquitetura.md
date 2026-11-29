# Arquitetura técnica — CONECTADOS 0.3
- Frontend: HTML semântico, CSS responsivo e JavaScript ES Modules.
- Marca: WebP otimizado na interface; PNG original preservado como arquivo-fonte.
- Leitor: Midvash API v1; lista dinâmica de traduções e catálogo de livros; capítulos sob demanda; comparador de duas traduções.
- Pesquisa: busca local no catálogo editorial + parse e resolução de referências via /v1/parse e /v1/passages. A API consultada não oferece busca textual full-text global.
- Dados pessoais: localStorage sem criptografia. Supabase Auth + Postgres JSONB/RLS é opcional e requer configuração do projeto do proprietário.
- Conteúdo didático: Salmo 23 possui análise editorial aprofundada; outras referências oferecem texto e roteiro de observação, não exegese automaticamente gerada.
- Limitações: sem corpus offline, sem indexação textual total, sem mapas interativos ou CMS.