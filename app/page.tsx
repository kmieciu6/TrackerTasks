'use client'

import TaskToolbar from "@/app/components/TaskToolbar";
import TaskList from "@/app/components/TaskList";
import {useEffect, useMemo, useState} from "react";
import {TaskDraft, TaskStatus, TrackerTask} from "@/app/lib/types";
import {loadTasks, saveTasks} from "@/app/lib/storage";
import {nextStatus, uid} from "@/app/lib/utils";
import TaskModal from "@/app/components/TaskModal";

export default function Page() {
    const [hydrated, setHydrated] = useState(false);
    const [tasks, setTasks] = useState<TrackerTask[]>([]);
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState<TaskStatus | "All">("All");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<TrackerTask | null>(null);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTasks(loadTasks());
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        saveTasks(tasks)
    }, [tasks, hydrated]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();

        return tasks
            .filter((t) => (status ==="All" ? true : t.status === status))
            .filter((t) => {
                if (!q) return true;
                return (
                    t.title.toLowerCase().includes(q) ||
                    (t.description?? "").toLowerCase().includes(q)
                );
            })
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }, [tasks, query, status]);

    function openCreate() {
        setEditing(null);
        setIsModalOpen(true);
    }

    function openEdit(task: TrackerTask) {
        setEditing(task);
        setIsModalOpen(true);
    }

    function upsert(draft: TaskDraft) {
        if (editing) {
            setTasks((prev) =>
                prev.map((t) => (t.id === editing.id ? { ...t, ...draft } : t))
            );
        } else {
            const next: TrackerTask = {
                id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : uid(),
                ...draft,
            };
            setTasks((prev) => [next, ...prev]);
        }
        setIsModalOpen(false);
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-50">
            <div className="mx-auto max-w-4xl px-4 py-10">
                <header className="mb-6">
                    <h1 className="text-2xl font-semibold">Tracker Tasks</h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Next.js + TypeScript + Tailwind
                    </p>
                </header>

                <TaskToolbar
                    query={query}
                    onQueryChange={setQuery}
                    status={status}
                    onStatusChange={setStatus}
                    total={tasks.length}
                    visible={filtered.length}
                    onAdd={openCreate}
                />
                <div className="mt-6">
                    {hydrated && (
                        <TaskList
                            tasks={filtered}
                            onRemove={(id: string) => setTasks((prev) => prev.filter((t) => t.id !== id))}
                            onToggleStatus={(id: string) =>
                                setTasks((prev) =>
                                    prev.map((t) => t.id === id
                                    ? { ...t, status: nextStatus(t.status) }
                                    : t
                                    )
                                )
                            }
                            onEdit={openEdit}
                        />
                    )}
                    <TaskModal
                        key={editing?.id ?? "create"}
                        open={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={upsert}
                        initial={editing}
                    />
                </div>
            </div>
        </main>
    );
}