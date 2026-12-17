<img width="1920" height="869" alt="Welcome-back-—-Frostfall-12-18-2026_12_36_AM" src="https://github.com/user-attachments/assets/d8efaa20-36ba-42ee-b727-f508e7872a87" />



# Frostfall — Task Manager

A complete Next.js 15 + MySQL task manager with a premium winter-meets-autumn visual theme.

## Features

- Signup, login, logout and current-user endpoint
- Password hashing with bcrypt
- JWT stored in an HttpOnly cookie
- User-specific task ownership on every API operation
- Create, read, update and delete tasks
- Search, status filters and pagination
- Dashboard statistics and task completion progress
- Responsive UI with seasonal photo backgrounds
- Loading, empty, error and not-found states
- SQL schema included

## Requirements

- Node.js 20+
- MySQL 8+
- npm

## Setup (Windows CMD)

```cmd
npm install
```

Create a MySQL database and tables by running `database/schema.sql` in MySQL Workbench.

Copy `.env.example` to `.env.local` and add your own MySQL credentials and JWT secret:

```cmd
copy .env.example .env.local
```

Start the app:

```cmd
npm run dev
```

Open http://localhost:3000.

## Database

The SQL schema is in `database/schema.sql`. It creates:
- `users`: id, name, email, password, created_at
- `tasks`: id, title, description, status, user_id, created_at, updated_at

Task statuses are exactly `pending`, `in-progress`, and `completed`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/tasks` | List/search/filter/paginate tasks |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/[id]` | Read one task |
| PUT | `/api/tasks/[id]` | Update task |
| DELETE | `/api/tasks/[id]` | Delete task |

## Security notes

- Passwords are hashed; plain-text passwords are never stored.
- SQL statements use placeholders.
- Every task query is scoped by the authenticated `user_id`.
- The JWT cookie is HttpOnly, SameSite=Lax and Secure in production.
- For production deployment, use HTTPS and add CSRF/origin protection appropriate to your hosting setup.
- Never commit `.env.local`.

## Background images

The hero uses remote Unsplash image URLs. Internet access is required for those photos. The interface still has a gradient fallback if the images are unavailable.

## Troubleshooting

- If MySQL says `ECONNREFUSED`, check that MySQL Server is running and `DB_HOST`/`DB_PORT` are correct.
- If authentication fails after changing `JWT_SECRET`, log in again.
- If you change the SQL schema, restart the development server.
- Do not add `export const runtime` or `export const dynamic` to route files in this starter.
