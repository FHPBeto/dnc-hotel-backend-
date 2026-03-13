# DNC Hotel API

API REST completa para gerenciamento de hotéis e reservas, desenvolvida como projeto de aprendizado no curso DNC.

## Tecnologias

- **NestJS** — framework Node.js para APIs escaláveis
- **PostgreSQL** — banco de dados relacional
- **Prisma ORM** — mapeamento objeto-relacional com migrations
- **JWT** — autenticação com JSON Web Tokens
- **bcrypt** — hash seguro de senhas
- **Swagger** — documentação interativa da API

## Funcionalidades

- CRUD completo de Hotéis
- CRUD completo de Usuários (com senha criptografada)
- Autenticação JWT (login gera token de acesso)
- Módulo de Reservas (relacionamento Usuário ↔ Hotel)
- Rotas protegidas por Guards JWT
- Decorator @CurrentUser para acessar dados do usuário logado
- Documentação Swagger em /api

## Como rodar o projeto

### Pré-requisitos

- Node.js 18+
- PostgreSQL instalado e rodando

### Instalação

```bash
git clone https://github.com/SEU_USUARIO/dnc-hotel-backend.git
cd dnc-hotel-backend
npm install
cp .env.example .env
