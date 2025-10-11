#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Starting Reactive Resume - Full Stack"
echo "========================================"
echo "Backend API: http://localhost:3100"
echo "Frontend: http://localhost:3000"
echo "Database: MySQL at 127.0.0.1:3306/reactive_resume"
echo "========================================"

# Start backend in background
echo "Starting Backend..."
pnpm --filter server dev &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 5

# Start frontend in background
echo "Starting Frontend..."
pnpm --filter client dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Services are starting..."
echo "Check http://localhost:3000 for frontend"
echo "Check http://localhost:3100 for backend API"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user to stop
wait

