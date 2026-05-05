# 🎬 My Movies API

<p align="center">
  <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/whateverlcs/my-movies-node?color=black">
  
  <img alt="GitHub Size Repository" src="https://img.shields.io/github/repo-size/whateverlcs/my-movies-node?color=black">
    
  <img alt="GitHub Last Commit" src="https://img.shields.io/github/last-commit/whateverlcs/my-movies-node?color=black">
  
  <img alt="GitHub Stars Repository" src="https://img.shields.io/github/stars/whateverlcs/my-movies-node?style=social">
</p>

API desenvolvida com o objetivo de praticar e aprimorar conceitos de arquitetura em camadas, validações de dados, autenticação via JWT, ORM com Prisma e boas práticas no desenvolvimento backend utilizando Node.js e TypeScript.

A aplicação realiza o gerenciamento de **Filmes**, **Gêneros** e **Usuários**, incluindo autenticação segura e relacionamentos entre entidades.

## 📌 Índice

- Arquitetura
- Tecnologias e Pacotes Utilizados
- Como Executar o Projeto
- Migrations & Banco de Dados
- Autenticação
- Coleção de Endpoints
- Health Check
- Boas Práticas Utilizadas
- Licença

## 🧩 Arquitetura

O projeto segue uma abordagem organizada em módulos e camadas:

/src
- **middlewares** — Interceptadores de requisições (Autenticação, Erros, Logging)
- **modules** — Funcionalidades da aplicação divididas por domínio:
    - `*.controller.ts` — Lógica de controle de entrada e resposta
    - `*.service.ts` — Regras de negócio e casos de uso
    - `*.repository.ts` — Interface de comunicação com o banco de dados (Prisma)
    - `*.schema.ts` — Esquemas de validação utilizando Zod
    - `*.routes.ts` — Definição das rotas específicas do módulo
- **routes** — Centralizador de rotas da API
- **utils** — Funções utilitárias e auxiliares
- **env** — Configurações de variáveis de ambiente

Outros pontos da arquitetura:

- Uso de **Zod** para validações de schemas e tipos
- **Prisma ORM** para mapeamento de entidades e migrações
- **JWT Authentication** para proteção de rotas
- **Pino** para logging estruturado e de alta performance
- **Swagger** para documentação interativa da API
- **Bcrypt** para hashing seguro de senhas

## 🛠 Tecnologias e Pacotes Utilizados

### Plataforma
- Node.js
- TypeScript
- Express

### Infraestrutura e Persistência
- Prisma ORM
- PostgreSQL
- Docker & Docker Compose

### Segurança e Utilidades
- jsonwebtoken (JWT)
- bcrypt
- Helmet
- CORS
- Dotenv

### Validação
- Zod

### Observabilidade
- Pino
- Pino HTTP
- Pino Pretty

### API & Documentação
- Swagger UI Express
- Swagger JSDoc

## 🚀 Como Executar o Projeto

1. **Clonar o repositório**
   ```bash
   git clone https://github.com/whateverlcs/my-movies-node.git
   ```

2. **Configurar infraestrutura**
   - Crie um arquivo `.env` na raiz do projeto com base no `.env.example` (se disponível) ou configure a variável `DATABASE_URL`.
   - Se preferir usar Docker, suba o banco de dados:
     ```bash
     docker-compose up -d
     ```

3. **Instalar dependências**
   ```bash
   npm install
   ```

4. **Aplicar migrations**
   ```bash
   npx prisma migrate dev
   ```

5. **Rodar a API**
   ```bash
   npm run dev
   ```

6. **Acessar a Documentação**
   - Acesse `http://localhost:3333/api-docs` para visualizar o Swagger.

## 🔐 Autenticação

A API utiliza JWT Bearer Token.

Fluxo:
1. Criar usuário (POST /users)
2. Realizar login (POST /auth/login)
3. Receber o token de acesso
4. Enviar token no header: `Authorization: Bearer <TOKEN>`

## 📚 Endpoints

🔐 Auth
- POST `/auth/login`

👤 Users
- POST `/users`
- GET `/users`

🎭 Genres
- POST `/genres`
- GET `/genres`
- GET `/genres/:id`
- PUT `/genres/:id`
- DELETE `/genres/:id`

🎬 Movies
- POST `/movies`
- GET `/movies`
- GET `/movies/:id` (Busca por UUID)
- GET `/movies/title/:title` (Busca por título)
- PUT `/movies/:id`
- DELETE `/movies/:id`

❤️ Health Check
- GET `/health`

## 🧱 Boas Práticas

- Clean Architecture principles
- Dependency Inversion (Repository Pattern)
- Validation at the edge (Zod Middleware)
- Global Error Handling
- Structured Logging
- Environment variables validation
- Semantic versioning

## 📄 Licença

Projeto livre para estudos e uso educacional.
