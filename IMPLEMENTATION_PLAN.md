# PixelCraft AI — Master Implementation Plan (Frontend-First Strategy)

| Field | Value |
| :--- | :--- |
| **Product** | PixelCraft AI — AI Image Editor SaaS |
| **Execution Order** | **Stage 1: Complete Frontend → Stage 2: Complete Backend → Stage 3: Integration → Stage 4: Testing & Deployment** |
| **Source References** | `PIXELCRAFT_AI_PRD.md`, `stitch_pixelcraft_ai_image_editor/`, `ARCHITECTURE.md` |
| **Status** | Awaiting User Approval (Do Not Start Coding Yet) |

---

## Stage Overview

```mermaid
flowchart LR
    S1["Stage 1\nComplete Frontend\n(Phases 1–8, Mock Data)"]
    S2["Stage 2\nComplete Backend\n(Phases 1–10, Modular Monolith)"]
    S3["Stage 3\nFrontend-Backend\nIntegration"]
    S4["Stage 4\nTesting &\nDeployment"]
    S1 --> S2 --> S3 --> S4
```

**Gate Rule:** Each stage must be **100% completed and verified** before the next stage begins.

---

## Stage 1: Complete Frontend (Mock Data Only)
Full breakdown in [FRONTEND_PLAN.md](./FRONTEND_PLAN.md).

- **Phase 1: Frontend Setup** — Project setup, Tailwind config, folder structure, routing, global styles.
- **Phase 2: Design System** — Colors, typography, reusable buttons, cards, modals, inputs, navigation, responsive layouts.
- **Phase 3: Public Pages** — Landing, Features, Pricing, Login, Signup.
- **Phase 4: Dashboard** — Layout, sidebar, navbar, overview, usage stats, recent activities.
- **Phase 5: Image Editing Interfaces** — Background Remover, Image Resizer, Image Compressor, Image Filters, Format Converter.
- **Phase 6: Image Management** — My Images, history, preview, download, delete.
- **Phase 7: Subscription UI** — Pricing plans, current subscription, usage limits, payment interface, billing history.
- **Phase 8: Settings** — Profile settings, account settings, preferences.

**Stage 1 Exit Criteria:** Every screen matches the Google Stitch design, all navigation links work, all UI interactions work with local mock data, and the app runs cleanly on desktop, tablet, and mobile.

---

## Stage 2: Complete Backend (Modular Monolith)
Full breakdown in [BACKEND_PLAN.md](./BACKEND_PLAN.md).

- **Phase 1:** Express server and MongoDB Atlas setup.
- **Phase 2:** Google OAuth 2.0 and JWT HTTP-only cookie authentication.
- **Phase 3:** User profile and authorization middleware.
- **Phase 4:** Cloudinary image upload and storage.
- **Phase 5:** AI background removal using Remove.bg API.
- **Phase 6:** Image resizing, compression, filters, and format conversion using Cloudinary.
- **Phase 7:** Image history and management (CRUD + owner checks).
- **Phase 8:** Subscription plans and atomic monthly usage tracking.
- **Phase 9:** Razorpay payments, HMAC-SHA256 verification, and webhooks.
- **Phase 10:** Backend validation, security hardening, and automated tests.

**Stage 2 Exit Criteria:** All endpoints in `API_DOCUMENTATION.md` pass integration tests (Postman/Supertest) independently of the frontend.

---

## Stage 3: Frontend-Backend Integration
Full breakdown in [INTEGRATION_PLAN.md](./INTEGRATION_PLAN.md).

- Connect authentication APIs (Google OAuth + JWT cookie + session persistence).
- Replace all local mock data in Redux Toolkit with live API responses.
- Connect image upload and all 5 processing APIs.
- Connect image history, download, and deletion.
- Connect subscription plans, usage meters, and Razorpay Checkout SDK.
- Verify protected routes, error handling, loading states, and user-specific data isolation.

---

## Stage 4: Testing & Deployment

- End-to-end feature testing (auth, all 5 editors, history, payments, plan limits).
- Cross-browser & responsive layout QA.
- Deploy frontend to **Vercel** (SPA rewrite rules + production env vars).
- Deploy backend to **Render** (health check `/api/v1/health` + production env vars).
- Configure **MongoDB Atlas**, **Cloudinary**, **Remove.bg**, and **Razorpay** live/test webhook URLs.

---

## Key Technical Dependencies & Challenges
1. **Cross-Origin Cookies (Vercel ↔ Render):** Production cookies require `HttpOnly`, `Secure`, and `SameSite=None`, plus `CORS({ origin: CLIENT_URL, credentials: true })`.
2. **Third-Party API Quotas:** Remove.bg and Cloudinary are metered. Server-side quota enforcement must never deduct credits on failed external calls.
3. **Razorpay Webhook Verification:** Requires raw request body parsing on `/api/v1/payments/webhook` before `express.json()`.
4. **Local Network Dependency:** `npm install` must be run in an environment with npm registry access.
