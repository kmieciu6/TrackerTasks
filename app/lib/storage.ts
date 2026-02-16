import {TrackerTask} from "@/app/lib/types";

const KEY = "trackerTasks:v1";

export function loadTasks(): TrackerTask[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(KEY);
        if(!raw) return [];
        const parsed = JSON.parse(raw) as TrackerTask[];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function saveTasks(tasks: TrackerTask[]) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(KEY, JSON.stringify(tasks));
}