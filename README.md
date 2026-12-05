***

# 📋 Kanban Board

A full-stack, interactive Kanban board application built with Next.js, React, TypeScript, PostgreSQL, and Drizzle ORM. 

## ✨ Features
- **Server Components**: Fetches data directly from the database to the UI with zero client-side fetching waterfalls.
- **Server Actions**: Handles mutations (adding tasks) safely on the server without needing separate API routes.
- **Type-Safe Database**: Uses Drizzle ORM for a fully typed database schema and relational queries.
- **Relational Data**: Properly normalized schema (`users`, `boards`, `columns`, `tasks`) with foreign key constraints.
- **Modern UI**: Responsive, accessible design using Tailwind CSS.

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
- [PostgreSQL](https://www.postgresql.org/) (running locally or via a cloud provider like Supabase/Neon)
- `npm` or `pnpm`

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/kanban.git
cd kanban
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root of your project and add the following variables. Replace the placeholders with your actual PostgreSQL credentials.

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

---

## 🧪 Testing
*(Note: Automated tests will be added in a future iteration.)*
Currently, this project relies on TypeScript compilation and Next.js strict mode to catch errors at build time. You can run a production build to verify types:
```bash
npm run build
```

## 📚 Architecture Notes
- **`app/page.tsx`**: A React Server Component that fetches the initial board state.
- **`app/components/BoardClient.tsx`**: A Client Component that handles local state (optimistic UI) and user interactions.
- **`app/actions.ts`**: Next.js Server Actions for database mutations.
- **`db/schema.ts`**: Drizzle ORM schema definitions and table relations.
- **`db/seed.ts`**: Idempotent script to reset and populate the database for development.

***
