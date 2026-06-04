# Legado Backend

API REST para Legado Sport con Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT, roles y Zod.

## Comandos

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Seed de datos:

```bash
npx prisma db seed
```

Usuario de prueba:

- Email: `admin@legado.test`
- Password: `Password123`

## Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/dashboard`
- `GET /api/v1/teams`
- `POST /api/v1/teams`
- `GET /api/v1/players?page=1&limit=10`
- `POST /api/v1/players`
Express + Prisma starter.
