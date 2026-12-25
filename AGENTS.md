# Project Guidelines

## Architecture
- This repository is currently a minimal Node.js/Express scaffold. Although its package description says “PERN AI Expense Tracker,” there is no implemented expense-tracking or AI functionality yet.
- Backend entry point: `backend/server.js`. The only current route is `GET /api/health`, which returns `{ status: "ok" }`.
- `frontend/` is empty. PostgreSQL (`pg`) is a dependency, but the backend does not currently connect to or query a database.
- Keep backend implementation under `backend/` and frontend code under `frontend/` as those areas are added.

## Code Style
- The project uses JavaScript ES modules (`"type": "module"` in `package.json`); use `import`/`export`, `const`, double-quoted strings, and semicolons, matching `backend/server.js`.
- Use direct SQL through `pg` rather than introducing an ORM, consistent with the existing project guidance.

## Build and Test
- Install dependencies with `npm install`.
- Run the development server with `npm run dev`; start it with `npm start`.
- There are currently no test, build, lint, or type-check scripts, and no tests are present. Do not assume these commands exist.

## Integration Points
- `backend/server.js` loads environment variables with `dotenv/config` and configures Helmet, CORS, Express JSON parsing, and Morgan.
- `PORT` defaults to `5000`; `.env.example` documents `PORT` and `DATABASE_URL`.
- PostgreSQL settings belong in environment variables. Database access and other integrations have not yet been implemented.

## Security
- Never hard-code credentials. Keep local secrets in `.env`; `.gitignore` excludes environment files while allowing `.env.example`.
- When adding database queries, validate inputs and use parameterized SQL; never interpolate user-provided values into query strings.
- The current server has no authentication, authorization, or database access. Do not assume these protections or capabilities exist.