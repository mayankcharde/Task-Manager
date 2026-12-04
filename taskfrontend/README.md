## Daymark

Daymark is a personal task manager with MongoDB-backed accounts and tasks.

## Run locally

1. Start MongoDB locally or create a MongoDB Atlas database.
2. In `task manager backend`, copy `.env.example` to `.env`, set `MONGODB_URI`, and replace `JWT_SECRET` with a private random secret that is at least 32 characters long. Start the API with `npm install` and `npm run dev`.
3. In `taskfrontend`, copy `.env.example` to `.env`. Set `VITE_API_URL` to the backend API URL (default: `http://localhost:5000/api`).
4. Start the frontend with `npm install` and `npm run dev`.

The backend's `CLIENT_ORIGIN` must match the frontend's browser origin exactly. The API uses credentialed HTTP-only cookies, so production deployments must use HTTPS and a same-site frontend/API deployment.

## Frontend layout

- `src/components/auth` — sign-in and account creation
- `src/components/dashboard` — task dashboard, composer, list, and editor
- `src/components/ui` — shared icons, brand, and alerts
- `src/lib/api.js` — shared API client
- `src/App.jsx` — session check and app-level view selection

Tailwind CSS handles component styling. `src/index.css` contains only the Tailwind import and small global defaults.
