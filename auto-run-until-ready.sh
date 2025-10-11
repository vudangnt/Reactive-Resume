#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Auto Starting Reactive Resume - Will retry until all services are ready"
echo "========================================================================"

# Function to check if services are running
check_services() {
    local frontend_running=false
    local backend_running=false
    local docker_running=false
    
    # Check Docker services
    if docker ps | grep -q "reactive-resume-minio-1" && \
       docker ps | grep -q "reactive-resume-chrome-1" && \
       docker ps | grep -q "reactive-resume-adminer-1"; then
        docker_running=true
    fi
    
    # Check if ports are responding
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        frontend_running=true
    fi
    
    if curl -s http://localhost:3100 > /dev/null 2>&1; then
        backend_running=true
    fi
    
    echo "Status check:"
    echo "  Docker services: $docker_running"
    echo "  Frontend (3000): $frontend_running"
    echo "  Backend (3100): $backend_running"
    
    if [ "$docker_running" = true ] && [ "$frontend_running" = true ] && [ "$backend_running" = true ]; then
        return 0
    else
        return 1
    fi
}

# Function to start services
start_services() {
    echo "🔄 Starting services..."
    
    # Kill existing processes
    pkill -f "pnpm.*dev" 2>/dev/null || true
    pkill -f "node.*reactive" 2>/dev/null || true
    
    # Start Docker services
    echo "🐳 Starting Docker services..."
    docker compose -f compose.dev.yml up -d
    
    # Wait for Docker services
    echo "⏳ Waiting for Docker services..."
    sleep 10
    
    # Install dependencies if needed
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing dependencies..."
        pnpm install
    fi
    
    # Generate Prisma client
    echo "🔧 Generating Prisma client..."
    pnpm prisma generate 2>/dev/null || true
    
    # Update database schema
    echo "🗄️ Updating database schema..."
    pnpm prisma db push 2>/dev/null || true
    
    # Start the app in background
    echo "🚀 Starting Reactive Resume app..."
    pnpm dev > /dev/null 2>&1 &
    
    # Wait for app to start
    sleep 15
}

# Main loop - keep trying until all services are ready
attempt=1
max_attempts=10

while [ $attempt -le $max_attempts ]; do
    echo ""
    echo "🔄 Attempt $attempt/$max_attempts"
    echo "================================"
    
    # Start services
    start_services
    
    # Check if all services are running
    if check_services; then
        echo ""
        echo "✅ SUCCESS! All services are running!"
        echo "======================================"
        echo "Frontend: http://localhost:3000"
        echo "Backend: http://localhost:3100"
        echo "Minio Console: http://localhost:9001"
        echo "Adminer (DB): http://localhost:5555"
        echo "======================================"
        echo ""
        echo "🎉 Reactive Resume is ready to use!"
        echo "Press Ctrl+C to stop all services"
        echo ""
        
        # Keep the script running to maintain services
        while true; do
            sleep 30
            if ! check_services; then
                echo "⚠️  Services stopped, restarting..."
                break
            fi
        done
    else
        echo "❌ Services not ready yet, retrying in 10 seconds..."
        sleep 10
        attempt=$((attempt + 1))
    fi
done

echo "❌ Failed to start all services after $max_attempts attempts"
echo "Please check the logs and try manually:"
echo "  cd /Volumes/Data/digisource/reactive-resume"
echo "  docker compose -f compose.dev.yml up -d"
echo "  pnpm dev"

