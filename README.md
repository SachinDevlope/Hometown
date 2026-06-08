# 🏘️ Hometown Hub

A digital community platform that helps people reconnect with their hometowns,
villages, and local communities — built as a **single Next.js 15 application**.

## Tech stack

- **Next.js 15** (App Router, Server Components, Server Actions)
- **TypeScript** (strict)
- **Tailwind CSS** + **shadcn-style** UI primitives (Radix)
- **PostgreSQL** + **Prisma**
- **Auth**: bcrypt password hashing + signed JWT session in an **HttpOnly** cookie (`jose`), enforced by `middleware.ts`
- **Validation**: Zod

> This replaces the previous two-app setup (separate Next.js frontend + NestJS
> backend). The old code lives under `legacy/` and is excluded from the build.

## Project structure

```
hometown-hub/
├── prisma/
│   ├── schema.prisma        # All entities (User, Community, Membership, Post,
│   │                        # Comment, Event, EventAttendee, Notification,
│   │                        # Report, Category, Tag)
│   └── seed.ts              # Demo data (admin + sample communities)
├── src/
│   ├── middleware.ts        # Route protection (auth + role gating)
│   ├── app/
│   │   ├── (auth)/          # login, signup
│   │   ├── (app)/           # dashboard, communities, events, profile,
│   │   │                    # notifications, moderator, admin (protected shell)
│   │   ├── page.tsx         # Landing page
│   │   ├── layout.tsx       # Root layout + theme provider (dark mode)
│   │   └── globals.css
│   ├── actions/             # Server Actions (auth, communities)
│   ├── services/            # Server-only data access (Prisma queries)
│   ├── schemas/             # Zod validation schemas
│   ├── lib/
│   │   ├── auth/            # password, session, current-user/role guards
│   │   ├── db.ts            # Prisma client singleton
│   │   └── utils.ts
│   ├── components/
│   │   ├── ui/              # button, input, card, badge, label, textarea
│   │   ├── app/             # sidebar nav, user menu, app shell pieces
│   │   └── features/        # feature components (community)
│   └── generated/prisma/    # Generated Prisma client (gitignored)
└── legacy/                  # Retired frontend/ + backend/ (not built)
```

## Getting started

1. **Install**
   ```bash
   npm install
   ```
2. **Configure env** — copy `.env.example` to `.env` and set:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hometown_hub?schema=public"
   AUTH_SECRET="<openssl rand -base64 32>"
   ```
3. **Set up the database**
   ```bash
   npx prisma migrate dev --name init   # create tables
   npm run db:seed                       # optional demo data
   ```
4. **Run**
   ```bash
   npm run dev      # http://localhost:3000
   ```

Demo logins after seeding (password `Password123`):
`admin@hometownhub.dev` (ADMIN), `alice@hometownhub.dev` (USER).

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server |
| `npm run build` | `prisma generate` + production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run prisma:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed demo data |

## Implementation status

This is a phased rebuild against the PRD.

- ✅ **P0** — Single-app architecture, full DB schema, auth (register/login/logout,
  HttpOnly session, RBAC middleware), community system end-to-end
  (create → admin-approval → discover/search → join/leave), dashboard, profile.
- ✅ **P1** — Posts (create/edit/delete, global + community feed with cursor
  infinite-scroll, announcements, image URLs, post details), comments with
  nested replies (create/edit/delete), likes (optimistic, dedup-safe),
  events (create/edit/delete/join/leave, attendance, upcoming widget),
  notifications (bell + drawer + page, mark read / mark all read),
  activity logs + audit logs, structured community rules CRUD, and a working
  community-approval queue on the admin page.
- ⏳ **P2** — Full moderator dashboard, admin user/moderator management,
  abuse reports, membership-request approval, analytics.
- ⏳ **P3** — Avatar/image file upload, forgot/reset password, richer discovery.

### Notable P1 architecture notes

- **Server Actions** for every mutation (`src/actions/*`), all RBAC- and
  ownership-checked; **services** (`src/services/*`) hold server-only Prisma reads.
- **Likes** and **event joins** use Prisma transactions and tolerate the unique
  race (P2002) idempotently.
- **Feed pagination** is cursor-based; the client `Feed` lazy-loads via
  `IntersectionObserver` calling a `loadMorePosts` Server Action.
- **Activity/audit logging** (`src/lib/activity.ts`) and notification creation
  (`src/lib/notifications.ts`) are best-effort and never block a mutation.
