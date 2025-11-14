# 🏠 Real Estate Map Application - lamag.vn

A full-stack real estate mapping application built with React, Node.js, PostgreSQL, and Mapbox GL JS.

## 🌟 Features

- 🗺️ Interactive map with property markers
- 🔍 Search properties by location, price, type, and amenities
- 📍 Find homes near any place (e.g., "dai hoc kinh te")
- 🏘️ Property clustering and heatmaps
- 📸 Multiple images per property
- 💰 Price filtering and sorting
- 🎯 Distance-based property search
- 📱 Responsive design

## 🛠️ Tech Stack

### Frontend
- **React** + **Vite**
- **Mapbox GL JS** - Interactive maps
- **Material-UI** - UI components
- **React Query** - Data fetching and caching
- **React Context** - State management

### Backend
- **Node.js** + **Express**
- **PostgreSQL** + **PostGIS** - Geospatial database
- **Mapbox APIs** - Geocoding, Matrix, Tilequery
- **Docker** - Containerization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose (for local development)
- Mapbox account with API token

### Local Development

1. **Clone the repository**
   ```bash
   git clone YOUR_REPO_URL
   cd realestmapbox
   ```

2. **Set up environment variables**
   ```bash
   # Backend
   cp backend/env.example backend/.env
   # Edit backend/.env with your values
   
   # Frontend
   cp frontend/env.example frontend/.env
   # Edit frontend/.env with your values
   ```

3. **Start with Docker**
   ```bash
   docker compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000/api
   - API Health: http://localhost:4000/health

### Manual Setup (without Docker)

1. **Backend**
   ```bash
   cd backend
   npm install
   npm run migrate
   npm run dev
   ```

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 📁 Project Structure

```
realestmapbox/
├── backend/              # Node.js/Express API
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── services/     # Business logic
│   │   ├── routes/       # API routes
│   │   ├── db/           # Database connection & migrations
│   │   └── middleware/   # Express middleware
│   ├── migrations/       # SQL migration files
│   └── package.json
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React Context
│   │   ├── services/     # API services
│   │   └── hooks/        # Custom hooks
│   └── package.json
├── docker-compose.yml     # Docker setup
└── README.md
```

## 🌐 Production Deployment

### Deploy to lamag.vn

See detailed guides:
- **Quick Start**: [QUICK_START.md](./QUICK_START.md)
- **Step-by-Step**: [DEPLOYMENT_STEPS.md](./DEPLOYMENT_STEPS.md)
- **Complete Guide**: [DEPLOY_NOW.md](./DEPLOY_NOW.md)

### Quick Overview

1. **Backend**: Deploy to [Railway.app](https://railway.app)
   - Set root directory: `backend`
   - Add PostgreSQL database
   - Custom domain: `api.lamag.vn`

2. **Frontend**: Deploy to [Vercel](https://vercel.com)
   - Set root directory: `frontend`
   - Custom domains: `lamag.vn`, `www.lamag.vn`

3. **DNS**: Configure DNS records as shown in deployment guides

## 📊 API Endpoints

### Properties
- `GET /api/properties` - List all properties
- `GET /api/properties/nearby` - Find nearby properties
- `GET /api/properties/near-place` - Find homes near a place
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Geocoding
- `GET /api/geocoding/search` - Search addresses
- `GET /api/geocoding/reverse` - Reverse geocode coordinates

### Property Images
- `GET /api/property-images/:propertyId` - Get property images
- `POST /api/property-images` - Upload image
- `DELETE /api/property-images/:id` - Delete image

## 🗄️ Database Schema

- **properties** - Property listings with geospatial data
- **property_images** - Multiple images per property
- **agents** - Real estate agents

Uses PostGIS for geospatial queries and distance calculations.

## 🔧 Environment Variables

### Backend
```env
PORT=4000
DATABASE_URL=postgresql://...
MAPBOX_TOKEN=your-token
FRONTEND_URL=https://lamag.vn
```

### Frontend
```env
VITE_MAPBOX_TOKEN=your-token
VITE_API_BASE_URL=https://api.lamag.vn/api
```

## 📝 Scripts

- `./setup_production.sh` - Prepare production environment
- `./deploy.sh` - Deployment helper

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Run migrations
npm run migrate
```

## 📄 License

ISC

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For deployment help, see [DEPLOYMENT_STEPS.md](./DEPLOYMENT_STEPS.md)

---

**Live at**: https://lamag.vn 🚀
