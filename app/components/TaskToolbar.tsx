'use client'

import {TaskStatus} from "@/app/lib/types";

type Props = {
    query: string;
    onQueryChange: (v: string) => void;
    status: TaskStatus | "All";
    onStatusChange: (v: TaskStatus | "All") => void;
    total: number;
    visible: number;
    onAdd: () => void;
};

const statuses: Array<TaskStatus | "All"> = ["All", "Todo", "Doing", "Done"];

export default function TaskToolbar({
        query,
        onQueryChange,
        status,
        onStatusChange,
        total,
        visible,
        onAdd,
    }: Props) {

    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-1 flex-col gap-3 md:flex-row">
                    <input
                        value={query}
                        onChange={(e) => onQueryChange(e.target.value)}
                        placeholder="Szukaj: tytuł / opis…"
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-600"
                    />

                    <select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value as TaskStatus | "All")}
                        className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-600"
                    >
                        {statuses.map((s) => (
                            <option key={s} value={s}>
                                {s === "All" ? "Wszystkie" : s}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-between gap-3 md:justify-end">
                    <div className="text-xs text-zinc-400">
                        Widoczne: <span className="text-zinc-200">{visible}</span> /{" "}
                        <span className="text-zinc-200">{total}</span>
                    </div>

                    <button
                        onClick={onAdd}
                        className="rounded-xl bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
                    >
                        + Dodaj
                    </button>
                </div>
            </div>
        </div>
    );
}