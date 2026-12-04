# Daymark API

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI` to your local MongoDB connection string or an Atlas URI, and replace `JWT_SECRET` with a private random secret of at least 32 characters.
3. Install dependencies with `npm install` if needed.
4. Start the API with `npm run dev` from this folder.
5. Start the frontend separately with `npm run dev` from `../taskfrontend`.

The Vite development server proxies `/api` requests to `http://localhost:5000`. Configure `CLIENT_ORIGIN` to the exact browser origin that serves the frontend when deploying. In production, serve the frontend and API on the same site so the HTTP-only session cookie can be sent securely; HTTPS is required for secure cookies.

## API

- `POST /api/auth/register` — create an account and sign in
- `POST /api/auth/login` — sign in
- `POST /api/auth/logout` — revoke the current session and clear its cookie
- `GET /api/auth/me` — get the signed-in user
- `GET /api/tasks` — list the signed-in user's tasks
- `POST /api/tasks` — create a task
- `PATCH /api/tasks/:id` — update task fields
- `DELETE /api/tasks/:id` — delete a task

Passwords are hashed with bcrypt. Authentication uses a signed.  Every task query is scoped to the authenticated user.
