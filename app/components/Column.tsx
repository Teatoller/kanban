// Create components/Column.tsx: takes { column: Column; tasks: Task[] }, renders header with name + count, maps tasks to <TaskCard>, renders a + Add task button (non-functional).

import TaskCard from "./TaskCard";
import type { Column as ColumnType, Task } from '../lib/types';

export default function Column({ column, tasks, handleAddTask }: { readonly column: ColumnType; readonly tasks: Task[]; readonly handleAddTask: (columnId: string, taskTitle: string) => void }) {
  return (
    <div className="flex flex-col bg-zinc-100 dark:bg-zinc-800 rounded-md p-4 m-2 w-64">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{column.name}</h2>
        <span className="text-sm text-gray-500">{tasks.length}</span>
      </div>
      <div className="flex flex-col space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
      <button onClick={() => {handleAddTask(column.id, "New Task")}} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        + Add Task
      </button>
    </div>
  );
}