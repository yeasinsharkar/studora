@echo off
cd /d %~dp0
start http://localhost:8000
echo STUDORA showcase -^> http://localhost:8000  (close this window to stop)
python -m http.server 8000
