# PixelCraft AI — System Architecture

## 1. High-Level Architecture (Modular Monolith)

PixelCraft AI uses a **modular monolithic backend** to keep deployment, debugging, and transactions simple while maintaining clean domain separation.

```mermaid
flowchart LR
    User["User Browser"]
    FE["React SPA (Vercel)\nVite + Tailwind + Redux Toolkit + Axios"]
    BE["Node.js + Express API (Render)\nModular Monolith"]
    DB[("MongoDB Atlas\nUsers, Images, Subscriptions, Payments, Plans, Usages")]
    Google["Google OAuth 2.0"]
    Cloud["Cloudinary\nStorage, CDN & Transformations"]
    RBG["Remove.bg API\nAI Cutout"]
    RZP["Razorpay\nPayments & Webhooks"]

    User -->|HTTPS| FE
    FE -->|REST + HttpOnly Cookie| BE
    BE -->|Mongoose ODM| DB
    BE -->|Verify ID Token| Google
    BE -->|Upload / Transform / Delete| Cloud
    BE -->|POST /v1.0/removebg| RBG
    BE -->|Orders & HMAC Verify| RZP
    FE -->|Checkout SDK| RZP
    Cloud -->|CDN Delivery| User
```

## 2. Frontend Architecture (`frontend/src/`)

- **Pages**: 13 routes covering Landing, Auth (`Login`, `Signup`), Dashboard, 5 Editors, `MyImages`, `Billing`, `Payment`, and `Settings`.
- **State**: Redux Toolkit (`authSlice`, `appSlice`).
- **API Layer**: `services/axiosClient.js` (configured with `withCredentials: true` and centralized error normalization) and `services/api.js`.
- **Components**: Reusable `AppLayout`, `UploadDropzone`, `BeforeAfterSlider`, `Logo`, and `Toast`.

## 3. Backend Architecture (`backend/src/`)

Layered request lifecycle:
`Routes → Middlewares (Auth / Rate Limit / Quota / Upload / Validate) → Controllers → Services → Models (MongoDB)`

```text
backend/src/
├── config/          # env.js, db.js, cloudinary.js, razorpay.js
├── models/          # User.js, Image.js, Plan.js, Subscription.js, Usage.js, Payment.js
├── middlewares/     # authMiddleware, uploadMiddleware, quotaMiddleware, rateLimitMiddleware, errorMiddleware
├── modules/
│   ├── auth/        # Google OAuth & JWT cookie lifecycle
│   ├── users/       # Profile & usage summary
│   ├── images/      # Cloudinary transforms, Remove.bg service, history CRUD
│   ├── subscriptions/ # Plans, status, downgrade
│   └── payments/    # Razorpay orders, HMAC verify, webhooks
└── utils/           # ApiError, ApiResponse, asyncHandler, jwt
```

## 4. Database Architecture

```mermaid
erDiagram
    USERS ||--o{ IMAGES : owns
    USERS ||--|| SUBSCRIPTIONS : has
    USERS ||--o{ USAGES : tracks
    USERS ||--o{ PAYMENTS : makes
    PLANS ||--o{ SUBSCRIPTIONS : defines
    PLANS ||--o{ PAYMENTS : billed_for
```

- **Strict Ownership**: Every image read and delete query filters by `{ _id, userId: req.user._id }`.
- **Atomic Quotas**: `usages` uses a compound unique index `{ userId: 1, periodKey: 1 }` and `$inc` only after external API calls succeed.

## 5. Authentication Flow

1. Frontend receives Google ID Token (`credential`) from Google Sign-In.
2. Backend verifies token via `google-auth-library`.
3. Backend creates/retrieves `User` + default Free `Subscription`.
4. Backend issues signed JWT inside `HttpOnly`, `Secure`, `SameSite=None` (production) cookie.
5. Subsequent API requests automatically send the cookie; `authMiddleware` attaches `req.user`.

## 6. Third-Party Processing Flows

- **Cloudinary**: Upload original → apply transformation (`resize`, `compress`, `filter`, or `convert`) → persist metadata & URLs in MongoDB → increment `generalEditUsed`.
- **Remove.bg**: Check `bgRemovalUsed < bgRemovalLimit` → call Remove.bg server-side → upload PNG buffer (+ optional HEX background) to Cloudinary → persist record → increment `bgRemovalUsed`. On failure, **do not** deduct credit.
- **Razorpay**: Server computes price from `Plan` collection → creates order → frontend opens Checkout → backend verifies HMAC-SHA256 signature with `timingSafeEqual` → activates subscription for 30 days. Webhooks handle asynchronous payment/renewal updates.
