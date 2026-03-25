import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const statusBadge: Record<string, string> = {
  "checked-in": "badge-checked-in",
  "checked-out": "badge-checked-out",
  scheduled: "badge-scheduled",
  vip: "badge-vip",
};

export const statusLabel: Record<string, string> = {
  "checked-in": "Checked In",
  "checked-out": "Checked Out",
  scheduled: "Scheduled",
  vip: "VIP",
};

export const formatDate = (dateString: string | undefined) => {
  if (!dateString) return "—";
  const date = new Date(dateString);
  return isNaN(date.getTime())
    ? "Invalid Date"
    : date.toLocaleDateString("en-IN");
};
