# CONECTADOS — Eternamente conectados com Cristo
**Versão 1.0.0 · Leitor bíblico online e espaço pessoal**
O CONECTADOS é um espaço aberto a qualquer pessoa que deseja conhecer Jesus Cristo, ler as Escrituras e crescer na fé.
## Recursos
- Abertura cinematográfica e identidade visual oficial.
- Logotipo otimizado e original aplicado em todas as posições de marca (raiz do projeto).
- Leitor de capítulos completos sob demanda pela API Midvash, com crédito/licença exibidos junto ao texto.
- Índice de livros, seleção de capítulos, anterior/próximo, seleção de versículos.
- Favoritos, destaques, anotações por referência e histórico de capítulos.
- Cursos, plano de leitura, diário de oração, personagens, cronologia, lugares e dicionário introdutório.
- Backup local JSON e preferências de acessibilidade.
- Integração opcional com Supabase Auth por link mágico e sincronização de dados por conta.
## Bíblia e licença
O leitor usa a versão **Almeida 1911** (slug API `alm1911`) por meio da API Midvash. O catálogo da API informa versão, livros e metadados de licença; o leitor exibe `meta.copyright` junto ao texto. Fonte: https://api.midvash.com/docs. A versão completa depende da disponibilidade da API e de conexão com a internet; esta aplicação não inclui uma cópia offline integral.
## Conta e sincronização
A interface de login está pronta, mas **só fica ativa após configuração do Supabase**:
1. Crie um projeto Supabase e configure Authentication → URL Configuration com a URL publicada.
2. Copie `supabase-config.example.js` para `supabase-config.js` e preencha URL e chave pública (publishable/anon).
3. Execute `supabase-schema.sql` no SQL Editor do Supabase.
4. Habilite confirmação por e-mail e ajuste o template Magic Link.
5. Configure redirects permitidos para o domínio do site.
Nunca use uma chave secreta/service_role no frontend. O banco usa RLS para cada pessoa acessar somente sua própria linha. A documentação oficial: https://supabase.com/docs/guides/auth/auth-email-passwordless e https://supabase.com/docs/guides/security/row-level-security.
Sem Supabase configurado, notas, favoritos, destaques e progresso continuam apenas no navegador e podem ser exportados em Configurações.
## Rodar localmente
Use `python -m http.server 8000` e abra `http://localhost:8000`.
## Publicar
Envie os arquivos para a raiz da branch main do repositório e habilite GitHub Pages em Settings → Pages → main → /(root).
