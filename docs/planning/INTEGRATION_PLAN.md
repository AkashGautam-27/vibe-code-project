# PixelCraft AI — Stage 3: Frontend-Backend Integration Plan

**Start Gate:** Begin only after **Stage 1 (Frontend)** and **Stage 2 (Backend)** are both completed and verified independently.

---

## 1. Frontend-to-Backend API Mapping

| Frontend Page / Slice | Service Call (`src/services/api.js`) | Backend Endpoint | Replaces Mock Data |
| :--- | :--- | :--- | :--- |
| `LoginPage` / `authSlice` | `authAPI.googleLogin(credential)` | `POST /api/v1/auth/google` | Demo user login |
| `App.jsx` boot check | `authAPI.getMe()` | `GET /api/v1/auth/me` | Default logged-in state |
| `AppLayout` logout | `authAPI.logout()` | `POST /api/v1/auth/logout` | Local slice clear |
| `SettingsPage` | `authAPI.updateProfile(payload)` | `PATCH /api/v1/users/profile` | Local profile update |
| `DashboardPage` | `imageAPI.listHistory()` + `getMe()` | `GET /api/v1/images`, `/users/usage` | `INITIAL_IMAGES`, mock KPIs |
| `BgRemoverPage` | `imageAPI.removeBackground(formData)` | `POST /api/v1/images/bg-remove` | `setTimeout` mock |
| `ResizerPage` | `imageAPI.resize(formData)` | `POST /api/v1/images/resize` | Local mock save |
| `CompressorPage` | `imageAPI.compress(formData)` | `POST /api/v1/images/compress` | Estimated ratio math |
| `FiltersPage` | `imageAPI.applyFilter(formData)` | `POST /api/v1/images/filter` | Local CSS preview save |
| `ConverterPage` | `imageAPI.convertFormat(formData)` | `POST /api/v1/images/convert` | Local mock convert |
| `MyImagesPage` | `imageAPI.listHistory()`, `deleteImage(id)` | `GET /images`, `DELETE /images/:id` | Redux array filter |
| `BillingPage` | `billingAPI.getPlans()`, `getPaymentHistory()` | `GET /subscriptions/plans`, `/payments/history` | `PLANS`, `PAYMENT_HISTORY` |
| `PaymentPage` | `billingAPI.createOrder()`, `verifyPayment()` | `POST /payments/create-order`, `/verify` | Mock card/UPI submit |

---

## 2. Integration Sequence

1. **Environment & CORS Handshake:** Set `VITE_API_BASE_URL` on frontend and `CLIENT_URL` on backend. Confirm `withCredentials: true` sends HTTP-only cookies.
2. **Auth & Protected Routes:** Wire `/auth/me` on app boot, enable `ProtectedRoute`, and add Axios 401 interceptor to redirect expired sessions to `/login`.
3. **Upload & Editing APIs:** Replace mock `setTimeout` handlers in all 5 editors with real `FormData` uploads, progress states, and `403 QUOTA_EXCEEDED` upgrade modal triggers.
4. **Image History:** Wire paginated `GET /images`, real Cloudinary download URLs, and `DELETE /images/:id`.
5. **Subscriptions & Razorpay:** Load live plans, integrate Razorpay Checkout JS SDK, verify HMAC server-side, and refresh `authSlice` / `appSlice` usage limits.
6. **Error Handling Sweep:** Verify user-friendly toast/inline errors for `400`, `401`, `403`, `413`, `429`, and `502`.

---

## 3. Data Flow Verification Checklist
- [ ] Refreshing `/dashboard` keeps the user authenticated via HTTP-only cookie.
- [ ] Failed Remove.bg API call does **not** decrement remaining AI credits.
- [ ] User A cannot fetch or delete User B's image ID (`404 IMAGE_NOT_FOUND`).
- [ ] Razorpay payment updates `activePlan` immediately only after backend HMAC verification.
