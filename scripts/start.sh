#!/bin/bash
# Start development servers for RadioFusion Global

echo "🚀 Starting RadioFusion Global Development Servers..."

# Start Frontend
echo "📱 Starting Frontend (Next.js)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "✅ Frontend started on http://localhost:3000 (PID: $FRONTEND_PID)"

# Start Backend (when ready)
# echo "🔧 Starting Backend..."
# cd backend
# npm run dev &
# BACKEND_PID=$!
# cd ..
# echo "✅ Backend started on http://localhost:5000 (PID: $BACKEND_PID)"

echo ""
echo "🎉 All services started!"
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
wait
