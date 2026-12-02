@echo off
setlocal
cd /d "%~dp0"
set "PATH=%LOCALAPPDATA%\Programs\Git\bin;%LOCALAPPDATA%\Programs\Git\cmd;%ProgramFiles%\Git\bin;%ProgramFiles%\Git\cmd;%PATH%"

echo ========================================================
echo   [Terraformers Nano Exodus] GitHub Sync
echo ========================================================
echo.
echo [1/4] Updating stages manifest...
powershell -NoProfile -ExecutionPolicy Bypass -File "build_manifest.ps1"
if errorlevel 1 goto :error
echo.
echo [2/4] Checking changed files...
git add .
if errorlevel 1 goto :error
echo [3/4] Committing changes...
git diff --cached --quiet
if errorlevel 1 (
    git commit -m "update: latest game build"
    if errorlevel 1 goto :error
) else (
    echo No new changes to commit.
)
echo [4/4] Uploading to GitHub...
git push origin main
if errorlevel 1 goto :push_error
echo.
echo ========================================================
echo   [SUCCESS] GitHub upload completed successfully!
echo   https://github.com/Jwono2000/nano_Terra
echo ========================================================
echo.
pause
exit /b 0

:push_error
echo.
echo ========================================================
echo   [FAILED] GitHub upload failed!
echo   Remote may have newer commits. Try: git pull --rebase origin main
echo ========================================================
echo.
pause
exit /b 1

:error
echo.
echo ========================================================
echo   [ERROR] Sync aborted due to an error above.
echo ========================================================
echo.
pause
exit /b 1
