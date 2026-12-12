@echo off
rem Oynasiz ishlayotgan Wonders serverini to'xtatadi (8010-port)
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":8010 " ^| findstr LISTENING') do taskkill /PID %%p /F
pause
