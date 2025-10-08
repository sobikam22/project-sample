Digital Time Travel (India Edition)

Local full-stack prototype: React + Vite + Tailwind (frontend) with Node.js + Express (backend). Data is served from local JSON files (no external APIs).

Run locally
- Backend
  - cd backend
  - npm start
  - Serves http://localhost:5000

- Frontend
  - cd frontend
  - npm run dev
  - Opens http://localhost:3000 with proxy to backend under /api

Endpoints
- GET /api/news/:year
- GET /api/music/:year
- GET /api/media/:year

Data
Place JSON files in `backend/data/`:
- news.json
- music.json
- media.json

Each is an array of objects with at least fields: `year`, `title`, `description`, `image`, `details` (music items may also include `artist`, `genre`).

Replace with live APIs later
Swap the frontend axios URLs to point to your API, or have the backend load from an external API instead of local JSON.

