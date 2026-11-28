import { useState } from "react";
import Column from "./components/Column";
import { initialColumns, initialTasks } from "./lib/placeholder-data";

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);

  const columnsWithTasks = initialColumns.map((column) => ({
    ...column,
    tasks: tasks.filter((task) => task.columnId === column.id),
  }));

  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <head>
        <title>Kanban Board</title>
      </head>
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
            <Column key={column.id} column={column} tasks={column.tasks} />
          ))}
        </div>
      </main>
    </div>
  );
}