#!/bin/bash

# Buyer Lead Intake App Startup Script
echo "🚀 Starting Buyer Lead Intake Application..."

# Function to kill processes on exit
cleanup() {
    echo "🛑 Shutting down services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit
}

# Set up trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Start Backend
echo "📡 Starting Backend Server (Port 3001)..."
cd backend
npm start &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start Frontend
echo "🌐 Starting Frontend Server (Port 3008)..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "✅ Application started successfully!"
echo "📡 Backend API: http://localhost:3001"
echo "🌐 Frontend App: http://localhost:3008"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for processes
wait