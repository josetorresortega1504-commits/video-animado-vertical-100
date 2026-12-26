@echo off
cd /d "%~dp0"
py -m pip install -q -r requisitos.txt
py subir.py
pause
