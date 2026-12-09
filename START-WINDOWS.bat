@echo off
setlocal
cd /d "%~dp0"
echo ===============================
echo   DRUZINA ROKA - React frontend
 echo ===============================
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js sa nenasiel. Nainstaluj Node.js LTS z https://nodejs.org
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo.
  echo Instalujem zavislosti...
  call npm.cmd install
  if errorlevel 1 (
    echo Instalacia zlyhala. Skontroluj internetove pripojenie a npm.
    pause
    exit /b 1
  )
)
echo.
echo Spustam web. Otvor adresu Local, ktoru Vite vypise nizsie.
echo Terminal nechaj otvoreny, kym na webe pracujes.
echo.
call npm.cmd run dev
pause
