# 🚂 Railway Deployment Guide
## Exam Platform - Full Stack Application

This guide will help you deploy the Exam Platform to Railway using a monorepo structure.

---

## 📋 Prerequisites

1. **GitHub Account** - For repository hosting
2. **Railway Account** - Sign up at [railway.app](https://railway.app)
3. **Git** - Installed on your machine

---

## 🚀 Step-by-Step Deployment

### Step 1: Initialize Git Repository

```bash
cd "D:\TLS Academy\Fullstack\exam-platform"
git init
git add .
git commit -m "Initial commit: Exam Platform with instance system"
```

### Step 2: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name: `exam-platform` (or your choice)
4. **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/exam-platform.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🚂 Railway Setup

### Step 4: Create Railway Project

1. Go to [railway.app](https://railway.app)
2. Sign up / Login
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `exam-platform` repository
6. Railway will detect it's a monorepo

### Step 5: Create MySQL Database

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"Add MySQL"**
3. Railway will create a MySQL database
4. **Copy the connection details** (you'll need them)

### Step 6: Create Backend Service

1. In Railway project, click **"+ New"**
2. Select **"GitHub Repo"** → Choose your repo
3. Railway will ask: **"Configure Service"**
4. Set:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

### Step 7: Configure Backend Environment Variables

In the Backend service, go to **"Variables"** tab and add:

```env
# Database (from Railway MySQL service)
DB_HOST=${{MySQL.MYSQLHOST}}
DB_PORT=${{MySQL.MYSQLPORT}}
DB_USER=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
DB_NAME=${{MySQL.MYSQLDATABASE}}

# Server
PORT=4700
NODE_ENV=production

# Frontend URL (will be set after frontend deploys)
FRONTEND_URL=https://your-frontend.railway.app

# JWT
JWT_SECRET=your_secure_jwt_secret_key_change_this_in_production
JWT_EXPIRE=24h
```

**Important:** 
- `${{MySQL.MYSQLHOST}}` uses Railway's variable reference
- Replace `FRONTEND_URL` with your actual frontend URL after deployment
- Change `JWT_SECRET` to a secure random string

### Step 8: Create Frontend Service

1. In Railway project, click **"+ New"**
2. Select **"GitHub Repo"** → Choose your repo (same one)
3. Set:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npx serve -s dist -l $PORT`

### Step 9: Configure Frontend Environment Variables

In the Frontend service, go to **"Variables"** tab and add:

```env
VITE_API_URL=https://your-backend.railway.app/api
```

**Important:** Replace with your actual backend URL from Railway

### Step 10: Get Service URLs

1. Backend service → **"Settings"** → **"Generate Domain"**
2. Copy the URL (e.g., `exam-platform-backend.railway.app`)
3. Frontend service → **"Settings"** → **"Generate Domain"**
4. Copy the URL (e.g., `exam-platform-frontend.railway.app`)

### Step 11: Update Environment Variables

**Backend:**
- Update `FRONTEND_URL` with frontend Railway URL

**Frontend:**
- Update `VITE_API_URL` with backend Railway URL (add `/api` at end)

### Step 12: Deploy Database Schema

1. Go to Railway MySQL service
2. Click **"Connect"** → Copy connection string
3. Use MySQL client or Railway's **"Query"** tab
4. Run: `database/schema_v2.sql` (or `migration_v2.sql` if upgrading)
5. Run: `backend/scripts/seedQuestions.js` (or manually insert questions)

**Alternative - Using Railway MySQL Query Tab:**
1. Go to MySQL service → **"Data"** tab
2. Click **"Query"**
3. Copy-paste SQL from `database/schema_v2.sql`
4. Execute

### Step 13: Seed Questions

**Option A: Using Railway CLI**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link to project
railway link

# Run seed script
cd backend
railway run node scripts/seedQuestions.js
```

**Option B: Manual SQL**
- Use Railway MySQL Query tab
- Insert questions manually (40 questions)

---

## ✅ Verification Checklist

- [ ] GitHub repository created and code pushed
- [ ] Railway project created
- [ ] MySQL database created
- [ ] Backend service created and configured
- [ ] Frontend service created and configured
- [ ] Environment variables set for both services
- [ ] Database schema executed
- [ ] Questions seeded (40 questions)
- [ ] Backend URL copied and set in frontend
- [ ] Frontend URL copied and set in backend
- [ ] Both services deployed successfully
- [ ] Can access frontend URL
- [ ] Can register/login
- [ ] Can see exam instances
- [ ] Can take exam

---

## 🔧 Troubleshooting

### Backend won't start
- Check environment variables are set
- Check MySQL connection string
- Check logs in Railway dashboard

### Frontend can't connect to backend
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Ensure backend URL includes `/api` in frontend env

### Database connection errors
- Verify MySQL service is running
- Check environment variables match Railway MySQL
- Ensure database exists

### CORS errors
- Update `FRONTEND_URL` in backend env vars
- Restart backend service after updating

---

## 📝 Environment Variables Reference

### Backend Service
```
DB_HOST=${{MySQL.MYSQLHOST}}
DB_PORT=${{MySQL.MYSQLPORT}}
DB_USER=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
DB_NAME=${{MySQL.MYSQLDATABASE}}
PORT=4700
NODE_ENV=production
FRONTEND_URL=https://your-frontend.railway.app
JWT_SECRET=your_secure_secret_here
JWT_EXPIRE=24h
```

### Frontend Service
```
VITE_API_URL=https://your-backend.railway.app/api
```

---

## 🔐 Security Notes

1. **JWT_SECRET:** Use a strong random string in production
2. **Database Password:** Railway manages this automatically
3. **CORS:** Only allow your frontend domain
4. **Environment Variables:** Never commit `.env` files

---

## 📊 Railway Service Structure

```
Railway Project: exam-platform
├── MySQL Database
│   └── Connection: Automatic via ${{MySQL.*}}
├── Backend Service
│   ├── Root: backend/
│   ├── Port: 4700 (or Railway assigned)
│   └── URL: exam-platform-backend.railway.app
└── Frontend Service
    ├── Root: frontend/
    ├── Port: Railway assigned
    └── URL: exam-platform-frontend.railway.app
```

---

## 🎯 Quick Deploy Commands

```bash
# 1. Initialize Git
git init
git add .
git commit -m "Initial commit"

# 2. Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/exam-platform.git

# 3. Push to GitHub
git push -u origin main

# 4. Then use Railway dashboard to:
#    - Create project from GitHub
#    - Add MySQL database
#    - Add backend service (root: backend/)
#    - Add frontend service (root: frontend/)
#    - Configure environment variables
#    - Deploy!
```

---

## 📞 Support

If you encounter issues:
1. Check Railway service logs
2. Verify environment variables
3. Check database connection
4. Verify CORS settings

**Good luck with deployment! 🚀**
