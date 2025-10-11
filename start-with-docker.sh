#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting Reactive Resume with Docker"
echo "======================================"

# Stop any existing containers
echo "Stopping existing containers..."
docker compose -f compose.dev.yml down

# Start services
echo "Starting services..."
docker compose -f compose.dev.yml up -d

# Wait for services to start
echo "Waiting for services to start..."
sleep 10

# Check status
echo "Checking service status..."
docker ps

echo ""
echo "Services should be running:"
echo "- Minio: http://localhost:9000 (Console: http://localhost:9001)"
echo "- Chrome: ws://localhost:3200"
echo "- Adminer: http://localhost:5555"
echo ""
echo "Now start the app with: pnpm dev"

