# Ribeiro Imóveis

Sistema administrativo imobiliário desenvolvido do zero com arquitetura monorepo.

## Tecnologias
- Frontend: React, TypeScript, Vite, React Router, Lucide React.
- Backend: Node.js, Express, TypeScript, Prisma.
- Banco: PostgreSQL.

## Requisitos
- Node.js 20 ou superior
- npm 10 ou superior
- PostgreSQL 15 ou superior

## Instalação
1. Instale o Node.js.
2. Na raiz do projeto, execute `npm install`.
3. Copie `backend/.env.example` para `backend/.env`.
4. Configure `DATABASE_URL` com os dados do PostgreSQL.
5. Execute `npm run db:generate -w backend`.
6. Execute `npm run db:migrate -w backend -- --name init`.
7. Inicie com `npm run dev`.

Frontend: http://localhost:5173  
Backend: http://localhost:3333  
Health check: http://localhost:3333/api/health

## Estado atual
Esta entrega estabelece a fundação executável, o design system, a navegação modular,
a API inicial e o modelo relacional inicial. Os módulos de negócio serão implementados
incrementalmente; telas ainda não conectadas a persistência são identificadas como
"estrutura inicial" e não simulam registros reais.

## Segurança
Não use dados reais de clientes no ambiente local. Nunca publique arquivos `.env`.
Antes de produção, configure HTTPS, banco gerenciado, backups, política de retenção,
autenticação reforçada, permissões por recurso e revisão LGPD.
