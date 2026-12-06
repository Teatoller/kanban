import React from 'react'
import { Task } from '../lib/types';

export default function TaskCard({ task }: { readonly task: Task }) {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm p-3 border border-gray-200 dark:border-zinc-700">
      <h3 className="font-semibold text-sm">{task.title}</h3>
      {task.description && <p className="text-xs text-gray-500 mt-1">{task.description}</p>}
      <button className="mt-2 text-gray-500 hover:text-gray-800">[⋯ ▾]</button>
    </div>
  )
}
