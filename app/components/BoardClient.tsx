"use client"

import Column from "./Column";
import { useMemo, useState } from "react";
import { BoardWithData, Task } from "../lib/types";
import { createTaskAction } from "../actions";

export default function BoardClient({ board }: Readonly<{ board: BoardWithData }>) {
  const [tasks, setTasks] = useState<Task[]>(board.columns.flatMap((col) => col.tasks));

  const handleAddTask = async (columnId: string, title: string, taskDescription: string) => {
    const savedTask = await createTaskAction(columnId, title, taskDescription);
    setTasks((prevTasks) => [...prevTasks, savedTask]);

  };

  const handleMoveTask = (taskId: string, newColumnId: string) => {
    console.log("Move task", taskId, "to", newColumnId);
    // TODO: Implement the optimistic update + server action here next.
  };

  const columnsWithTasks = useMemo(() => {
    return board.columns.map((column) => ({
      ...column,
      tasks: tasks.filter((task) => task.columnId === column.id),
    }));
  }, [board.columns, tasks]);

  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <header className="flex items-center justify-between w-full p-6 bg-zinc-200 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold">My Kanban Board</h1>
        <input
          type="text"
          placeholder="Search tasks..."
          className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
      </header>
      <main className="flex flex-col flex-1 w-full">
        <div className="flex gap-4 overflow-x-auto p-6">
          {columnsWithTasks.map((column) => (
            <Column key={column.id} column={column} tasks={column.tasks} handleAddTask={handleAddTask} handleMoveTask={handleMoveTask}
              allColumns={board.columns} />
          ))}
        </div>
      </main>
    </div>
  );
}