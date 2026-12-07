// app/actions.ts
"use server";

import db from "@/db";
import { tasks } from "@/db/schema";
import { sql, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createTaskAction(columnId: string, title: string, description: string) {
    if (!title.trim()) throw new Error("Title is required");
    if (!description.trim()) throw new Error("Description is required");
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

export async function moveTaskAction(taskId: string, newColumnId: string) {
    if (!taskId || !newColumnId) {
        throw new Error("Task ID and new column ID are required");
    }

    const [updatedTask] = await db.update(tasks)
        .set({
            columnId: newColumnId,
            position: sql`COALESCE((SELECT MAX(position) FROM tasks WHERE column_id = ${newColumnId}), 0) + 1`,
            updatedAt: new Date(), // remove if your schema uses $onUpdate
        })
        .where(eq(tasks.id, taskId))
        .returning();

    if (!updatedTask) {
        throw new Error("Task not found");
    }

    revalidatePath("/");

    return {
        ...updatedTask,
        createdAt: updatedTask.createdAt.toISOString(),
        updatedAt: updatedTask.updatedAt.toISOString(),
    };
}