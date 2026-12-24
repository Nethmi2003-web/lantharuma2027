# ලන්තෑරුම 2027 — SLIIT University Event Website

A cinematic, full-stack event website with a public-facing frontend and a secure role-based admin dashboard.

> **Note:** All event details (dates, venue, performers, sponsors, media) are placeholders until official information is provided. Replace them via the admin dashboard or API — nothing is hard-coded.

## Tech Stack

- **Client:** React 18 + Vite, Tailwind CSS, Framer Motion, React Router, Lucide React, Axios
- **Server:** Node.js + Express, MongoDB + Mongoose, JWT, bcryptjs, Cloudinary

## Project Structure

```
lantharuma-web/
├── client/          # React + Vite frontend (public site + admin dashboard)
├── server/          # Express REST API
├── docs/            # Additional documentation
└── package.json     # Root scripts (concurrently runs both)
```

## Getting Started

### Prerequisites

- Node.js ≥ 18
- MongoDB (local install or MongoDB Atlas URI)
- Cloudinary account (for image/video uploads — optional for local dev; URLs can be pasted instead)

### 1. Install dependencies

```bash
npm install            # root (concurrently)
cd client && npm install
cd ../server && npm install
```

### 2. Configure the server

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing tokens |
| `CLOUDINARY_*` | Cloudinary credentials (optional) |
| `CLIENT_URL` | Frontend origin for CORS (`http://localhost:5173`) |

### 3. Seed the database

```bash
cd server
npm run seed
```

Creates a default super admin:

- **Email:** `admin@lantharuma.local`
- **Password:** `ChangeMe123!` ← change immediately after first login

### 4. Run in development

```bash
# from repo root — runs client (:5173) and server (:5000) together
npm run dev

# or separately:
npm run dev:client
npm run dev:server
```

- Public site: http://localhost:5173
- Admin login: http://localhost:5173/admin/login
- API health: http://localhost:5000/api/health

## Roles & Permissions

| Role | Access |
|---|---|
| `super_admin` | Everything, including admin user management |
| `content_manager` | Event info, performers, gallery, announcements |
| `sponsor_manager` | Sponsors |
| `merchandise_manager` | Merchandise |

## API Overview

Public (no auth):

- `GET /api/content/public/event|performers|gallery|sponsors|merchandise|announcements`
- `POST /api/auth/login`

Protected (`Authorization: Bearer <token>`):

- `GET /api/content/stats`, `GET/PUT /api/content/event`
- CRUD: `/api/content/performers`, `/gallery`, `/sponsors`, `/merchandise`, `/announcements`
- Admin users: `/api/auth/admins` (super_admin only)
- `PUT /api/auth/password`

Media fields accept either a URL or a base64 data URL — data URLs are uploaded to Cloudinary automatically.

## Deployment

Client and server are independently deployable:

- **Client:** `cd client && npm run build` → deploy `client/dist` to any static host (Vercel/Netlify). Set the API base via the Vite proxy in production or an env-based axios baseURL.
- **Server:** `cd server && npm start` on any Node host (Railway, Render, VPS). Set env vars and ensure `MONGO_URI` points to production MongoDB.

## Placeholder Policy

The site intentionally ships with `[Placeholder]` content. Do not publish real event details until confirmed by the organizing committee. The official logo should replace `client/public/logo/logo.svg` when provided.
