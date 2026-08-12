# AbleSpace — Full Stack Developer Assessment

Task management app built with Next.js (App Router) + Tailwind CSS on the
frontend and NestJS + TypeORM + SQLite on the backend, per the assessment
brief.

## Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** NestJS, TypeORM, SQLite (zero external DB setup required —
  see "Database choice" below)
- **Validation:** `class-validator` DTOs on every write endpoint

## Project structure

```
backend/
  src/
    tasks/           # entity, DTOs, service, controller, module
    auth/             # guest login endpoint
    app.module.ts
    main.ts
frontend/
  app/
    page.tsx           # Guest Login screen
    tasks/page.tsx      # Task board (3 status columns)
    layout.tsx
  components/           # Button, TaskCard, TaskColumn, TaskForm, ThemeToggle,
                          ThemeProvider, GuestAuthProvider — all reusable,
                          none page-specific
  lib/
    api.ts               # typed fetch client for the backend
    types.ts             # shared Task/GuestUser types matching backend DTOs
```

## Running locally

**Backend** (from `backend/`):
```bash
npm install
npm run dev
```
Runs on `http://localhost:3001/api`. SQLite database file is created
automatically on first run — no setup needed.

**Frontend** (from `frontend/`, in a second terminal):
```bash
npm install
npm run dev
```
Runs on `http://localhost:3000`. Set `NEXT_PUBLIC_API_URL` if the backend
isn't on `localhost:3001` (see `.env.example` in `frontend/`).

Then open `http://localhost:3000`, click **Continue as Guest**, and use the
task board.

## Database choice

SQLite, via TypeORM — chosen because the brief allows "any database of your
choice" and it requires zero setup for whoever's reviewing this (no need to
install/run Postgres or MongoDB locally). Swapping to Postgres/MongoDB is a
small change confined to `app.module.ts`'s `TypeOrmModule.forRoot(...)`
call — nothing in the entity, service, or controller layer is
SQLite-specific.

## Features implemented against the brief

- ✅ Task Management System (create, list, move between statuses, delete)
- ✅ Guest Login — persists across refresh via localStorage, scopes tasks to
  the guest's id server-side
- ✅ Theme support — light/dark toggle, persisted, applied via an
  inline pre-hydration script so there's no flash of the wrong theme on load
- ✅ Reusable components — `Button`, `TaskCard`, `TaskColumn`, `TaskForm`,
  `ThemeToggle` are all generic, none hard-code page content
- ✅ Clean NestJS APIs — `tasks` and `auth` as separate modules, DTOs with
  `class-validator`, global `ValidationPipe` (whitelist + strict)
- ✅ Responsive — board layout stacks to a single column below `md`
  breakpoint; login card is fixed-width and centers on any viewport

## Documented deviations from the Figma design

- **"Login with Google" button is visual-only, not wired to real OAuth.**
  The brief's Guest Login flow is fully functional; implementing real Google
  OAuth would need a registered OAuth client and callback infrastructure
  that's out of scope for an assessment build. The button is present and
  styled to match Figma, disabled with an explanatory `title` tooltip.
- **Task board layout (columns, cards) was built from the brief's written
  requirements, not a Figma screen I had visibility into at build time.**
  Only the Guest Login screen's Figma design was available when this was
  built. [Lahari: replace this line, or remove it, once you've applied any
  further screenshots for the board screen — see "Next steps" below.]

## Next steps for full design-fidelity

1. Compare the running Guest Login screen (`/`) against the Figma login
   frame — colors, spacing, and copy were matched from the screenshot
   provided during development.
2. Screenshot the **task board / Caseload / dashboard screens** from Figma
   (light + dark, mobile + desktop) and adjust `app/tasks/page.tsx` and
   `components/TaskCard.tsx` / `TaskColumn.tsx` to match — column colors,
   card styling, and spacing in the current build are a clean default, not
   yet checked against Figma.
3. Note any further intentional deviations here before submitting.

## Part 2 — Product Understanding

Not included in this build — see the assessment brief: explore the
AbleSpace **Take Data** screen under the **Caseload** tab in the actual
AbleSpace product, and submit a separate document or video walkthrough of
that workflow with UX/functionality observations.
