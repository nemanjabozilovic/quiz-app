# PowerShell skripta za pokretanje development okruženja
# Baza u Docker-u, Web i API lokalno

Write-Host "🚀 Pokretanje Quiz App Development Okruženja..." -ForegroundColor Green
Write-Host ""

# Proveri da li postoji .env fajl
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  .env fajl ne postoji!" -ForegroundColor Yellow
    Write-Host "Kreiranje .env fajla iz .env.example..." -ForegroundColor Yellow
    
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env"
        Write-Host "✅ .env fajl kreiran!" -ForegroundColor Green
    } else {
        Write-Host "❌ .env.example fajl ne postoji!" -ForegroundColor Red
        Write-Host "Kreiraj .env fajl ručno sa sledećim sadržajem:" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "DATABASE_URL=postgresql://postgres:postgres@localhost:5434/quiz_app"
        Write-Host "POSTGRES_USER=postgres"
        Write-Host "POSTGRES_PASSWORD=postgres"
        Write-Host "POSTGRES_DB=quiz_app"
        Write-Host "NODE_ENV=development"
        Write-Host "PORT=5726"
        Write-Host "JWT_SECRET=your-secret-key-change-in-production"
        Write-Host "FRONTEND_URL=http://localhost:6916"
        Write-Host "VITE_API_URL=http://localhost:5726"
        Write-Host ""
        exit 1
    }
}

# Proveri da li je Docker pokrenut
Write-Host "📦 Proveravam Docker servise..." -ForegroundColor Cyan
$dbStatus = docker compose ps db --format json 2>$null | ConvertFrom-Json
if ($dbStatus -and $dbStatus.State -eq "running") {
    Write-Host "✅ Baza podataka je već pokrenuta" -ForegroundColor Green
} else {
    Write-Host "🐳 Pokrećem bazu podataka u Docker-u..." -ForegroundColor Cyan
    docker compose up -d db pgadmin
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Greška pri pokretanju Docker servisa!" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Baza podataka pokrenuta!" -ForegroundColor Green
    Write-Host "   Čekam da se baza inicijalizuje..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
}

# Proveri Prisma klijent
Write-Host ""
Write-Host "🔧 Proveravam Prisma setup..." -ForegroundColor Cyan
if (-not (Test-Path "apps/api/node_modules/.prisma")) {
    Write-Host "📦 Generišem Prisma klijent..." -ForegroundColor Yellow
    npm run prisma:generate
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Greška pri generisanju Prisma klijenta!" -ForegroundColor Red
        exit 1
    }
}

# Proveri migracije
Write-Host ""
Write-Host "📊 Proveravam migracije..." -ForegroundColor Cyan
Write-Host "   (Ako već postoje, ova komanda će biti brza)" -ForegroundColor Gray
npm run prisma:migrate
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Migracije možda već postoje, nastavljam..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ Setup završen!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Sledeći koraci:" -ForegroundColor Cyan
Write-Host "   1. Otvori novi terminal i pokreni: npm run dev:api" -ForegroundColor White
Write-Host "   2. Otvori još jedan terminal i pokreni: npm run dev:web" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Servisi će biti dostupni na:" -ForegroundColor Cyan
Write-Host "   - Web: http://localhost:6916" -ForegroundColor White
Write-Host "   - API: http://localhost:5726" -ForegroundColor White
Write-Host "   - pgAdmin: http://localhost:5052" -ForegroundColor White
Write-Host ""
