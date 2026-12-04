import { Suspense } from "react";
import db from "../db";
import BoardClient from "./components/BoardClient";

export default function Home() {
  // No await here, so the page shell can prerender
  return (
    <Suspense fallback={<div>Loading board...</div>}>
      <Board />
    </Suspense>
  );
}

async function Board() {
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