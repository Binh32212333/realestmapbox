# 🚀 Quick Start: Deploy to lamag.vn

## Prerequisites

- ✅ Domain: `lamag.vn` (you have this)
- ✅ Mapbox account with API token
- ✅ GitHub account (for auto-deployment)

## Fast Deployment (5 Steps)

### 1️⃣ Prepare Environment

Run the deployment script:
```bash
./deploy.sh
```

This creates `.env` files from examples. Update them with your production values.

### 2️⃣ Deploy Backend to Railway

1. Go to [railway.app](https://railway.app) → Sign up/login
2. **New Project** → **Deploy from GitHub** → Select your repo
3. **Set root directory**: `backend`
4. **Add PostgreSQL**: New → Database → PostgreSQL
5. **Add Environment Variables**:
   ```
   MAPBOX_TOKEN=your-token-here
   FRONTEND_URL=https://lamag.vn
   ```
   (DATABASE_URL is auto-added by Railway)
6. **Set Start Command**: `npm run start:migrate`
7. **Custom Domain**: Settings → Networking → Add `api.lamag.vn`

### 3️⃣ Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → Sign up/login
2. **Add New Project** → Import GitHub repo
3. **Set root directory**: `frontend`
4. **Environment Variables**:
   ```
   VITE_MAPBOX_TOKEN=your-token-here
   VITE_API_BASE_URL=https://api.lamag.vn/api
   ```
5. **Deploy**
6. **Custom Domain**: Settings → Domains → Add `lamag.vn` and `www.lamag.vn`

### 4️⃣ Configure DNS

In your domain registrar, add:

**Frontend:**
```
A     @     76.76.21.21
CNAME www   cname.vercel-dns.com
```

**Backend:**
```
CNAME api   YOUR_RAILWAY_URL.up.railway.app
```

### 5️⃣ Verify

- ✅ Frontend: https://lamag.vn
- ✅ Backend: https://api.lamag.vn/api/health
- ✅ Test search and map features

## 📚 Detailed Guide

See `DEPLOY_NOW.md` for step-by-step instructions with screenshots guidance.

## 🔧 Troubleshooting

**Backend not working?**
- Check Railway logs
- Verify `DATABASE_URL` is set
- Ensure migrations ran (check logs for "Migrations completed")

**Frontend can't reach backend?**
- Verify `VITE_API_BASE_URL=https://api.lamag.vn/api`
- Check CORS settings in backend
- Test backend directly: `curl https://api.lamag.vn/api/health`

**DNS not working?**
- Wait 15-30 minutes for propagation
- Check at [whatsmydns.net](https://www.whatsmydns.net)

## 💰 Costs

- **Vercel**: Free (Hobby plan)
- **Railway**: $5/month (includes PostgreSQL)
- **Mapbox**: Free tier (50k loads/month)

## 🎉 Done!

Your app is live at **https://lamag.vn** 🚀

