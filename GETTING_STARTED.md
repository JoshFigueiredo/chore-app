# Getting Started with Chore App

## Quick Start (Automated Setup)

The fastest way to get started is to use the automated setup script:

```bash
# Install pnpm globally (if not already installed)
npm install -g pnpm

# Run the setup script
./scripts/setup.sh
```

This will:
- Install all dependencies
- Setup environment files
- Start PostgreSQL in Docker
- Run database migrations
- Seed the database with test users

Then start the development servers:

```bash
pnpm dev
```

Open http://localhost:5173 and login with:
- **Username**: `admin`
- **Password**: `admin123`

## Manual Setup

If you prefer to set things up manually or if the script fails:

### Step 1: Install pnpm

```bash
npm install -g pnpm
```

### Step 2: Install Dependencies

```bash
pnpm install
```

### Step 3: Setup Environment Files

```bash
# Server environment
cp packages/server/.env.example packages/server/.env

# Client environment
cp packages/client/.env.example packages/client/.env
```

### Step 4: Start PostgreSQL

```bash
docker-compose -f docker-compose.dev.yml up -d
```

Verify PostgreSQL is running:

```bash
docker ps
# You should see a container named "chore-app-postgres-dev"
```

### Step 5: Run Database Migrations

```bash
cd packages/server
pnpm prisma migrate dev --name init
pnpm prisma:generate
```

### Step 6: Seed the Database (Optional)

```bash
cd packages/server
pnpm prisma:seed
```

This creates test users:
- `admin` / `admin123` (Admin user)
- `john` / `password123` (Test user 1)
- `jane` / `password123` (Test user 2)

### Step 7: Build Shared Package

```bash
cd packages/shared
pnpm build
cd ../..
```

### Step 8: Start Development Servers

```bash
pnpm dev
```

This command starts both the frontend and backend in development mode with hot reloading.

Alternatively, you can start them separately:

```bash
# Terminal 1: Start backend
cd packages/server
pnpm dev

# Terminal 2: Start frontend
cd packages/client
pnpm dev
```

### Step 9: Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/health

## Verify Everything Works

1. Open http://localhost:5173
2. You should see the login page
3. Login with `admin` / `admin123`
4. You should be redirected to the dashboard

## Common Issues

### Issue: "command not found: pnpm"

**Solution**: Install pnpm globally
```bash
npm install -g pnpm
```

### Issue: "Port 5432 already in use"

**Solution**: Stop the existing PostgreSQL service or change the port in `docker-compose.dev.yml`

```bash
# Check what's using port 5432
lsof -i :5432

# Stop existing PostgreSQL (macOS)
brew services stop postgresql@14

# Or change the port in docker-compose.dev.yml:
# ports:
#   - '5433:5432'  # Use 5433 instead
# Then update DATABASE_URL in .env to use port 5433
```

### Issue: "Port 3000 or 5173 already in use"

**Solution**: Kill the process or change the port

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Issue: Docker not running

**Solution**: Start Docker Desktop

### Issue: Database connection failed

**Solution**: Make sure PostgreSQL is running and healthy

```bash
# Check container status
docker ps

# View logs
docker-compose -f docker-compose.dev.yml logs postgres

# Restart PostgreSQL
docker-compose -f docker-compose.dev.yml restart postgres
```

### Issue: Prisma client not generated

**Solution**: Generate Prisma client manually

```bash
cd packages/server
pnpm prisma:generate
```

### Issue: Module not found errors

**Solution**: Rebuild shared package

```bash
cd packages/shared
pnpm build
cd ../..
```

## Development Tools

### Prisma Studio

Visual database browser:

```bash
cd packages/server
pnpm prisma:studio
```

Opens at http://localhost:5555

### React Query Devtools

Automatically included in development mode. Look for the React Query icon in the bottom-left corner of the app.

## Next Steps

Now that Phase 1 is complete, you're ready to:

1. **Explore the codebase**: Check out the project structure in the README
2. **Add features**: Start with Phase 2 (Core Chore Management)
3. **Run tests**: `pnpm test` (tests will be added in Phase 2)
4. **View the plan**: See the full implementation roadmap at `~/.claude/plans/expressive-prancing-cupcake.md`

## Useful Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all dev servers |
| `pnpm build` | Build all packages |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format code with Prettier |
| `pnpm clean` | Clean build artifacts |

### Server-specific

| Command | Description |
|---------|-------------|
| `pnpm prisma:studio` | Open Prisma Studio |
| `pnpm prisma:migrate` | Create new migration |
| `pnpm prisma:generate` | Generate Prisma client |
| `pnpm prisma:seed` | Seed database |

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser (Port 5173)                      │
│                    React + TypeScript                        │
│              Zustand + TanStack Query + Tailwind             │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP + JWT
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Express API (Port 3000)                     │
│                    Node.js + TypeScript                      │
│                  JWT Auth + Validation                       │
└────────────────────────┬────────────────────────────────────┘
                         │ Prisma ORM
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                PostgreSQL (Port 5432)                        │
│                 Relational Database                          │
└─────────────────────────────────────────────────────────────┘
```

## Security Notes

The default configuration is for **local development only**. For production:

1. Change all default passwords and secrets
2. Use strong JWT secrets (generate with `openssl rand -base64 32`)
3. Enable HTTPS
4. Review CORS settings
5. Use environment-specific configurations
6. Never commit `.env` files

## Support

For issues or questions:
- Check the troubleshooting section above
- Review the main README.md
- Check the implementation plan
- Open an issue on GitHub

Happy coding! 🚀
