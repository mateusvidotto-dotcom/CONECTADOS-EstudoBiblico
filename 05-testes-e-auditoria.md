# Testes e auditoria — CONECTADOS 0.3.0
## Verificações automatizadas concluídas
O workflow GitHub Actions “Validate CONECTADOS frontend” concluiu com sucesso no commit de validação. Evidências:
- Node.js 22 validou a sintaxe dos módulos app.js e data.js.
- Parser HTML verificou IDs únicos.
- Parser conferiu referências locais de src e href.
- GitHub Pages executou o build de publicação com sucesso.
## Limites da auditoria
Essas verificações são estáticas. Não equivalem a testes funcionais no navegador real, teste visual cross-browser, avaliação completa de acessibilidade WCAG ou auditoria de segurança de backend.
## Testes manuais pendentes
1. Confirmar a lista ao vivo de versões portuguesas e seus créditos.
2. Abrir capítulos em livros do AT e NT, incluindo livros de um capítulo.
3. Comparar duas traduções e verificar capítulos sem equivalência.
4. Marcar e remover favoritos/destaques e confirmar após recarregar.
5. Abrir referências como João 3:16 e validar a navegação.
6. Exportar, apagar e importar backup; verificar limites e dados inválidos.
7. Testar em celular, tablet e desktop, teclado e leitor de tela.
8. Configurar Supabase de teste e verificar isolamento entre duas contas.
