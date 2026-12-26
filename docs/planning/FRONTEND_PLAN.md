# PixelCraft AI — Stage 1: Frontend Implementation Plan

**Goal:** Deliver a complete, responsive, mock-data-driven React SPA that matches the Google Stitch designs accurately before starting backend development.

**Stack:** React.js (Vite) · Tailwind CSS · React Router DOM · Redux Toolkit · Axios · Lucide React.

---

## Current Scaffold Status
A Vite + React frontend already exists under `frontend/` with all core Stitch screens scaffolded. During Stage 1 verification, we will audit each phase against the Stitch exports and fill any gaps (e.g., standalone Features/Pricing views, modals, loading/error states, and running `npm install` locally).

## Folder Structure
```text
frontend/src/
├── app/store.js              # Redux Toolkit store
├── components/               # Reusable UI (AppLayout, Logo, Toast, UploadDropzone, BeforeAfterSlider, Modal, ProtectedRoute)
├── features/                 # Redux slices (authSlice, appSlice)
├── pages/                    # All route pages (public, dashboard, 5 editors, management, billing, settings)
├── services/                 # axiosClient.js & api.js (ready for Stage 3)
└── utils/                    # mockData.js & format.js
```

## Phase-by-Phase Breakdown

### Phase 1: Frontend Setup
- **Tasks:** Verify `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, and global CSS (`index.css`). Run `npm install` and verify `npm run dev` / `npm run build`.
- **Acceptance Criteria:** App compiles with zero errors and loads Inter + JetBrains Mono fonts.

### Phase 2: Design System
- **Tasks:** Confirm Stitch color tokens (`#0F1322`, `#171B2A`, `#5B4BFF`, `#4CD7F6`), button variants, cards, modals, inputs, badges, checkerboard transparency background, `tabular-nums`, and responsive breakpoints.
- **Acceptance Criteria:** Consistent dark-mode surfaces and spacing across desktop, tablet, and mobile.

### Phase 3: Public Pages
- **Pages:** Landing Page (`/`), Features section/page (`/features`), Pricing section/page (`/pricing`), Login Page (`/login`), Signup Page (`/signup`).
- **Acceptance Criteria:** All CTAs route cleanly; Login/Signup forms validate input and simulate demo sign-in into `/dashboard`.

### Phase 4: Dashboard
- **Page:** Dashboard Overview (`/dashboard`).
- **Components:** `AppLayout` (256px sidebar + mobile drawer + top header + AI credits badge), KPI stat cards, Quick Tools grid, Recent Creations list.
- **Acceptance Criteria:** Navigation works for every sidebar link; usage progress bars reflect Redux state.

### Phase 5: Image Editing Interfaces
- **Pages:**
  1. Background Remover (`/editor/bg-remove`) — upload, transparent/solid HEX picker, before/after slider, download.
  2. Image Resizer (`/editor/resize`) — width/height, aspect lock, crop modes, 6 social presets.
  3. Image Compressor (`/editor/compress`) — auto/manual quality slider, size savings comparison.
  4. Image Filters (`/editor/filters`) — grayscale/sepia/vintage + brightness/contrast/saturation/blur sliders.
  5. Format Converter (`/editor/convert`) — JPG, JPEG, PNG, WEBP, AVIF selector & download.
- **Acceptance Criteria:** Drag-and-drop upload, format/size validation error messages, working live previews, and toast feedback on every action.

### Phase 6: Image Management
- **Page:** My Images (`/my-images`).
- **Features:** Search by filename, filter chips by operation, preview card, download button, delete action updating Redux state, empty state UI.

### Phase 7: Subscription UI
- **Pages:** Subscription & Billing (`/billing`), Payment Checkout (`/payment`).
- **Features:** Free/Pro/Premium cards, current plan badge, usage limits, mock Razorpay UPI/Card checkout flow, billing history table.

### Phase 8: Settings
- **Page:** Settings (`/settings`).
- **Features:** Editable profile name, read-only email, avatar display, theme toggle, account logout.

**Stage 1 Sign-off:** Zero broken links, responsive on 375px–1440px, all interactions functional with mock data.
