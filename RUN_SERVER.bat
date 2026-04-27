@echo off
echo ==========================================
echo   Recipe AI - Python Flask Server
echo ==========================================
echo.
echo Installing required packages...
pip install -r requirements.txt
echo.
echo Starting Flask server...
echo Open your browser and go to: http://localhost:5000
echo.
echo To access from other devices on your network:
echo 1. Check your IP with: ipconfig
'echo 2. Use: http://YOUR_IP:5000
echo.
echo Press Ctrl+C to stop the server
echo.
python app.py
pause
