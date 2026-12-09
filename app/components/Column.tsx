import TaskCard from "./TaskCard";
import type { Column as ColumnType, Task } from '../lib/types';
import AddTaskForm from "./AddTaskForm";

export default function Column({
  column,
  tasks,
  handleAddTask,
  handleMoveTask,
  allColumns,
  isFirstColumn,
}: {
  readonly column: ColumnType;
  readonly tasks: Task[];
  readonly handleAddTask: (columnId: string, taskTitle: string, taskDescription: string) => void;
  readonly handleMoveTask: (taskId: string, newColumnId: string) => void;
  readonly allColumns: ColumnType[]
  readonly isFirstColumn: boolean;
}) {
  return (
    <div className="flex flex-col flex-1 min-w-64 bg-zinc-100 dark:bg-zinc-800 rounded-md p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{column.title}</h2>
        <span className="text-sm text-gray-500">{tasks.length}</span>
      </div>
      <div className="flex flex-col space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} columns={allColumns}
            onMove={handleMoveTask} />
        ))}
      </div>
      {isFirstColumn && (
        <AddTaskForm columnId={column.id} onAdd={handleAddTask} />
      )}
    </div>
  );
}