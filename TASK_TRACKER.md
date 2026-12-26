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
| `FE-601` | P6 Management | `MyImagesPage` search, filter chips, download, delete | Completed |
| `FE-701` | P7 Subscription UI | `BillingPage`, `PaymentPage`, usage meters, history table | Completed |
| `FE-801` | P8 Settings | `SettingsPage` profile edit & theme toggle | Completed |
| `FE-802` | P8 Verification | Full Stage 1 responsive & interaction QA before Stage 2 | Pending |

## Stage 2: Backend Development (Modular Monolith)

| ID | Phase | Task | Status |
| :--- | :--- | :--- | :--- |
| `BE-101` | P1 Setup | Initialize Express server, health route, env config, MongoDB Atlas | Pending |
| `BE-201` | P2 Auth | `User` model, Google OAuth verification, HTTP-only JWT cookie | Pending |
| `BE-301` | P3 Profile & Authz | `authMiddleware`, `roleMiddleware`, profile & usage endpoints | Pending |
| `BE-401` | P4 Cloudinary | Cloudinary SDK, Multer validation, `Image` model | Pending |
| `BE-501` | P5 Remove.bg | `/images/bg-remove` + HEX color + safe credit handling | Pending |
| `BE-601` | P6 Edits | `/images/resize`, `/compress`, `/filter`, `/convert` | Pending |
| `BE-701` | P7 Management | Paginated `GET /images`, owner-scoped `DELETE /images/:id` | Pending |
| `BE-801` | P8 Subscriptions | `Plan`, `Subscription`, `Usage` models, seed script, `quotaMiddleware` | Pending |
| `BE-901` | P9 Razorpay | `create-order`, HMAC `verify`, raw-body `webhook` | Pending |
| `BE-1001` | P10 Security & Tests | Zod/Joi validation, Helmet, CORS, rate limit, Jest/Supertest | Pending |

## Stage 3: Frontend-Backend Integration

| ID | Task | Status |
| :--- | :--- | :--- |
| `INT-001` | Connect Google OAuth, `/auth/me`, logout & `ProtectedRoute` | Pending |
| `INT-002` | Replace dashboard mock KPIs & recent images with live API | Pending |
| `INT-003` | Connect all 5 image editor `FormData` APIs & quota modal | Pending |
| `INT-004` | Connect `MyImagesPage` history, download & delete | Pending |
| `INT-005` | Connect `BillingPage`, `PaymentPage` & Razorpay Checkout SDK | Pending |
| `INT-006` | End-to-end error handling & protected-route verification | Pending |

## Stage 4: Testing & Deployment

| ID | Task | Status |
| :--- | :--- | :--- |
| `DEP-001` | Full feature, auth, payment & quota limit testing | Pending |
| `DEP-002` | Deploy backend to Render & configure env vars | Pending |
| `DEP-003` | Deploy frontend to Vercel & verify cross-origin cookies | Pending |
| `DEP-004` | Configure MongoDB Atlas, Cloudinary & Razorpay webhook URL | Pending |
| `DEP-005` | Production smoke test & final sign-off | Pending |
