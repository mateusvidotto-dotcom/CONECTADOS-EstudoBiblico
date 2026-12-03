# Manual de instalação — CONECTADOS OMEGA

Este manual orienta a aplicação do pacote na sua cópia local do repositório. O processo não publica nada automaticamente.

## 1. O que você precisa

- Uma cópia local do repositório `CONECTADOS-EstudoBiblico`.
- Python 3.10 ou superior.
- Node.js 22 para validar JavaScript.
- Um navegador atualizado.

O site continua sendo HTML/CSS/JavaScript estático. Não é necessário instalar React, Vite, npm ou banco de dados para utilizar a Escola CONECTADOS.

## 2. Baixe o repositório e faça uma cópia de segurança

1. Abra o repositório: <https://github.com/mateusvidotto-dotcom/CONECTADOS-EstudoBiblico>.
2. Clique em **Code → Download ZIP** e extraia o arquivo para uma pasta de trabalho, por exemplo `C:\Projetos\CONECTADOS-EstudoBiblico`.
3. Não trabalhe na única cópia do projeto. Duplique a pasta ou mantenha o ZIP original como backup.
4. Confira se a raiz contém `index.html`, `app.js`, `data.js`, `styles.css` e `conectados-logo.webp`.

## 3. Extraia o pacote OMEGA

1. Baixe `CONECTADOS_OMEGA_COMPLETO.zip`.
2. Extraia seu conteúdo para uma pasta temporária.
3. Copie o conteúdo extraído para a raiz da sua cópia local do repositório, mantendo as pastas `scripts/` e `tests/`.
4. Quando o Windows perguntar se deve mesclar pastas, escolha **Mesclar**. Não substitua manualmente `app.js` ou `index.html`: o instalador fará as alterações pontuais.

## 4. Execute o instalador

Abra o Prompt de Comando ou PowerShell na pasta do pacote extraído. Execute:

```powershell
py -3 scripts\instalar_omega.py --target "C:\Projetos\CONECTADOS-EstudoBiblico"
```

Substitua o caminho pelo local real da sua pasta do repositório.

O instalador:

- verifica se os arquivos necessários e os pontos de alteração existem;
- verifica se `omega.js`, `omega.css` ou `sw.js` já existem e evita sobrescrever arquivos que não reconhece;
- cria um backup dos arquivos que serão alterados em `backups/CONECTADOS-pre-OMEGA-<data-hora>/`;
- adiciona as referências aos dois módulos no `index.html`;
- aplica as melhorias identificadas no `app.js`;
- copia `omega.js`, `omega.css` e `sw.js` para a raiz do projeto.

**Se a estrutura do seu `app.js` for diferente da versão-base 0.3.0, o instalador interrompe a instalação.** Não remova esse bloqueio nem faça substituições aproximadas. Nesse caso, compare sua versão com o repositório-base e adapte os pontos de integração manualmente.

## 5. Valide a instalação

Na pasta do pacote, execute:

```powershell
py -3 scripts\validar_omega.py --target "C:\Projetos\CONECTADOS-EstudoBiblico"
```

O validador examina sintaxe dos quatro módulos JavaScript, IDs HTML duplicados e existência de assets locais. Uma saída sem falhas é necessária, mas não comprova os fluxos de uso no navegador.

Para executar os testes do instalador:

```powershell
py -3 -m unittest discover -s tests -v
```

## 6. Teste localmente no navegador

Evite abrir o `index.html` com duplo clique, pois módulos e Service Workers dependem de um servidor HTTP. Abra um terminal na raiz do projeto e execute:

```powershell
py -3 -m http.server 8000
```

Depois abra <http://localhost:8000>.

Teste pelo menos:

1. A abertura cinematográfica e o botão **Pular abertura**.
2. O menu **Escola CONECTADOS**.
3. Abrir uma aula em cada nível.
4. Responder corretamente e incorretamente às questões.
5. Confirmar que uma nota de avaliação insuficiente não registra conclusão.
6. Concluir uma aula com pelo menos dois acertos e confirmar o progresso.
7. Salvar uma reflexão, atualizar a página e verificar se ela permanece.
8. Exportar e importar o backup da Escola.
9. Abrir a página antiga de cursos: ela deve mostrar o catálogo de tópicos, informar que as marcações históricas são manuais e oferecer o atalho para a Escola.
10. Abrir uma referência bíblica pela Escola e confirmar que o estudo existente recebe a referência.
11. No leitor, comparar duas versões, mudar rapidamente de capítulo e observar que o resultado antigo não substitui o capítulo novo.
12. Exportar o backup antigo da plataforma e confirmar que notas, favoritos, destaques e plano original continuam presentes.

