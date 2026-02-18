# GeoSapiens — Gerenciamento de Ativos

Sistema de gerenciamento de ativos empresariais.

## Stack

| Camada | Tecnologia |
|---|---|
| Front-end | React 18 + TypeScript + Material UI |
| Back-end | Java 17 + Spring Boot 3.2 |
| Banco | PostgreSQL 16 |
| Infra | Docker + Docker Compose |

## Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) (v20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2.0+)
- Portas disponíveis: 3000, 8080, 5432

## Como Executar

```bash
git clone https://github.com/kelvynkrug/geosapiens.git
cd geosapiens
docker compose up --build -d
```

Aguarde todos os serviços ficarem healthy (~60s no primeiro build).

| Serviço | URL |
|---|---|
| Front-end | http://localhost:3000 |
| API | http://localhost:8080/api/assets |
| Swagger UI | http://localhost:8080/swagger-ui/index.html |

## Como Parar

```bash
docker compose down        
docker compose down -v     
```

## Variáveis de Ambiente

O projeto funciona out-of-the-box com os defaults abaixo. Para customizar, crie um arquivo `.env` na raiz:

| Variável | Default | Descrição |
|---|---|---|
| `DB_NAME` | `geosapiens` | Nome do banco PostgreSQL |
| `DB_USER` | `geosapiens` | Usuário do banco |
| `DB_PASSWORD` | `geosapiens` | Senha do banco |
| `DB_PORT` | `5432` | Porta exposta do PostgreSQL |

## Testes

```bash
# Backend (requer Docker para Testcontainers)
cd backend && ./mvnw test

# Frontend
cd frontend && npm test
```

## Funcionalidades

- CRUD completo de ativos
- Listagem com paginação server-side
- Busca por nome ou número de série
- Filtros por categoria e status
- Ordenação por colunas
- Validação de formulários com mensagens em português
- Seed de dados com ativos realistas
- Documentação da API via Swagger UI

## Estrutura do Projeto

```
geosapiens/
├── backend/
│   ├── src/main/java/...     # Controllers, Services, DTOs, Entities
│   ├── src/main/resources/   # Configs + Flyway migrations
│   ├── src/test/             # Testes unitários e de integração
│   └── Dockerfile
├── frontend/
│   ├── src/components/       # Atomic Design (atoms, molecules, organisms, pages, templates)
│   ├── src/hooks/            # Custom hooks (useAssets, useDebounce)
│   ├── nginx.conf            # Proxy reverso
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Decisões Técnicas

- **Monorepo**: Front e back no mesmo repositório simplificando setup e review
- **Docker multi-stage**: Imagens otimizadas
- **Nginx proxy reverso**: Elimina CORS no browser
- **Flyway**: Migrations versionadas e reproduzíveis
- **React Query**: Cache e invalidação automática, server state
- **Material UI**: Componentes UI
