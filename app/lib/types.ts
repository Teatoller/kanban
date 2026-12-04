// Types for Kanban board application

export type Task = {
    id: string;
    title: string;
    description: string | null;
    columnId: string;
    position: number;
    assigneeId: string | null;
    createdAt: string;
    updatedAt: string;
}

export type Column = {
    id: string;
    boardId: string;
    title: string;
    position: number;
}

export type User = {
    id: string;
    username: string;
    email: string;
    createdAt: string;
    updatedAt: string;
}

export type Board = {
    id: string;
    title: string;
    ownerId: string;
    createdAt: string;
}

export type BoardWithData = Board & {
    columns: (Column & {
        tasks: Task[];
    })[];
}

// This manually lists the properties you expect. It works, but it has a major flaw: it doesn't scale
// type BoardWithData = {
//   id: string;
//   title: string;
//   columns: (ColumnType & { tasks: Task[] })[];
// };