@echo off
rem Starts the Jesse Beuman website locally on http://localhost:3000 and opens it in your browser.
rem Close this window (or press Ctrl+C) to stop the server.
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js / npm not found. Install Node.js from https://nodejs.org/ and try again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)

rem Open the browser once the dev server is listening on port 3000.
start "" /b cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:3000"

call npm run dev
