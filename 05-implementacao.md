# Implementação — CONECTADOS 0.3.0
## Arquivos principais
- index.html: shell, abertura, navegação, formulários e views.
- styles.css: sistema visual, responsividade, estados e componentes.
- app.js: navegação, leitor, consulta da API, comparação, pesquisa por referência, caderno, favoritos, destaques, progresso e sincronização opcional.
- data.js: índice dos livros e dados didáticos introdutórios (personagens, cronologia, lugares, dicionário, teologia, cursos e plano).
- conectados-logo.webp: imagem de marca otimizada carregada pela interface.
- conectados-logo-original.png e CONECTADOS.png: versões PNG de origem/arquivo, não carregadas nas áreas de marca.
- supabase-config.example.js: exemplo de configuração pública do Supabase.
- supabase-schema.sql: tabela de dados pessoais com Row Level Security.
## Leitor
As versões são consultadas por /v1/versions?language=pt-br. Os livros são obtidos de /v1/books com seus metadados reais. Capítulos são carregados sob demanda. O comparador recupera duas versões e mostra seus textos lado a lado.
Não usar quantidades estimadas de capítulos como contingência. Se a API não devolver metadados válidos, informar indisponibilidade.
## Pesquisa
A pesquisa de referência usa /v1/parse e /v1/passages. A pesquisa de palavras no texto integral ainda exige índice/corpus e licença adequados; não deve ser anunciada como pronta.
## Dados pessoais
Sem Supabase configurado, notas, favoritos, destaques e progresso são locais e não criptografados pelo app. A sincronização depende de configuração real do Supabase e de RLS. Nunca usar service_role no frontend.
