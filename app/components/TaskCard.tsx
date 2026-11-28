import React from 'react'
import { Task } from '../lib/types';

export default function TaskCard({ task }: { readonly task: Task }) {
  return (
    <div>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
        <button>[⋯ ▾]</button>
    </div>
  )
}
