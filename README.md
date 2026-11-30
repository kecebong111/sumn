# sumn.

UGM computer science open-source project directory.

## Structure

- `frontend/`: Next.js, TypeScript and Tailwind web app
- `backend/`: Next.js API app with auth and project routes
- `backend/database/`: Prisma schema/client, migrations and seed for Neon PostgreSQL

The backend follows a lightweight Clean Architecture: HTTP route → application use case → domain repository interface → Prisma infrastructure. The frontend requests data from the API and never connects to the database directly. Authentication uses Argon2 password hashes and opaque server-side sessions stored in PostgreSQL.

## Local setup

Use Node.js 20+ and pnpm. The root `.env` contains local credentials and is ignored by git. If you replace the Neon password, update `DATABASE_URL` there. The connection string shared in chat should be rotated in Neon before using this repo beyond the local demo.

```bash
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Frontend runs at http://localhost:3000 and API at http://localhost:4000. Without a database URL, the API responds with an empty project list.

Use `pnpm dev:web` or `pnpm dev:api` to run either app independently.
