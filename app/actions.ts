"use server";

import db from "@/db";
import { tasks } from "@/db/schema";
import { sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createTaskAction(columnId: string, title: string, description: string) {
    const [newTask] = await db.insert(tasks).values({
        columnId,
        title: title.trim(),
        description: description.trim(),
        position: sql`COALESCE((SELECT MAX(position) FROM tasks WHERE column_id = ${columnId}), 0) + 1`,
        assigneeId: null,

    }).returning();

    revalidatePath(`/`);

    return {
        ...newTask,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
}