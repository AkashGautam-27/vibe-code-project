# PixelCraft AI — Production Launch Report

| Field | Value |
| :--- | :--- |
| **Frontend Deployment URL** | *Pending Vercel deployment* |
| **Backend Deployment URL** | *Pending Render deployment* |
| **Deployment Status** | Pending User Execution (sandbox has no outbound network or hosting credentials) |
| **Razorpay Mode** | Test Mode only (live mode not enabled) |

## External Services Status
- **MongoDB Atlas:** Pending connection string & IP allowlist in Render
- **Cloudinary:** Pending credentials in Render
- **Remove.bg API:** Pending API key in Render
- **Google OAuth 2.0:** Pending production callback URL in Google Cloud Console
- **Razorpay:** Pending Test Mode keys & webhook URL in Razorpay Dashboard

## Post-Deployment Smoke Test Checklist
- [ ] `GET https://<render-url>/api/health` returns `200 OK`
- [ ] Signup, Login, Google OAuth, Logout & session persistence after refresh
- [ ] Background removal, Resize, Compress, Filters, Format Conversion & Download
- [ ] Dashboard overview, Image history (search/filter/sort/delete), Profile & Settings
- [ ] Pricing plans, Razorpay Test Mode checkout, HMAC verification & Billing history
