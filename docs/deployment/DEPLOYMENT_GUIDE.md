# PixelCraft AI — Production Deployment Guide

## 1. Frontend Deployment (Vercel)
1. Push repository to GitHub.
2. In Vercel, import the repo and set **Root Directory** to `frontend`.
3. Build Command: `npm run build` | Output Directory: `dist`.
4. [frontend/vercel.json](./frontend/vercel.json) handles SPA route rewrites (`/(.*) → /index.html`).
5. Add Environment Variables:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api`
   - `VITE_GOOGLE_CLIENT_ID=<your-google-client-id>`
   - `VITE_RAZORPAY_KEY_ID=<rzp_test_or_live_key_id>`

## 2. Backend Deployment (Render)
1. In Render, create a new **Web Service** and set **Root Directory** to `server`.
2. Build Command: `npm install` | Start Command: `npm start`.
3. Health Check Path: `/api/health`.
4. Add all environment variables from [PRODUCTION_ENV_CHECKLIST.md](./PRODUCTION_ENV_CHECKLIST.md).

## 3. Third-Party Production Config
- **MongoDB Atlas:** Whitelist Render outbound IPs (or `0.0.0.0/0` with strong DB user password) and enable backups.
- **Google OAuth 2.0:** Add `https://<your-vercel-domain>` to Authorized JavaScript origins and `https://<your-render-service>.onrender.com/api/auth/google/callback` to Authorized Redirect URIs.
- **Razorpay:** Keep Test Mode keys until verified; configure webhook URL `https://<your-render-service>.onrender.com/api/payments/webhook` with events `payment.captured`, `order.paid`, and `payment.failed`.
- **Cross-Origin Cookies:** With `NODE_ENV=production`, backend sets `httpOnly: true`, `secure: true`, `sameSite: 'none'` and allows `CLIENT_URL` with `credentials: true`.
