#!/bin/bash

# Start Reactive Resume Development Server
cd /Volumes/Data/digisource/reactive-resume

echo "Starting Reactive Resume development server..."
echo "Database: MySQL at 127.0.0.1:3306/reactive_resume"
echo "Frontend will be available at: http://localhost:3000"
echo "Backend API will be available at: http://localhost:3100"

# Check if pnpm is available
if ! command -v pnpm &> /dev/null; then
    echo "pnpm not found, installing..."
    npm install -g pnpm
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    pnpm install
fi

# Start development server
echo "Starting development server..."
pnpm dev
