"use client";
// app/components/BoardClient.tsx

import Column from "./Column";
import { useEffect, useMemo, useState } from "react";
import { BoardWithData, Task } from "../lib/types";
import { createTaskAction, moveTaskAction } from "../actions";

export default function BoardClient({ board }: Readonly<{ board: BoardWithData }>) {
  const [tasks, setTasks] = useState<Task[]>(board.columns.flatMap((col) => col.tasks));
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedValue, setDebouncedValue] = useState(searchQuery);

  // TODO: Extract the debouncing logic into a custom hook for reusability and cleaner code.
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchQuery);
    }, 300); // 300ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const handleAddTask = async (columnId: string, title: string, taskDescription: string) => {
    const savedTask = await createTaskAction(columnId, title, taskDescription);
    setTasks((prevTasks) => [...prevTasks, savedTask]);

  };

  const handleMoveTask = async (taskId: string, newColumnId: string) => {
    const previousTask = tasks.find((t) => t.id === taskId);
    if (!previousTask || previousTask.columnId === newColumnId) return;

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, columnId: newColumnId } : t))
    );

    try {
      const savedTask = await moveTaskAction(taskId, newColumnId);
      setTasks((prev) => prev.map((t) => (t.id === taskId ? savedTask : t)));
    } catch (error) {
      console.error("Failed to move task:", error);
      // Roll back to the exact state before the move
      setTasks((prev) => prev.map((t) => (t.id === taskId ? previousTask : t)));
      alert("Could not move the task.");
    }
  };

  const columnsWithTasks = useMemo(() => {
    if (!debouncedValue) {
      return board.columns.map((column) => ({
        ...column,
        tasks: tasks.filter((task) => task.columnId === column.id),
      }));
    }

    const filteredTasks = tasks.filter((task) => {
      const q = debouncedValue.toLowerCase().trim();
      const matchesTitle = task.title.toLowerCase().includes(q);
      const matchesDescription = task.description?.toLowerCase().includes(q) ?? false;

      return matchesTitle || matchesDescription;
    });

    return board.columns.map((column) => ({
      ...column,
      tasks: filteredTasks.filter((task) => task.columnId === column.id),
    }));
  }, [board.columns, debouncedValue, tasks]);

  return (
    <div className="flex flex-col flex-1 w-full">
      <header className="flex items-center justify-between w-full p-6 bg-zinc-200 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold">My Kanban Board</h1>
        <input
          type="text"
          placeholder="Search tasks..."
          className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </header>
      <main className="flex flex-col flex-1 w-full">
        <div className="flex flex-1 gap-4 overflow-x-auto p-6">
          {columnsWithTasks.map((column, index) => (
            <Column key={column.id} column={column} tasks={column.tasks} handleAddTask={handleAddTask} handleMoveTask={handleMoveTask}
              allColumns={board.columns} isFirstColumn={index === 0} />
          ))}
        </div>
      </main>
    </div>
  );
}