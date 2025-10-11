#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting Reactive Resume Full Stack"
echo "====================================="

# Kill any existing processes
echo "Killing existing processes..."
pkill -f "pnpm.*dev" || true
pkill -f "node.*reactive" || true

# Start Docker services
echo "Starting Docker services..."
docker compose -f compose.dev.yml up -d

# Wait for Docker services
echo "Waiting for Docker services..."
sleep 5

# Check Docker services
echo "Docker services status:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Start the app
echo "Starting Reactive Resume app..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "====================================="

pnpm dev

