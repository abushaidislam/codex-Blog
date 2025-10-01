# Local Development Guide

## Initial Setup

### 1. Install Dependencies

```bash
pnpm install -w
```

### 2. Start Docker Services

```bash
docker compose up -d
```

This starts:

- **PostgreSQL** (port 5432)
- **Memcached** (port 11211)
- **MinIO** (ports 9000, 9001)
- **MailHog** (ports 1025, 8025)

Verify services are running:

```bash
docker ps
```

### 3. Configure Environment

```bash
cp apps/api/.env.example apps/api/.env
```

Edit `apps/api/.env` if needed (defaults work for local dev).

### 4. Set Up Database

```bash
# Generate Prisma Client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Seed test data
pnpm db:seed
```

### 5. Start Development Servers

```bash
# Start both web and api
pnpm dev

# Or start individually
pnpm dev:web  # http://localhost:3000
pnpm dev:api  # http://localhost:4000/graphql
```

## Development Workflow

### Code Changes

1. Make your changes
2. Run linting: `pnpm lint`
3. Run formatting: `pnpm format:fix`
4. Run type checking: `pnpm typecheck`
5. Run tests: `pnpm test`

### Database Changes

1. Edit `apps/api/prisma/schema.prisma`
2. Create migration: `pnpm prisma:migrate`
3. Update seed data if needed: `apps/api/prisma/seed.ts`

### Testing Changes

```bash
# Run tests in watch mode
pnpm test:watch

# Run with coverage
pnpm test:coverage
```

## Useful Tools

### Prisma Studio

Visual database browser:

```bash
pnpm prisma:studio
# Opens at http://localhost:5555
```

### GraphQL Playground

Visit http://localhost:4000/graphql for the GraphQL playground.

Example query:

```graphql
query {
  hello
  posts(limit: 5) {
    id
    title
    author {
      name
      username
    }
  }
}
```

### MinIO Console

Visit http://localhost:9001

- Username: `readoft`
- Password: `readoft_dev_secret`

### MailHog

Visit http://localhost:8025 to view sent emails during development.

## Troubleshooting

### Port Already in Use

If ports are occupied:

```bash
# Stop Docker services
docker compose down

# Check what's using the port
netstat -ano | findstr :3000  # Windows
lsof -i :3000                  # Mac/Linux

# Kill the process or change the port in .env
```

### Database Connection Failed

```bash
# Check PostgreSQL is running
docker logs readoft-postgres

# Reset database
docker compose down -v
docker compose up -d
pnpm prisma:migrate
pnpm db:seed
```

### Prisma Client Not Generated

```bash
pnpm prisma:generate
```

### Type Errors After Schema Change

```bash
pnpm prisma:generate
pnpm typecheck
```

## Best Practices

1. **Always run tests** before committing
2. **Keep migrations small** and focused
3. **Update seed data** when adding new features
4. **Use feature branches** for development
5. **Follow naming conventions** (see promt.md)

## Git Hooks

Pre-commit checks (via Husky):

- Linting
- Formatting
- Type checking

Pre-push checks:

- All tests pass

## Hot Reload

Both Next.js and the API server support hot reload. Changes will be reflected automatically.

## Recommended VS Code Extensions

- ESLint
- Prettier
- Prisma
- GraphQL
- Tailwind CSS IntelliSense
