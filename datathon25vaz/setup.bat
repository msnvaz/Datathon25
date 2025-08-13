@echo off
REM Urban Issue Reporter - Windows Development Setup Script

echo 🚀 Setting up Urban Issue Reporter Development Environment
echo =========================================================

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ and try again.
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed. Please install npm and try again.
    pause
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Python is not installed. Please install Python 3.8+ and try again.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed!

REM Setup frontend
echo.
echo 🎨 Setting up frontend...
echo Installing frontend dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Frontend setup failed!
    pause
    exit /b 1
)

REM Setup backend
echo.
echo 🔧 Setting up backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install Python dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Backend setup failed!
    pause
    exit /b 1
)

REM Create models directory
if not exist "models" mkdir models

echo ✅ Setup complete!
echo.
echo 🎉 Ready to start development!
echo.
echo To start the development servers:
echo 1. Frontend: npm run dev
echo 2. Backend: cd backend ^&^& venv\Scripts\activate ^&^& python app.py
echo.
echo 📝 Next steps:
echo 1. Place your trained model files in backend/models/
echo 2. Use notebooks/model_integration_template.ipynb to export your model
echo 3. Start both servers and test the application

pause
