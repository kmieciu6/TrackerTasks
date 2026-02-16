export type TaskStatus = "Todo" | "Doing" | "Done";

export type TrackerTask = {
    id: string;
    title: string;
    status: TaskStatus;
    createdAt: string;
    description?: string;
}

export type TaskDraft = Omit<TrackerTask, "id">