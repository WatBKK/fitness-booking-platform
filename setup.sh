#!/bin/bash

echo "🚀 Setting up Fitness Booking Platform..."

# Setup Backend
echo "📦 Setting up backend..."
cd backend
npm install
cp .env.example .env 2>/dev/null || echo ".env already exists"
npx prisma generate
cd ..

# Setup Frontend
echo "📦 Setting up frontend..."
cd frontend
npm install
cp .env.example .env 2>/dev/null || echo ".env already exists"
cd ..

echo "✅ Setup complete!"
echo ""
echo "To start development:"
echo "  Backend: cd backend && npm run dev"
echo "  Frontend: cd frontend && npm run dev"
echo ""
echo "Database: postgresql://localhost:5432/fitness_booking"