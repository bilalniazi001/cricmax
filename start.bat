@echo off
REM CricMax Quick Start Script

echo.
echo ========================================
echo   CricMax - Cricket Management System
echo ========================================
echo.

cd E:\Programs\CricMax\cricmax

echo [1/4] Installing dependencies...
call npm install
if errorlevel 1 (
    echo Error installing dependencies
    pause
    exit /b 1
)

echo [2/4] Generating Prisma client...
call npx prisma generate
if errorlevel 1 (
    echo Error generating Prisma
    pause
    exit /b 1
)

echo [3/4] Setting up database...
call npx prisma db push
if errorlevel 1 (
    echo Error setting up database
    pause
    exit /b 1
)

echo [4/4] Starting development server...
echo.
echo ========================================
echo   Server starting at http://localhost:3001
echo ========================================
echo.
echo Admin Panel: http://localhost:3001/admin
echo Frontend: http://localhost:3001/matches
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause
