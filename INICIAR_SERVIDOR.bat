@echo off
REM Script para iniciar servidor local - MR Confecciones

echo ==========================================
echo   Iniciando Servidor Local - MR Confecciones
echo ==========================================
echo.

cd /d "%~dp0"

echo Navegando a: %cd%
echo.

echo Iniciando servidor en http://localhost:8000
echo.
echo (Presiona Ctrl+C para detener el servidor)
echo.

python -m http.server 8000

pause
