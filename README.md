# PixelCraft AI

An AI-powered Image Editor SaaS platform built with React, Tailwind CSS, Redux Toolkit, Node.js, Express, MongoDB, Cloudinary, ClearBackdrop API, and Razorpay.

**Live Demo:** [https://pixelcraft-image-editor.vercel.app](https://pixelcraft-image-editor.vercel.app)

---

## Features

- **Authentication:** Email/password signup & login, Google OAuth 2.0 (Passport), JWT stored in HTTP-only cookies, protected routes.
- **AI Background Remover:** Powered by ClearBackdrop API with transparent PNG output and solid HEX background replacement.
- **Image Resizer:** Custom width/height, aspect ratio lock, crop/fit modes, and social media presets (Cloudinary).
- **Image Compressor:** Automatic optimization and manual quality slider with savings comparison (Cloudinary).
- **Image Filters:** Grayscale, sepia, vintage presets plus brightness, contrast, saturation, blur, and sharpen controls.
- **Format Converter:** Convert between JPG, JPEG, PNG, WEBP, and AVIF.
- **Image History & Management:** Paginated gallery with grid/list view, search, filters, sorting, details modal, and single/bulk delete.
- **Subscriptions & Payments:** Tiered monthly/yearly plans with Razorpay checkout, HMAC-SHA256 verification, webhooks, and billing history.
- **User Profile & Settings:** Avatar upload (Cloudinary), profile editing, password change, theme/language/notification preferences, and account deletion.

## Pricing Plans

| Plan | Price (Monthly) | AI Credits / Month | General Edits | Storage |
| :--- | :--- | :--- | :--- | :--- |
| **Free** | ₹0 | 20 | 25 | 50 MB |
| **Pro** | ₹99 | 50 | 250 | 1 GB |
| **Premium** | ₹199 | 100 | 1,000 | 5 GB |

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router DOM, Redux Toolkit, Axios, Lucide React
- **Backend:** Node.js (ES Modules), Express.js, MongoDB Atlas (Mongoose), Passport Google OAuth 2.0, JWT, Multer
- **Integrations:** Cloudinary (storage & transforms), ClearBackdrop API (AI background removal), Razorpay (payments)
- **Deployment:** Vercel (Frontend) & Render (Backend)

## Project Structure

```text
PixelCraft-AI/
├── frontend/     # React + Vite + Tailwind SPA
├── server/       # Node.js + Express modular monolith API
├── docs/         # PRD, plans, architecture, API docs & reports
└── README.md
```

## Local Setup

### 1. Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env   # Fill in your MongoDB, JWT, Google, Cloudinary, ClearBackdrop & Razorpay values
npm run dev
```

Health check: `http://localhost:5000/api/health`

### 2. Frontend (`frontend/`)
```bash
cd frontend
npm install
cp .env.example .env   # Set VITE_API_BASE_URL=http://localhost:5000/api
npm run dev
```

Open `http://localhost:5173` in your browser.

## Documentation

- [Product Requirements Document](docs/requirements/PIXELCRAFT_AI_PRD.md)
- [Architecture](docs/development/ARCHITECTURE.md)
- [API Documentation](docs/development/API_DOCUMENTATION.md)
- [Deployment Guide](docs/deployment/DEPLOYMENT_GUIDE.md)
- [Production Env Checklist](docs/deployment/PRODUCTION_ENV_CHECKLIST.md)
- [Task Tracker](docs/planning/TASK_TRACKER.md)
