# Documento 7 — Publicação e manutenção

## Publicação estática inicial

O MVP não precisa de variáveis de ambiente ou chaves. Pode ser publicado no GitHub Pages com a pasta raiz do repositório.

1. Criar repositório e enviar os arquivos da pasta do projeto.
2. Ativar GitHub Pages em **Settings → Pages**.
3. Selecionar publicação a partir da branch principal e da pasta raiz.
4. Confirmar o domínio gerado pelo GitHub.
5. Testar o caminho inicial e os assets na URL publicada.

## Domínio e HTTPS

Configure domínio personalizado somente após a publicação estável. Ative HTTPS nas configurações do Pages e verifique se o DNS está apontando conforme as instruções atuais do GitHub.

## Backups

Enquanto os dados forem locais, o próprio usuário deverá exportar seu backup JSON. Para a versão com servidor, planejar backup automatizado, retenção, criptografia em trânsito e repouso e teste de restauração.

## Manutenção editorial

- Registrar alterações e fontes por item.
- Revisar direitos das traduções antes de cada atualização do corpus.
- Revisar conteúdo teológico que apresente tradições diferentes.
- Registrar data da última checagem de páginas externas e bibliografia.
- Retirar conteúdo cuja referência ou licença não possa ser confirmada.

## Segurança e privacidade

Antes de criar contas ou sincronização, definir política de privacidade, retenção e exclusão de dados, controle de acesso, proteção de sessões, gestão de incidentes e adequação à LGPD. Como o público pode incluir menores de idade, minimizar coleta de dados e evitar perfis públicos por padrão.

## Critério para declarar a plataforma pronta

Uma funcionalidade só poderá ser anunciada como concluída quando houver teste reproduzível, persistência verificada quando aplicável, tratamento de erros, documentação de limitações e revisão de segurança/privacidade adequada ao risco.
