#!/bin/bash

# Quick deployment script for lamag.vn
# This script helps you prepare for deployment

set -e

echo "🚀 Preparing deployment for lamag.vn..."
echo ""

# Check if .env files exist
echo "📋 Checking environment files..."

if [ ! -f "backend/.env" ]; then
  echo "⚠️  backend/.env not found. Copying from env.example..."
  cp backend/env.example backend/.env
  echo "✅ Created backend/.env - Please update with your production values!"
fi

if [ ! -f "frontend/.env" ]; then
  echo "⚠️  frontend/.env not found. Copying from env.example..."
  cp frontend/env.example frontend/.env
  echo "✅ Created frontend/.env - Please update with your production values!"
fi

echo ""
echo "✅ Environment files ready!"
echo ""
echo "📝 Next steps:"
echo ""
echo "1. Update backend/.env with:"
echo "   - MAPBOX_TOKEN=your-production-token"
echo "   - DATABASE_URL (will be auto-set by Railway/Render)"
echo ""
echo "2. Update frontend/.env with:"
echo "   - VITE_MAPBOX_TOKEN=your-production-token"
echo "   - VITE_API_BASE_URL=https://api.lamag.vn/api"
echo ""
echo "3. Push to GitHub:"
echo "   git add ."
echo "   git commit -m 'Prepare for production deployment'"
echo "   git push"
echo ""
echo "4. Follow DEPLOY_NOW.md for deployment instructions"
echo ""
echo "🌐 Domain: lamag.vn"
echo "   Frontend: https://lamag.vn"
echo "   Backend:  https://api.lamag.vn"
echo ""

