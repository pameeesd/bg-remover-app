@echo off
title BG Studio HD - Removedor de Fondos Local
echo Iniciando Servidor Web BG Studio HD...
cd /d "%~dp0"
call venv\Scripts\activate.bat
python app.py
pause
