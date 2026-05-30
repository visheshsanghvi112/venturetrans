# Cleanup Old React Router Files
# This script removes unused React Router code from the project
# 
# IMPORTANT: Make sure you have a git backup before running!
# Run: git add . && git commit -m "Backup before cleanup"

Write-Host "🧹 Trans-Venture Project Cleanup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git repo
if (-not (Test-Path ".git")) {
    Write-Host "⚠️  WARNING: Not a git repository!" -ForegroundColor Yellow
    Write-Host "   It's recommended to use git before cleanup." -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/N)"
    if ($continue -ne "y") {
        Write-Host "❌ Cleanup cancelled" -ForegroundColor Red
        exit
    }
}

Write-Host "This will delete the following old React Router files:" -ForegroundColor Yellow
Write-Host ""
Write-Host "  - src/App.tsx" -ForegroundColor Gray
Write-Host "  - src/App.css" -ForegroundColor Gray
Write-Host "  - src/main.tsx" -ForegroundColor Gray
Write-Host "  - src/index.css" -ForegroundColor Gray
Write-Host "  - src/site/ (entire directory)" -ForegroundColor Gray
Write-Host "  - src/compat/ (entire directory)" -ForegroundColor Gray
Write-Host "  - src/assets/ (entire directory)" -ForegroundColor Gray
Write-Host ""

$confirm = Read-Host "Are you sure? Type 'DELETE' to confirm"

if ($confirm -ne "DELETE") {
    Write-Host "❌ Cleanup cancelled" -ForegroundColor Red
    exit
}

Write-Host ""
Write-Host "🗑️  Deleting old files..." -ForegroundColor Yellow
Write-Host ""

# Delete files
$files = @(
    "src\App.tsx",
    "src\App.css",
    "src\main.tsx",
    "src\index.css"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "  ✅ Deleted: $file" -ForegroundColor Green
    } else {
        Write-Host "  ⏭️  Skipped: $file (not found)" -ForegroundColor Gray
    }
}

# Delete directories
$dirs = @(
    "src\site",
    "src\compat",
    "src\assets"
)

foreach ($dir in $dirs) {
    if (Test-Path $dir) {
        Remove-Item $dir -Recurse -Force
        Write-Host "  ✅ Deleted: $dir\" -ForegroundColor Green
    } else {
        Write-Host "  ⏭️  Skipped: $dir\ (not found)" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "✨ Cleanup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "  1. Test the site: npm run dev" -ForegroundColor White
Write-Host "  2. If everything works, commit: git add . && git commit -m 'Clean up old React Router code'" -ForegroundColor White
Write-Host "  3. If something broke, revert: git checkout ." -ForegroundColor White
Write-Host ""
