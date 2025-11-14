# Quick Deployment Guide for lamag.vn

## 🚀 Fast Track Deployment

### Step 1: Prepare Your Code

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

### Step 2: Deploy Backend (Railway.app - Recommended)

1. **Go to [railway.app](https://railway.app)** and sign up/login

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - **Important**: Set root directory to `backend`

3. **Add PostgreSQL Database**:
   - In your project, click "New" → "Database" → "PostgreSQL"
   - Railway auto-creates `DATABASE_URL` environment variable

4. **Configure Environment Variables**:
   - Go to your backend service → Variables tab
   - Add these variables:
     ```
     PORT=4000
     NODE_ENV=production
     MAPBOX_TOKEN=YOUR_MAPBOX_TOKEN_HERE
     MAPBOX_CACHE_TTL_SECONDS=86400
     FRONTEND_URL=https://lamag.vn
     CORS_ORIGIN=https://lamag.vn,https://www.lamag.vn
     CITY_CENTER_LAT=10.77653
     CITY_CENTER_LON=106.700981
     AIRPORT_LAT=10.813294
     AIRPORT_LON=106.662476
     TRAIN_STATION_LAT=10.782889
     TRAIN_STATION_LON=106.698593
     ```
   - `DATABASE_URL` is auto-added by Railway

5. **Update Start Command**:
   - Go to Settings → Deploy
   - Change Start Command to: `npm run start:migrate`
   - This runs migrations before starting the server

6. **Get Your Backend URL**:
   - Railway will give you a URL like: `your-app.up.railway.app`
   - Copy this URL - you'll need it for DNS

7. **Configure Custom Domain**:
   - Go to Settings → Networking
   - Click "Custom Domain"
   - Add: `api.lamag.vn`
   - Railway will show you DNS records to add

### Step 3: Deploy Frontend (Vercel)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login

2. **Import Project**:
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - **Important**: Set Root Directory to `frontend`

3. **Configure Build Settings**:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add Environment Variables**:
   - Go to Settings → Environment Variables
   - Add:
     ```
     VITE_MAPBOX_TOKEN=YOUR_MAPBOX_TOKEN_HERE
     VITE_API_BASE_URL=https://api.lamag.vn/api
     ```

5. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete

6. **Configure Custom Domain**:
   - Go to Settings → Domains
   - Add: `lamag.vn`
   - Add: `www.lamag.vn`
   - Vercel will show DNS records to add

### Step 4: Configure DNS Records

In your domain registrar (where you bought lamag.vn), add these DNS records:

**For Frontend (lamag.vn):**
```
Type: A
Name: @
Value: 76.76.21.21
(Or use CNAME: cname.vercel-dns.com)

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Backend API (api.lamag.vn):**
```
Type: CNAME
Name: api
Value: YOUR_RAILWAY_URL.up.railway.app
(Or use the custom domain value Railway provides)
```

**Wait 5-15 minutes** for DNS to propagate.

### Step 5: Verify Deployment

1. **Check Backend**:
   ```bash
   curl https://api.lamag.vn/api/health
   ```
   Should return: `{"status":"ok",...}`

2. **Check Frontend**:
   - Visit: `https://lamag.vn`
   - Should load the map application

3. **Test Features**:
   - Search for properties
   - Test address search
   - Verify map loads correctly

## 🔧 Troubleshooting

### Backend not accessible
- Check Railway logs: Railway dashboard → Your service → Deployments → View logs
- Verify `DATABASE_URL` is set correctly
- Check migrations ran: Look for "Migrations completed" in logs

### Frontend can't reach backend
- Verify `VITE_API_BASE_URL=https://api.lamag.vn/api` in Vercel
- Check CORS settings in backend
- Test backend directly: `curl https://api.lamag.vn/api/health`

### DNS not working
- Wait 15-30 minutes for propagation
- Use [whatsmydns.net](https://www.whatsmydns.net) to check DNS propagation
- Verify DNS records match exactly what Vercel/Railway provided

### Database errors
- Ensure PostGIS extension is installed (Railway PostgreSQL should have it)
- Run migrations manually if needed:
  ```bash
  railway run npm run migrate
  ```

## 📝 Post-Deployment Checklist

- [ ] Backend health check works: `https://api.lamag.vn/api/health`
- [ ] Frontend loads: `https://lamag.vn`
- [ ] Map displays correctly
- [ ] Property search works
- [ ] Address search works
- [ ] SSL certificates active (HTTPS)
- [ ] All environment variables set
- [ ] Database migrations completed

## 🔄 Updating Production

1. **Push changes to GitHub**
2. **Vercel** will auto-deploy frontend
3. **Railway** will auto-deploy backend
4. **If database schema changed**, migrations run automatically (because of `start:migrate`)

## 💰 Cost Estimates

- **Vercel**: Free tier (Hobby) - sufficient for most use cases
- **Railway**: $5/month starter plan (includes PostgreSQL)
- **Mapbox**: Free tier includes 50,000 map loads/month

## 🆘 Need Help?

- Check logs in Railway/Vercel dashboards
- Verify all environment variables are set
- Test endpoints with curl/Postman
- Check browser console for frontend errors

