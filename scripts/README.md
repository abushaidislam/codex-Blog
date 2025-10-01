# Scripts

Automation scripts for readoft.blog development and operations.

## Setup

### `setup.sh` / `setup.ps1`

Initial project setup script. Runs all necessary steps to get the development environment ready.

**Usage (Linux/Mac)**:

```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

**Usage (Windows PowerShell)**:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
```

**What it does**:

1. Checks prerequisites (Node.js, pnpm, Docker)
2. Installs dependencies
3. Starts Docker services
4. Creates `.env` file
5. Generates Prisma Client
6. Runs database migrations
7. Seeds test data

## Database

### Reset Database (Dev Only)

```bash
# Linux/Mac
docker compose down -v
docker compose up -d
sleep 5
pnpm prisma:migrate
pnpm db:seed
```

```powershell
# Windows
docker compose down -v
docker compose up -d
Start-Sleep -Seconds 5
pnpm prisma:migrate
pnpm db:seed
```

### Backup Database

```bash
docker exec readoft-postgres pg_dump -U readoft readoft_blog > backup.sql
```

### Restore Database

```bash
docker exec -i readoft-postgres psql -U readoft readoft_blog < backup.sql
```

## Development

### Start All Services

```bash
pnpm dev
```

### Start Services Individually

```bash
pnpm dev:web  # Next.js on port 3000
pnpm dev:api  # GraphQL API on port 4000
```

### View Logs

```bash
# Docker services
docker compose logs -f

# Specific service
docker compose logs -f postgres
docker compose logs -f memcached
```

## Testing

### Run All Tests

```bash
pnpm test
```

### Run Tests with Coverage

```bash
pnpm test:coverage
```

### Run Tests in Watch Mode

```bash
pnpm test:watch
```

## Code Quality

### Lint and Format

```bash
pnpm lint          # Check linting
pnpm format        # Check formatting
pnpm format:fix    # Fix formatting
pnpm typecheck     # Type check
```

### Pre-commit Checks

```bash
pnpm lint && pnpm format && pnpm typecheck
```

## Build

### Build for Production

```bash
pnpm build
```

### Build Specific Package

```bash
pnpm --filter @app/web build
pnpm --filter @app/api build
```

## Docker

### Start Services

```bash
docker compose up -d
```

### Stop Services

```bash
docker compose down
```

### Stop and Remove Volumes

```bash
docker compose down -v
```

### View Running Containers

```bash
docker ps
```

### Access PostgreSQL CLI

```bash
docker exec -it readoft-postgres psql -U readoft readoft_blog
```

### Access Memcached

```bash
docker exec -it readoft-memcached sh
```

## Deployment

### Build Production Images

```bash
# TODO: Add Docker build commands for production
```

### Environment Setup

```bash
# Copy and configure production environment
cp apps/api/.env.example apps/api/.env.production
# Edit .env.production with production values
```

## Maintenance

### Update Dependencies

```bash
pnpm update -r
```

### Check for Outdated Dependencies

```bash
pnpm outdated -r
```

### Clean Build Artifacts

```bash
rm -rf apps/*/dist apps/*/.next apps/*/build
rm -rf node_modules apps/*/node_modules packages/*/node_modules
```

## Notes

- All scripts should fail fast (exit on error)
- Always include usage documentation at the top of scripts
- Use descriptive output messages with emojis for clarity
- Test scripts in both development and CI environments
