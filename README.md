# SpaceHUB

SpaceHUB is a community app with public discovery, private groups, direct messaging, and voice rooms. The React app lives in `frontend/` and the Express API lives in `backend/`.

## Repository history

This repository imports two recovered source snapshots. The ZIP archives record September 14, 2026, as their file date and include these source revisions in their comments.

| Directory | Source archive | Revision |
| --- | --- | --- |
| `frontend/` | `SpaceHUB-frontend-main.zip` | `dcbf95fbf5d75a6ba2e065f758487f0285c5670a` |
| `backend/` | `SpaceHub-server-main.zip` | `65a32201daf0e2e2377595805021ce1ef17827ea` |

The Git history here records the import into this repository. The individual commits from the original repositories were unavailable in the snapshots. The December 1–19, 2026 dates were assigned to the import batches. The original development chronology is unavailable in the snapshots.

## Local setup

Use Node.js 22.12 or later in the Node 22 release line, npm, and a local PostgreSQL database. Run the backend and frontend in separate terminals.

### Backend

```sh
cd backend
cp .env.example .env
npm ci
npm run prisma:generate
```

Update `DATABASE_URL` in `backend/.env` to point to your development database. The recovered migration only creates the `users` table. Until a migration brings the database up to the current schema, use the following on a fresh, disposable local database.

```sh
npx prisma db push
npm run dev
```

The health endpoint is `http://localhost:5000/health`. For local Redis, run `docker compose -f compose.redis.yml up -d` in `backend/` and set `REDIS_URL=redis://127.0.0.1:6379`. The backend example lists the settings for email and uploads.

### Frontend

```sh
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Open `http://localhost:5173`. The API base URL ends in `/api/v1/`.

## Deployment

- For Vercel, set the project root to `frontend` and set `VITE_BASE_URL` to the deployed API URL, including `/api/v1/`. The SPA rewrite is in `frontend/vercel.json`.
- Run the backend on a Node host that supports WebSocket upgrades. Set the frontend origin in `CLIENT_URL` and configure `DATABASE_URL`, `JWT_SECRET`, and any service credentials through the host's environment settings. Resolve the schema migration and review chat access controls before exposing the API publicly.
- The old GitHub Actions workflow and systemd unit are preserved under `backend/` as deployment references. A GitHub Actions workflow for this repository belongs in root `.github/workflows/` and needs the new host settings and `backend/` working directory.
