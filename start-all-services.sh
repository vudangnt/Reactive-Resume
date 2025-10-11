#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting All Reactive Resume Services"
echo "========================================"

# Step 1: Start Docker services
echo "🐳 Step 1: Starting Docker services..."
docker compose -f compose.dev.yml up -d

# Wait for Docker services
echo "⏳ Waiting for Docker services to be ready..."
sleep 10

# Check Docker services
echo "📊 Docker services status:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Step 2: Install dependencies
echo "📦 Step 2: Installing dependencies..."
pnpm install

# Step 3: Generate Prisma client
echo "🔧 Step 3: Generating Prisma client..."
pnpm prisma generate

# Step 4: Update database schema
echo "🗄️ Step 4: Updating database schema..."
pnpm prisma db push

# Step 5: Start the app
echo "🚀 Step 5: Starting Reactive Resume app..."
echo "========================================"
echo "✅ All services are starting..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "Minio Console: http://localhost:9001"
echo "Adminer (DB): http://localhost:5555"
echo "========================================"
echo "Press Ctrl+C to stop all services"
echo ""

# Start the development server
pnpm dev

