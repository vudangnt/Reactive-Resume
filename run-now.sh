#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting Reactive Resume..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "================================"

# Kill existing processes
pkill -f "pnpm.*dev" 2>/dev/null || true

# Start Docker
docker compose -f compose.dev.yml up -d

# Wait
sleep 5

# Start app
pnpm dev

