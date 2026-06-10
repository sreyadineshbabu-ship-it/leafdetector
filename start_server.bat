@echo off
REM Quick Server Launcher for Windows
REM This script starts a local HTTP server for the Leaf Detection demo

echo.
echo ======================================
echo   Leaf Detection Demo - Server
echo ======================================
echo.

REM Check if index.html exists
if not exist "index.html" (
    echo Error: index.html not found!
    echo Please run this script from the project root directory.
    pause
    exit /b 1
)

REM Try to find Python
where python >nul 2>nul
if %ERRORLEVEL% == 0 (
    echo Starting server with Python...
    echo Opening browser...
    start http://localhost:8000
    python serve.py
) else (
    where py >nul 2>nul
    if %ERRORLEVEL% == 0 (
        echo Starting server with Python...
        echo Opening browser...
        start http://localhost:8000
        py serve.py
    ) else (
        echo Python not found!
        echo Please install Python or use the manual startup method:
        echo.
        echo Option 1: Use VS Code Live Server extension
        echo - Install Live Server extension
        echo - Right-click index.html
        echo - Select "Open with Live Server"
        echo.
        echo Option 2: Use Python directly
        echo - Open Command Prompt in this folder
        echo - Run: python -m http.server 8000
        echo.
        echo Option 3: Use Node.js http-server
        echo - Install: npm install -g http-server
        echo - Run: http-server
        pause
        exit /b 1
    )
)
