# 🚀 Step-by-Step Deployment Guide for lamag.vn

Follow these steps in order. I'll guide you through each one.

## Prerequisites Checklist

- [ ] Mapbox account and token
- [ ] GitHub account
- [ ] Railway account (free signup)
- [ ] Vercel account (free signup)
- [ ] Access to lamag.vn DNS settings

---

## Step 1: Prepare Local Files

I've created a setup script. Run:

```bash
./setup_production.sh
```

This will ask for your Mapbox token and create all `.env` files.

**OR** manually provide your Mapbox token:
```bash
export MAPBOX_TOKEN="your-token-here"
./setup_production.sh
```

---

## Step 2: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit - Production ready for lamag.vn"
```

---

## Step 3: Push to GitHub

**Option A: Create new repository**
1. Go to https://github.com/new
2. Create repository (e.g., `realestmapbox`)
3. Don't initialize with README
4. Copy the repository URL

**Option B: Use existing repository**
- Just copy your existing repo URL

Then run:
```bash
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

---

## Step 4: Deploy Backend to Railway

### 4.1 Sign Up / Login
- Go to https://railway.app
- Sign up with GitHub (recommended)

### 4.2 Create Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your repository
4. **IMPORTANT**: In project settings, set **Root Directory** to `backend`

### 4.3 Add PostgreSQL Database
1. In your project, click **"New"**
2. Select **"Database"** → **"PostgreSQL"**
3. Railway automatically creates `DATABASE_URL` environment variable

### 4.4 Configure Environment Variables
1. Click on your backend service
2. Go to **"Variables"** tab
3. Add these variables (DATABASE_URL is already there):

```
MAPBOX_TOKEN=your-mapbox-token-here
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

### 4.5 Set Start Command
1. Go to **Settings** → **Deploy**
2. Change **Start Command** to: `npm run start:migrate`
3. This runs database migrations before starting

### 4.6 Configure Custom Domain
1. Go to **Settings** → **Networking**
2. Click **"Custom Domain"**
3. Add: `api.lamag.vn`
4. Railway will show you DNS records to add (save this for Step 6)

### 4.7 Verify Backend
- Wait for deployment to complete
- Check logs for "Migrations completed"
- Test: `curl https://api.lamag.vn/api/health` (after DNS is configured)

---

## Step 5: Deploy Frontend to Vercel

### 5.1 Sign Up / Login
- Go to https://vercel.com
- Sign up with GitHub (recommended)

### 5.2 Import Project
1. Click **"Add New"** → **"Project"**
2. Import your GitHub repository
3. **IMPORTANT**: Set **Root Directory** to `frontend`

### 5.3 Configure Build Settings
- Framework Preset: **Vite** (auto-detected)
- Build Command: `npm run build` (auto-detected)
- Output Directory: `dist` (auto-detected)
- Install Command: `npm install` (auto-detected)

### 5.4 Add Environment Variables
1. Go to **Settings** → **Environment Variables**
2. Add:

```
VITE_MAPBOX_TOKEN=your-mapbox-token-here
VITE_API_BASE_URL=https://api.lamag.vn/api
```

### 5.5 Deploy
1. Click **"Deploy"**
2. Wait for build to complete (2-3 minutes)

### 5.6 Configure Custom Domains
1. Go to **Settings** → **Domains**
2. Add: `lamag.vn`
3. Add: `www.lamag.vn`
4. Vercel will show DNS records to add (save this for Step 6)

---

## Step 6: Configure DNS Records

Go to your domain registrar (where you bought lamag.vn) and add these DNS records:

### For Frontend (lamag.vn)
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**OR** use the exact values Vercel provides in the Domains section.

### For Backend (api.lamag.vn)
```
Type: CNAME
Name: api
Value: YOUR_RAILWAY_URL.up.railway.app
TTL: 3600
```

**OR** use the exact value Railway provides in the Custom Domain section.

### Wait for DNS Propagation
- Usually takes 5-15 minutes
- Can take up to 48 hours (rare)
- Check propagation: https://www.whatsmydns.net

---

## Step 7: Verify Everything Works

### 7.1 Test Backend
```bash
curl https://api.lamag.vn/api/health
```
Should return: `{"status":"ok","timestamp":"..."}`

### 7.2 Test Frontend
- Visit: https://lamag.vn
- Should load the map application

### 7.3 Test Features
- [ ] Map loads correctly
- [ ] Property search works
- [ ] Address search works ("dai hoc kinh te")
- [ ] Property details display
- [ ] Images load correctly

---

## Troubleshooting

### Backend Issues
**Problem**: Backend not accessible
- Check Railway logs: Dashboard → Service → Deployments → View Logs
- Verify all environment variables are set
- Check migrations ran: Look for "Migrations completed" in logs

**Problem**: Database connection errors
- Verify `DATABASE_URL` is set (Railway auto-sets this)
- Check database is running in Railway dashboard

### Frontend Issues
**Problem**: Frontend can't reach backend
- Verify `VITE_API_BASE_URL=https://api.lamag.vn/api` in Vercel
- Check browser console for CORS errors
- Test backend directly: `curl https://api.lamag.vn/api/health`

**Problem**: Map not loading
- Verify `VITE_MAPBOX_TOKEN` is set in Vercel
- Check browser console for Mapbox errors

### DNS Issues
**Problem**: Domain not resolving
- Wait 15-30 minutes for propagation
- Check DNS records match exactly what Vercel/Railway provided
- Use https://www.whatsmydns.net to check propagation

---

## Post-Deployment

### Monitoring
- **Vercel**: Check Analytics and Logs in dashboard
- **Railway**: Check Metrics and Logs in dashboard

### Updates
1. Make changes locally
2. Push to GitHub: `git push`
3. Vercel and Railway auto-deploy
4. If database schema changed, migrations run automatically

### Costs
- **Vercel**: Free (Hobby plan) - sufficient for most use cases
- **Railway**: $5/month (Pro plan) - includes PostgreSQL
- **Mapbox**: Free tier - 50,000 map loads/month

---

## Need Help?

If you get stuck at any step, let me know:
- Which step you're on
- What error messages you see
- Screenshots (if helpful)

I'll help you troubleshoot! 🚀

