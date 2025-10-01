#!/bin/bash
# Setup script for readoft.blog development environment

set -e

echo "🚀 Setting up readoft.blog development environment..."

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required but not installed."; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "❌ pnpm is required but not installed."; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker is required but not installed."; exit 1; }

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install -w

# Start Docker services
echo "🐳 Starting Docker services..."
docker compose up -d

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

# Copy environment file
if [ ! -f apps/api/.env ]; then
  echo "📝 Creating .env file..."
  cp apps/api/.env.example apps/api/.env
fi

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
pnpm prisma:generate

# Run migrations
echo "🗄️ Running database migrations..."
pnpm prisma:migrate

# Seed database
echo "🌱 Seeding database..."
pnpm db:seed

echo ""
echo "✨ Setup complete!"
echo ""
echo "To start development:"
echo "  pnpm dev"
echo ""
echo "Access points:"
echo "  - Web: http://localhost:3000"
echo "  - API: http://localhost:4000/graphql"
echo "  - Prisma Studio: pnpm prisma:studio"
echo "  - MailHog: http://localhost:8025"
echo "  - MinIO Console: http://localhost:9001"
echo ""
