// db/schema.ts

import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core";
import { defineRelations } from "drizzle-orm";

// 1. Users Table
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 2. Boards Table
export const boards = pgTable("boards", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  ownerId: uuid("owner_id").notNull().references(() => users.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 3. Columns Table
export const columns = pgTable("columns", {
  id: uuid("id").primaryKey().defaultRandom(),
  boardId: uuid("board_id").notNull().references(() => boards.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  position: integer("position").notNull(),
});

// 4. Tasks Table
export const tasks = pgTable("tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  columnId: uuid("column_id").notNull().references(() => columns.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  position: integer("position").notNull(),
  assigneeId: uuid("assignee_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Define all relations in one place
export const relations = defineRelations(
  { users, boards, columns, tasks }, // Pass your tables
  (r) => ({
    // 1. User Relationships
    users: {
      boards: r.many.boards(), // A user can own many boards
      tasks: r.many.tasks(),   // A user can be assigned many tasks
    },

    // 2. Board Relationships
    boards: {
      owner: r.one.users({
        from: r.boards.ownerId,
        to: r.users.id,
      }),
      columns: r.many.columns(), // A board has many columns
    },

    // 3. Column Relationships
    columns: {
      board: r.one.boards({
        from: r.columns.boardId,
        to: r.boards.id,
      }),
      tasks: r.many.tasks(), // A column has many tasks
    },

    // 4. Task Relationships
    tasks: {
      column: r.one.columns({
        from: r.tasks.columnId,
        to: r.columns.id,
      }),
      assignee: r.one.users({
        from: r.tasks.assigneeId,
        to: r.users.id,
      }),
    },
  })
);