#!/bin/bash
# Build script for RadioFusion Global project

set -e  # Exit on error

echo "🚀 Starting build process..."

# Build Frontend
echo "📦 Building Frontend..."
cd frontend
npm install
npm run build
cd ..

echo "✅ Frontend build complete!"

# Build Backend (when ready)
# echo "📦 Building Backend..."
# cd backend
# npm install
# npm run build
# cd ..

echo "🎉 Build process completed successfully!"
