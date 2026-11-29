# CONECTADOS — Eternamente conectados com Cristo
**Versão 0.3.0 · consolidação do leitor e pesquisa por referência**
O CONECTADOS é um espaço aberto a qualquer pessoa que deseja conhecer Jesus Cristo, ler as Escrituras e crescer na fé.
## Melhorias desta versão
- Marca utiliza o WebP otimizado (aprox. 51 KB) em todas as posições; o PNG original permanece arquivado.
- Leitor consulta dinamicamente o catálogo de livros e traduções em português pela API Midvash.
- Seleção de tradução e comparação lado a lado entre duas versões disponíveis.
- Capítulos usam o número real informado pelo catálogo; sem metadados confiáveis, o leitor informa indisponibilidade em vez de inventar números.
- Seleção de versículos, favoritos, destaques, anotações por referência e histórico de capítulos.
- Pesquisa temática no catálogo editorial e resolução de referências bíblicas pela rota /v1/parse + /v1/passages.
- Estudo por referência recupera o texto bíblico e oferece roteiro de observação, sem apresentar o roteiro como exegese revisada.
- Backup JSON com limite de tamanho e validação estrutural reforçada.
- Mantidos abertura cinematográfica, páginas de conhecer Jesus e oração, biblioteca, cursos introdutórios, cronologia, personagens e dicionário.
## Fonte bíblica e licenças
A aplicação usa a API Midvash (https://api.midvash.com/docs). A lista de traduções vem de /v1/versions?language=pt-br; o catálogo de livros vem de /v1/books. Capítulos, referências e intervalos vêm das rotas documentadas. Todo texto bíblico deve exibir meta.copyright junto ao texto. Versões com direitos reservados não são distribuídas pela API; quando aliases são resolvidos, conferir data.version.
A API exige conexão com a internet. Não há corpus integral armazenado localmente nem modo offline completo.
## Limites conhecidos
- Não há endpoint de busca textual livre em todos os versículos na API utilizada. A pesquisa temática consulta o catálogo editorial local; referências exatas são resolvidas pela API.
- Somente o estudo do Salmo 23 possui análise editorial aprofundada nesta interface. Outras referências recuperam o texto e um roteiro de observação; não são apresentadas como exegese pronta.
- Cursos e trilhas são introdutórios e ainda precisam de aulas completas, exercícios por lição, avaliação de aprendizagem e revisão editorial.
- Personagens, lugares, cronologia e dicionário são amostras didáticas, não enciclopédias acadêmicas completas.
- Mapas interativos, offline integral, login sincronizado e IA bíblica baseada em fontes continuam pendentes ou dependem de configuração externa.
## Dados pessoais
Favoritos, destaques, notas, histórico e progresso permanecem no localStorage enquanto o Supabase não estiver configurado. Esse armazenamento não é criptografado pelo aplicativo. Use apenas em dispositivos confiáveis e exporte um backup. Login e sincronização só funcionam após configurar Supabase e executar supabase-schema.sql.
## Supabase
1. Crie um projeto Supabase.
2. Copie supabase-config.example.js para supabase-config.js e preencha URL e chave pública (publishable/anon).
3. Execute supabase-schema.sql no SQL Editor.
4. Configure confirmação e redirect URLs para o domínio publicado.
5. Nunca coloque service_role ou chave secreta no frontend.
Documentação: https://supabase.com/docs/guides/auth/auth-email-passwordless e https://supabase.com/docs/guides/security/row-level-security.
## Publicação
Envie os arquivos para a raiz da branch main e configure GitHub Pages em Settings → Pages → main → /(root).