# Product Requirements Document (PRD) — PixelCraft AI

| Field | Value |
| :--- | :--- |
| **Product Name** | PixelCraft AI |
| **Document Version** | 1.0.0 |
| **Status** | Approved for Development |
| **Product Type** | Full-Stack AI-Powered Image Editor SaaS Platform |
| **Architecture Style** | Modular Monolithic Backend + SPA Frontend |
| **Target Deployment** | Vercel (Frontend) & Render (Backend) |
| **Primary Audience** | Product, Engineering, QA, UI/UX, DevOps |

---

## Table of Contents

1. [Project Introduction](#1-project-introduction)
2. [Executive Summary](#2-executive-summary)
3. [Problem Statement](#3-problem-statement)
4. [Product Vision and Objectives](#4-product-vision-and-objectives)
5. [Target Audience and User Personas](#5-target-audience-and-user-personas)
6. [Product Scope](#6-product-scope)
7. [Functional Requirements](#7-functional-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Detailed Feature Specifications](#9-detailed-feature-specifications)
10. [User Stories and Acceptance Criteria](#10-user-stories-and-acceptance-criteria)
11. [Complete User Workflows](#11-complete-user-workflows)
12. [Technology Stack and Justification](#12-technology-stack-and-justification)
13. [System Architecture](#13-system-architecture)
14. [Frontend Architecture](#14-frontend-architecture)
15. [Backend Architecture](#15-backend-architecture)
16. [Database Schema](#16-database-schema)
17. [API Documentation](#17-api-documentation)
18. [Authentication and Authorization Flow](#18-authentication-and-authorization-flow)
19. [Cloudinary Integration Workflow](#19-cloudinary-integration-workflow)
20. [Remove.bg API Integration Workflow](#20-removebg-api-integration-workflow)
21. [Razorpay Payment and Subscription Workflow](#21-razorpay-payment-and-subscription-workflow)
22. [Subscription Plans and Usage Management](#22-subscription-plans-and-usage-management)
23. [Security Requirements](#23-security-requirements)
24. [Error Handling and Edge Cases](#24-error-handling-and-edge-cases)
25. [UI/UX Design Requirements](#25-uiux-design-requirements)
26. [Complete Application Pages and Navigation Structure](#26-complete-application-pages-and-navigation-structure)
27. [Admin Panel Requirements](#27-admin-panel-requirements)
28. [Performance and Scalability](#28-performance-and-scalability)
29. [Testing Strategy](#29-testing-strategy)
30. [Deployment Architecture](#30-deployment-architecture)
31. [Environment Variables](#31-environment-variables)
32. [Development Roadmap with Milestones](#32-development-roadmap-with-milestones)
33. [Future Enhancements](#33-future-enhancements)
34. [Project Success Metrics](#34-project-success-metrics)

---

## 1. Project Introduction

**PixelCraft AI** is a web-based, AI-powered image editing and optimization Software-as-a-Service (SaaS) platform. It enables individuals, creators, marketers, developers, and e-commerce teams to upload, edit, enhance, resize, compress, filter, convert, and manage images from a single unified browser interface.

By combining **Remove.bg API** for one-click AI background removal with **Cloudinary** for cloud-native image storage and on-the-fly transformations, PixelCraft AI eliminates the need for heavy desktop software such as Adobe Photoshop for everyday image workflows. The platform is monetized through tiered monthly subscriptions (**Free**, **Pro**, **Premium**) powered by **Razorpay** with strict, server-enforced usage limits.

This PRD serves as the single source of truth for designing, building, testing, and deploying the PixelCraft AI MVP.

---

## 2. Executive Summary

Modern digital content requires rapid turnaround across multiple image formats, dimensions, and visual styles. Most users currently juggle fragmented single-purpose tools (one site for background removal, another for compression, a third for format conversion, and a fourth for resizing) that are often cluttered with ads, impose aggressive quality loss, or lack centralized asset history.

PixelCraft AI consolidates these core capabilities into a fast, secure, subscription-based workspace:

- **Frictionless Onboarding:** Google OAuth 2.0 sign-in backed by JWT stored in HTTP-only cookies.
- **Core Editing Suite:** AI background removal (with custom solid background color replacement), resizing with social media presets, lossy/lossless compression, visual filters, and format conversion (JPG, JPEG, PNG, WEBP, AVIF).
- **Centralized Asset Management:** Persistent history of original and processed images stored in Cloudinary with instant download and deletion.
- **Sustainable SaaS Economics:** Predictable Free, Pro, and Premium tiers with automated Razorpay checkout, HMAC signature verification, usage tracking, and subscription lifecycle management.
- **Pragmatic Architecture:** A **modular monolithic backend** (Node.js/Express.js) paired with a React.js + Redux Toolkit SPA, minimizing operational complexity while remaining easy to scale vertically and horizontally.

---

## 3. Problem Statement

Content creators, small business owners, and developers face four persistent pain points in daily image workflows:

1. **Tool Fragmentation:** Users jump between 4–6 separate websites to remove backgrounds, resize for social media, compress for web performance, apply filters, and convert formats.
2. **Inconsistent Quality & Privacy Concerns:** Free online utilities frequently degrade output resolution, inject watermarks, display intrusive ads, or fail to clearly explain data retention.
3. **Lack of Asset History:** Single-use converters do not retain editing history, forcing users to re-upload and re-process original files whenever they need a different output variant.
4. **High Cost / Steep Learning Curve of Desktop Suites:** Professional tools like Photoshop or Lightroom require expensive licenses and substantial training for routine tasks like e-commerce background cleanup or web optimization.

---

## 4. Product Vision and Objectives

### 4.1 Vision
To become the fastest, cleanest, and most reliable browser-based AI image toolkit for everyday digital creators and businesses.

### 4.2 Business Objectives
- Launch a production-ready MVP with core image editing, history management, and Razorpay billing.
- Achieve sustainable unit economics by gating high-cost API operations (Remove.bg credits) behind monthly tier quotas.
- Convert active Free-tier users into paying Pro and Premium subscribers through clear value and transparent usage indicators.

### 4.3 Technical Objectives
- Deliver a modular monolith architecture with clear separation of concerns (routes, controllers, services, middlewares, models).
- Ensure zero client-side exposure of API secrets (Cloudinary, Remove.bg, Razorpay, JWT).
- Enforce atomic, server-side usage quota checks to prevent abuse and race conditions.
- Maintain responsive UI performance with before/after visual comparisons and predictable error states.

---

## 5. Target Audience and User Personas

### 5.1 Primary Personas

| Persona | Profile | Primary Goals | Key Features Used |
| :--- | :--- | :--- | :--- |
| **E-Commerce Seller (Aarav)** | Online store owner selling 50–300 SKUs on Amazon, Shopify, or Instagram. | Clean product photos with transparent or solid white backgrounds; fast page load. | AI Background Removal, Custom Background Color, Compression, Bulk-ready History. |
| **Social Media Marketer (Priya)** | Manages content calendars across Instagram, YouTube, LinkedIn, and X. | Quickly adapt one hero image into platform-specific dimensions and consistent visual aesthetics. | Image Resizer (Social Presets), Filters, Before/After Preview. |
| **Web Developer (Rohan)** | Frontend/full-stack engineer optimizing website Core Web Vitals. | Convert PNG/JPG assets to WEBP/AVIF and shrink file sizes without visible artifacts. | Format Conversion, Compression, File Size Comparison. |
| **Freelance Designer / Student (Meera)** | Needs occasional quick edits without paying for heavy desktop suites. | Free, ad-free, reliable image utilities with cloud history. | Free Tier, Background Removal, Filters, Resize. |

---

## 6. Product Scope

### 6.1 In-Scope (MVP)
- Google OAuth 2.0 authentication with JWT in HTTP-only cookies and user profile management.
- AI Background Removal via Remove.bg API with transparent PNG output and custom solid color replacement.
- Image Resizer via Cloudinary (custom dimensions, aspect ratio lock, social media presets, crop/resize modes).
- Image Compression via Cloudinary (auto-optimization, quality slider, side-by-side preview, file size savings).
- Image Filters via Cloudinary (grayscale, vintage, sepia, brightness, contrast, saturation, blur, sharpen, before/after preview).
- Image Format Conversion via Cloudinary (JPG, JPEG, PNG, WEBP, AVIF).
- Image Management Dashboard (upload, history list, original vs. processed records, download, delete).
- Subscription & Billing via Razorpay (Free, Pro, Premium plans, usage quotas, checkout, signature verification, activation/expiry, payment history, upgrade/downgrade).
- Basic Admin Panel APIs/UI for user overview, subscription monitoring, and usage analytics.

### 6.2 Out-of-Scope (MVP)
- Multi-layer canvas editing (layers, masks, brush tools, text overlays).
- Batch/bulk processing of multiple images in one click.
- Video editing or GIF processing.
- Team workspaces, role-based collaboration, or public developer API keys.
- Native mobile applications (iOS/Android).

---

## 7. Functional Requirements

| ID | Category | Requirement | Priority | Release |
| :--- | :--- | :--- | :--- | :--- |
| **FR-001** | Auth | System shall allow users to sign up and log in using Google OAuth 2.0. | Must Have | MVP |
| **FR-002** | Auth | System shall issue signed JWTs stored exclusively in `HttpOnly`, `Secure`, `SameSite` cookies. | Must Have | MVP |
| **FR-003** | Auth | System shall protect all editing, history, profile, and payment endpoints with authentication middleware. | Must Have | MVP |
| **FR-004** | Auth | System shall allow authenticated users to view and update editable profile fields (e.g., display name) and log out. | Must Have | MVP |
| **FR-005** | Upload | System shall accept JPG, JPEG, PNG, WEBP, and AVIF image uploads within plan-defined max file size limits. | Must Have | MVP |
| **FR-006** | Upload | System shall validate file MIME type, extension, and size on both frontend and backend before upload. | Must Have | MVP |
| **FR-007** | AI BG Removal | System shall integrate with Remove.bg API to remove image backgrounds and return a transparent PNG. | Must Have | MVP |
| **FR-008** | AI BG Removal | System shall allow users to replace a removed background with a custom solid HEX color. | Must Have | MVP |
| **FR-009** | AI BG Removal | System shall deduct one AI background removal credit atomically upon successful processing. | Must Have | MVP |
| **FR-010** | Resize | System shall allow users to resize images using custom width and height values via Cloudinary. | Must Have | MVP |
| **FR-011** | Resize | System shall provide an aspect-ratio lock toggle to prevent distortion during resizing. | Must Have | MVP |
| **FR-012** | Resize | System shall offer predefined social media dimension presets (Instagram Post/Story, YouTube Thumbnail, LinkedIn Banner, X Header, Facebook Cover). | Must Have | MVP |
| **FR-013** | Resize | System shall support crop and resize modes (`fill`, `fit`, `scale`, `crop`, `thumb`). | Must Have | MVP |
| **FR-014** | Compress | System shall support automatic Cloudinary optimization (`q_auto`) and manual quality adjustment (1–100). | Must Have | MVP |
| **FR-015** | Compress | System shall display original vs. compressed preview alongside exact byte size, percentage saved, and format. | Must Have | MVP |
| **FR-016** | Filters | System shall apply preset filters (`grayscale`, `vintage`, `sepia`) via Cloudinary. | Must Have | MVP |
| **FR-017** | Filters | System shall apply adjustable effects: brightness, contrast, saturation, blur, and sharpen. | Must Have | MVP |
| **FR-018** | Filters | System shall provide an interactive before/after comparison slider for processed images. | Must Have | MVP |
| **FR-019** | Convert | System shall convert uploaded images to JPG, JPEG, PNG, WEBP, or AVIF using Cloudinary. | Must Have | MVP |
| **FR-020** | Convert | System shall allow users to download the converted image directly with an appropriate filename and extension. | Must Have | MVP |
| **FR-021** | Management | System shall persist both original and processed image records in MongoDB linked to the owning user. | Must Have | MVP |
| **FR-022** | Management | System shall display paginated user image history with filters by operation type and search/sort options. | Must Have | MVP |
| **FR-023** | Management | System shall allow users to download any historical original or processed image. | Must Have | MVP |
| **FR-024** | Management | System shall allow users to delete image records, removing associated assets from both MongoDB and Cloudinary. | Must Have | MVP |
| **FR-025** | Billing | System shall support three subscription plans: Free, Pro, and Premium with configurable monthly quotas. | Must Have | MVP |
| **FR-026** | Billing | System shall enforce monthly usage limits server-side before invoking Cloudinary processing or Remove.bg API. | Must Have | MVP |
| **FR-027** | Billing | System shall create Razorpay orders on the backend and launch Razorpay Checkout on the frontend. | Must Have | MVP |
| **FR-028** | Billing | System shall verify Razorpay payments using HMAC-SHA256 signature verification on the backend before activating a subscription. | Must Have | MVP |
| **FR-029** | Billing | System shall track subscription status (`active`, `expired`, `cancelled`), start date, and expiration date. | Must Have | MVP |
| **FR-030** | Billing | System shall allow users to view their payment history and upgrade/downgrade plans. | Must Have | MVP |
| **FR-031** | Admin | System shall allow admin users to view platform metrics, user list, subscription distribution, and revenue summary. | Should Have | MVP |

---

## 8. Non-Functional Requirements

| ID | Category | Requirement | Target / Metric |
| :--- | :--- | :--- | :--- |
| **NFR-001** | Performance | Standard API responses (excluding external image processing calls) shall respond quickly. | P95 latency < 300 ms |
| **NFR-002** | Performance | Initial SPA load time on broadband connections using Vite/React build optimization. | First Contentful Paint (FCP) < 1.8 s |
| **NFR-003** | Security | All API secrets (Remove.bg, Cloudinary, Razorpay, JWT) shall remain strictly server-side. | 0 secrets in client bundle |
| **NFR-004** | Security | Passwords are not stored (Google OAuth 2.0 only); session cookies must use `HttpOnly`, `Secure`, `SameSite=None` (cross-origin prod) or `Lax`. | OWASP compliance |
| **NFR-005** | Security | API endpoints shall apply rate limiting, CORS allowlisting, Helmet security headers, and input validation. | Zero critical vulnerabilities |
| **NFR-006** | Reliability | Failed third-party API calls (Remove.bg / Cloudinary) must NOT deduct user credits. | 100% rollback/no-charge on failure |
| **NFR-007** | Availability | Target service uptime across Vercel frontend and Render backend. | ≥ 99.5% monthly uptime |
| **NFR-008** | Scalability | Backend shall remain stateless (JWT cookie auth, external MongoDB/Cloudinary) to allow horizontal instance scaling. | Stateless request handling |
| **NFR-009** | Usability | UI shall be fully responsive across desktop (≥1280px), tablet (768–1279px), and mobile (375–767px). | Responsive breakpoints |
| **NFR-010** | Maintainability | Codebase shall follow modular folder structure, ESLint/Prettier formatting, and centralized error handling. | Consistent architecture |
| **NFR-011** | Observability | Structured server logging for auth events, processing errors, and payment verification failures. | Request ID + timestamp logs |

---

## 9. Detailed Feature Specifications

### 9.1 Authentication & User Profile
- **Provider:** Google OAuth 2.0 (Authorization Code flow or verified Google ID token exchange).
- **Session:** Signed JWT (`accessToken`, expiry e.g., 7 days) stored in an HTTP-only cookie.
- **Auto-Provisioning:** On first login, create a `User` document with `role: "user"`, default `plan: "free"`, and initialize a `Subscription` / `Usage` record for the current billing cycle.
- **Profile Management:** Display avatar (from Google), full name (editable), email (read-only), current plan badge, renewal/expiry date, and remaining quota progress bars.

### 9.2 AI Background Removal (Remove.bg API)
- **Inputs:** Uploaded image file (validated format & max size) OR an existing Cloudinary image URL from user history.
- **Optional Parameter:** `bgColor` (valid 6-digit HEX string, e.g., `#FFFFFF` for pure white product background). If omitted, output is transparent PNG.
- **Processing Steps:**
  1. Check user auth and monthly `bgRemoval` quota.
  2. Upload original image to Cloudinary (if not already uploaded).
  3. Send image to Remove.bg `/v1.0/removebg` endpoint from the backend.
  4. Upload resulting PNG buffer to Cloudinary under `pixelcraft/{userId}/processed/`.
  5. Save `Image` record with `operation: "bg-removal"`, original URL, processed URL, and metadata.
  6. Atomically increment user's `bgRemovalUsed` count by `1`.
- **Outputs:** Transparent PNG or solid-color-backed PNG, downloadable immediately.

### 9.3 Image Resizer (Cloudinary)
- **Controls:**
  - Width (`px`) and Height (`px`) numeric inputs (min `10`, max `8000`).
  - Aspect Ratio Lock toggle (`true` by default).
  - Crop mode selector: `fill`, `fit`, `scale`, `crop`, `thumb`.
  - Predefined Social Media Presets:
    - Instagram Post (Square): `1080 × 1080`
    - Instagram Story / Reel: `1080 × 1920`
    - YouTube Thumbnail: `1280 × 720`
    - LinkedIn Banner: `1584 × 396`
    - X (Twitter) Header: `1500 × 500`
    - Facebook Cover: `820 × 312`
- **Processing:** Generate transformed asset via Cloudinary SDK transformation parameters, store metadata in MongoDB, and increment `generalEditsUsed`.

### 9.4 Image Compression (Cloudinary)
- **Modes:**
  - **Auto Optimize:** Applies `quality: "auto"` and optional smart encoding.
  - **Manual Quality:** Slider from `10` to `100` (default `80`).
- **Comparison View:** Shows original size (KB/MB), compressed size (KB/MB), exact bytes saved, and percentage reduction (`((orig - comp) / orig) * 100`).

### 9.5 Image Filters (Cloudinary)
- **One-Click Presets:** `none`, `grayscale`, `sepia`, `vintage` (warm tint + slight vignette/contrast).
- **Fine-Tune Sliders:**
  - Brightness: `-100` to `+100`
  - Contrast: `-100` to `+100`
  - Saturation: `-100` to `+100`
  - Blur: `0` to `2000`
  - Sharpen: `0` to `2000`
- **Preview:** Interactive before/after drag slider on the editor canvas.

### 9.6 Image Format Conversion (Cloudinary)
- **Supported Target Formats:** `jpg`, `jpeg`, `png`, `webp`, `avif`.
- **Behavior:** Uses Cloudinary `fetch_format` / `format` transformation to generate a downloadable file in the chosen format with proper `Content-Type` and filename extension.

### 9.7 Image Management
- **Library View:** Grid/table toggle showing thumbnail, original filename, operation badge (`BG Removal`, `Resize`, `Compress`, `Filter`, `Convert`), dimensions, file size, and created date.
- **Actions:** Preview (original vs. processed), Download original, Download processed, Re-edit in another tool, Delete (removes from MongoDB and Cloudinary).

### 9.8 Subscription & Payments (Razorpay)
- **Plans:** Free, Pro, Premium (detailed in Section 22).
- **Lifecycle:** Order creation → Razorpay Checkout → Server HMAC-SHA256 verification → Plan activation for 30 days → Automatic expiry downgrade to Free when `endDate < now`.
- **Upgrade/Downgrade:**
  - Upgrading activates the new plan immediately upon verified payment and resets/extends limits for the new 30-day cycle.
  - Downgrading schedules the change at the end of the current paid period (or switches immediately to Free if explicitly confirmed).

---

## 10. User Stories and Acceptance Criteria

### US-001: Google Login
> **As a** new user, **I want to** sign in with my Google account, **so that** I can start editing images immediately without creating another password.
- **Given** an unauthenticated user clicks "Continue with Google",
- **When** Google OAuth completes successfully,
- **Then** the backend creates or retrieves the user in MongoDB, sets an `HttpOnly` JWT cookie, and redirects/loads the user into the Dashboard.

### US-002: AI Background Removal
> **As an** e-commerce seller, **I want to** remove the background from a product photo and optionally set a white background, **so that** my listings look clean and professional.
- **Given** an authenticated user has remaining `bgRemoval` quota,
- **When** they upload a PNG/JPG and optionally select `#FFFFFF`,
- **Then** the backend processes the image via Remove.bg, saves both original and processed URLs to Cloudinary and MongoDB, decrements quota by 1, and displays a downloadable result.
- **If** the Remove.bg API fails, **then** no credit is deducted and a clear error message is shown.

### US-003: Image Compression with Savings Metrics
> **As a** web developer, **I want to** compress an image and compare the original and compressed file sizes, **so that** I can optimize my site without guessing quality loss.
- **Given** an uploaded image,
- **When** the user selects Auto Optimize or sets Quality = `75`,
- **Then** the app shows the compressed preview, original size, new size, and exact percentage saved.

### US-004: Format Conversion
> **As a** developer, **I want to** convert a PNG image to AVIF or WEBP, **so that** my website loads faster.
- **Given** an uploaded image,
- **When** the user selects `webp` and clicks Convert,
- **Then** a WEBP version is generated via Cloudinary and available for one-click download with a `.webp` extension.

### US-005: Usage Limit Enforcement
> **As a** SaaS operator, **I want** Free-tier users to be blocked from exceeding their monthly quota, **so that** API costs remain controlled.
- **Given** a Free-tier user has exhausted their monthly `bgRemoval` credits,
- **When** they attempt another background removal,
- **Then** the backend returns `403 Forbidden` with code `QUOTA_EXCEEDED` and the frontend displays an upgrade modal.

### US-006: Razorpay Subscription Upgrade
> **As a** Free-tier user, **I want to** upgrade to Pro via Razorpay, **so that** I get higher monthly limits and larger file upload allowances.
- **Given** an authenticated user clicks "Upgrade to Pro",
- **When** they complete payment in Razorpay Checkout and the backend verifies the HMAC signature,
- **Then** the payment is recorded, the user's plan updates to `pro` with a 30-day validity window, and new limits take effect immediately.

---

## 11. Complete User Workflows

### 11.1 First-Time User Onboarding
1. User lands on the marketing home page (`/`) and reviews features and pricing.
2. User clicks **Get Started / Sign in with Google**.
3. Google OAuth authenticates user → Backend issues `HttpOnly` JWT cookie → Free plan provisioned.
4. User arrives at `/dashboard` showing remaining monthly credits and quick-launch tool cards.

### 11.2 Image Editing Workflow (General)
1. User selects a tool (e.g., `/editor/resize`, `/editor/compress`, `/editor/filters`, `/editor/convert`, or `/editor/bg-remove`).
2. User uploads an image via drag-and-drop or picks one from their history.
3. Frontend validates MIME type and file size against the active plan limit.
4. User configures tool parameters and clicks **Process Image**.
5. Backend verifies JWT, checks quota, processes via Remove.bg or Cloudinary, saves record to MongoDB, increments usage, and returns the processed image URL + metadata.
6. User compares Before/After, downloads the result, or deletes it later from `/history`.

### 11.3 Upgrade Plan Workflow
1. User visits `/pricing` or triggers the quota-exceeded modal.
2. User clicks **Upgrade to Pro / Premium**.
3. Frontend calls `POST /api/payments/create-order`.
4. Backend creates a Razorpay order and returns `orderId`, `amount`, `currency`, and public `keyId`.
5. Razorpay Checkout modal opens; user completes payment.
6. Frontend sends `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` to `POST /api/payments/verify`.
7. Backend validates HMAC-SHA256 signature, saves `Payment`, updates `Subscription` & `User`, and returns updated plan state.

---

## 12. Technology Stack and Justification

| Layer | Technology | Responsibility | Justification |
| :--- | :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | Build interactive SPA UI, editor controls, previews, and dashboard. | Component reusability, fast HMR, rich ecosystem, seamless Vercel deployment. |
| **Styling** | Tailwind CSS | Responsive utility-first styling, design tokens, dark/light consistency. | Rapid UI iteration, small production CSS bundle, consistent spacing/typography. |
| **State Management** | Redux Toolkit | Manage global auth state, active plan/quota, editor state, and image history cache. | Predictable state flow, built-in DevTools, clean async thunks. |
| **HTTP Client** | Axios | Communicate with backend REST APIs with `withCredentials: true`. | Interceptors for centralized 401/error handling and cookie support. |
| **Backend** | Node.js + Express.js | Modular monolithic REST API handling auth, validation, quotas, and integrations. | High I/O efficiency for API orchestration, shared JS/JSON ecosystem, simple Render deployment. |
| **Database** | MongoDB (Atlas + Mongoose) | Persist users, image metadata, subscriptions, usage records, and payment logs. | Flexible schema for varied image transformation metadata, easy indexing, managed Atlas tier. |
| **Authentication** | Google OAuth 2.0 + JWT | Verify user identity via Google; maintain stateless sessions via HTTP-only JWT cookies. | Eliminates password storage risk and speeds up user onboarding. |
| **Storage & Processing** | Cloudinary | Cloud image hosting, resizing, cropping, compression, filters, and format conversion. | Offloads heavy CPU-bound image processing from Node.js; provides global CDN delivery. |
| **AI BG Removal** | Remove.bg API | Accurate AI-powered subject segmentation and background removal. | Industry-leading accuracy without needing GPU infrastructure. |
| **Payments** | Razorpay | Order creation, checkout UI, and payment verification for INR SaaS plans. | Developer-friendly APIs, strong Indian payment method support (UPI, cards, netbanking). |
| **Deployment** | Vercel + Render | Host static React SPA on Vercel; host Node.js/Express API on Render. | Zero-config CI/CD from Git, automatic HTTPS, cost-effective MVP scaling. |

---

## 13. System Architecture

PixelCraft AI uses a **modular monolithic backend** to avoid unnecessary microservice overhead while keeping business domains cleanly isolated.

```mermaid
flowchart LR
    User["User Browser (Desktop / Mobile)"]
    Frontend["React.js SPA (Vercel)\nTailwind CSS + Redux Toolkit + Axios"]
    Backend["Node.js + Express.js API (Render)\nModular Monolith"]
    DB[("MongoDB Atlas\nUsers, Images, Subscriptions, Usage, Payments")]
    Google["Google OAuth 2.0"]
    Cloud["Cloudinary\nStorage, CDN & Image Processing"]
    RemoveBG["Remove.bg API\nAI Background Removal"]
    Razorpay["Razorpay\nPayment Gateway"]

    User -->|HTTPS| Frontend
    Frontend -->|REST API + HttpOnly Cookie| Backend
    Backend -->|Mongoose ODM| DB
    Backend -->|Verify ID Token / OAuth| Google
    Backend -->|Upload, Transform, Delete| Cloud
    Backend -->|POST /v1.0/removebg| RemoveBG
    Backend -->|Create Order & Verify Signature| Razorpay
    Frontend -->|Checkout SDK| Razorpay
    Cloud -->|CDN Image Delivery| User
```

### Frontend and Backend Communication

```mermaid
sequenceDiagram
    participant UI as React Component
    participant Redux as Redux Toolkit Store
    participant Axios as Axios Client (withCredentials)
    participant API as Express Router / Middleware
    participant Ctrl as Controller & Service
    participant DB as MongoDB / External API

    UI->>Redux: Dispatch async action (thunk)
    Redux->>Axios: HTTP Request + HttpOnly Cookie
    Axios->>API: /api/v1/...
    API->>API: Auth, Rate Limit, Quota & Validation
    API->>Ctrl: Forward validated request
    Ctrl->>DB: Query / Persist / External API call
    DB-->>Ctrl: Result or Error
    Ctrl-->>API: Standardized JSON response
    API-->>Axios: HTTP Status + JSON payload
    Axios-->>Redux: Update slice state or capture error
    Redux-->>UI: Re-render UI (preview, toast, quota bar)
```

---

## 14. Frontend Architecture

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   └── store.js                  # Redux Toolkit store configuration
│   ├── api/
│   │   └── axiosClient.js            # Configured Axios instance (baseURL, withCredentials, interceptors)
│   ├── components/
│   │   ├── common/                   # Button, Modal, Loader, Toast, EmptyState, QuotaBadge
│   │   ├── layout/                   # Navbar, Sidebar, Footer, ProtectedRoute, AdminRoute
│   │   ├── editor/                   # UploadDropzone, BeforeAfterSlider, PresetPicker, ColorPicker
│   │   └── billing/                  # PlanCard, RazorpayButton, UpgradeModal
│   ├── features/
│   │   ├── auth/                     # authSlice.js, authAPI.js
│   │   ├── images/                   # imageSlice.js, imageAPI.js
│   │   ├── subscription/             # subscriptionSlice.js, subscriptionAPI.js
│   │   └── admin/                    # adminSlice.js, adminAPI.js
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── BgRemoverPage.jsx
│   │   ├── ResizerPage.jsx
│   │   ├── CompressorPage.jsx
│   │   ├── FiltersPage.jsx
│   │   ├── ConverterPage.jsx
│   │   ├── HistoryPage.jsx
│   │   ├── PricingPage.jsx
│   │   ├── BillingHistoryPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── AdminDashboardPage.jsx
│   ├── utils/                        # formatBytes.js, validators.js, constants.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── package.json
```

---

## 15. Backend Architecture

The backend follows a layered modular monolith pattern: **Routes → Middlewares → Controllers → Services → Models**.

```text
backend/
├── src/
│   ├── config/
│   │   ├── env.js                    # Validated environment variables
│   │   ├── db.js                     # MongoDB connection setup
│   │   ├── cloudinary.js             # Cloudinary SDK config
│   │   └── razorpay.js               # Razorpay SDK instance
│   ├── models/
│   │   ├── User.js
│   │   ├── Image.js
│   │   ├── Plan.js
│   │   ├── Subscription.js
│   │   ├── Usage.js
│   │   └── Payment.js
│   ├── middlewares/
│   │   ├── authMiddleware.js         # Verify JWT from HTTP-only cookie
│   │   ├── roleMiddleware.js         # Restrict admin endpoints
│   │   ├── uploadMiddleware.js       # Multer memory storage + MIME/size check
│   │   ├── quotaMiddleware.js        # Enforce monthly plan limits
│   │   ├── rateLimitMiddleware.js    # Express rate limiter
│   │   ├── validateMiddleware.js     # Request schema validation (Zod/Joi)
│   │   └── errorMiddleware.js        # Centralized error formatter
│   ├── modules/
│   │   ├── auth/                     # auth.routes.js, auth.controller.js, auth.service.js
│   │   ├── users/                    # users.routes.js, users.controller.js
│   │   ├── images/                   # images.routes.js, images.controller.js, images.service.js
│   │   ├── subscriptions/            # subscription.routes.js, subscription.service.js
│   │   ├── payments/                 # payment.routes.js, payment.controller.js, payment.service.js
│   │   └── admin/                    # admin.routes.js, admin.controller.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── asyncHandler.js
│   │   └── jwt.js
│   ├── app.js                        # Express app configuration
│   └── server.js                     # Entry point & graceful shutdown
└── package.json
```

---

## 16. Database Schema

### 16.1 Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ IMAGES : owns
    USERS ||--|| SUBSCRIPTIONS : has_active
    USERS ||--o{ USAGES : tracks_monthly
    USERS ||--o{ PAYMENTS : makes
    PLANS ||--o{ SUBSCRIPTIONS : defines
    PLANS ||--o{ PAYMENTS : billed_for

    USERS {
        ObjectId _id PK
        string googleId UK
        string name
        string email UK
        string avatar
        string role
        string activePlan
        boolean isActive
        date createdAt
        date updatedAt
    }

    PLANS {
        ObjectId _id PK
        string code UK
        string name
        number priceINR
        number billingCycleDays
        number bgRemovalLimit
        number generalEditLimit
        number maxFileSizeMB
        number storageLimitMB
        boolean isActive
    }

    SUBSCRIPTIONS {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId planId FK
        string planCode
        string status
        date startDate
        date endDate
        boolean cancelAtPeriodEnd
        string pendingPlanCode
        date createdAt
        date updatedAt
    }

    USAGES {
        ObjectId _id PK
        ObjectId userId FK
        string periodKey
        number bgRemovalUsed
        number generalEditUsed
        number storageUsedBytes
        date updatedAt
    }

    IMAGES {
        ObjectId _id PK
        ObjectId userId FK
        string originalName
        string operation
        string originalUrl
        string originalPublicId
        string processedUrl
        string processedPublicId
        object originalMeta
        object processedMeta
        object transformParams
        boolean isDeleted
        date createdAt
    }

    PAYMENTS {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId planId FK
        string planCode
        string razorpayOrderId UK
        string razorpayPaymentId
        string razorpaySignature
        number amountINR
        string currency
        string status
        string failureReason
        date createdAt
    }
```

### 16.2 Collection Schemas (Mongoose Field Types)

#### `users`
- `googleId`: `String`, required, unique, indexed
- `name`: `String`, required, trim, maxlength `100`
- `email`: `String`, required, unique, lowercase, indexed
- `avatar`: `String`, default `""`
- `role`: `String`, enum `["user", "admin"]`, default `"user"`
- `activePlan`: `String`, enum `["free", "pro", "premium"]`, default `"free"`
- `isActive`: `Boolean`, default `true`
- `timestamps`: `createdAt`, `updatedAt`

#### `plans`
- `code`: `String`, enum `["free", "pro", "premium"]`, unique, required
- `name`: `String`, required
- `priceINR`: `Number`, required (e.g., `0`, `299`, `799`)
- `billingCycleDays`: `Number`, default `30`
- `bgRemovalLimit`: `Number`, required
- `generalEditLimit`: `Number`, required
- `maxFileSizeMB`: `Number`, required
- `storageLimitMB`: `Number`, required
- `isActive`: `Boolean`, default `true`

#### `subscriptions`
- `userId`: `ObjectId` (ref: `User`), required, unique, indexed
- `planId`: `ObjectId` (ref: `Plan`), required
- `planCode`: `String`, enum `["free", "pro", "premium"]`, required
- `status`: `String`, enum `["active", "expired", "cancelled"]`, default `"active"`
- `startDate`: `Date`, required
- `endDate`: `Date`, nullable (null for Free plan)
- `cancelAtPeriodEnd`: `Boolean`, default `false`
- `pendingPlanCode`: `String`, nullable
- `timestamps`: `createdAt`, `updatedAt`

#### `usages`
- `userId`: `ObjectId` (ref: `User`), required, indexed
- `periodKey`: `String`, required (format `YYYY-MM`, e.g., `"2026-12"`)
- `bgRemovalUsed`: `Number`, default `0`, min `0`
- `generalEditUsed`: `Number`, default `0`, min `0`
- `storageUsedBytes`: `Number`, default `0`, min `0`
- Compound unique index: `{ userId: 1, periodKey: 1 }`

#### `images`
- `userId`: `ObjectId` (ref: `User`), required, indexed
- `originalName`: `String`, required
- `operation`: `String`, enum `["bg-removal", "resize", "compress", "filter", "convert"]`, required, indexed
- `originalUrl`: `String`, required
- `originalPublicId`: `String`, required
- `processedUrl`: `String`, required
- `processedPublicId`: `String`, required
- `originalMeta`: `{ width: Number, height: Number, format: String, sizeBytes: Number }`
- `processedMeta`: `{ width: Number, height: Number, format: String, sizeBytes: Number }`
- `transformParams`: `Mixed` (e.g., `{ bgColor: "#FFFFFF" }`, `{ width: 1080, height: 1080, crop: "fill" }`)
- `isDeleted`: `Boolean`, default `false`
- `timestamps`: `createdAt`, `updatedAt`

#### `payments`
- `userId`: `ObjectId` (ref: `User`), required, indexed
- `planId`: `ObjectId` (ref: `Plan`), required
- `planCode`: `String`, enum `["pro", "premium"]`, required
- `razorpayOrderId`: `String`, required, unique
- `razorpayPaymentId`: `String`, sparse
- `razorpaySignature`: `String`, select `false`
- `amountINR`: `Number`, required
- `currency`: `String`, default `"INR"`
- `status`: `String`, enum `["created", "paid", "failed"]`, default `"created"`
- `failureReason`: `String`, nullable
- `timestamps`: `createdAt`, `updatedAt`

---

## 17. API Documentation

Base URL: `/api/v1`

Standard Response Envelope:
```json
{
  "success": true,
  "message": "Descriptive message",
  "data": {}
}
```

### 17.1 Authentication Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/google` | Public | Exchange Google ID token for session JWT cookie |
| `POST` | `/auth/logout` | User | Clear HTTP-only session cookie |
| `GET` | `/auth/me` | User | Get current authenticated user, active plan, and usage |

**Example: `POST /api/v1/auth/google`**
Request:
```json
{
  "credential": "eyJhbGciOiJSUzI1NiIsImtpZCI6Ij..."
}
```
Response (`200 OK`):
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "user": {
      "_id": "676ab1234567890abcdef123",
      "name": "Aarav Sharma",
      "email": "aarav@example.com",
      "avatar": "https://lh3.googleusercontent.com/...",
      "role": "user",
      "activePlan": "free"
    },
    "usage": {
      "periodKey": "2026-12",
      "bgRemovalUsed": 2,
      "bgRemovalLimit": 5,
      "generalEditUsed": 7,
      "generalEditLimit": 25
    }
  }
}
```

### 17.2 User Profile Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `PATCH` | `/users/profile` | User | Update user display name |
| `GET` | `/users/usage` | User | Get current billing-period usage stats |

### 17.3 Image Processing & Management Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/images/bg-remove` | User | AI background removal (multipart file + optional `bgColor`) |
| `POST` | `/images/resize` | User | Resize/crop image via Cloudinary |
| `POST` | `/images/compress` | User | Compress image (auto or manual quality) |
| `POST` | `/images/filter` | User | Apply preset or adjustable filters |
| `POST` | `/images/convert` | User | Convert format (`jpg`, `jpeg`, `png`, `webp`, `avif`) |
| `GET` | `/images` | User | List paginated image history (`?page=1&limit=12&operation=resize`) |
| `GET` | `/images/:id` | User | Get single image record |
| `DELETE` | `/images/:id` | User | Delete image from MongoDB and Cloudinary |

**Example: `POST /api/v1/images/bg-remove`** (`multipart/form-data`)
- `image`: binary file (`product.jpg`)
- `bgColor`: `#FFFFFF` (optional)

Response (`201 Created`):
```json
{
  "success": true,
  "message": "Background removed successfully",
  "data": {
    "image": {
      "_id": "676ab9994567890abcdef456",
      "originalName": "product.jpg",
      "operation": "bg-removal",
      "originalUrl": "https://res.cloudinary.com/pixelcraft/image/upload/v1/originals/abc.jpg",
      "processedUrl": "https://res.cloudinary.com/pixelcraft/image/upload/v1/processed/abc_nobg.png",
      "originalMeta": { "width": 1200, "height": 1200, "format": "jpg", "sizeBytes": 420312 },
      "processedMeta": { "width": 1200, "height": 1200, "format": "png", "sizeBytes": 298110 },
      "transformParams": { "bgColor": "#FFFFFF" }
    },
    "remainingQuota": { "bgRemovalRemaining": 2 }
  }
}
```

**Example: `POST /api/v1/images/resize`** (`multipart/form-data`)
- `image`: binary file (or `imageId` from history)
- `width`: `1080`, `height`: `1080`, `crop`: `"fill"`, `maintainAspectRatio`: `true`

Response (`201 Created`): Returns saved `Image` record with `originalMeta`, `processedMeta`, and `processedUrl`.

### 17.4 Subscription & Payment Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/subscriptions/plans` | Public | List all active plans and limits |
| `GET` | `/subscriptions/me` | User | Get current user's subscription details |
| `POST` | `/subscriptions/downgrade` | User | Schedule downgrade to a lower plan |
| `POST` | `/payments/create-order` | User | Create Razorpay order for `pro` or `premium` |
| `POST` | `/payments/verify` | User | Verify Razorpay signature and activate plan |
| `GET` | `/payments/history` | User | List user's past payments |

**Example: `POST /api/v1/payments/create-order`**
Request:
```json
{ "planCode": "pro" }
```
Response (`201 Created`):
```json
{
  "success": true,
  "message": "Order created",
  "data": {
    "orderId": "order_P9xAbCdEf12345",
    "amount": 29900,
    "currency": "INR",
    "keyId": "rzp_test_xxxxxxxxxx",
    "plan": { "code": "pro", "name": "Pro", "priceINR": 299 }
  }
}
```

**Example: `POST /api/v1/payments/verify`**
Request:
```json
{
  "razorpay_order_id": "order_P9xAbCdEf12345",
  "razorpay_payment_id": "pay_P9xZyXwVu67890",
  "razorpay_signature": "a1b2c3d4e5f6..."
}
```
Response (`200 OK`):
```json
{
  "success": true,
  "message": "Payment verified and Pro plan activated",
  "data": {
    "activePlan": "pro",
    "status": "active",
    "endDate": "2027-01-25T11:32:32.000Z"
  }
}
```

### 17.5 Admin Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin/stats` | Admin | Platform KPIs (total users, active paid, revenue, images processed) |
| `GET` | `/admin/users` | Admin | Paginated list of users with plan & usage |
| `PATCH` | `/admin/users/:id/status` | Admin | Activate or suspend a user account |

---

## 18. Authentication and Authorization Flow

```mermaid
sequenceDiagram
    participant U as User Browser
    participant FE as React SPA (Vercel)
    participant BE as Express API (Render)
    participant G as Google OAuth 2.0
    participant DB as MongoDB

    U->>FE: Click "Sign in with Google"
    FE->>G: Google Sign-In Popup
    G-->>FE: Return Google ID Token (credential)
    FE->>BE: POST /api/v1/auth/google { credential }
    BE->>G: Verify ID Token signature & audience
    G-->>BE: Verified payload (sub, email, name, picture)
    BE->>DB: Find or create User + Free Subscription + Usage
    DB-->>BE: User & Subscription docs
    BE->>BE: Sign JWT ({ userId, role })
    BE-->>FE: 200 OK + Set-Cookie: token=JWT; HttpOnly; Secure; SameSite=None
    FE->>BE: Subsequent protected requests (Cookie sent automatically)
    BE->>BE: authMiddleware verifies JWT & attaches req.user
    BE-->>FE: Authorized response
```

- **Authorization Layers:**
  1. `authMiddleware`: Verifies cookie JWT, checks user exists and `isActive === true`.
  2. `roleMiddleware("admin")`: Restricts admin routes to `role === "admin"`.
  3. **Ownership Check:** Every `GET /images/:id` and `DELETE /images/:id` query filters by `{ _id: id, userId: req.user._id }`.

---

## 19. Cloudinary Integration Workflow

```mermaid
flowchart TD
    A["User uploads image or selects history item"] --> B["Multer memory validation\n(MIME type & plan maxFileSizeMB)"]
    B --> C{"Valid file?"}
    C -->|No| D["Return 400 / 413 Error"]
    C -->|Yes| E["Upload Original to Cloudinary\nfolder: pixelcraft/userId/originals"]
    E --> F["Build Transformation Options\n(resize / compress / filter / format)"]
    F --> G["Generate / Upload Processed Asset\nfolder: pixelcraft/userId/processed"]
    G --> H["Collect metadata\n(width, height, format, bytes, secure_url, public_id)"]
    H --> I["Save Image record in MongoDB"]
    I --> J["Increment Usage counter atomically"]
    J --> K["Return original & processed URLs to Frontend"]
```

- **Deletion Workflow:** When a user deletes an image, the backend invokes `cloudinary.uploader.destroy()` for both `originalPublicId` and `processedPublicId`, then removes or soft-deletes the MongoDB document and decrements `storageUsedBytes`.

---

## 20. Remove.bg API Integration Workflow

```mermaid
flowchart TD
    A["POST /api/v1/images/bg-remove"] --> B["Auth + Quota Check\n(bgRemovalUsed < bgRemovalLimit)"]
    B --> C{"Quota available?"}
    C -->|No| D["Return 403 QUOTA_EXCEEDED"]
    C -->|Yes| E["Upload Original to Cloudinary"]
    E --> F["Call Remove.bg API\nPOST https://api.remove.bg/v1.0/removebg\nHeader: X-Api-Key"]
    F --> G{"Remove.bg 200 OK?"}
    G -->|No| H["Log error, do NOT deduct credit\nReturn 502 / 429 friendly error"]
    G -->|Yes| I["Receive PNG buffer from Remove.bg"]
    I --> J{"Custom bgColor provided?"}
    J -->|Yes| K["Composite/upload with bgColor via Cloudinary"]
    J -->|No| L["Upload transparent PNG buffer to Cloudinary"]
    K --> M["Save Image record in MongoDB"]
    L --> M
    M --> N["Atomically increment bgRemovalUsed +1"]
    N --> O["Return transparent/colored PNG URL"]
```

---

## 21. Razorpay Payment and Subscription Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as React SPA
    participant BE as Express API
    participant RZP as Razorpay API / Checkout
    participant DB as MongoDB

    U->>FE: Click "Upgrade to Pro"
    FE->>BE: POST /api/v1/payments/create-order { planCode: "pro" }
    BE->>DB: Fetch Plan priceINR from DB (never trust client price)
    BE->>RZP: orders.create({ amount: priceINR*100, currency: "INR" })
    RZP-->>BE: { id: orderId }
    BE->>DB: Create Payment { status: "created", razorpayOrderId }
    BE-->>FE: { orderId, amount, currency, keyId }
    FE->>RZP: Open Razorpay Checkout Modal
    U->>RZP: Complete Payment (UPI / Card / Netbanking)
    RZP-->>FE: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
    FE->>BE: POST /api/v1/payments/verify
    BE->>BE: Compute HMAC-SHA256(order_id + "|" + payment_id, RAZORPAY_KEY_SECRET)
    alt Signature Valid
        BE->>DB: Update Payment status = "paid"
        BE->>DB: Upsert Subscription (active, +30 days)
        BE->>DB: Update User.activePlan = "pro"
        BE-->>FE: 200 OK (Plan Activated)
    else Signature Invalid
        BE->>DB: Update Payment status = "failed"
        BE-->>FE: 400 Bad Request (Verification Failed)
    end
```

---

## 22. Subscription Plans and Usage Management

### 22.1 Plan Comparison Matrix

| Feature / Quota | Free | Pro | Premium |
| :--- | :--- | :--- | :--- |
| **Monthly Price (INR)** | ₹0 | ₹299 / month | ₹799 / month |
| **AI Background Removals / month** | 5 | 50 | 200 |
| **General Edits (Resize, Compress, Filter, Convert) / month** | 25 | 250 | 1,000 |
| **Max Upload File Size** | 5 MB | 15 MB | 25 MB |
| **Cloud History Storage** | 50 MB | 1 GB | 5 GB |
| **All Social Media Presets** | Yes | Yes | Yes |
| **Formats (JPG, JPEG, PNG, WEBP, AVIF)** | Yes | Yes | Yes |
| **Watermark-Free Downloads** | Yes | Yes | Yes |

### 22.2 Subscription & Usage-Limit Enforcement Workflow

```mermaid
flowchart TD
    A["Authenticated Processing Request"] --> B["Load User Subscription"]
    B --> C{"Paid plan & endDate < now?"}
    C -->|Yes| D["Auto-downgrade to Free plan\nin MongoDB"]
    C -->|No| E["Use current active plan limits"]
    D --> E
    E --> F["Load or create Usage doc\nfor current periodKey (YYYY-MM)"]
    F --> G{"Operation Type?"}
    G -->|BG Removal| H{"bgRemovalUsed < bgRemovalLimit?"}
    G -->|General Edit| I{"generalEditUsed < generalEditLimit?"}
    H -->|No| J["Return 403 QUOTA_EXCEEDED\nPrompt user to upgrade"]
    I -->|No| J
    H -->|Yes| K["Execute External API / Cloudinary"]
    I -->|Yes| K
    K --> L{"Processing succeeded?"}
    L -->|Yes| M["Atomic $inc usage counter in MongoDB"]
    L -->|No| N["Do NOT increment counter\nReturn error"]
    M --> O["Return processed result"]
```

---

## 23. Security Requirements

1. **Cookie & Session Security:**
   - JWT stored only in `HttpOnly`, `Secure` (production), `SameSite=None` (cross-origin Vercel ↔ Render) cookies; never in `localStorage`.
   - Short-to-moderate token expiry (`7d`) with server-side secret rotation capability.
2. **Payment Security:**
   - Always calculate order amounts on the server from the MongoDB `Plan` collection.
   - Always verify Razorpay payments using `crypto.createHmac("sha256", RAZORPAY_KEY_SECRET)` and constant-time comparison (`crypto.timingSafeEqual`).
3. **Upload Security:**
   - Strictly validate file MIME type (`image/jpeg`, `image/png`, `image/webp`, `image/avif`) and file size via Multer before touching Cloudinary or Remove.bg.
   - Reject executable or disguised files (e.g., `.svg` with embedded scripts, `.html` renamed to `.png`).
4. **API Hardening:**
   - `helmet()` for secure HTTP headers.
   - Strict CORS allowlist limited to the deployed Vercel frontend URL and local dev URL.
   - Rate limiting (`express-rate-limit`) on `/auth/*`, `/images/*`, and `/payments/*`.
   - Request payload validation with Zod/Joi to prevent NoSQL injection (`$gt`, `$ne`) and malformed inputs.
5. **Secret Management:**
   - All API keys reside exclusively in environment variables on Render.
   - `.env` files are gitignored; `.env.example` documents required keys without values.

---

## 24. Error Handling and Edge Cases

All errors flow through a centralized `errorMiddleware.js` returning:
```json
{
  "success": false,
  "code": "ERROR_CODE",
  "message": "User-friendly error message",
  "details": null
}
```

| Scenario | HTTP Status | Error Code | Expected Handling |
| :--- | :--- | :--- | :--- |
| Invalid or expired JWT cookie | `401` | `UNAUTHORIZED` | Clear cookie on client and redirect to `/login`. |
| User exceeds monthly quota | `403` | `QUOTA_EXCEEDED` | Show upgrade modal with link to `/pricing`. |
| File exceeds plan max size | `413` | `FILE_TOO_LARGE` | Inform user of their plan's MB limit and suggest upgrade. |
| Unsupported image format | `400` | `INVALID_FILE_TYPE` | Display supported formats (JPG, JPEG, PNG, WEBP, AVIF). |
| Remove.bg API rate limit / downtime | `502` / `503` | `AI_SERVICE_UNAVAILABLE` | Do **not** deduct credit; show retry prompt. |
| Remove.bg cannot detect foreground | `422` | `NO_SUBJECT_FOUND` | Do **not** deduct credit; suggest clearer image contrast. |
| Cloudinary upload failure | `502` | `STORAGE_UPLOAD_FAILED` | Abort MongoDB write; do **not** deduct credit. |
| Invalid Razorpay signature | `400` | `PAYMENT_VERIFICATION_FAILED` | Mark payment `failed`; do **not** activate subscription. |
| User cancels Razorpay modal | `200` (client) | `PAYMENT_CANCELLED` | Keep current plan unchanged; allow retry. |
| Accessing another user's image ID | `404` | `IMAGE_NOT_FOUND` | Prevent ID enumeration by returning `404`. |
| Expired paid subscription | `200` (auto) | — | Lazily downgrade to `free` on next request. |

---

## 25. UI/UX Design Requirements

- **Design Aesthetic:** Clean, modern SaaS workspace with neutral canvas, crisp borders, and a clear primary accent color (e.g., Indigo/Violet).
- **Color & Contrast:** Meet WCAG AA contrast ratios for all text, buttons, and status badges.
- **Checkerboard Canvas:** Transparent PNG outputs from AI Background Removal must render over a standard light/gray checkerboard pattern so transparency is immediately obvious.
- **Interactive Before/After Slider:** Drag handle comparing original vs. processed images for Compression, Filters, and Background Removal.
- **Live Feedback:**
  - Loading skeletons for history gallery and dashboard cards.
  - Step-by-step progress indicators during uploads and AI background removal (e.g., *Uploading… → Removing Background… → Saving…*).
  - Toast notifications for success, download started, and errors.
- **Quota Visibility:** Persistent, unobtrusive progress bars in the sidebar/dashboard showing remaining monthly credits.

---

## 26. Complete Application Pages and Navigation Structure

| Route | Page | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | Landing Page | Public | Hero, feature showcase, before/after demos, pricing preview, CTA. |
| `/login` | Login Page | Public | Google OAuth 2.0 sign-in card. |
| `/pricing` | Pricing Page | Public | Free / Pro / Premium comparison and Razorpay upgrade buttons. |
| `/dashboard` | Dashboard | Protected | Quick tool cards, usage quota meters, recent processed images. |
| `/editor/bg-remove` | AI Background Remover | Protected | Upload, remove background, custom HEX color picker, download. |
| `/editor/resize` | Image Resizer | Protected | Custom width/height, aspect lock, social presets, crop modes. |
| `/editor/compress` | Image Compressor | Protected | Auto/manual quality slider, file size savings comparison. |
| `/editor/filters` | Image Filters | Protected | Presets + sliders (brightness, contrast, saturation, blur, sharpen). |
| `/editor/convert` | Format Converter | Protected | Convert to JPG, JPEG, PNG, WEBP, AVIF with download. |
| `/history` | Image History | Protected | Searchable/filterable library of original & processed images. |
| `/billing` | Billing & Payments | Protected | Active subscription status, downgrade option, payment history table. |
| `/profile` | User Profile | Protected | Google avatar, editable name, email, logout. |
| `/admin` | Admin Dashboard | Admin | KPI summary, user list, status toggle, subscription overview. |

---

## 27. Admin Panel Requirements

- Accessible strictly to users with `role: "admin"`.
- **Overview KPIs:** Total registered users, active Pro/Premium subscribers, total revenue (INR), total images processed this month, total AI background removals this month.
- **User Management:** Paginated table displaying name, email, plan, monthly usage, account status (`active` / `suspended`), and ability to suspend/reactivate accounts.
- **Safety:** Admin actions require server-side role verification (`roleMiddleware("admin")`).

---

## 28. Performance and Scalability

- **Stateless Backend:** Horizontal scaling on Render is straightforward since sessions live in JWT cookies and media lives in Cloudinary.
- **CDN Offloading:** All image previews and downloads are served directly from Cloudinary's global CDN, eliminating bandwidth bottlenecks on the Node.js server.
- **Database Indexing:** Indexes on `users.email`, `users.googleId`, `images.userId`, `images.operation`, `usages.(userId, periodKey)`, and `payments.razorpayOrderId`.
- **Pagination:** All list endpoints (`GET /images`, `GET /admin/users`) enforce pagination (`limit` capped at `50`).
- **Frontend Optimization:** Route-level code splitting (`React.lazy` + `Suspense`), debounced filter/slider previews, and lazy-loaded history thumbnails.

---

## 29. Testing Strategy

| Layer | Tools | Scope |
| :--- | :--- | :--- |
| **Unit Tests** | Jest / Vitest | Utility functions (`formatBytes`, HMAC verification, quota calculator, validators). |
| **Integration / API Tests** | Supertest + MongoDB Memory Server | Auth cookie flow, quota enforcement, ownership checks, Razorpay verification, error handling. |
| **External API Mocking** | Jest mocks / Nock | Mock Remove.bg, Cloudinary, and Razorpay responses to verify zero credit deduction on failure. |
| **Frontend Component Tests** | React Testing Library | Upload validation, before/after slider, quota badge, pricing buttons. |
| **End-to-End (E2E) Tests** | Playwright (post-MVP) | Full flows: Login → Upload → Edit → Download → History → Delete. |
| **Manual QA Checklist** | Chrome, Firefox, Safari, Mobile | Cross-browser cookies, Razorpay test-mode checkout, responsive layouts. |

---

## 30. Deployment Architecture

- **Frontend (Vercel):**
  - Connected to Git repository (`frontend/` root directory).
  - Build command: `npm run build` | Output directory: `dist`.
  - Automatic HTTPS, preview deployments per PR, SPA rewrite rule (`/* → /index.html`).
- **Backend (Render):**
  - Web Service connected to Git repository (`backend/` root directory).
  - Build command: `npm install` | Start command: `npm start`.
  - Health check endpoint: `GET /api/v1/health`.
- **Database (MongoDB Atlas):**
  - Managed cluster with automated backups and restricted network IP access.
- **Cross-Origin Cookie Configuration:**
  - Backend sets `CORS({ origin: process.env.CLIENT_URL, credentials: true })`.
  - JWT cookie set with `httpOnly: true`, `secure: true`, `sameSite: "none"` in production.

---

## 31. Environment Variables

### Backend (`backend/.env`)
```env
NODE_ENV=production
PORT=5000
CLIENT_URL=https://pixelcraft-ai.vercel.app

# Database
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/pixelcraft

# Authentication
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Remove.bg
REMOVE_BG_API_KEY=your_remove_bg_api_key

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Frontend (`frontend/.env`)
```env
VITE_API_BASE_URL=https://pixelcraft-api.onrender.com/api/v1
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
```

---

## 32. Development Roadmap with Milestones

| Phase | Duration | Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Foundation** | Week 1 | Monorepo/folder setup, Express boilerplate, MongoDB schemas, Plan seeding, React + Tailwind + Redux setup, health endpoint. |
| **Phase 2: Authentication** | Week 2 | Google OAuth 2.0 login, JWT HTTP-only cookie flow, protected routes, profile management, logout. |
| **Phase 3: Cloudinary Suite** | Week 3–4 | Upload validation, Resizer (presets + aspect lock), Compressor (savings UI), Filters (before/after slider), Format Converter. |
| **Phase 4: AI BG Removal & History** | Week 5 | Remove.bg API integration, custom background color, History gallery, download & Cloudinary deletion. |
| **Phase 5: Billing & Quotas** | Week 6 | Razorpay order creation, checkout integration, HMAC verification, quota middleware, billing history, upgrade/downgrade, lazy expiry. |
| **Phase 6: Admin, QA & Launch** | Week 7–8 | Admin dashboard, error edge cases, rate limiting, automated tests, Vercel + Render deployment, production smoke tests. |

---

## 33. Future Enhancements

Post-MVP features intentionally excluded from Version 1.0:

1. **Batch Processing:** Upload and process up to 20 images simultaneously with ZIP download.
2. **AI Image Upscaling & Enhancement:** Super-resolution upscaling (2x/4x) and automatic lighting restoration.
3. **Custom Image Backgrounds:** Replace removed backgrounds with uploaded images or AI-generated scenes.
4. **Razorpay Webhooks:** Automated server-to-server subscription renewal, refund, and failed-payment handling.
5. **Developer Public API:** API key generation allowing Pro/Premium users to automate processing programmatically.
6. **Team Workspaces:** Shared asset libraries and seat-based billing for agencies and e-commerce teams.

---

## 34. Project Success Metrics

| Category | Metric | 90-Day Target |
| :--- | :--- | :--- |
| **Adoption** | Monthly Active Users (MAU) | 1,000+ |
| **Engagement** | Images processed per active user / month | ≥ 6 |
| **Conversion** | Free-to-Paid conversion rate | ≥ 3% |
| **Reliability** | Image processing success rate | ≥ 99% |
| **Billing Integrity** | Verified payment activation accuracy | 100% |
| **Performance** | P95 non-processing API latency | < 300 ms |
| **Retention** | 30-day returning user rate | ≥ 25% |
