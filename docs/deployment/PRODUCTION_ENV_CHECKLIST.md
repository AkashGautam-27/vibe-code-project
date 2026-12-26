# PixelCraft AI — Production Environment Checklist

## Backend (Render — `server/.env`)
- [ ] `NODE_ENV=production`
- [ ] `PORT=5000`
- [ ] `CLIENT_URL=https://<your-vercel-domain>`
- [ ] `MONGODB_URI=<atlas-connection-string>`
- [ ] `JWT_SECRET=<strong-random-64-char-secret>`
- [ ] `JWT_EXPIRES_IN=7d`
- [ ] `GOOGLE_CLIENT_ID=<client-id>`
- [ ] `GOOGLE_CLIENT_SECRET=<client-secret>`
- [ ] `GOOGLE_CALLBACK_URL=https://<render-url>/api/auth/google/callback`
- [ ] `CLOUDINARY_CLOUD_NAME=<cloud-name>`
- [ ] `CLOUDINARY_API_KEY=<api-key>`
- [ ] `CLOUDINARY_API_SECRET=<api-secret>`
- [ ] `REMOVE_BG_API_KEY=<remove-bg-key>`
- [ ] `RAZORPAY_KEY_ID=<rzp_test_key_id>` *(switch to live only after approval)*
- [ ] `RAZORPAY_KEY_SECRET=<rzp_test_key_secret>`
- [ ] `RAZORPAY_WEBHOOK_SECRET=<webhook-secret>`

## Frontend (Vercel — `frontend/.env`)
- [ ] `VITE_API_BASE_URL=https://<render-url>/api`
- [ ] `VITE_GOOGLE_CLIENT_ID=<client-id>`
- [ ] `VITE_RAZORPAY_KEY_ID=<rzp_test_key_id>`
