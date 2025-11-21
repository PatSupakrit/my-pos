# POS System Database Setup Script
# Run this script to set up your database

Write-Host "🚀 POS System - Database Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (!(Test-Path ".env.local")) {
    Write-Host "⚠️  .env.local file not found!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Creating .env.local file..." -ForegroundColor Green
    
    $dbUrl = Read-Host "Enter your MySQL connection string (e.g., mysql://root:@localhost:3306/pos_db)"
    
    if ([string]::IsNullOrWhiteSpace($dbUrl)) {
        $dbUrl = "mysql://root:@localhost:3306/pos_db"
        Write-Host "Using default: $dbUrl" -ForegroundColor Yellow
    }
    
    "DATABASE_URL=`"$dbUrl`"" | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host "✅ .env.local created!" -ForegroundColor Green
    Write-Host ""
}

Write-Host "📦 Step 1: Generating Prisma Client..." -ForegroundColor Cyan
npx prisma generate

Write-Host ""
Write-Host "🗄️  Step 2: Running Database Migrations..." -ForegroundColor Cyan
npx prisma migrate dev --name init

Write-Host ""
Write-Host "🌱 Step 3: Seeding Database..." -ForegroundColor Cyan
npx prisma db seed

Write-Host ""
Write-Host "✅ Database setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 You can now run: npm run dev" -ForegroundColor Cyan
Write-Host "📊 To view database: npx prisma studio" -ForegroundColor Cyan
