# Deployment Guide — Vercel (NACSCP Digital Campus)

## Prerequisites
- A GitHub repository containing the `nacscp-digital-campus` folder.
- Your deployed ATHEN backend URL: `https://nacparner-ai-backend.onrender.com`
- Your secret `API_AUTH_TOKEN` configured on the Render backend.

---

## Step 1: Push Project to GitHub
```bash
cd nacscp-digital-campus
git init
git add .
git commit -m "NACSCP Digital Campus with ATHEN AI Assistant"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

---

## Step 2: Import into Vercel
1. Open https://vercel.com/new and import your GitHub repository.
2. **Framework Preset:** Select **Other** (static HTML/CSS/JS + `/api/*.js` Vercel Functions).
3. **Build Command:** Leave blank (no build step required).
4. **Output Directory:** `.` (project root).

---

## Step 3: Set Environment Variables in Vercel
In **Project Settings → Environment Variables**, add:

| Name | Value |
|---|---|
| `ATHEN_API_BASE_URL` | `https://nacparner-ai-backend.onrender.com` |
| `ATHEN_API_KEY` | *(exact `API_AUTH_TOKEN` from your Render backend)* |

> **Security:** Never prefix `ATHEN_API_KEY` with `VITE_` or `NEXT_PUBLIC_`. Keeping it unprefixed ensures it stays private inside Vercel's `api/athen-ask.js` serverless function.

---

## Step 4: Deploy & Verify
1. Click **Deploy**.
2. Once deployed (e.g. `https://nacscp.vercel.app/`):
   - Ensure `https://nacscp.vercel.app` is listed in `ALLOWED_ORIGINS` on your Render backend (helpful though same-origin proxy handles browser requests).
   - Open `https://nacscp.vercel.app/api/athen-health` and confirm `{"success": true, "proxy_key_configured": true}`.
   - Click the **ATHEN** floating icon in the bottom-right corner and ask `"Who is the principal?"` to verify end-to-end live AI answers.
