# ClientFlow

ClientFlow is a production-style full-stack client management dashboard for small businesses. It brings clients, tasks, team visibility, activity history, and account management into one clean SaaS-style workspace designed to feel believable in a portfolio and practical in a real product shell.

## Highlights

- Polished marketing landing page and cohesive authenticated dashboard shell
- JWT authentication with protected routes and role-aware admin access
- Client management with search, filters, details, and activity logging
- Task management with priorities, due dates, related clients, and detail views
- Dashboard stats, charts, recent activity, and upcoming task widgets
- Team and admin user management with role and account status controls
- Account settings for profile updates and password changes
- Realistic Prisma seed data for demo-ready local setups

## Tech Stack

- Frontend: React, Vite, TypeScript, React Router, TanStack Query, React Hook Form, Zod, Tailwind CSS, shadcn/ui, Recharts
- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT, bcryptjs
- Database: PostgreSQL via local install or Docker

## Project Structure

```text
client/   Frontend application
server/   Express API, Prisma schema, and seed scripts
```

## Local Setup

### 1. Start PostgreSQL

Use Docker if you want a quick local database:

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5433`.

### 2. Configure environment variables

Backend:

```bash
cd server
copy .env.example .env
```

Frontend:

```bash
cd client
copy .env.example .env
```

Update values if your local database or ports differ.

### 3. Install dependencies

```bash
cd server
npm install
```

```bash
cd client
npm install
```

### 4. Run Prisma setup

```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

### 5. Start the apps

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Frontend runs on `http://localhost:5173` by default and expects the API at `http://localhost:4000/api`.

## Environment Variables

### `server/.env`

```env
PORT=4000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/clientflow?schema=public"
JWT_SECRET="replace-with-a-secure-secret"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:5173"
```

### `client/.env`

```env
VITE_API_URL="http://localhost:4000/api"
```

For production-style deployments, set:

- `VITE_API_URL` to your deployed backend API origin
- `CORS_ORIGIN` to your deployed frontend origin
- `DATABASE_URL` to your hosted PostgreSQL connection string
- `JWT_SECRET` to a strong secret

## Demo Credentials

These are development-only demo accounts seeded by `server/prisma/seed.ts`.

- Admin: `admin@clientflow.local` / `ChangeMe123!`
- Staff: `maya@clientflow.local` / `ChangeMe123!`

## Useful Commands

```bash
cd server && npm run lint
cd server && npm run prisma:generate
cd server && npm run prisma:seed
cd client && npm run build
cd server && npm run build
```

## Deployment Prep Notes

- The backend uses env-based CORS allowlisting through `CORS_ORIGIN`
- The frontend reads its API base URL from `VITE_API_URL`
- Prisma now uses `server/prisma.config.ts`, which removes the deprecated `package.json#prisma` warning path
- The codebase is ready for a typical split deployment setup such as:
  - Frontend on Vercel or Netlify
  - Backend on Render or Railway
  - PostgreSQL on Render, Railway, Neon, or Supabase

## Future Improvements

- Refresh tokens and stronger session management
- Pagination for larger datasets
- Richer dashboard analytics and reporting
- Invitation-based user onboarding
- Notifications and reminder flows

## Product Positioning

ClientFlow is intentionally scoped as a modern client operations platform for agencies, consultancies, and small teams that need structure without enterprise heaviness.
