#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Auto Starting Reactive Resume Full Stack"
echo "=========================================="

# Kill any existing processes
echo "🔄 Cleaning up existing processes..."
pkill -f "pnpm.*dev" 2>/dev/null || true
pkill -f "node.*reactive" 2>/dev/null || true

# Stop existing Docker containers
echo "🔄 Stopping existing Docker containers..."
docker compose -f compose.dev.yml down 2>/dev/null || true

# Start Docker services
echo "🐳 Starting Docker services..."
docker compose -f compose.dev.yml up -d

# Wait for Docker services to be ready
echo "⏳ Waiting for Docker services to be ready..."
sleep 10

# Check Docker services status
echo "📊 Docker services status:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep -E "(minio|chrome|adminer)" || echo "Some services may not be running"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
pnpm prisma generate

# Push database schema
echo "🗄️ Updating database schema..."
pnpm prisma db push

# Start the app
echo "🚀 Starting Reactive Resume app..."
echo "=========================================="
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "Minio Console: http://localhost:9001"
echo "Adminer (DB): http://localhost:5555"
echo "=========================================="
echo "Press Ctrl+C to stop all services"
echo ""

# Start the development server
pnpm dev

