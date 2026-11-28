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
    name: string;
    position: number;
}

export type User = {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    updatedAt: string;
}

export type Board = {
    id: string;
    name: string;
    ownerId: string;
    createdAt: string;
}