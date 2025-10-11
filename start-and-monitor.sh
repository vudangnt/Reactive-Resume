#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting Reactive Resume with Auto-Monitoring"
echo "==============================================="

# Kill existing processes
echo "🔄 Cleaning up existing processes..."
pkill -f "pnpm.*dev" 2>/dev/null || true
pkill -f "node.*reactive" 2>/dev/null || true

# Start Docker services
echo "🐳 Starting Docker services..."
docker compose -f compose.dev.yml up -d

# Wait for Docker services
echo "⏳ Waiting for Docker services..."
sleep 10

# Check Docker services
echo "📊 Docker services status:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
pnpm prisma generate

# Update database schema
echo "🗄️ Updating database schema..."
pnpm prisma db push

# Start the app
echo "🚀 Starting Reactive Resume app..."
echo "==============================================="
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "Minio Console: http://localhost:9001"
echo "Adminer (DB): http://localhost:5555"
echo "==============================================="
echo "Monitoring services... Press Ctrl+C to stop"
echo ""

# Start the development server
pnpm dev

