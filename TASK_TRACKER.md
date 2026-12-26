# PixelCraft AI — Task Tracker

**Order:** Stage 1 (Frontend) → Stage 2 (Backend) → Stage 3 (Integration) → Stage 4 (Testing & Deployment)  
**Statuses:** `Pending` · `In Progress` · `Completed`

---

## Stage 1: Frontend Development (Mock Data)

| ID | Phase | Task | Status |
| :--- | :--- | :--- | :--- |
| `FE-101` | P1 Setup | Vite + React + Tailwind + feature-based folder structure | Completed |
| `FE-102` | P1 Setup | Configure `.env`, `.env.example`, theme variables, route constants | Completed |
| `FE-103` | P1 Setup | Run `npm install` & verify Vite dev server locally | Pending (requires internet access) |
| `FE-201` | P2 Design System | Stitch color tokens, fonts, checkerboard & scrollbars | Completed |
| `FE-202` | P2 Design System | Reusable UI library (`Button`, `Input`, `Textarea`, `Select`, `Switch`, `Checkbox`, `Badge`, `Avatar`, `Card`, `ProgressBar`, `Modal`, `ConfirmDialog`, `Loader`, `Skeleton`, `EmptyState`, `ErrorState`) + `UploadDropzone`, `BeforeAfterSlider`, `Toast`, `Logo` | Completed |
| `FE-301` | P3 Public Pages | Landing Page, Login Page, Signup Page | Completed |
| `FE-302` | P3 Public Pages | Add dedicated FeaturesPage (`/features`) and PricingPage (`/pricing`) | Completed |
| `FE-401` | P4 Dashboard | `AppLayout` sidebar, mobile drawer, top bar, `DashboardPage` | Completed |
| `FE-501` | P5 Editors | Background Remover, Resizer, Compressor, Filters, Converter UIs | Completed |
| `FE-601` | P6 Management | `MyImagesPage` grid/list view, search, op/format filters, sort, multi-select, bulk delete, details modal & confirm dialog | Completed |
| `FE-701` | P7 Subscription UI | `BillingPage` (monthly/yearly toggle, usage bars, cancel modal, invoice download) & `PaymentPage` | Completed |
| `FE-801` | P8 Settings | `SettingsPage` profile edit, preferences, password strength UI, notification toggles, logout & delete modals | Completed |
| `FE-802` | P9 Verification | Add `ProtectedRoute`, `NotFoundPage` (404), route audit & backend readiness review | Completed |

## Stage 2: Backend Development (Modular Monolith)

| ID | Phase | Task | Status |
| :--- | :--- | :--- | :--- |
| `BE-101` | P1 Setup | Initialize Express server (`server/`), middleware stack, `GET /api/health`, env config & MongoDB connector | Completed (pending local `npm install`) |
| `BE-102` | P2 Models | Create Mongoose models (`User`, `Image`, `Subscription`, `Payment`) with validations & indexes | Completed (DB test pending local MongoDB) |
| `BE-201` | P3 Auth | Signup, Login, Logout, `/me`, Google OAuth 2.0 (Passport), JWT HTTP-only cookies, `authMiddleware`, `roleMiddleware` | Completed (Postman test pending local `npm install`) |
| `BE-301` | P4 Profile & Settings | `/api/users/profile`, `/avatar` (Cloudinary), `/password`, `/settings`, `/account` deletion | Completed (Postman test pending local `npm install`) |
| `BE-401` | P4 Cloudinary | Cloudinary SDK, Multer validation, `Image` model | Pending |
| `BE-501` | P5 Image Processing | Remove.bg + Cloudinary `/remove-background`, `/resize`, `/compress`, `/filters`, `/convert` | Completed (live provider test pending keys) |
| `BE-601` | P6 Edits | `/images/resize`, `/compress`, `/filter`, `/convert` | Pending |
| `BE-701` | P6 Management | Paginated `GET /images`, `/stats`, `GET/DELETE /images/:id`, `POST /images/bulk-delete` + Cloudinary cleanup | Completed (Postman test pending local `npm install`) |
| `BE-801` | P7 Subscriptions | Centralized PRD plans, `usageService`, `subscriptionMiddleware`, `/api/subscriptions/*` lifecycle APIs | Completed (Postman test pending local `npm install`) |
| `BE-901` | P8 Razorpay | `create-order`, HMAC `verify` (`timingSafeEqual`), raw-body `webhook`, `/history`, `/:id` | Completed (Test Mode verification pending keys) |
| `BE-902` | P9 Dashboard & Billing | `/api/dashboard/overview`, `/activity`, `/usage` + `/api/billing/history`, `/:id` | Completed (Postman test pending local `npm install`) |
| `BE-1001` | P10 Security & Audit | Security audit, production readiness report (`BACKEND_COMPLETION_REPORT.md`) | Completed (local runtime test pending `npm install`) |

## Stage 3: Frontend-Backend Integration

| ID | Task | Status |
| :--- | :--- | :--- |
| `INT-001` | Align Axios client, `api.js` service modules & `.env` with all Express backend routes | Completed |
| `INT-002` | Map `DashboardPage` & `SettingsPage` to `dashboardAPI` and `userAPI` | Completed (live runtime test pending) |
| `INT-003` | Connect image editors (`BgRemoverPage` wired to `imageAPI.removeBackground`) | In Progress |
| `INT-004` | Map `MyImagesPage` & dashboard to `imageAPI` (`listImages`, `getStats`, `deleteById`, `bulkDelete`) | Completed (live runtime test pending) |
| `INT-005` | Map `BillingPage` & `PaymentPage` to `subscriptionAPI`, `paymentAPI`, and `billingAPI` | Completed (Razorpay Test Mode pending keys) |
| `INT-006` | Static audit & E2E test checklist (`INTEGRATION_PHASE_6_REPORT.md`) | Completed (live runtime E2E pending local env) |

## Stage 4: Testing & Deployment

| ID | Task | Status |
| :--- | :--- | :--- |
| `DEP-001` | Prepare `frontend/vercel.json`, `DEPLOYMENT_GUIDE.md`, `PRODUCTION_ENV_CHECKLIST.md`, `DEPLOYMENT_REPORT.md` | Completed |
| `DEP-002` | Deploy backend to Render & configure env vars | Pending |
| `DEP-003` | Deploy frontend to Vercel & verify cross-origin cookies | Pending |
| `DEP-004` | Configure MongoDB Atlas, Cloudinary & Razorpay webhook URL | Pending |
| `DEP-005` | Production smoke test & final sign-off | Pending |
