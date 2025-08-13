#!/bin/bash

# Urban Issue Reporter - Development Setup Script

echo "🚀 Setting up Urban Issue Reporter Development Environment"
echo "========================================================="

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

if ! command_exists npm; then
    echo "❌ npm is not installed. Please install npm and try again."
    exit 1
fi

if ! command_exists python3; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ and try again."
    exit 1
fi

echo "✅ Prerequisites check passed!"

# Setup frontend
echo ""
echo "🎨 Setting up frontend..."
echo "Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Frontend setup failed!"
    exit 1
fi

# Setup backend
echo ""
echo "🔧 Setting up backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Backend setup failed!"
    exit 1
fi

# Create models directory
mkdir -p models

echo "✅ Setup complete!"
echo ""
echo "🎉 Ready to start development!"
echo ""
echo "To start the development servers:"
echo "1. Frontend: npm run dev"
echo "2. Backend: cd backend && source venv/bin/activate && python app.py"
echo ""
echo "📝 Next steps:"
echo "1. Place your trained model files in backend/models/"
echo "2. Use notebooks/model_integration_template.ipynb to export your model"
echo "3. Start both servers and test the application"
