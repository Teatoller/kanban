"use client"

import React from 'react'

export default function AddTaskForm({ columnId, onAdd }: { readonly columnId: string; readonly onAdd: (columnId: string, taskTitle: string, taskDescription: string) => void }) {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [isOpen, setIsOpen] = React.useState(false);

    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const taskTitle = title.trim();
        const taskDescription = description.trim();
        if (!taskTitle) {
            alert('Task title cannot be empty');
            return;
        }
        if (!taskDescription) {
            alert('Task description cannot be empty');
            return;
        }
        console.log('Task Title:', taskTitle);
        console.log('Task Description:', taskDescription);

        if (title.trim() === '' || description.trim() === '') {
            alert('Please fill in both the title and description fields.');
            return;
        }
        onAdd(columnId, taskTitle, taskDescription);
        setTitle('');
        setDescription('');
        setIsOpen(false);
    }

    if (!isOpen) {
        return (
            <button onClick={() => setIsOpen(true)} className="w-full text-left p-2 text-gray-500 hover:bg-gray-100 rounded">
                + Add Task
            </button>
        );
    }
    return (
        <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
            <input ref={inputRef} type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} name='taskTitle' className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
            <textarea name='taskDescription' placeholder="Task Description" value={description} onChange={(e) => setDescription(e.target.value)} className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Add Task
            </button>
            <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
                Cancel
            </button>
        </form>
    )
}