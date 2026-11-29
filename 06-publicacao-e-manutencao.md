# Publicação e manutenção — CONECTADOS 0.3.0
## GitHub Pages
O frontend é estático e pode ser publicado na raiz da branch main. O build de GitHub Pages passou após o commit 0.3.
## Integrações
- O leitor e a resolução de referências dependem da API pública Midvash e de conexão com a internet.
- Login e sincronização não ficam ativos apenas por existir o formulário. Exigem supabase-config.js privado ao projeto, projeto Supabase, redirects autorizados e execução de supabase-schema.sql.
- Não colocar chaves secretas no código do navegador.
## Antes de publicar atualizações
- Confirmar o build e o workflow de validação.
- Conferir as licenças/atribuições das traduções disponibilizadas.
- Atualizar sitemap.xml quando o endereço público mudar.
- Testar visual e funcionalmente em diferentes dispositivos.
