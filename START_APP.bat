@echo off
cd /d "C:\Users\Kaushik\Documents\New folder (3)\job-internship-pwa"
if exist database.json del database.json
call npm install
start "" http://localhost:3000
node server.js
pause
