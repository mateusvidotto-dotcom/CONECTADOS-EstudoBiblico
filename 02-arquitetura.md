# Documento 2 — Arquitetura

## Decisão para o MVP

HTML, CSS e JavaScript ES Modules sem build step. É uma escolha deliberada para entregar uma versão leve, fácil de hospedar como site estático e simples de auditar. A camada de interface não depende de serviços externos para funcionar.

## Arquitetura lógica

```text
Interface (index.html + styles.css)
        │
        ▼
Controladores e renderização (src/app.js)
        │
        ├── Conteúdo editorial estático (src/data.js)
        │
        └── Persistência local (localStorage)
```

## Arquitetura-alvo para a plataforma completa

```text
Web/PWA (Next.js + TypeScript)
        │
        ▼
Camada de aplicação / API (validação, autorização, rate limit)
        │
        ├── PostgreSQL (conteúdo, relações, usuários, progresso)
        ├── Object storage (imagens, mapas, anexos autorizados)
        ├── Busca (PostgreSQL full-text; serviço dedicado se necessário)
        ├── CMS editorial (revisão, publicação, histórico)
        └── Serviço de IA com RAG (somente fontes aprovadas)
```

## Tecnologias propostas para a evolução

- **Frontend:** Next.js + TypeScript quando a necessidade de rotas, SEO e renderização híbrida justificar a migração.
- **Backend e banco:** PostgreSQL. Supabase pode acelerar autenticação e API, desde que configurações de segurança, backups, custos e limites sejam reavaliados antes da produção.
- **Hospedagem:** GitHub Pages para o MVP estático; Vercel ou hospedagem compatível para a aplicação com backend.
- **Busca:** começar com PostgreSQL Full Text Search e índices adequados; não contratar infraestrutura de busca antes de medir a necessidade.
- **IA:** serviço server-side com recuperação de documentos (RAG), metadados de fonte, citações e filtros contra conteúdo sem origem.

## Modelo de dados futuro (entidades)

- `canons`, `books`, `chapters`, `verses`, `translations`, `translation_licenses`.
- `passages`, `studies`, `study_sections`, `sources`, `citations`, `editorial_reviews`.
- `people`, `person_relationships`, `places`, `events`, `event_references`.
- `themes`, `terms`, `lexicon_entries`, `cross_references`.
- `courses`, `lessons`, `questions`, `assessments`.
- `users`, `notes`, `bookmarks`, `highlights`, `reading_plans`, `reading_progress`.

Relacionamentos entre registros devem usar IDs persistentes, não nomes livres como chave principal. Datas históricas devem aceitar intervalos, grau de certeza e notas de debate.

## Segurança-alvo

- Segredos exclusivamente no servidor.
- Autenticação com sessões seguras e proteção contra abuso.
- Autorização por usuário e políticas de acesso no banco (por exemplo, RLS quando suportado).
- Validação server-side e consultas parametrizadas.
- Backup e procedimento de restauração testado.
- Minimização de dados pessoais e controles de exclusão/exportação.
- Plano de resposta a incidentes e registro de eventos de segurança sem coletar dados desnecessários.

## Limites atuais

A versão 0.1.0 não tem backend, autenticação, API, banco remoto ou IA. O `localStorage` é armazenamento de conveniência, não um cofre seguro nem mecanismo de sincronização.
