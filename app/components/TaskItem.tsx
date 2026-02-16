import {TrackerTask} from "@/app/lib/types";
import {formatDate, nextStatus} from "@/app/lib/utils";

type Props = {
    task: TrackerTask;
    onRemove: () => void;
    onToggleStatus: () => void;
    onEdit: () => void;
};

const badge: Record<TrackerTask["status"], string> = {
    Todo: "bg-blue-500/15 text-blue-200 border-blue-500/30",
    Doing: "bg-yellow-500/15 text-yellow-200 border-yellow-500/30",
    Done: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30",
};

export default function TaskItem({ task, onRemove, onToggleStatus, onEdit }: Props) {
    const next = nextStatus(task.status);

    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-semibold">{task.title}</h3>

                        <span className={`rounded-full border px-2 py-0.5 text-xs ${badge[task.status]}`}>
                          {task.status}
                        </span>

                        <span className="text-xs text-zinc-400">{formatDate(task.createdAt)}</span>
                    </div>

                    {task.description && (
                        <p className="mt-2 text-sm text-zinc-400 line-clamp-2">{task.description}</p>
                    )}
                </div>

                <div className="flex gap-2 md:shrink-0">

                    <button
                        onClick={onToggleStatus}
                        className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-800"
                    >
                        → {next}
                    </button>

                    <button
                        onClick={onEdit}
                        className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-800"
                    >
                        Edytuj
                    </button>

                    <button
                        onClick={onRemove}
                        className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-800"
                    >
                        Usuń
                    </button>
                </div>
            </div>
        </div>
    );
}