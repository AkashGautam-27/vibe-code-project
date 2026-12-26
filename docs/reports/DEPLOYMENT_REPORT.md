# PixelCraft AI — Deployment Readiness Report

- **Frontend Config:** `frontend/vercel.json` SPA rewrite added; Vite build configured (`npm run build` → `dist`).
- **Backend Config:** `server/package.json` `start` script (`node server.js`), health check at `GET /api/health`, graceful shutdown on `SIGINT`, `helmet()`, strict `CLIENT_URL` CORS, rate limiters, raw-body Razorpay webhook.
- **Payment Mode:** Remains configured for **Razorpay Test Mode** — live mode has **not** been enabled.
- **Status:** Deployment configurations and documentation are ready. Run local builds and deploy manually when ready.
