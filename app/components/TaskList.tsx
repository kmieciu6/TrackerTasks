import {TrackerTask} from "@/app/lib/types";
import TaskItem from "@/app/components/TaskItem";

type Props ={
    tasks: TrackerTask[];
    onRemove: (id:string) => void;
    onToggleStatus: (id:string) => void;
    onEdit: (task: TrackerTask) => void;
}

export default function TaskList({ tasks, onRemove, onToggleStatus, onEdit }: Props) {
    if (tasks.length === 0) {
        return (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-8 text-center text-sm text-zinc-400">
                Brak wyników. Dodaj zadanie albo zmień filtry.
            </div>
        )
    }
    return (
        <>
            <div className="text-xl pb-3 text-center text-zinc-300">Lista</div>
            <div className="space-y-3">
                {tasks.map((t) => (
                    <TaskItem
                        key={t.id}
                        task={t}
                        onRemove={() => onRemove(t.id)}
                        onToggleStatus={() => onToggleStatus(t.id)}
                        onEdit={() => onEdit(t)}
                    />
                ))}
            </div>
        </>
    );
}