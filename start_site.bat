@echo off
setlocal

title Birthday Gift Selector - Launcher
cd /d "%~dp0"

set "PORT=5173"
set "TARGET_URL=http://localhost:%PORT%"

echo ==========================================================
echo   Birthday Gift Selector ^& Card Generator
echo   Starting local Vite dev server on port %PORT%...
echo ==========================================================
echo.

:: 1. Locate Google Chrome executable
set "CHROME_EXE="
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    set "CHROME_EXE=C:\Program Files\Google\Chrome\Application\chrome.exe"
) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    set "CHROME_EXE=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
) else if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" (
    set "CHROME_EXE=%LocalAppData%\Google\Chrome\Application\chrome.exe"
)

:: 2. Check if server is already running on port %PORT%
powershell -NoProfile -Command "try { $c = New-Object System.Net.Sockets.TcpClient('127.0.0.1', %PORT%); $c.Close(); exit 0 } catch { exit 1 }"
if %ERRORLEVEL% equ 0 (
    echo [INFO] Dev server is already active on port %PORT%.
    goto :OPEN_BROWSER
)

:: 3. Launch Vite in the background in a minimized window
echo [INFO] Launching background Vite server...
start "Birthday Gift Selector - Dev Server" /min cmd /k "npm.cmd run dev"

:: 4. Poll until the server is ready (up to 25 seconds)
echo [INFO] Waiting for server to become ready at %TARGET_URL%...
set /a ATTEMPTS=0
set /a MAX_ATTEMPTS=25

:WAIT_LOOP
set /a ATTEMPTS+=1
ping -n 2 127.0.0.1 >nul

powershell -NoProfile -Command "try { $r = [System.Net.WebRequest]::Create('%TARGET_URL%/'); $r.Timeout = 1000; $resp = $r.GetResponse(); $resp.Close(); exit 0 } catch { exit 1 }"
if %ERRORLEVEL% equ 0 (
    echo [OK] Server is ready! (HTTP 200 OK)
    goto :OPEN_BROWSER
)

if %ATTEMPTS% geq %MAX_ATTEMPTS% (
    echo.
    echo [WARNING] Server startup took longer than expected. Opening browser anyway...
    goto :OPEN_BROWSER
)

goto :WAIT_LOOP

:OPEN_BROWSER
echo.
echo ==========================================================
if defined CHROME_EXE (
    echo [LAUNCH] Opening Google Chrome directly at %TARGET_URL%
    start "" "%CHROME_EXE%" "%TARGET_URL%"
) else (
    echo [LAUNCH] Google Chrome not found at default path, opening default browser at %TARGET_URL%
    start "" "%TARGET_URL%"
)
echo ==========================================================
echo [SUCCESS] Birthday Gift Selector is now open!
ping -n 3 127.0.0.1 >nul
exit /b 0
