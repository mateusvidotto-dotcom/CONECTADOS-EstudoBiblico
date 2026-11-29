# Conteúdo, fontes e licenças — CONECTADOS
## Texto bíblico
O leitor consulta dinamicamente a API Midvash: https://api.midvash.com/docs.
- Lista de versões em português: /v1/versions?language=pt-br
- Catálogo dos livros e metadados de capítulos: /v1/books
- Capítulo completo: /v1/{version}/{book}/{chapter}
- Referência parseada: /v1/parse
- Uma ou mais passagens: /v1/passages
Toda resposta de texto bíblico deve exibir o crédito informado em meta.copyright. Se a API resolver um alias, conferir data.version para identificar o texto realmente entregue.
A API publica versões em domínio público ou com licenças abertas. Não presumir que uma tradução moderna protegida pode ser redistribuída. A escolha de versão deve respeitar o catálogo atual e a atribuição exigida.
## Busca e conteúdo editorial
A API consultada oferece resolução de referências e passagens, mas não expõe endpoint de busca textual global por palavras em toda a Bíblia. A busca temática do site limita-se ao catálogo editorial; a busca por referência usa /v1/parse e /v1/passages.
O estudo aprofundado já publicado na interface é Salmo 23. Para outras referências, o site recupera o texto e oferece um roteiro de observação; isso não deve ser confundido com exegese editorial revisada.
## Classificação editorial
Distinguir sempre: texto bíblico, contexto histórico, interpretação teológica, aplicação prática, hipótese/discussão acadêmica e material didático original. Identificar tradição teológica quando houver divergências.
## Cânon
O catálogo de navegação segue os 66 livros do cânon protestante. Essa é uma decisão de escopo do produto, não uma afirmação de que todas as tradições cristãs usam o mesmo cânon.
