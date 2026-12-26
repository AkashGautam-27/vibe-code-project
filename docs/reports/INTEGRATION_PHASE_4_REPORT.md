# PixelCraft AI — Integration Phase 4 Report

## Subscription & Payment APIs Mapped
- **Subscriptions (`subscriptionAPI`):**
  - `GET /api/subscriptions/plans`
  - `GET /api/subscriptions/current`
  - `GET /api/subscriptions/usage`
  - `POST /api/subscriptions/upgrade`
  - `POST /api/subscriptions/downgrade`
  - `POST /api/subscriptions/cancel`
- **Payments (`paymentAPI`):**
  - `POST /api/payments/create-order` (server computes price from `constants/plans.js`)
  - `POST /api/payments/verify` (HMAC-SHA256 with `crypto.timingSafeEqual`)
  - `GET /api/payments/history`
  - `GET /api/payments/:id`
- **Billing (`billingAPI`):**
  - `GET /api/billing/history`
  - `GET /api/billing/:id`

## Security Rules Verified
- Never expose `RAZORPAY_KEY_SECRET` or `RAZORPAY_WEBHOOK_SECRET` in the frontend.
- Never activate a paid plan without backend signature verification.
- Webhook endpoint `/api/payments/webhook` runs with `express.raw()` prior to `express.json()`.
