#!/bin/bash

echo "🚀 FairScore Engine - Full Stack Setup"
echo "======================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js $(node --version) is installed"

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB or use Docker:"
    echo "   docker run -d -p 27017:27017 --name mongodb mongo:latest"
fi

# Setup backend
echo ""
echo "📦 Setting up backend..."
cd backend

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Backend dependencies already installed"
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✓ Created .env file from .env.example"
    echo "  ⚠️  Update .env with your MongoDB connection string"
fi

echo ""
echo "✓ Backend setup complete!"

# Return to root
cd ..

echo ""
echo "📱 Frontend setup..."

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✓ Frontend dependencies already installed"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your MongoDB URI"
echo "2. Start MongoDB (if not already running)"
echo "3. Run the backend: cd backend && npm run dev"
echo "4. Run the frontend: npm run dev"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:5000"
