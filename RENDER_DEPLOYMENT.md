# Render Deployment Guide

This guide will help you deploy your Django + React application on Render.

## Quick Start

### Prerequisites
- Render account (https://render.com)
- GitHub repository with this code
- Generated SECRET_KEY for Django

---

## Deployment Steps

### Step 1: Create a Render Web Service

1. Go to **Render Dashboard** → Click **New +** → Select **Web Service**
2. Connect your GitHub repository
3. Configure with these settings:
   - **Name**: `employee-app-api` (or your preferred name)
   - **Environment**: `Python 3`
   - **Build Command**: `bash build.sh`
   - **Start Command**: `gunicorn project.wsgi:application`
   - **Plan**: Free (or Paid based on needs)

### Step 2: Create PostgreSQL Database

1. Click **New +** → Select **PostgreSQL**
2. Configure:
   - **Name**: `employee-db`
   - **Database Name**: `employee_db`
   - **Region**: Same as your web service
   - **Plan**: Free

### Step 3: Link Database to Web Service

1. In your Web Service settings, go to **Environment**
2. Add environment variables (or copy from render.yaml):

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Copy from PostgreSQL service (Internal Database URL) |
| `SECRET_KEY` | Generate a secure key: `python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"` |
| `DEBUG` | `False` |
| `PYTHON_VERSION` | `3.11` |

### Step 4: Deploy Backend

1. Click **Deploy** on your web service
2. Monitor build logs (Settings → Build & Deploys)
3. Once deployed, note your service URL: `https://employee-app-api.onrender.com`

### Step 5: Deploy Frontend (React)

The React app needs to be deployed separately OR served from Django.

#### Option A: Deploy Frontend Separately on Render

1. Click **New +** → Select **Static Site**
2. Connect GitHub repository
3. Configure:
   - **Name**: `employee-app-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
4. Add environment variable:
   - `REACT_APP_API_URL=https://employee-app-api.onrender.com`

#### Option B: Serve Frontend from Django (Recommended for monorepo)

Update build.sh to include frontend build:

```bash
#!/usr/bin/env bash

# Backend dependencies
pip install -r requirements.txt

# Frontend build
cd frontend
npm install
npm run build
cd ..

# Copy frontend build to Django static files
mkdir -p project/staticfiles/dist
cp -r frontend/dist/* project/staticfiles/

# Django setup
python project/manage.py collectstatic --noinput
python project/manage.py migrate
```

---

## Environment Variables Setup

### For Backend (Django)

```
DATABASE_URL=postgresql://user:password@host:5432/database
SECRET_KEY=your-generated-secret-key
DEBUG=False
ALLOWED_HOSTS=your-app.onrender.com,127.0.0.1,localhost
```

### For Frontend (React)

```
REACT_APP_API_URL=https://your-api-url.onrender.com
```

---

## CORS Configuration

**IMPORTANT**: Update CORS settings after deployment:

1. Update [project/project/settings.py](../project/project/settings.py#L95) with your Render API URL
2. Or use the automatic configuration (already in place):
   - The app reads `RENDER_EXTERNAL_URL` environment variable
   - Automatically configures CORS for your domain

### Manual Update (if needed)

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "https://your-frontend-url.onrender.com",  # Add your frontend URL
]

CSRF_TRUSTED_ORIGINS = [
    "https://your-frontend-url.onrender.com",
]
```

---

## Database Migrations

Migrations run automatically via `build.sh`. If you need to run migrations manually:

1. Go to Web Service → Shell tab
2. Run: `python project/manage.py migrate`

---

## API Testing

After deployment, test your API:

```bash
curl https://employee-app-api.onrender.com/api/employees/
```

---

## Troubleshooting

### Database Connection Failed
- Check `DATABASE_URL` is correctly set
- Ensure web service is in same region as database
- Restart web service after adding DATABASE_URL

### CORS Errors in Frontend
- Check browser console for specific CORS error
- Verify `CORS_ALLOWED_ORIGINS` includes your frontend URL
- Verify API requests use correct URL from `REACT_APP_API_URL`

### Static Files Not Loading
- Run: `python project/manage.py collectstatic --noinput`
- Check `STATIC_ROOT` is set correctly in settings.py
- WhiteNoise middleware must be enabled (already in place)

### Build Fails
- Check build logs in Render dashboard
- Ensure all dependencies in `requirements.txt` and `frontend/package.json`
- Check build scripts are executable

---

## Free Plan Limitations

- **Web Service**: Auto-stops after 15 minutes of inactivity
- **Database**: Stops after 90 days of inactivity
- **No custom domains** (use Render's free domain)

Upgrade to Paid plan for production use.

---

## Security Checklist

- [ ] Generate unique `SECRET_KEY` for production
- [ ] Set `DEBUG=False` in production
- [ ] Update `ALLOWED_HOSTS` with your domain
- [ ] Update `CORS_ALLOWED_ORIGINS` with your frontend URL
- [ ] Use strong database password
- [ ] Enable HTTPS (Render does this automatically)
- [ ] Set up environment variables securely (never commit secrets)

---

## Next Steps

1. Set up GitHub repository with main branch
2. Create Render account and services
3. Configure environment variables
4. Deploy and test
5. Update frontend to point to correct API URL
6. Monitor logs and performance

For more help: https://render.com/docs
