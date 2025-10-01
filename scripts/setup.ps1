# Setup script for readoft.blog development environment (Windows PowerShell)

$ErrorActionPreference = "Stop"

Write-Host "🚀 Setting up readoft.blog development environment..." -ForegroundColor Cyan

# Check prerequisites
function Test-Command($command) {
    try {
        Get-Command $command -ErrorAction Stop | Out-Null
        return $true
    } catch {
        return $false
    }
}

if (-not (Test-Command node)) {
    Write-Host "❌ Node.js is required but not installed." -ForegroundColor Red
    exit 1
}

if (-not (Test-Command pnpm)) {
    Write-Host "❌ pnpm is required but not installed." -ForegroundColor Red
    exit 1
}

if (-not (Test-Command docker)) {
    Write-Host "❌ Docker is required but not installed." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Prerequisites check passed" -ForegroundColor Green

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
pnpm install -w

# Start Docker services
Write-Host "🐳 Starting Docker services..." -ForegroundColor Yellow
docker compose up -d

# Wait for PostgreSQL to be ready
Write-Host "⏳ Waiting for PostgreSQL to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Copy environment file
if (-not (Test-Path "apps/api/.env")) {
    Write-Host "📝 Creating .env file..." -ForegroundColor Yellow
    Copy-Item "apps/api/.env.example" "apps/api/.env"
}

# Generate Prisma Client
Write-Host "🔧 Generating Prisma Client..." -ForegroundColor Yellow
pnpm prisma:generate

# Run migrations
Write-Host "🗄️ Running database migrations..." -ForegroundColor Yellow
pnpm prisma:migrate

# Seed database
Write-Host "🌱 Seeding database..." -ForegroundColor Yellow
pnpm db:seed

Write-Host ""
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start development:" -ForegroundColor Cyan
Write-Host "  pnpm dev"
Write-Host ""
Write-Host "Access points:" -ForegroundColor Cyan
Write-Host "  - Web: http://localhost:3000"
Write-Host "  - API: http://localhost:4000/graphql"
Write-Host "  - Prisma Studio: pnpm prisma:studio"
Write-Host "  - MailHog: http://localhost:8025"
Write-Host "  - MinIO Console: http://localhost:9001"
Write-Host ""