A API Midvash precisa de conexão com a internet. O cache do shell não transforma o leitor em Bíblia offline.

## 7. Supabase e dados de usuário

O pacote não exige alterar as credenciais ou a tabela Supabase. A correção de sincronização preserva e mescla dados locais e remotos no código, mas não substitui teste de integração.

Antes de habilitar o login ao público:

1. Use um projeto Supabase de teste.
2. Aplique o schema já existente `supabase-schema.sql`.
3. Configure apenas URL e chave pública/publishable no arquivo privado `supabase-config.js`.
4. Nunca coloque `service_role` ou qualquer segredo no navegador.
5. Teste com duas contas distintas e confira que uma conta não consegue ler nem alterar os registros da outra.
6. Teste primeiro login com dados locais, login com dados em nuvem, falha de rede, logout e novo login.
7. Confirme as URLs de redirect e a política de privacidade antes de publicar.

As reflexões e o progresso da nova Escola ficam em chaves separadas no `localStorage` e ainda não sincronizam com Supabase.

## 8. Revise as alterações antes de publicar

Use o GitHub Desktop ou a ferramenta Git da sua preferência. Se tiver Git instalado, na pasta do repositório:

```powershell
git status --short
git diff -- index.html app.js
```

Confira se o backup foi criado e se não há arquivo de configuração com segredo. A pasta `backups/` é local; não a adicione ao repositório.

O pacote não faz push ou commit. Você decide quando publicar. Depois de revisar e testar, envie os arquivos novos e modificados para a branch configurada no GitHub Pages, ou crie primeiro uma branch separada e uma Pull Request.

## 9. Verifique a publicação no GitHub Pages

Depois de publicar manualmente:

1. Abra **Actions** no repositório e confira o workflow de validação.
2. Aguarde o GitHub Pages terminar a publicação iniciada pelo seu push.
3. Abra <https://mateusvidotto-dotcom.github.io/CONECTADOS-EstudoBiblico/>.
4. Faça recarga forçada (`Ctrl + F5`) se os arquivos antigos continuarem em cache.
5. Abra as ferramentas do desenvolvedor do navegador e verifique a aba **Console** e **Network**.
6. Teste novamente o menu Escola, as aulas e o leitor.
7. Confira o status do Service Worker nas ferramentas de armazenamento/aplicativos do navegador. Para testar a atualização do cache, altere a versão do cache em `sw.js` quando fizer uma nova versão do shell.

## 10. Solução de problemas

| Sintoma | Causa provável e ação |
|---|---|
| Instalador diz que o ponto de alteração não foi encontrado | Seu `app.js` diverge da versão-base. Não force a instalação; compare com o repositório e faça adaptação específica. |
| Conflito com `omega.js`, `omega.css` ou `sw.js` | Já existe um arquivo com o mesmo nome que não pertence ao pacote. Faça backup e renomeie-o antes de continuar. |
| A Escola não aparece | Confira se `omega.js` e `omega.css` estão na raiz, se os dois foram registrados no `index.html` e se há erro no Console. |
| A Bíblia não carrega | Confirme a conexão e veja a resposta da API Midvash na aba Network. O pacote não armazena o corpus bíblico. |
| O site continua exibindo código antigo | Faça recarga forçada e confira se o GitHub Pages publicou o commit esperado. |
| O backup da Escola não importa | Confirme que o arquivo foi exportado pelo módulo Escola e não foi editado manualmente para um formato diferente. |
| O login não funciona | Confirme credenciais públicas, schema, redirect URLs e policies RLS. Nunca teste expondo a chave secreta. |
| O cache offline não atualiza | Altere `CACHE_NAME` em `sw.js`, publique a versão e atualize o site online para instalar o novo cache. |

## 11. Como desfazer a instalação

1. Faça uma cópia do estado atual, se já tiver criado novos dados da Escola.
2. Abra a pasta `backups/CONECTADOS-pre-OMEGA-<data-hora>/` criada pelo instalador.
3. Restaure `app.js` e `index.html` para a raiz do repositório.
4. Remova da raiz `omega.js`, `omega.css` e `sw.js` apenas se esses arquivos foram criados por esta instalação e não foram personalizados.
5. Apague o cache `conectados-shell-omega-v1` nas ferramentas de armazenamento do navegador ou atualize o Service Worker com um cache versionado que não o use mais.
6. Não apague as chaves de `localStorage` automaticamente. Excluí-las elimina progresso/reflexões da Escola e deve ser uma decisão consciente do usuário.

**Importante:** a instalação prepara uma atualização para revisão. A publicação e a responsabilidade editorial final continuam com o responsável pelo CONECTADOS.
