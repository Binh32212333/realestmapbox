# Changelog

## New Features Added

### 1. Address Search (Geocoding)
- **Backend**: Added Mapbox Geocoding API integration
  - `/api/geocoding/search` - Search addresses
  - `/api/geocoding/reverse` - Reverse geocode coordinates
- **Frontend**: Added `AddressSearch` component with autocomplete
  - Debounced search (300ms)
  - Auto-focuses map on selection
  - Integrated into header

### 2. Multiple Property Images
- **Database**: New `property_images` table
  - Supports multiple images per property
  - Image ordering and captions
  - Migration: `004_property_images.sql`
- **Backend**: 
  - `/api/property-images/:propertyId` - Get images
  - `/api/property-images/:propertyId` (POST) - Add images
  - `/api/property-images/:propertyId/:imageId` (DELETE) - Remove image
  - `/api/property-images/:propertyId/:imageId/order` (PUT) - Update order
- **Frontend**: 
  - `ImageCarousel` component with navigation
  - Thumbnail indicators
  - Image counter
  - Caption support

### 3. Deployment Configuration
- **Vercel**: `frontend/vercel.json` for frontend deployment
- **Railway**: `backend/railway.json` for Railway deployment
- **Render**: `backend/render.yaml` for Render deployment
- **Documentation**: `DEPLOYMENT.md` with step-by-step guide

## Updated Files

### Backend
- `src/services/mapbox.service.js` - Added geocoding functions
- `src/services/properties.service.js` - Includes images in property details
- `src/services/propertyImages.service.js` - New service for image management
- `src/controllers/geocoding.controller.js` - New controller
- `src/controllers/propertyImages.controller.js` - New controller
- `src/routes/geocoding.routes.js` - New routes
- `src/routes/propertyImages.routes.js` - New routes
- `src/routes/index.js` - Added new route handlers
- `migrations/004_property_images.sql` - New migration

### Frontend
- `src/components/AddressSearch.jsx` - New component
- `src/components/ImageCarousel.jsx` - New component
- `src/components/PropertyDetails.jsx` - Updated to use ImageCarousel
- `src/components/AppHeader.jsx` - Integrated AddressSearch
- `src/services/api.js` - Added geocoding and image APIs

## Migration Instructions

1. **Run new migration**:
   ```bash
   cd backend
   npm run migrate
   ```

2. **Update environment variables** (if needed):
   - Backend: No new variables required
   - Frontend: No new variables required

3. **Rebuild containers** (if using Docker):
   ```bash
   docker compose down
   docker compose up --build
   ```

## Breaking Changes

None - all changes are backward compatible.

## Notes

- Existing `image_url` field is preserved for backward compatibility
- If no images exist, falls back to `image_url`
- Geocoding results are cached for performance
- Address search requires minimum 3 characters

