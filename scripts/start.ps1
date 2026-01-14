# Start development servers for RadioFusion Global (Windows)

Write-Host "🚀 Starting RadioFusion Global Development Servers..." -ForegroundColor Cyan

# Start Frontend
Write-Host "📱 Starting Frontend (Next.js)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\..\frontend'; npm run dev"

Write-Host "✅ Frontend will start on http://localhost:3000" -ForegroundColor Green

# Start Backend (when ready)
# Write-Host "🔧 Starting Backend..." -ForegroundColor Yellow
# Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\..\backend'; npm run dev"
# Write-Host "✅ Backend will start on http://localhost:5000" -ForegroundColor Green

Write-Host ""
Write-Host "🎉 Development servers are starting in separate windows!" -ForegroundColor Green
Write-Host "Close the PowerShell windows to stop the servers" -ForegroundColor Yellow
