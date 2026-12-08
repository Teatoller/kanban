import React from 'react'
import { Column, Task } from '../lib/types';

export default function TaskCard({
  columns, task, onMove }: {
    readonly columns: Column[];
    readonly task: Task;
    readonly onMove: (taskId: string, newColumnId: string) => void
  }) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  return (
    <div className="bg-white dark:bg-zinc-700 rounded-lg shadow-sm p-3 border border-gray-200 dark:border-zinc-600 relative">
      <h3 className="font-semibold text-sm">{task.title}</h3>
      {/* {task.description && <p className="text-xs text-gray-500 mt-1">{task.description}</p>} */}
      {task.description && <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">{task.description}</p>}
      <button
        className="mt-2 text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        [Move To: ▾]
      </button>
      {isExpanded && (
        <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded shadow-lg z-10 p-2">
          {columns.map((col) => (
            <button
              key={col.id}
              onClick={() => {
                onMove(task.id, col.id);
                setIsExpanded(false);
              }}
              disabled={task.columnId === col.id} // Disable moving to the same column
              className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-zinc-700 rounded disabled:opacity-50"
            >
              {col.title}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
