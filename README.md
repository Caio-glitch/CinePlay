# 🎬 Microkids – Plataforma de Gestão de Filmes

Aplicação fullstack para gerenciamento de filmes favoritos e assistidos, consumindo a [OMDb API](https://www.omdbapi.com/).

---

## Tecnologias utilizadas

**Backend**
- Node.js + TypeScript
- NestJS (Transaction Script)
- Prisma ORM
- PostgreSQL
- JWT (autenticação)
- Zod (validações)
- Axios (integração OMDb)

**Frontend**
- Angular 17 (standalone components)
- DevExtreme Angular
- RxJS

**Infraestrutura**
- Docker + Docker Compose
- Nginx (prod)

---

## Como rodar o projeto

### Pré-requisitos

- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados
- Chave da OMDb API — obtenha gratuitamente em [omdbapi.com/apikey](https://www.omdbapi.com/apikey.aspx)

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/microkids.git
cd microkids
```

### 2. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o `.env` e preencha sua chave OMDb:

```env
OMDB_API_KEY=sua_chave_aqui
```

### 3. Suba o ambiente de desenvolvimento

```bash
docker compose -f docker-compose.dev.yml up --build
```

Isso irá:
- Subir o PostgreSQL na porta `5432`
- Instalar dependências e iniciar o backend NestJS com hot reload na porta `3000`
- Instalar dependências e iniciar o frontend Angular com live reload na porta `4200`

### 4. Execute as migrations do banco (primeira vez)

Em outro terminal, após os containers estarem rodando:

```bash
docker exec microkids_backend_dev npx prisma migrate dev --name init
```

### 5. Acesse a aplicação

| Serviço   | URL                        |
|-----------|----------------------------|
| Frontend  | http://localhost:4200       |
| API       | http://localhost:3000/api   |

---

## Ambiente de produção

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

O frontend ficará disponível na porta `80` via Nginx, que também faz proxy das chamadas `/api` para o backend.

---

## Endpoints da API

### Auth
| Método | Rota              | Descrição         |
|--------|-------------------|-------------------|
| POST   | /api/auth/register | Cadastro          |
| POST   | /api/auth/login    | Login             |

### Filmes (requer JWT)
| Método | Rota                        | Descrição                    |
|--------|-----------------------------|------------------------------|
| GET    | /api/movies/search?title=   | Busca filmes na OMDb         |

### Favoritos (requer JWT)
| Método | Rota                      | Descrição              |
|--------|---------------------------|------------------------|
| GET    | /api/favorites            | Lista favoritos        |
| POST   | /api/favorites            | Adiciona favorito      |
| DELETE | /api/favorites/:imdbId    | Remove favorito        |

### Assistidos (requer JWT)
| Método | Rota                    | Descrição              |
|--------|-------------------------|------------------------|
| GET    | /api/watched            | Lista assistidos       |
| POST   | /api/watched            | Marca como assistido   |
| DELETE | /api/watched/:imdbId    | Desmarca assistido     |

### Admin (requer JWT + role ADMIN)
| Método | Rota                          | Descrição                    |
|--------|-------------------------------|------------------------------|
| GET    | /api/admin/rankings/favorited | Filmes mais favoritados       |
| GET    | /api/admin/rankings/watched   | Filmes mais assistidos        |
| GET    | /api/admin/users              | Lista todos os usuários       |
| GET    | /api/admin/users/:id          | Detalhe de um usuário         |

---

## Decisões técnicas

**Arquitetura Transaction Script** — seguindo a recomendação do teste, a lógica de negócio fica nos Services, sem camada de domínio extra. Cada operação (favoritar, marcar como assistido) é uma função coesa e direta.

**Cache de filmes no banco** — ao favoritar ou marcar um filme como assistido, o sistema consulta a OMDb para validar que o filme existe e persiste os dados no PostgreSQL. Isso evita chamadas repetidas à API externa e mantém os dados funcionando mesmo se a OMDb estiver indisponível.

**Unicidade via constraint do banco** — as tabelas `favorite_movies` e `watched_movies` possuem `@@unique([userId, movieId])` no Prisma, garantindo a regra de negócio no nível do banco, não apenas na aplicação.

**JWT stateless** — sem refresh token para simplificar. O token expira em 7 dias (configurável via `JWT_EXPIRES_IN`).

**Standalone components (Angular 17)** — sem NgModules, aproveitando a API moderna do Angular com lazy loading por rota.

**Docker multi-stage** — o Dockerfile de produção usa build em dois estágios para manter a imagem final enxuta (apenas o `dist` e `node_modules` de produção).

---

## Estrutura do projeto

```
microkids/
├── backend/
│   ├── src/
│   │   ├── auth/           # Autenticação JWT
│   │   ├── users/          # Perfil do usuário
│   │   ├── movies/         # Integração OMDb
│   │   ├── favorites/      # Favoritos
│   │   ├── watched/        # Assistidos
│   │   ├── admin/          # Rankings e gestão (ADMIN)
│   │   ├── common/         # Guards e decorators
│   │   └── prisma/         # PrismaService global
│   ├── prisma/
│   │   └── schema.prisma
│   ├── Dockerfile.dev
│   └── Dockerfile.prod
├── frontend/
│   ├── src/app/
│   │   ├── core/           # Services, guards, interceptors
│   │   └── features/
│   │       ├── auth/       # Login e cadastro
│   │       ├── movies/     # Busca, favoritos, assistidos
│   │       └── admin/      # Dashboard e detalhe de usuário
│   ├── Dockerfile.dev
│   ├── Dockerfile.prod
│   └── nginx.conf
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── .env.example
└── README.md
```
