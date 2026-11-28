import Column from "./components/Column";

export default function Home() {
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
          <Column
            column={{
              id: "column-1",
              boardId: "board-1",
              name: "To Do",
              position: 1,
            }}
            tasks={[
              {
                id: "task-1",
                title: "Task 1",
                description: "Description for Task 1",
                columnId: "column-1",
                position: 1,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
              {
                id: "task-2",
                title: "Task 2",
                description: "Description for Task 2",
                columnId: "column-1",
                position: 2,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
            ]}
          />
          <Column
            column={{
              id: "column-    2",
              boardId: "board-1",
              name: "In Progress",
              position: 2,
            }}
            tasks={[
              {
                id: "task-3",
                title: "Task 3",
                description: "Description for Task 3",
                columnId: "column-2",
                position: 1,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
              {
                id: "task-4",
                title: "Task 4",
                description: "Description for Task 4",
                columnId: "column-2",
                position: 2,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
            ]}
          />
          <Column
            column={{
              id: "column-3",
              boardId: "board-1",
              name: "Done",
              position: 3,
            }}
            tasks={[
              {
                id: "task-5",
                title: "Task 5",
                description: "Description for Task 5",
                columnId: "column-3",
                position: 1,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
              {
                id: "task-6",
                title: "Task 6",
                description: "Description for Task 6",
                columnId: "column-3",
                position: 2,
                assigneeId: null,
                createdAt: '2026-11-28T11:42:00Z',
                updatedAt: '2026-11-28T11:42:00Z',
              },
            ]}
          />
        </div>
      </main>
    </div>
  );
}