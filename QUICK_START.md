# Render Deployment Checklist

## Files Created ✅

- ✅ **Procfile** - Specifies how to run your Django app
- ✅ **render.yaml** - Infrastructure configuration (optional, for future use)
- ✅ **.env.example** - Environment variables template
- ✅ **runtime.txt** - Python version specification
- ✅ **.python-version** - Python version for local development
- ✅ **build.sh** - Updated with proper paths for Render
- ✅ **RENDER_DEPLOYMENT.md** - Complete deployment guide
- ✅ **project/project/settings.py** - Updated CORS configuration

---

## Next Steps to Deploy

### 1. Push to GitHub
```bash
git add .
git commit -m "Add Render deployment configuration"
git push origin main
```

### 2. Create Render Account
Visit https://render.com and sign up

### 3. Create Web Service
- Click: **New +** → **Web Service**
- Select your GitHub repository
- Use **Build Command**: `bash build.sh`
- Use **Start Command**: `gunicorn project.wsgi:application`

### 4. Create PostgreSQL Database
- Click: **New +** → **PostgreSQL**
- Name it: `employee-db`

### 5. Set Environment Variables in Render Dashboard

Add these in your Web Service → Environment:

```
DATABASE_URL=<copy from PostgreSQL service>
SECRET_KEY=<generate a new secret key>
DEBUG=False
PYTHON_VERSION=3.11
ALLOWED_HOSTS=<your-service>.onrender.com,127.0.0.1,localhost
```

**To generate SECRET_KEY, run locally:**
```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### 6. Deploy
Click **Deploy** and wait for build to complete

### 7. Verify Deployment
Visit: `https://<your-service>.onrender.com/api/employees/`

---

## For React Frontend

If deploying frontend separately to Render:

1. Create new **Static Site**
2. Build Command: `cd frontend && npm install && npm run build`
3. Publish Directory: `frontend/dist`
4. Environment Variable: `REACT_APP_API_URL=https://<your-api>.onrender.com`

Update your frontend `API/api.js` to use the environment variable.

---

## Troubleshooting

If deployment fails:
1. Check **Build & Deploys** logs in Render
2. Verify DATABASE_URL is set
3. Ensure all files are saved and pushed to GitHub
4. Check `settings.py` has correct Django configuration

---

## Support

See **RENDER_DEPLOYMENT.md** for detailed documentation
