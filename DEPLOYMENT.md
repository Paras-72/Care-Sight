# Deployment Guide

This guide will walk you through deploying your Care Sight project to GitHub and Netlify.

> **Note for Windows Users**: The npm scripts use Unix-style environment variables. For local development on Windows, you may need to install `cross-env`:
> ```bash
> npm install --save-dev cross-env
> ```
> Then update scripts in `package.json` to use `cross-env NODE_ENV=development` instead of `NODE_ENV=development`. However, this is not needed for Netlify deployment as it uses Linux.

## Part 1: Upload to GitHub

### Step 1: Initialize Git Repository (if not already done)

Open PowerShell/Terminal in your project directory and run:

```bash
git init
```

### Step 2: Add All Files to Git

```bash
git add .
```

### Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Care Sight Landing Page Builder"
```

### Step 4: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `care-sight-landing-page` (or your preferred name)
   - **Description**: "Landing Page Builder for Care Sight"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 5: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 6: Verify Upload

Go to your GitHub repository page and verify all files are uploaded correctly.

---

## Part 2: Deploy to Netlify

**Important Note**: This is a full-stack application with an Express backend. Netlify is primarily for static sites. You have two options:

### Option A: Deploy Frontend Only to Netlify (Recommended for Quick Start)

This deploys only the React frontend. You'll need to deploy the backend separately (see Backend Deployment section).

#### Step 1: Create Netlify Account

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** and create an account (you can use GitHub to sign up)

#### Step 2: Deploy from GitHub

1. In Netlify dashboard, click **"Add new site"** → **"Import an existing project"**
2. Choose **"Deploy with GitHub"**
3. Authorize Netlify to access your GitHub account
4. Select your repository: `care-sight-landing-page` (or your repo name)
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public`
   - **Base directory**: (leave empty)
6. Click **"Deploy site"**

#### Step 3: Configure Environment Variables (if needed)

1. Go to **Site settings** → **Environment variables**
2. Add any frontend environment variables (if your frontend needs API URLs, etc.)
   - Example: `VITE_API_URL=https://your-backend-url.com`

#### Step 4: Update Build Settings (if needed)

1. Go to **Site settings** → **Build & deploy** → **Build settings**
2. Ensure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public`
   - **Node version**: 18 (or higher)

#### Step 5: Your Site is Live!

Netlify will provide you with a URL like: `https://your-site-name.netlify.app`

---

### Option B: Deploy Full Stack (Advanced)

For a full-stack deployment, you'll need to:

1. **Deploy Backend Separately** to:
   - [Railway](https://railway.app) (Recommended - easy PostgreSQL setup)
   - [Render](https://render.com)
   - [Fly.io](https://fly.io)
   - [Heroku](https://heroku.com)

2. **Update Frontend API URLs** to point to your backend URL

3. **Deploy Frontend to Netlify** (as described in Option A)

---

## Part 3: Backend Deployment (Required for Full Functionality)

Since your app requires a PostgreSQL database and Express server, you need to deploy the backend separately.

### Recommended: Deploy to Railway

#### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub

#### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your repository

#### Step 3: Add PostgreSQL Database

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"Add PostgreSQL"**
3. Railway will automatically create a `DATABASE_URL` environment variable

#### Step 4: Configure Service

1. Click on your service
2. Go to **"Settings"** → **"Deploy"**
3. Set:
   - **Start Command**: `npm start`
   - **Root Directory**: (leave empty)
4. Go to **"Variables"** tab
5. Add environment variables:
   - `NODE_ENV=production`
   - `PORT` (Railway will set this automatically)
   - `DATABASE_URL` (already set by PostgreSQL service)

#### Step 5: Deploy

1. Railway will automatically deploy when you push to GitHub
2. Or click **"Deploy"** manually
3. Once deployed, Railway will provide a URL like: `https://your-app.up.railway.app`

#### Step 6: Update Frontend API URL

1. In Netlify, go to **Site settings** → **Environment variables**
2. Add: `VITE_API_URL=https://your-app.up.railway.app`
3. Redeploy your Netlify site

---

## Troubleshooting

### Build Fails on Netlify

- Check that `package.json` has all dependencies
- Ensure Node version is 18+ in Netlify settings
- Check build logs in Netlify dashboard

### Frontend Can't Connect to Backend

- Verify backend URL is correct in environment variables
- Check CORS settings in your Express server
- Ensure backend is running and accessible

### Database Connection Issues

- Verify `DATABASE_URL` is set correctly
- Check database is accessible from your hosting provider
- Run migrations: `npm run db:push` (may need to do this manually)

---

## Quick Reference Commands

```bash
# Git commands
git init
git add .
git commit -m "Your message"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main

# Build commands
npm install
npm run build
npm start
```

---

## Need Help?

- Netlify Docs: https://docs.netlify.com
- Railway Docs: https://docs.railway.app
- GitHub Docs: https://docs.github.com
