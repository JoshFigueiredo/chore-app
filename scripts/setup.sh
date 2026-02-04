#!/bin/bash

echo "🚀 Setting up Chore App..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install it first:"
    echo "   npm install -g pnpm"
    exit 1
fi

# Check if Docker is running
if ! docker info &> /dev/null; then
    echo "❌ Docker is not running. Please start Docker Desktop."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Setup environment files
echo "📝 Setting up environment files..."
if [ ! -f packages/server/.env ]; then
    cp packages/server/.env.example packages/server/.env
    echo "✅ Created packages/server/.env"
else
    echo "⚠️  packages/server/.env already exists, skipping"
fi

if [ ! -f packages/client/.env ]; then
    cp packages/client/.env.example packages/client/.env
    echo "✅ Created packages/client/.env"
else
    echo "⚠️  packages/client/.env already exists, skipping"
fi

# Start PostgreSQL
echo "🐘 Starting PostgreSQL..."
docker-compose -f docker-compose.dev.yml up -d

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

# Run database migrations
echo "🗄️  Running database migrations..."
cd packages/server
pnpm prisma migrate dev --name init

# Generate Prisma client
echo "🔧 Generating Prisma client..."
pnpm prisma:generate

# Seed database
echo "🌱 Seeding database..."
pnpm prisma:seed

cd ../..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📚 Next steps:"
echo "   1. Run 'pnpm dev' to start the development servers"
echo "   2. Open http://localhost:5173 in your browser"
echo "   3. Login with username: admin, password: admin123"
echo ""
echo "💡 Useful commands:"
echo "   - pnpm dev          # Start all dev servers"
echo "   - pnpm build        # Build all packages"
echo "   - pnpm test         # Run all tests"
echo "   - pnpm prisma:studio # Open Prisma Studio (in packages/server)"
echo ""
