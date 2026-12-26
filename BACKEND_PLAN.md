# PixelCraft AI — Stage 2: Backend Implementation Plan

**Goal:** Build a secure, tested **modular monolithic** REST API in `backend/` independently of the frontend.

**Stack:** Node.js · Express.js · MongoDB · Mongoose · Google OAuth 2.0 · JWT · Cloudinary · Remove.bg API · Razorpay.

**Start Gate:** Do not begin until **Stage 1 (Frontend)** is completed and approved.

---

## Folder Structure
```text
backend/src/
├── config/          # env.js, db.js, cloudinary.js, razorpay.js
├── models/          # User.js, Image.js, Plan.js, Subscription.js, Usage.js, Payment.js
├── middlewares/     # authMiddleware, uploadMiddleware, quotaMiddleware, rateLimitMiddleware, validateMiddleware, errorMiddleware
├── modules/
│   ├── auth/        # routes, controller, service
│   ├── users/       # routes, controller, service
│   ├── images/      # routes, controller, cloudinary.service, removebg.service
│   ├── subscriptions/ # routes, controller, service
│   └── payments/    # routes, controller, razorpay.service, webhook.controller
└── utils/           # ApiError, ApiResponse, asyncHandler, jwt
```

## Phase-by-Phase Breakdown

### Phase 1: Express Server & MongoDB Setup
- Initialize `package.json`, Express app, Helmet, CORS, Cookie-Parser, centralized `errorMiddleware`, `GET /api/v1/health`, `.env.example`, and MongoDB Atlas connection.

### Phase 2: Google OAuth & JWT Authentication
- Implement `User` model (`googleId`, `email`, `name`, `avatar`, `role`, `activePlan`).
- Verify Google ID token server-side via `google-auth-library`.
- Issue signed JWT in `HttpOnly`, `Secure`, `SameSite=None` (prod) cookie (`POST /auth/google`, `POST /auth/logout`, `GET /auth/me`).

### Phase 3: User Profile & Authorization
- Implement `authMiddleware` and `roleMiddleware`.
- Endpoints: `PATCH /users/profile`, `GET /users/usage`.

### Phase 4: Cloudinary Image Upload & Storage
- Configure Cloudinary SDK and Multer memory storage.
- Enforce MIME allowlist (`jpg`, `jpeg`, `png`, `webp`, `avif`) and plan-based `maxFileSizeMB`.
- Create `Image` model with `{ userId, createdAt }` index.

### Phase 5: AI Background Removal (Remove.bg)
- Call Remove.bg `/v1.0/removebg` strictly server-side using `REMOVE_BG_API_KEY`.
- Support optional solid HEX `bgColor`.
- Upload output PNG to Cloudinary; deduct `bgRemovalUsed` atomically **only after success**.

### Phase 6: Cloudinary Image Editing Suite
- Implement `/images/resize`, `/images/compress`, `/images/filter`, and `/images/convert` using Cloudinary transformation parameters.
- Record original and processed dimensions, format, and byte sizes.

### Phase 7: Image History & Management
- `GET /images` (paginated, filterable by `operation`, scoped to `req.user._id`).
- `GET /images/:id` and `DELETE /images/:id` (delete assets from both Cloudinary and MongoDB, update `storageUsedBytes`).

### Phase 8: Subscription Plans & Usage Tracking
- Create `Plan`, `Subscription`, and `Usage` (`{ userId, periodKey }` unique index) models.
- Seed Free (₹0), Pro (₹299), Premium (₹799) plans in MongoDB.
- Implement `quotaMiddleware` with lazy expiry downgrade when `endDate < now`.

### Phase 9: Razorpay Payments, Verification & Webhooks
- `POST /payments/create-order`: Always read plan price from MongoDB.
- `POST /payments/verify`: Verify HMAC-SHA256 signature with `crypto.timingSafeEqual`; activate plan for 30 days.
- `POST /payments/webhook`: Verify `X-Razorpay-Signature` against raw request body for idempotent event sync.

### Phase 10: Backend Validation, Security & Testing
- Add Zod/Joi validation, `express-rate-limit`, and automated tests (Jest + Supertest + MongoDB Memory Server) covering auth, ownership, quota limits, mocked Remove.bg failures, and Razorpay HMAC checks.

## Required Environment Variables (Placeholders Only)
`NODE_ENV`, `PORT`, `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `GOOGLE_CLIENT_ID`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `REMOVE_BG_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`.
