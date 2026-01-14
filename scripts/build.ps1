# Build script for RadioFusion Global project (Windows)

Write-Host "🚀 Starting build process..." -ForegroundColor Cyan

# Build Frontend
Write-Host "📦 Building Frontend..." -ForegroundColor Yellow
Set-Location frontend
npm install
npm run build
Set-Location ..

Write-Host "✅ Frontend build complete!" -ForegroundColor Green

# Build Backend (when ready)
# Write-Host "📦 Building Backend..." -ForegroundColor Yellow
# Set-Location backend
# npm install
# npm run build
# Set-Location ..

Write-Host "🎉 Build process completed successfully!" -ForegroundColor Green
