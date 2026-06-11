@echo off

cd /d "D:\all\React Node Projucts\Backend-projucts\ai-luncher\server"

start "PREM-BACKEND" cmd /k node index.js

timeout /t 5 >nul

start "PREM-ELECTRON" cmd /k npx electron "..\electron\main.js"