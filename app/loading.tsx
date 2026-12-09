export default function Loading() {
    // TODO: Add a skeleton loader for the board, columns, and tasks to improve user experience during loading.
    return (
        <div className="flex flex-col flex-1 w-full animate-pulse p-6">
            <div className="h-8 w-64 bg-gray-300 dark:bg-zinc-800 rounded mb-6"></div>
            <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="w-64 h-96 bg-gray-200 dark:bg-zinc-800 rounded-md"></div>
                ))}
            </div>
        </div>
    );
}