#!/bin/bash
cd /Volumes/Data/digisource/reactive-resume

echo "🚀 Quick Start Reactive Resume"
echo "=============================="

# Check if pnpm is available
if ! command -v pnpm &> /dev/null; then
    echo "Installing pnpm..."
    npm install -g pnpm
fi

# Install dependencies
echo "Installing dependencies..."
pnpm install

# Start development server
echo "Starting development server..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3100"
echo "=============================="

pnpm dev

