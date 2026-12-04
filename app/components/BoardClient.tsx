"use client"

import Column from "./Column";
import { useState } from "react";
import { BoardWithData, Task } from "../lib/types";

export default function BoardClient({ board }: Readonly<{ board: BoardWithData }>) {
  const [tasks, setTasks] = useState<Task[]>(board.columns.flatMap((col) => col.tasks));
  //   const [tasks, setTasks] = useState<Task[]>(
  //     board.columns.flatMap((col) => col.tasks)
  //   );

  const handleAddTask = (columnId: string, title: string, taskDescription: string) => {
    const newTask: Task = {
      id: `task-${tasks.length + 1}`,
      title: title.trim(),
      description: taskDescription.trim(),
      columnId,
      position: tasks.filter((task) => task.columnId === columnId).length + 1,
      assigneeId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTasks([...tasks, newTask]);
  };

  // Notice the .filter() inside columnsWithTasks.
  // Every time tasks changes, React re-renders the page and runs that .filter() for every column. For 6 tasks, it's instant. For 10,000 tasks, it would freeze the browser.
  // In React, this is the exact scenario where you would wrap columnsWithTasks in useMemo (your old friend from the search snippet) to cache the result.
  const columnsWithTasks = board.columns.map((column) => ({
    ...column,
    // TODO add useMemo here to cache the result of the filter for performance optimization
    // useMemo(() => tasks.filter((task) => task.columnId === column.id), [tasks, column.id]),           
    tasks: tasks.filter((task) => task.columnId === column.id),
  }));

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
            <Column key={column.id} column={column} tasks={column.tasks} handleAddTask={handleAddTask} />
          ))}
        </div>
      </main>
    </div>
  );
}