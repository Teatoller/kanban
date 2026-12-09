import 'dotenv/config';
import db from './index';
import { users, boards, columns, tasks } from './schema'; // Make sure to import all 4

async function seed() {
  console.log("Seeding database...");

  // 1. Clean up existing data first (in reverse order of foreign keys)
  await db.delete(tasks);
  await db.delete(columns);
  await db.delete(boards);
  await db.delete(users);

  console.log("Cleared existing data.");

  const passwordHash = process.env.USER_PASSWORD;
  if (!passwordHash) {
    throw new Error("USER_PASSWORD must be set to seed the database.");
  }

  // 2. Insert the dummy user
  const [dummyUser] = await db.insert(users).values({
    id: "00000000-0000-0000-0000-000000000000",
    username: "testuser",
    email: "test@example.com",
    passwordHash,
  }).returning();

  // 3. Insert the board
  const [dummyBoard] = await db.insert(boards).values({
    title: "My Kanban Board",
    ownerId: dummyUser.id,
  }).returning();

  // 4. Insert columns
  const [backlogCol, todoCol, inProgressCol, doneCol] = await db.insert(columns).values([
    { boardId: dummyBoard.id, title: "Backlog", position: 0 },
    { boardId: dummyBoard.id, title: "To Do", position: 1 },
    { boardId: dummyBoard.id, title: "In Progress", position: 2 },
    { boardId: dummyBoard.id, title: "Done", position: 3 },
  ]).returning();

  // 5. Insert tasks
  await db.insert(tasks).values([
    { columnId: backlogCol.id, title: "Task 1", description: "Setup DB", position: 1 },
    { columnId: todoCol.id, title: "Task 2", description: "Build UI", position: 2 },
    { columnId: inProgressCol.id, title: "Task 3", description: "Connect DB", position: 1 },
    { columnId: doneCol.id, title: "Task 4", description: "Deploy", position: 1 },
  ]);

  console.log("Database seeded successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});