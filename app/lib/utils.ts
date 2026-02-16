import type { TaskStatus } from "./types";

export function uid() {
    return Math.random().toString(16).slice (2) + Date.now().toString(16);
}

export function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("pl-PL", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });
} {}

export function nextStatus(status: TaskStatus): TaskStatus {
    switch (status) {
        case "Todo":
            return "Doing";
        case "Doing":
            return "Done";
        case "Done":
            return "Todo";
    }
}