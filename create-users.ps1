# create-users.ps1
Write-Host ""
Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   👤 CREATING DEFAULT USERS            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Test auth service
try {
    Invoke-WebRequest -Uri "http://localhost:8001/api/register/" -Method Options -TimeoutSec 3 -UseBasicParsing -ErrorAction Stop | Out-Null
    Write-Host "✅ Auth service is accessible" -ForegroundColor Green
} catch {
    Write-Host "❌ Auth service not accessible!" -ForegroundColor Red
    Write-Host "   Make sure: docker-compose up" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Creating admin user..." -ForegroundColor Yellow

$adminBody = @{
    username = "admin"
    email = "admin@chit.com"
    password = "admin123"
    password2 = "admin123"
    phone = "9876543210"
    role = "admin"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8001/api/register/" -Method Post -Body $adminBody -ContentType "application/json" -ErrorAction Stop
    Write-Host "✅ Admin created: admin@chit.com / admin123" -ForegroundColor Green
} catch {
    if ($_.Exception.Response.StatusCode.value__ -eq 400) {
        Write-Host "⚠️  Admin already exists (OK)" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Failed: $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Creating regular user..." -ForegroundColor Yellow

$userBody = @{
    username = "user"
    email = "user@chit.com"
    password = "user123"
    password2 = "user123"
    phone = "9876543211"
    role = "user"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:8001/api/register/" -Method Post -Body $userBody -ContentType "application/json" -ErrorAction Stop
    Write-Host "✅ User created: user@chit.com / user123" -ForegroundColor Green
} catch {
    if ($_.Exception.Response.StatusCode.value__ -eq 400) {
        Write-Host "⚠️  User already exists (OK)" -ForegroundColor Yellow
    } else {
        Write-Host "❌ Failed: $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "╔════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║   ✅ USERS READY!                      ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Login at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "   Admin: admin@chit.com / admin123" -ForegroundColor White
Write-Host "   User:  user@chit.com / user123" -ForegroundColor White
Write-Host ""
