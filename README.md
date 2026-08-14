# AI Career Guidance Platform

A full-stack platform to help students discover careers, take AI-powered
assessments, build resumes, follow roadmaps, and book mentor sessions.

**Stack:** React 19 + TypeScript + Vite + Tailwind (client) · Node.js + Express + MongoDB (server)

---

## What's included in this scaffold (Phase 1)

This is a **working, runnable foundation** — not the entire spec. It includes
one fully wired end-to-end slice of the app so every layer (routing, auth,
API, DB, UI) is proven to work together:

**Backend**
- Express app with CORS, cookies, centralized error handling
- MongoDB connection (Mongoose)
- `User` model with hashed passwords
- Full JWT auth: register, login, logout, refresh token (httpOnly cookie), profile
- Role-based access middleware (`protect`, `authorize`)
- `Career` model + full CRUD controller/routes (template for Course, Mentor, Blog, etc.)

**Frontend**
- Vite + React 19 + TypeScript + Tailwind, dark mode support
- Axios instance with automatic access-token refresh
- `AuthContext` (Context API) for global auth state
- React Hook Form + Zod validated Login page
- TanStack Query–powered Careers listing page
- Reusable UI (`Button`), layout (`Navbar`, `Footer`, `MainLayout`)
- Protected routes with role restrictions
- Landing page with Framer Motion animation

## Not yet built (Phase 2+, follow-up modules)

Course / Mentor / Blog / Assessment / Resume Builder / Roadmap Generator /
AI Chatbot / Admin Dashboard / Notifications / Cloudinary uploads / PDF export.
Each will follow the exact same pattern as the `Career` module: `model` →
`controller` → `routes` on the backend, `types` → `service` → `page` on the
frontend. Say **"Continue"** and I'll build the next module the same way.

---

## Getting started

### 1. Backend
\`\`\`bash
cd server
cp .env.example .env   # fill in MONGO_URI, JWT secrets, etc.
npm install
npm run dev             # http://localhost:5000
\`\`\`

### 2. Frontend
\`\`\`bash
cd client
cp .env.example .env
npm install
npm run dev              # http://localhost:5173
\`\`\`

### 3. Deployment targets
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

## Folder structure

\`\`\`
AI-Career-Guidance/
├── client/
│   └── src/
│       ├── api/          axios instance
│       ├── components/   ui, layout, forms, dashboard, career, mentor
│       ├── context/      AuthContext
│       ├── pages/        Home, Login, Careers, NotFound...
│       ├── routes/       AppRoutes, ProtectedRoute
│       ├── services/     authService, careerService
│       ├── styles/       Tailwind entry
│       └── types/        shared TS types
└── server/
    ├── config/           db.js
    ├── controllers/      authController, careerController
    ├── middleware/        authMiddleware, errorMiddleware
    ├── models/           User, Career
    ├── routes/           authRoutes, careerRoutes
    └── utils/            asyncHandler, ApiError, generateTokens
\`\`\`
