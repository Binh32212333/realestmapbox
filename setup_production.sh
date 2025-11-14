#!/bin/bash

# Production setup script for lamag.vn
# This will prepare your project for deployment

set -e

echo "🚀 Setting up production deployment for lamag.vn..."
echo ""

# Check for Mapbox token
if [ -z "$MAPBOX_TOKEN" ]; then
  echo "⚠️  MAPBOX_TOKEN not set in environment"
  echo "Please provide your Mapbox token:"
  read -p "Mapbox Token: " MAPBOX_TOKEN
  if [ -z "$MAPBOX_TOKEN" ]; then
    echo "❌ Mapbox token is required!"
    exit 1
  fi
fi

echo "✅ Using Mapbox token: ${MAPBOX_TOKEN:0:10}..."
echo ""

# Create backend .env
echo "📝 Creating backend/.env..."
cat > backend/.env << EOF
PORT=4000
# DATABASE_URL will be auto-set by Railway/Render
DATABASE_URL=
DB_SSL=false

# Mapbox Configuration
MAPBOX_TOKEN=${MAPBOX_TOKEN}
MAPBOX_CACHE_TTL_SECONDS=86400

# CORS Configuration (for production)
FRONTEND_URL=https://lamag.vn
CORS_ORIGIN=https://lamag.vn,https://www.lamag.vn

# Location Coordinates (Ho Chi Minh City)
CITY_CENTER_LAT=10.77653
CITY_CENTER_LON=106.700981
AIRPORT_LAT=10.813294
AIRPORT_LON=106.662476
TRAIN_STATION_LAT=10.782889
TRAIN_STATION_LON=106.698593
EOF

# Create frontend .env
echo "📝 Creating frontend/.env..."
cat > frontend/.env << EOF
# Production
VITE_MAPBOX_TOKEN=${MAPBOX_TOKEN}
VITE_API_BASE_URL=https://api.lamag.vn/api
EOF

echo ""
echo "✅ Environment files created!"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Initialize Git (if not done):"
echo "   git init"
echo "   git add ."
echo "   git commit -m 'Initial commit - ready for deployment'"
echo ""
echo "2. Push to GitHub:"
echo "   git remote add origin YOUR_GITHUB_REPO_URL"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Railway (Backend):"
echo "   - Go to https://railway.app"
echo "   - New Project → Deploy from GitHub"
echo "   - Set root: backend"
echo "   - Add PostgreSQL database"
echo "   - Set start command: npm run start:migrate"
echo "   - Add custom domain: api.lamag.vn"
echo ""
echo "4. Deploy to Vercel (Frontend):"
echo "   - Go to https://vercel.com"
echo "   - Import GitHub repo"
echo "   - Set root: frontend"
echo "   - Add environment variables (already in .env)"
echo "   - Add custom domains: lamag.vn, www.lamag.vn"
echo ""
echo "5. Configure DNS (see DEPLOY_NOW.md for details)"
echo ""
echo "🌐 Your app will be live at:"
echo "   Frontend: https://lamag.vn"
echo "   Backend:  https://api.lamag.vn"
echo ""

