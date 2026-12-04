# Daymark

Daymark is a full-stack task management application for organizing personal work. Create an account, manage tasks, and keep each user's task data private.

## Features

- Account registration, sign-in, and sign-out
- Create, edit, complete, and delete tasks
- Add task descriptions, due dates, and priority levels
- MongoDB-backed persistence with per-user task access
- Responsive React interface

## Technology

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** Signed session tokens in HTTP-only cookies

## Getting started

### Prerequisites

- Node.js and npm
- A running MongoDB instance or a MongoDB Atlas connection

### Configure the backend

In `task manager backend`, create a `.env` file from `.env.example` and set:

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | API server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/daymark` |
| `JWT_SECRET` | Private random secret, at least 32 characters | Set your own value |
| `CLIENT_ORIGIN` | Exact origin used to access the frontend | `http://localhost:5173` |

Install dependencies and start the API:

```powershell
cd "task manager backend"
npm install
npm run dev
```

### Configure the frontend

In a second terminal, install dependencies and start the Vite development server:

```powershell
cd taskfrontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. The development server proxies `/api` requests to `http://localhost:5000`. To use a different API URL, set `VITE_API_URL` in `taskfrontend/.env`.

## Available scripts

| Folder | Command | Purpose |
| --- | --- | --- |
| `task manager backend` | `npm run dev` | Run the API with automatic restarts |
| `task manager backend` | `npm start` | Run the API |
| `taskfrontend` | `npm run dev` | Start the frontend development server |
| `taskfrontend` | `npm run build` | Create a production build |
| `taskfrontend` | `npm run preview` | Preview the production build |
| `taskfrontend` | `npm run lint` | Check frontend code with Oxlint |

## API overview

All routes are prefixed with `/api`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/register` | Create an account |
| `POST` | `/auth/login` | Sign in |
| `POST` | `/auth/logout` | Sign out |
| `GET` | `/auth/me` | Get the current user |
| `GET` | `/tasks` | List the signed-in user's tasks |
| `POST` | `/tasks` | Create a task |
| `PATCH` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

## Production notes

Use a private `JWT_SECRET` and configure `CLIENT_ORIGIN` to match the deployed frontend's exact origin. Deploy the frontend and API on the same site and use HTTPS so secure, HTTP-only session cookies work as intended.