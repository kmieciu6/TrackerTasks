"use client";

import { useMemo, useState } from "react";
import type { TrackerTask, TaskDraft, TaskStatus } from "@/app/lib/types";

type Props = {
    open: boolean;
    onClose: () => void;
    onSubmit: (draft: TaskDraft) => void;
    initial: TrackerTask | null; // null = create
};

const statuses: TaskStatus[] = ["Todo", "Doing", "Done"];

export default function TaskModal({ open, onClose, onSubmit, initial }: Props) {
    const isEdit = Boolean(initial);

    const initialDraft: TaskDraft = useMemo(
        () => ({
            title: initial?.title ?? "",
            status: initial?.status ?? "Todo",
            createdAt: initial?.createdAt ?? new Date().toISOString(),
            description: initial?.description ?? "",
        }),
        [initial]
    );

    const [draft, setDraft] = useState<TaskDraft>(initialDraft);
    const [error, setError] = useState("");

    if (!open) return null;

    function submit() {
        const title = draft.title.trim();
        if (!title) {
            setError("Tytuł jest wymagany.");
            return;
        }

        onSubmit({
            ...draft,
            title,
            description: draft.description?.trim() || undefined,
        });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70" onClick={onClose} />

            <div className="relative w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-xl">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            {isEdit ? "Edytuj zadanie" : "Dodaj zadanie"}
                        </h2>
                        <p className="mt-1 text-sm text-zinc-400">
                            Title + status + opis (opcjonalnie)
                        </p>
                    </div>

                    <button
                        className="rounded-xl border border-zinc-800 px-3 py-2 text-sm hover:bg-zinc-900"
                        onClick={onClose}
                    >
                        Zamknij
                    </button>
                </div>

                <div className="mt-4 grid gap-3">
                    <label className="grid gap-1 text-sm">
                        <span className="text-zinc-300">Tytuł</span>
                        <input
                            value={draft.title}
                            onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                            className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 outline-none focus:border-zinc-600"
                            placeholder="np. Zrobić landing"
                            autoFocus
                        />
                    </label>

                    <div className="grid gap-2 md:grid-cols-2">
                        <label className="grid gap-1 text-sm">
                            <span className="text-zinc-300">Status</span>
                            <select
                                value={draft.status}
                                onChange={(e) =>
                                    setDraft((p) => ({ ...p, status: e.target.value as TaskStatus }))
                                }
                                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 outline-none focus:border-zinc-600"
                            >
                                {statuses.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="grid gap-1 text-sm">
                            <span className="text-zinc-300">Data</span>
                            <input
                                type="date"
                                value={new Date(draft.createdAt).toISOString().slice(0, 10)}
                                onChange={(e) => {
                                    const iso = new Date(e.target.value + "T12:00:00").toISOString();
                                    setDraft((p) => ({ ...p, createdAt: iso }));
                                }}
                                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 outline-none focus:border-zinc-600"
                            />
                        </label>
                    </div>

                    <label className="grid gap-1 text-sm">
                        <span className="text-zinc-300">Opis (opcjonalnie)</span>
                        <textarea
                            value={draft.description ?? ""}
                            onChange={(e) =>
                                setDraft((p) => ({ ...p, description: e.target.value }))
                            }
                            className="min-h-24 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 outline-none focus:border-zinc-600"
                            placeholder="np. co trzeba zrobić, linki, uwagi…"
                        />
                    </label>

                    {error && (
                        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
                            {error}
                        </div>
                    )}

                    <div className="mt-2 flex justify-end gap-2">
                        <button
                            onClick={onClose}
                            className="rounded-xl border border-zinc-800 px-4 py-2 text-sm hover:bg-zinc-900"
                        >
                            Anuluj
                        </button>
                        <button
                            onClick={submit}
                            className="rounded-xl bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
                        >
                            {isEdit ? "Zapisz" : "Dodaj"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}