# CONECTADOS OMEGA — pacote de evolução local

**Pacote:** 1.0.0-pilot  
**Projeto-base:** CONECTADOS — Eternamente conectados com Cristo  
**Compatibilidade pretendida:** versão 0.3.0 do repositório `CONECTADOS-EstudoBiblico`, branch `main`  
**Publicação:** GitHub Pages, site estático  

Este pacote amplia o projeto existente sem substituir sua identidade, seu logotipo, a API bíblica ou a estrutura central do aplicativo. A instalação é local: o instalador prepara uma cópia do repositório no computador do responsável. **Nenhum arquivo é enviado ao GitHub e nenhuma publicação é realizada.**

## O que está incluído

- `omega.js`: módulo independente da Escola CONECTADOS, com oito aulas-piloto em quatro níveis. Cada aula inclui objetivos, explicação em blocos, referências para leitura, exercício de investigação, aplicação, revisão, bibliografia e três questões formativas.
- `omega.css`: interface editorial responsiva, alinhada à identidade escura/marinho, marfim e dourado do projeto.
- `sw.js`: cache do shell estático para reduzir a dependência de conexão ao abrir a interface. Não armazena a API bíblica, autenticação, dados pessoais ou respostas privadas.
- `scripts/instalar_omega.py`: instalador local, conservador e idempotente. Acrescenta as referências aos módulos no HTML e aplica correções específicas ao `app.js`.
- `scripts/validar_omega.py`: valida sintaxe JavaScript, identificadores HTML únicos e referências locais de assets.
- `tests/test_instalador.py`: testes automatizados do instalador, da idempotência e da sintaxe do patch aplicado a um fixture.
- `CHANGELOG_CONECTADOS.md`, `INSTALACAO_CONECTADOS.md` e `RELATORIO_AUDITORIA_FINAL.md`.

## Melhorias aplicadas pelo instalador

1. **Escola CONECTADOS:** acrescenta uma seção independente ao menu, com oito aulas que realmente apresentam conteúdo e avaliação — não apenas uma lista de tópicos.
2. **Cursos antigos:** a tela antiga passa a ser identificada como catálogo introdutório de tópicos; as marcações antigas continuam armazenadas e são mostradas como registros manuais, sem serem confundidas com avaliação. Um atalho abre a Escola.
3. **Critério de conclusão:** o progresso da Escola só é marcado depois de responder à avaliação, obter pelo menos dois acertos em três e confirmar o registro.
4. **Dados isolados:** progresso e reflexões da Escola usam chaves próprias no `localStorage`; não substituem a chave existente `bsmo:v1`.
5. **Comparação bíblica:** o comparador passa a associar itens pelo número de versículo exposto pela API, e explicita quando um dos lados não retorna determinado número. Quando a API entrega a lista de um capítulo como strings simples, a sequência ordinal completa do capítulo é utilizada.
6. **Requisições controladas:** consultas bíblicas ganham timeout de 15 segundos e suporte a `AbortSignal`; ao trocar rapidamente de capítulo, a requisição anterior é cancelada.
7. **Primeiro login/sincronização:** a recuperação da nuvem combina notas, favoritos, destaques, progresso, histórico e buscas locais com os dados já existentes na conta, em vez de substituir o estado local pelo remoto. A união é enviada à nuvem depois da leitura.
8. **Cache do shell:** os arquivos estáticos principais podem ser servidos de cache após uma visita online. O texto bíblico remoto continua exigindo conexão.

## Instalação

Leia `INSTALACAO_CONECTADOS.md` antes de executar o instalador. Requisitos: Python 3.10 ou superior para instalar/testar; Node.js 22 para executar a validação JavaScript local. O projeto publicado não precisa de bundler ou npm para carregar a Escola.

O instalador exige que a cópia local contenha os arquivos originais esperados. Se o `app.js` ou o `index.html` tiverem divergido, ele interrompe a execução em vez de aplicar alterações aproximadas.

## Limitações assumidas

Este é um pacote de evolução prioritária, não a conclusão de todo o roadmap descrito na missão. Ele **não** entrega ainda:

- busca textual integral nos 66 livros;
- comentário exegético editorial para todas as passagens;
- enciclopédia completa de personagens, lugares, cronologia ou léxico;
- mapas históricos interativos verificados;
- curso integral de 20+ aulas ou certificação;
- IA/RAG bíblico, backend privado ou CMS;
- corpus bíblico offline;
- validação real de Supabase em ambiente de produção;
- ensaios E2E em navegador real, auditoria WCAG formal ou teste com leitor de tela.

As oito aulas são materiais didáticos originais de um piloto. O pacote identifica essa condição na interface e não as apresenta como comentário acadêmico revisado por pares. Bibliografias são pontos de partida; não são citações de páginas específicas.

## Fonte bíblica e direitos

O leitor existente continua usando a API Midvash. A documentação vigente descreve a lista de versões, catálogo de livros, capítulos, versículos, `parse` e `passages`, e exige exibir o crédito fornecido em `meta.copyright` junto ao texto. A API só disponibiliza traduções em domínio público ou com licenças abertas; pedidos por versões reservadas podem ser resolvidos para uma versão livre equivalente, cujo identificador efetivo deve ser conferido em `data.version`. Consulte a documentação e a licença da versão efetivamente apresentada antes de republicar texto. Veja também: <https://api.midvash.com/docs>.

O pacote não inclui cópias adicionais do logotipo oficial; a instalação utiliza `conectados-logo.webp`, já presente no repositório. O código e os documentos não mudam a licença separada do logotipo.

## Garantias e não garantias

O teste automatizado cobre as transformações do instalador em fixtures e a sintaxe dos módulos novos. A validação local do repositório cobre sintaxe, IDs e assets. Isso não prova que todas as chamadas da API, fluxos de autenticação, layouts em dispositivos físicos, leitores de tela ou políticas do Supabase funcionem corretamente em produção. O relatório final separa claramente o que foi implementado e o que ainda precisa de ensaio real.
