import db from "../db";
import BoardClient from "./components/BoardClient";

export default async function Home() {
  const board = await db.query.boards.findFirst({
    where: {
      title: "My Kanban Board",
    },
    with: {
      columns: {
        with: {
          tasks: true,
        },
      },
    },
  });

  if (!board) {
    return <div>No board found.</div>;
  }

  const serializedBoard = {
    ...board,
    createdAt: board.createdAt.toISOString(),
    columns: board.columns.map((col) => ({
      ...col,
      tasks: col.tasks.map((task) => ({
        ...task,
        createdAt: task.createdAt.toISOString(),
        updatedAt: task.updatedAt.toISOString(),
      })),
    })),
  };

  return <BoardClient board={serializedBoard} />;
}