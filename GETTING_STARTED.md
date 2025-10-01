# Getting Started with readoft.blog

Welcome! This guide will help you set up and run the readoft.blog MVP on your local machine.

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** 20.0.0 or higher ([Download](https://nodejs.org/))
- **pnpm** 9.0.0 or higher
- **Docker Desktop** ([Download](https://www.docker.com/products/docker-desktop))
- **Git** (for version control)

### Install pnpm

If you don't have pnpm installed:

```bash
npm install -g pnpm@9
```

Verify installation:

```bash
node --version   # Should be 20.x or higher
pnpm --version   # Should be 9.x or higher
docker --version # Should show Docker version
```

## 🚀 Quick Setup (Windows)

### Option 1: Automated Setup (Recommended)

Run the PowerShell setup script:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
```

This will:

- Install all dependencies
- Start Docker services
- Set up the database
- Seed test data

Then start development:

```bash
pnpm dev
```

### Option 2: Manual Setup

1. **Install Dependencies**

```bash
pnpm install -w
```

2. **Start Docker Services**

```bash
docker compose up -d
```

Wait a few seconds for services to start.

3. **Set Up Database**

```bash
# Copy environment file
cp apps/api/.env.example apps/api/.env

# Generate Prisma Client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Seed test data
pnpm db:seed
```

4. **Start Development Servers**

```bash
pnpm dev
```

## 🌐 Access Your Application

Once running, access:

- **Web App**: http://localhost:3000
- **GraphQL API**: http://localhost:4000/graphql
- **Prisma Studio**: Run `pnpm prisma:studio` (opens at http://localhost:5555)
- **MailHog** (email testing): http://localhost:8025
- **MinIO Console** (file storage): http://localhost:9001

## 🧪 Test Accounts

The seed script creates two test users:

**User 1:**

- Username: `alice`
- Email: `alice@example.com`

**User 2:**

- Username: `bob`
- Email: `bob@example.com`

## 📁 Project Structure

```
readoft-blog/
├── apps/
│   ├── web/          # Next.js frontend (port 3000)
│   └── api/          # GraphQL API (port 4000)
├── packages/         # Shared packages
├── docs/            # Documentation
├── scripts/         # Automation scripts
└── compose.yaml     # Docker services
```

## 🛠️ Common Commands

```bash
# Development
pnpm dev              # Start both web and API
pnpm dev:web          # Start only web app
pnpm dev:api          # Start only API

# Code Quality
pnpm lint             # Run ESLint
pnpm format:fix       # Format code with Prettier
pnpm typecheck        # Check TypeScript types

# Testing
pnpm test             # Run all tests
pnpm test:coverage    # Run with coverage report

# Database
pnpm prisma:studio    # Open Prisma Studio
pnpm prisma:migrate   # Create/run migrations
pnpm db:seed          # Seed test data

# Docker
pnpm docker:up        # Start services
pnpm docker:down      # Stop services
```

## 🔍 Verify Installation

### Check Web App

1. Visit http://localhost:3000
2. You should see the home page with sample posts
3. Click on a post to view it
4. Try navigating to `/write` to see the editor

### Check API

1. Visit http://localhost:4000/graphql
2. Run this query in the GraphQL Playground:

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

You should see the test posts from the seed data.

### Check Database

1. Run `pnpm prisma:studio`
2. Browse the `User` and `Post` tables
3. Verify the seed data is present

## 🐛 Troubleshooting

### Docker services won't start

```bash
# Check what's running
docker ps

# View logs
docker compose logs -f

# Restart services
docker compose down
docker compose up -d
```

### Port already in use

Change ports in environment files or kill the process using the port:

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Prisma errors

```bash
# Regenerate Prisma Client
pnpm prisma:generate

# Reset database (WARNING: deletes all data)
pnpm --filter @app/api prisma migrate reset
pnpm db:seed
```

### TypeScript errors

```bash
# Clear Next.js cache
rm -rf apps/web/.next

# Reinstall dependencies
rm -rf node_modules apps/*/node_modules
pnpm install -w
```

## 📚 Next Steps

1. **Read the Documentation**
   - [Local Development Guide](docs/local-dev.md)
   - [API Documentation](docs/api.md)
   - [Database Schema](docs/database.md)

2. **Explore the Code**
   - Check out the Next.js pages in `apps/web/src/app/`
   - Review the GraphQL schema in `apps/api/src/core/schema.ts`
   - Look at the Prisma schema in `apps/api/prisma/schema.prisma`

3. **Try Making Changes**
   - Add a new UI component
   - Create a new GraphQL query
   - Modify the database schema

4. **Run the Tests**

   ```bash
   pnpm test
   ```

5. **Start Building!**
   - Follow the [Contributing Guidelines](docs/contributing.md)
   - Check the coding standards in `promt.md`

## 💡 Tips

- **Hot Reload**: Both web and API have hot reload enabled. Your changes will appear automatically.
- **Debugging**: Use `console.log` for quick debugging or set up VS Code debugging.
- **Git Hooks**: Husky will run lint and format checks before commits.
- **API Testing**: Use the GraphQL Playground at http://localhost:4000/graphql

## 🆘 Need Help?

- **Documentation**: Check the `docs/` folder
- **Issues**: Common issues are documented in [Local Development Guide](docs/local-dev.md)
- **Questions**: Review `promt.md` for coding standards and project guidelines

## ✨ You're All Set!

Your readoft.blog MVP is ready for development. Start building amazing features! 🚀

Happy coding! 💻
