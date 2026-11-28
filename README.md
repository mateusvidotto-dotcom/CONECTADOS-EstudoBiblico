# Bible Study Master Omega ∞

**Versão:** 0.1.0 — MVP funcional local  
**Idioma:** Português (Brasil)  
**Tecnologia:** HTML semântico, CSS responsivo e JavaScript ES Modules.  
**Hospedagem inicial:** GitHub Pages (site estático).

O Bible Study Master Omega é uma base inicial para uma plataforma de leitura, pesquisa e aprendizagem bíblica. Esta entrega é um MVP executável, não a plataforma completa descrita no documento de visão.

## O que já funciona

- Navegação por 15 áreas da plataforma.
- Leitor com índice dos 66 livros da organização protestante, seletor de capítulo e uma amostra conferível de Salmo 23 na Almeida 1911.
- Seleção de versículos, favoritos e destaques.
- Estudo contextual demonstrativo de Salmo 23, com distinção entre observação textual, contexto e interpretação.
- Pesquisa textual no conteúdo editorial cadastrado no MVP.
- Fichas iniciais de personagens, lugares, cronologia, glossário e temas teológicos.
- Cursos com acompanhamento local de lições.
- Plano de leitura de sete dias e questionário de quatro questões.
- Caderno de anotações com criação, filtro e exclusão.
- Tema claro/escuro, ajuste de fonte, exportação e importação de backup JSON.
- Layout responsivo, navegação por teclado e respeito à preferência por movimento reduzido.

## Limitações conhecidas e declaradas

- O texto integral da Bíblia ainda **não** foi importado. O leitor só exibe Salmo 23; outras referências são sinalizadas como indisponíveis no corpus local.
- A lista inicial de 66 livros segue a organização protestante. Uma versão para múltiplos cânones deverá permitir escolher/identificar o cânon e incluir livros deuterocanônicos e outras particularidades editoriais sem misturar tradições.
- Os estudos, personagens, lugares, cronologia, glossário e temas são amostras editoriais iniciais, não uma enciclopédia completa.
- Não há cadastro, login, banco remoto, sincronização, painel administrativo, mapas interativos, IA bíblica ou emissão de certificados.
- Notas, favoritos, destaques, preferências e progresso ficam no `localStorage` do navegador. Limpar dados do navegador pode apagá-los; use a exportação de backup.
- Não há pesquisa bíblica de texto integral. A busca percorre somente os registros incorporados ao MVP.

## Executar localmente

Como o projeto usa módulos JavaScript, abra-o por um servidor HTTP local em vez de usar `file://`.

Com Python:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

Ou utilize a extensão Live Server do seu editor de código.

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub.
2. Envie o conteúdo desta pasta para a raiz do repositório (não envie somente o ZIP).
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch principal e a pasta `/ (root)`; salve.
6. Aguarde a publicação do GitHub Pages e abra o endereço informado na própria página de configurações.

O MVP utiliza caminhos relativos e não exige build nem chaves de API.

## Estrutura

```text
bible-study-master-omega/
├── index.html
├── styles.css
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── src/
│   ├── app.js       # navegação, estado local, interações e renderização
│   └── data.js      # dados editoriais e amostras
└── docs/
    ├── 01-visao-do-produto.md
    ├── 02-arquitetura.md
    ├── 03-design.md
    ├── 04-conteudo-e-fontes.md
    ├── 05-implementacao.md
    ├── 06-testes-e-auditoria.md
    └── 07-publicacao-e-manutencao.md
```

## Direitos e atribuição do texto de demonstração

O único capítulo bíblico incorporado nesta versão é Salmo 23, identificado como **Almeida 1911**. A fonte consultada declara o texto em domínio público e informa sua procedência. A atribuição e o link de conferência estão no leitor e em `docs/04-conteudo-e-fontes.md`.

A situação jurídica e os termos de cada tradução devem ser verificados individualmente antes de importar qualquer outro corpus. Não assuma que uma tradução moderna é de domínio público apenas por estar disponível na internet.

## Próximas etapas recomendadas

1. Selecionar e documentar os cânones que a plataforma suportará.
2. Importar um corpus completo com procedência e licença conferidas, e validar automaticamente a contagem de livros/capítulos/versículos.
3. Migrar a camada de dados pessoais para PostgreSQL com autenticação e políticas de acesso seguras.
4. Criar CMS/editorial workflow para revisar estudos e referências antes da publicação.
5. Construir pesquisa de texto integral, referências cruzadas e relações entre personagens/lugares/passagens.
6. Só então integrar um assistente de IA com recuperação de fontes e citações verificáveis.

Consulte os sete documentos em `docs/` antes de ampliar o projeto.
