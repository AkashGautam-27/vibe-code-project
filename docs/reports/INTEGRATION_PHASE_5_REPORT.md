# PixelCraft AI — Integration Phase 5 Report

## Mapped APIs
- **Dashboard (`dashboardAPI`):**
  - `GET /api/dashboard/overview` → total uploaded/processed images, active subscription, usage, recent activity
  - `GET /api/dashboard/usage` → quota summary + tool-wise breakdown
  - `GET /api/dashboard/activity` → paginated combined image & payment feed
- **User Profile & Settings (`userAPI`):**
  - `GET /api/users/profile` & `PUT /api/users/profile`
  - `PUT /api/users/avatar` (Cloudinary upload)
  - `PUT /api/users/password`
  - `GET /api/users/settings` & `PUT /api/users/settings`
  - `DELETE /api/users/account` (requires `{ confirm: 'DELETE' }`)

## Verification Note
All API client functions are ready in [frontend/src/services/api.js](file:///d:/vide-code-project/frontend/src/services/api.js). Run both `server/` and `frontend/` locally with MongoDB Atlas & Cloudinary configured in `server/.env` to verify live data sync.
