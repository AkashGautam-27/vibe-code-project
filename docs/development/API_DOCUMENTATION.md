# PixelCraft AI — Planned API Documentation

**Base URL**: `/api/v1`  
**Auth Mechanism**: Signed JWT stored in `HttpOnly` cookie (`token`).  
**Standard Response Format**:
```json
{
  "success": true,
  "message": "Action completed",
  "data": {}
}
```

---

## 1. Health

| Method | Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Deployment health check for Render |

## 2. Authentication & User

| Method | Endpoint | Auth | Purpose | Request Payload | Expected Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/google` | Public | Verify Google ID token & set JWT cookie | `{ "credential": "<google_id_token>" }` | `200 OK` `{ user, usage }` + `Set-Cookie` |
| `POST` | `/auth/logout` | User | Clear JWT session cookie | — | `200 OK` `{}` |
| `GET` | `/auth/me` | User | Fetch authenticated user & quota | — | `200 OK` `{ user, subscription, usage }` |
| `PATCH` | `/users/profile` | User | Update editable profile fields | `{ "name": "New Name" }` | `200 OK` `{ user }` |
| `GET` | `/users/usage` | User | Get monthly credit & storage usage | — | `200 OK` `{ bgRemovalUsed, bgRemovalLimit, ... }` |

## 3. Image Processing & Management

All upload endpoints accept `multipart/form-data` with field `image` (`jpg`, `jpeg`, `png`, `webp`, `avif`).

| Method | Endpoint | Auth | Purpose | Key Form Fields | Expected Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/images/bg-remove` | User | Remove background via Remove.bg | `image`, `bgColor?` (`#FFFFFF`) | `201 Created` `{ image, remainingQuota }` |
| `POST` | `/images/resize` | User | Resize/crop via Cloudinary | `image`, `width`, `height`, `crop` | `201 Created` `{ image, remainingQuota }` |
| `POST` | `/images/compress` | User | Compress via Cloudinary | `image`, `autoMode`, `quality` (10–100) | `201 Created` `{ image, savingsPercent }` |
| `POST` | `/images/filter` | User | Apply filters via Cloudinary | `image`, `preset`, `brightness`, `contrast`, `saturation`, `blur`, `sharpen` | `201 Created` `{ image }` |
| `POST` | `/images/convert` | User | Convert format via Cloudinary | `image`, `targetFormat` (`jpg\|jpeg\|png\|webp\|avif`) | `201 Created` `{ image }` |
| `GET` | `/images` | User | List user's paginated image history | Query: `?page=1&limit=12&operation=` | `200 OK` `{ items, total, page, totalPages }` |
| `GET` | `/images/:id` | User | Get single image (owner only) | — | `200 OK` `{ image }` |
| `DELETE` | `/images/:id` | User | Delete image from DB & Cloudinary | — | `200 OK` `{ deletedId }` |

## 4. Subscriptions & Payments

| Method | Endpoint | Auth | Purpose | Request Payload | Expected Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/subscriptions/plans` | Public | List active plans & limits | — | `200 OK` `{ plans: [...] }` |
| `GET` | `/subscriptions/me` | User | Get current subscription | — | `200 OK` `{ subscription }` |
| `POST` | `/subscriptions/downgrade` | User | Schedule downgrade to Free/lower plan | `{ "planCode": "free" }` | `200 OK` `{ subscription }` |
| `POST` | `/payments/create-order` | User | Create Razorpay order from DB plan price | `{ "planCode": "pro" }` | `201 Created` `{ orderId, amount, currency, keyId }` |
| `POST` | `/payments/verify` | User | Verify HMAC-SHA256 & activate plan | `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }` | `200 OK` `{ activePlan, status, endDate }` |
| `POST` | `/payments/webhook` | Webhook | Razorpay server-to-server events | Raw JSON + `X-Razorpay-Signature` header | `200 OK` `{ received: true }` |
| `GET` | `/payments/history` | User | List user's payment records | — | `200 OK` `{ payments: [...] }` |

## 5. Standard Error Codes

| HTTP Status | Code | Meaning |
| :--- | :--- | :--- |
| `400` | `INVALID_FILE_TYPE` | Unsupported image format |
| `400` | `PAYMENT_VERIFICATION_FAILED` | Invalid Razorpay HMAC signature |
| `401` | `UNAUTHORIZED` | Missing or expired JWT cookie |
| `403` | `QUOTA_EXCEEDED` | Monthly plan limit reached |
| `404` | `IMAGE_NOT_FOUND` | Image missing or belongs to another user |
| `413` | `FILE_TOO_LARGE` | File exceeds active plan's max MB limit |
| `429` | `RATE_LIMITED` | Too many requests |
| `502` | `AI_SERVICE_UNAVAILABLE` | Remove.bg or Cloudinary error (no credit deducted) |
