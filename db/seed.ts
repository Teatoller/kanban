import 'dotenv/config';
import db from './index';
import { users, boards } from './schema';

async function seed() {
  console.log("Seeding database...");

  const passwordHash = process.env.USER_PASSWORD;
  if (!passwordHash) {
    throw new Error("USER_PASSWORD must be set to seed the database.");
  }

  // 1. Insert a dummy user
  const [dummyUser] = await db.insert(users).values({
    id: "00000000-0000-0000-0000-000000000000",
    username: "testuser",
    email: "test@example.com",
    passwordHash,
  }).returning();

  console.log("Created user:", dummyUser.username);

  // 2. Insert a dummy board owned by this user
  await db.insert(boards).values({
    title: "My Kanban Board",
    ownerId: dummyUser.id,
  });

  console.log("Created board!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});