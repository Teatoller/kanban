***

# 📋 Kanban Board

**Live Demo:** [https://kanban-six-khaki.vercel.app/](https://kanban-six-khaki.vercel.app/)

A full-stack, interactive Kanban board application built with Next.js, React, TypeScript, PostgreSQL, and Drizzle ORM. 

## ✨ Features

- **Server Components** — Initial data fetch happens on the server, so the HTML ships with data already baked in.
- **Server Actions** — Mutations (add task, move task) run on the server with `revalidatePath` for cache invalidation.
- **Optimistic UI** — Moving a task updates the screen instantly, with error rollback if the server fails.
- **Type-Safe Database** — Drizzle ORM with a fully typed schema and relational queries (no N+1).
- **Relational Schema** — Normalized `users`, `boards`, `columns`, `tasks` tables with FK constraints and indexes.
- **Debounced Search** — Client-side filtering with `useDebounce` and `useMemo` for performance.
- **Loading & Error Boundaries** — `loading.tsx` (skeleton) and `error.tsx` (graceful failure) via Next.js file conventions.
- **Production Deploy** — Vercel frontend + Neon serverless PostgreSQL.

## 🛠 Tech Stack
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Styling**: Tailwind CSS

---

## 🚀 Getting Started

### Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [PostgreSQL](https://www.postgresql.org/) database (local or [Neon](https://neon.tech))provider like Supabase/Neon)
- `npm` or `pnpm`

### 1. Clone the Repository
```bash
git clone https://github.com/Teatoller/kanban.git
cd kanban
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root of your project and add the following variables. Replace the placeholders with your actual PostgreSQL credentials. 
**NOTE:** Drizzle does not work with NextJs.env.local

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/kanban_db"
USER_PASSWORD="dummy-password-for-seeding"
```

### 4. Database Setup (Migration & Seeding)
This project uses Drizzle Kit to push the schema to your database and a custom seed script to populate initial data.

**Step A: Create the tables**
```bash
npx drizzle-kit push
```

**Step B: Seed the database (creates a dummy user, board, and tasks)**
```bash
npx tsx db/seed.ts
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. You should see the Kanban board populated with data from your database.

<!-- https://kanban-six-khaki.vercel.app/ -->

---

## 🗄 Database Schema

users (id, username, email, password_hash, created_at, updated_at)
  └── boards (id, title, owner_id → users.id, created_at)
        └── columns (id, board_id → boards.id, title, position)
              └── tasks (id, column_id → columns.id, title, description, position, assignee_id → users.id, created_at, updated_at)

**Key constraints:**

- **columns.board_id →** ON DELETE CASCADE (deleting a board removes its columns)
- **tasks.column_id →** ON DELETE CASCADE (deleting a column removes its tasks)
- **tasks.assignee_id →** ON DELETE SET NULL (deleting a user keeps the task)
- **boards.owner_id →** ON DELETE RESTRICT (deleting a user is blocked if they own boards)

## 🧪 Testing
*(Note: Automated tests will be added in a future iteration.)*
Currently, this project relies on TypeScript compilation and Next.js strict mode to catch errors at build time. You can run a production build to verify types:
```bash
npm run build
```

## 📚 Architecture Notes
- **`app/page.tsx`**: A React Server Component that fetches the initial board state.
- **`app/loading.tsx`**: Skeleton loader, auto-wired via Next.js Suspense state.
- **`app/error.tsx`**: Error boundary with reset button.
- **`app/components/BoardClient.tsx`**: A Client Component that handles local state (optimistic UI) and user interactions.
- **`app/actions.ts`**: Next.js Server Actions for database mutations.
- **`db/schema.ts`**: Drizzle ORM schema definitions and table relations.
- **`db/seed.ts`**: Idempotent script to reset and populate the database for development.

***