# Brand ↔ Influencer Web App (React + Express + Google OAuth)

**Fixed build**: ready-to-run. You only need to enter your Google OAuth credentials in `backend/.env` (and optionally Mongo).

- Backend: Node.js (ESM), Express, Passport (Google OAuth 2.0), express-session, Mongoose (optional), CORS, morgan
- Frontend: CRA (React 19), React Router, Axios, Tailwind CSS
- Auth: Google OAuth via `/auth/google`, cookie sessions (`withCredentials`)
- Node: 20+ (works on Node 22)

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
# Fill GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (from Google Cloud Console, Web client)
npm install
npm start
```
Backend runs on **http://localhost:3001**

### 2) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm start
```
Frontend runs on **http://localhost:3000**

### Google Console settings
- Authorized JavaScript origins:
  - `http://localhost:3000`
  - `http://localhost:3001`
- Authorized redirect URIs:
  - `http://localhost:3001/auth/google/callback`

### Optional: MongoDB
Set `MONGODB_URI` in `backend/.env`. If omitted, an in-memory user store is used.

### Debugging
Visit `http://localhost:3001/_debug/auth` to verify env + callback URL.
