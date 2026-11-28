# CONECTADOS — Eternamente conectados com Cristo

**Versão:** 0.2.0 · **Tipo:** aplicação web estática · **Idioma:** português (Brasil)

O CONECTADOS nasceu como um grupo de jovens. Este espaço digital, porém, foi pensado para qualquer pessoa que deseja conhecer Jesus Cristo, buscar Sua presença, ler as Escrituras e crescer na fé.

A identidade visual carrega o significado do nome:

- **∞ / “CO” — Eternamente:** continuidade e permanência.
- **† / “T” — Cristo:** Jesus é o centro da mensagem e da caminhada.
- **CONECTADOS:** eternamente conectados com Cristo.

## O que existe nesta versão

### Experiência de entrada e apresentação
- Abertura cinematográfica na primeira visita, com opção de entrar ou pular.
- Possibilidade de rever a abertura em **Nossa identidade**.
- Página inicial pública com caminhos para conhecer Jesus, ler a Bíblia, orar e conhecer o grupo.
- Páginas **Conhecer Jesus**, **Momento de oração** e **Nossa identidade**.
- Identidade visual baseada no logotipo fornecido, com fundo escuro, marfim e dourado discreto.

### Estudo bíblico e aprendizagem
- Leitor com índice dos 66 livros da organização protestante e Salmo 23 como amostra textual local.
- Seleção e marcação de versículos da amostra.
- Estudo demonstrativo do Salmo 23.
- Pesquisa no catálogo local.
- Fichas introdutórias de personagens, lugares, cronologia, glossário e temas teológicos.
- Trilhas de cursos por níveis e registro local de lições marcadas.
- Plano introdutório de sete leituras e questionário.

### Espaço pessoal
- Caderno de anotações.
- Registro de oração salvo como anotação local.
- Favoritos e destaques.
- Progresso de leitura e de cursos.
- Exportação e importação de backup JSON.
- Tema claro/escuro e ajuste do tamanho do texto bíblico.

## Limites conhecidos — transparência editorial

Esta é uma aplicação front-end local. **Não** há cadastro, login, autenticação, banco remoto, sincronização entre dispositivos, assistente de IA, agenda de encontros ou mapas interativos conectados.

O índice apresenta 66 livros da organização protestante, mas **o texto integral da Bíblia não está integrado**. O Salmo 23 é a amostra textual local desta versão. Outros capítulos são indicados como indisponíveis, em vez de receber conteúdo inventado ou sem procedência.

Os cursos apresentam trilhas e permitem registrar lições marcadas, mas ainda não contêm todas as aulas completas, avaliações acadêmicas ou certificados. A pesquisa consulta apenas o catálogo local. As áreas de personagens, lugares, cronologia e glossário são amostras iniciais.

Os registros de oração, notas, favoritos, destaques e progresso ficam no `localStorage` do navegador usado. Eles não são enviados a uma conta, não sincronizam e podem ser perdidos ao apagar os dados do navegador. Use **Configurações → Exportar meus dados** para guardar um backup.

## Executar localmente

É recomendável abrir o projeto por um servidor local para que os módulos JavaScript sejam carregados corretamente.

Com Python 3:

```bash
python -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador, dentro da pasta do projeto.

Também é possível usar a extensão Live Server no Visual Studio Code.

## Publicar no GitHub Pages

1. Envie o conteúdo desta pasta para a raiz do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/(root)`.
5. Salve e aguarde a publicação indicada pelo GitHub.

O site usa caminhos relativos e pode ser hospedado em um repositório de projeto. Ajuste `sitemap.xml` para a URL final quando o domínio ou nome do repositório mudar.

## Estrutura

```text
CONECTADOS/
├── index.html
├── styles.css
├── app.js
├── data.js
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── conectados-logo.webp
│   └── conectados-logo-original.png
└── docs/
```

## Princípios editoriais

1. Jesus Cristo permanece no centro da identidade e da mensagem.
2. O texto bíblico, o contexto histórico, a interpretação teológica e a aplicação prática devem ser diferenciados.
3. Referências bíblicas não devem ser inventadas.
4. Datas, autoria, genealogias e reconstruções históricas devem indicar incertezas quando existirem.
5. Tradições cristãs distintas devem ser identificadas quando houver divergências relevantes.
6. Traduções protegidas por direitos autorais só podem ser integradas com licença adequada.
7. A IA, quando for implementada, deverá usar fontes rastreáveis e declarar limites.
8. Nenhuma funcionalidade deve ser anunciada como pronta sem implementação e teste.

## Próximas versões recomendadas

- **0.3:** corpus bíblico legalmente autorizado, navegação real por livro/capítulo, referências cruzadas e histórico de leitura.
- **0.4:** aulas completas com conteúdo, exercícios, revisão e bibliografia.
- **0.5:** fontes acadêmicas, idiomas bíblicos, cronologia e mapas com procedência.
- **1.0:** backend, contas, sincronização, gestão editorial e assistente de pesquisa bíblica com referências verificáveis.

Consulte `docs/` para visão do produto, design, arquitetura, fontes e plano de qualidade.
