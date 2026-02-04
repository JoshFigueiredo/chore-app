# Chore App

Office chore management application with calendar views, recurring chores, team assignments, and notifications.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL
- **State Management**: Zustand + TanStack Query
- **Monorepo**: pnpm + Turborepo

## Prerequisites

- Node.js 20+
- pnpm 8+
- Docker & Docker Compose (for PostgreSQL)

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start PostgreSQL

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### 3. Setup Environment Variables

Create environment files from examples:

```bash
# Server
cp packages/server/.env.example packages/server/.env

# Client
cp packages/client/.env.example packages/client/.env
```

The default `.env` values should work for local development.

### 4. Run Database Migrations

```bash
cd packages/server
pnpm prisma migrate dev
```

### 5. Seed the Database (Optional)

```bash
cd packages/server
pnpm prisma:seed
```

This creates test users:
- Admin: `admin` / `admin123`
- User 1: `john` / `password123`
- User 2: `jane` / `password123`

### 6. Start Development Servers

From the root directory:

```bash
pnpm dev
```

This starts:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Backend API: http://localhost:3000/api

### 7. Access the Application

Open http://localhost:5173 in your browser and login with:
- Username: `admin`
- Password: `admin123`

## Project Structure

```
chore-app/
├── packages/
│   ├── client/              # React frontend (Vite)
│   ├── server/              # Express backend
│   └── shared/              # Shared TypeScript types
├── docker/                  # Docker configuration files
├── docker-compose.dev.yml   # Dev PostgreSQL setup
└── docker-compose.yml       # Production deployment
```

## Available Scripts

### Root Level

- `pnpm dev` - Start all dev servers
- `pnpm build` - Build all packages
- `pnpm test` - Run all tests
- `pnpm lint` - Lint all packages
- `pnpm format` - Format code with Prettier

### Server (`packages/server`)

- `pnpm dev` - Start dev server with hot reload
- `pnpm build` - Build TypeScript
- `pnpm start` - Start production server
- `pnpm prisma:generate` - Generate Prisma client
- `pnpm prisma:migrate` - Run migrations
- `pnpm prisma:studio` - Open Prisma Studio
- `pnpm prisma:seed` - Seed database
- `pnpm test` - Run tests

### Client (`packages/client`)

- `pnpm dev` - Start Vite dev server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm test` - Run tests

## Development Workflow

1. **Database Changes**: Update `packages/server/prisma/schema.prisma` and run `pnpm prisma:migrate`
2. **Shared Types**: Add types to `packages/shared/src/types/` and rebuild: `cd packages/shared && pnpm build`
3. **API Endpoints**: Add routes in `packages/server/src/routes/`
4. **Frontend Features**: Add components in `packages/client/src/components/`

## Prisma Studio

View and edit database contents:

```bash
cd packages/server
pnpm prisma:studio
```

Opens at http://localhost:5555

## Environment Variables

### Server (`.env`)

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/chore_app
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### Client (`.env`)

```env
VITE_API_URL=http://localhost:3000/api
```

## Phase 1 Status: Foundation ✅

Phase 1 is complete! You now have:

- ✅ Monorepo setup with pnpm + Turborepo
- ✅ Prisma schema with all core tables
- ✅ Express server with authentication endpoints
- ✅ JWT middleware for protected routes
- ✅ React app with login page
- ✅ Zustand auth store + protected routes
- ✅ Docker Compose for local PostgreSQL

Users can login and see a protected dashboard!

## Next Steps

Phase 2: Core Chore Management
- Implement chore CRUD endpoints
- Build chore management UI
- Add filtering and search

See [implementation plan](/Users/joshfigueiredo/.claude/plans/expressive-prancing-cupcake.md) for full roadmap.

## Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps

# Restart PostgreSQL
docker-compose -f docker-compose.dev.yml restart postgres

# View logs
docker-compose -f docker-compose.dev.yml logs postgres
```

### Port Already in Use

If ports 3000 or 5173 are in use:

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change ports in .env files
```

### Prisma Issues

```bash
# Reset database (WARNING: deletes all data)
cd packages/server
pnpm prisma migrate reset

# Regenerate Prisma client
pnpm prisma:generate
```

## License

MIT
