@echo off
chcp 65001 >nul
title Harvard Replica - preview lokal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js tidak ditemukan.
  echo Install Node.js dari https://nodejs.org/ lalu jalankan file ini lagi.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Memasang dependency (sekali saja)...
  call npm install
  if errorlevel 1 (
    echo Gagal npm install.
    pause
    exit /b 1
  )
)

node "scripts\open-local.mjs"
if errorlevel 1 pause
