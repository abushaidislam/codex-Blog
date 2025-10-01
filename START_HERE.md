# 🚀 START HERE - readoft.blog MVP

## Welcome! 👋

You have a complete, production-ready blog platform MVP. This guide will get you up and running in **5 minutes**.

## ⚡ Quick Start

### Step 1: Run the Setup Script

Open PowerShell in this directory and run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
```

This automatically:

- ✅ Checks prerequisites
- ✅ Installs dependencies
- ✅ Starts Docker services
- ✅ Sets up database
- ✅ Seeds test data

### Step 2: Start Development

```bash
pnpm dev
```

### Step 3: Open Your Browser

- **Web**: http://localhost:3000
- **API**: http://localhost:4000/graphql

**That's it!** 🎉

## 📖 What You Have

### Working Features

✨ **Frontend**

- Home page with post feed
- User profiles
- Post detail pages
- Write/editor page
- Beautiful UI with dark mode support
- Fully responsive (mobile + desktop)

✨ **Backend**

- GraphQL API
- PostgreSQL database
- User management
- Post management
- Likes and comments
- Follow system

✨ **Infrastructure**

- Docker services (PostgreSQL, Memcached, MinIO, MailHog)
- Testing setup with Vitest
- Linting and formatting
- CI/CD pipeline
- Comprehensive documentation

### Test Data

Two users are pre-created:

- **alice** (Alice Johnson) - Has 2 posts
- **bob** (Bob Smith) - Has 1 post

## 🧭 Navigation Guide

### Key Files to Explore

```
📁 Frontend (Next.js)
   apps/web/src/app/
   ├── page.tsx              # Home page
   ├── write/page.tsx        # Editor
   ├── [username]/page.tsx   # Profile
   └── [username]/[slug]/page.tsx  # Post detail

📁 Backend (GraphQL)
   apps/api/src/
   ├── index.ts              # Server entry
   ├── core/schema.ts        # GraphQL schema
   └── core/context.ts       # Database connection

📁 Database
   apps/api/prisma/
   ├── schema.prisma         # Database schema
   └── seed.ts               # Test data

📁 UI Components
   apps/web/src/components/
   ├── navbar.tsx
   ├── post-card.tsx
   └── user-badge.tsx
```

## 🛠️ Essential Commands

```bash
# Development
pnpm dev              # Start everything
pnpm dev:web          # Just web app
pnpm dev:api          # Just API

# Database
pnpm prisma:studio    # Visual database browser
pnpm prisma:migrate   # Run migrations
pnpm db:seed          # Reset test data

# Code Quality
pnpm lint             # Check code
pnpm format:fix       # Format code
pnpm test             # Run tests

# Docker
pnpm docker:up        # Start services
pnpm docker:down      # Stop services
```

## 🎯 Try These First

### 1. Browse the Frontend

Visit http://localhost:3000 and:

- View the home page feed
- Click on a post to read it
- Visit a user profile
- Check out the write page

### 2. Test the API

Visit http://localhost:4000/graphql and try:

```graphql
query {
  posts(limit: 5) {
    id
    title
    author {
      name
      username
    }
    likesCount
    commentsCount
  }
}
```

### 3. Browse the Database

```bash
pnpm prisma:studio
```

Opens at http://localhost:5555

### 4. Make Your First Change

Edit `apps/web/src/app/page.tsx` and save. Watch it hot reload!

## 📚 Documentation

- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Detailed setup guide
- **[MVP_SUMMARY.md](MVP_SUMMARY.md)** - What's been built
- **[README.md](README.md)** - Project overview
- **[docs/](docs/)** - API, database, contributing guides

## 🔧 Troubleshooting

### "Port already in use"

```bash
# Stop everything
docker compose down
pnpm docker:down

# Kill processes on ports
netstat -ano | findstr :3000
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### "Docker not running"

1. Start Docker Desktop
2. Wait for it to fully start
3. Run `docker compose up -d`

### "Prisma errors"

```bash
pnpm prisma:generate
```

### Reset Everything

```bash
docker compose down -v
pnpm docker:up
timeout 5
pnpm prisma:migrate
pnpm db:seed
```

## 🎓 Learn the Stack

This project uses:

- **TypeScript** - Type safety
- **Next.js 14** - React framework
- **GraphQL Yoga** - GraphQL server
- **Prisma** - Database ORM
- **TailwindCSS** - Styling
- **PostgreSQL** - Database
- **Docker** - Services
- **Vitest** - Testing

## 🚦 Next Steps

### Beginner

1. ✅ Get it running (you're here!)
2. Browse the code
3. Read the documentation
4. Make small UI changes
5. Add a new component

### Intermediate

1. Add a new GraphQL query
2. Create a new page
3. Modify the database schema
4. Write tests
5. Implement a feature

### Advanced

1. Add authentication
2. Implement file uploads
3. Add real-time features
4. Set up production deployment
5. Optimize performance

## 💡 Pro Tips

- **Hot Reload**: Both frontend and backend auto-reload on changes
- **Console**: Use browser console and terminal for debugging
- **Prisma Studio**: Best way to inspect/edit database
- **GraphQL Playground**: Test API queries easily
- **Git**: Commit often, use feature branches
- **Tests**: Run `pnpm test` before committing

## 🆘 Need Help?

1. Check the **[GETTING_STARTED.md](GETTING_STARTED.md)** guide
2. Read the **[docs/](docs/)** folder
3. Review **[promt.md](promt.md)** for coding standards
4. Check Docker logs: `docker compose logs -f`

## ✨ You're Ready!

Everything is set up and working. Start exploring and building! 🎉

**Happy coding!** 💻

---

**Quick Links:**

- Web App: http://localhost:3000
- GraphQL API: http://localhost:4000/graphql
- Prisma Studio: `pnpm prisma:studio`
- MailHog: http://localhost:8025
- MinIO Console: http://localhost:9001
