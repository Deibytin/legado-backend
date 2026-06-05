# Legado Backend

Backend para la aplicación Legado. API REST con Node.js, Express, TypeScript, Prisma, PostgreSQL y JWT.

## Requisitos

- Node.js 18+
- PostgreSQL
- `DATABASE_URL` configurada en `.env`
- `JWT_SECRET` definido en `.env`

## Scripts

```bash
npm install
npm run prisma:generate
npm run dev
```

## Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/dashboard`
- `GET /api/v1/teams`
- `POST /api/v1/teams`
- `PUT /api/v1/teams/:id`
- `DELETE /api/v1/teams/:id`
- `GET /api/v1/players?page=1&limit=10`
- `POST /api/v1/players`
- `PUT /api/v1/players/:id`
- `DELETE /api/v1/players/:id`

## Setup local

1. Copia el ejemplo:

```bash
cd legado-backend
copy .env.example .env
```

2. Ajusta `DATABASE_URL` con tu base de datos PostgreSQL.

3. Genera el cliente Prisma:

```bash
npx prisma generate
```

4. Ejecuta el servidor:

```bash
npm run dev
```

## Notas

- El frontend usa `NEXT_PUBLIC_API_URL` para apuntar a `http://localhost:4000/api/v1` por defecto.
- No subas `node_modules`.

## Frontend — Páginas y componentes

Los siguientes archivos implementan la interfaz de gestión de equipos y jugadores (Next.js App Router + Tailwind CSS):

### Páginas
| Ruta | Archivo |
|------|---------|
| `/teams` | `app/teams/page.tsx` |
| `/players` | `app/players/page.tsx` |

### Servicios API
| Servicio | Archivo |
|----------|---------|
| Equipos | `services/teamService.ts` |
| Jugadores | `services/playerService.ts` |
| Usuarios/Coaches | `services/userService.ts` |

### Componentes
| Componente | Archivo |
|------------|---------|
| Formulario de equipo | `components/forms/TeamForm.tsx` |
| Formulario de jugador | `components/forms/PlayerForm.tsx` |
| Tabla de equipos | `components/tables/TeamsTable.tsx` |
| Tabla de jugadores | `components/tables/PlayersTable.tsx` |
| Modal genérico | `components/ui/Modal.tsx` |
| Notificaciones toast | `components/ui/Toast.tsx` |
| Diálogo de confirmación | `components/ui/ConfirmDialog.tsx` |

### Variables de entorno (frontend)
```
NEXT_PUBLIC_API_URL=https://<tu-backend>.railway.app/api/v1
```
