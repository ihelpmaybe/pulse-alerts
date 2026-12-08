@echo off
setlocal
cd /d "%~dp0"
if not exist config.env (
  echo Copy config.example.env to config.env first.
  exit /b 1
)
python alert.py %*
