import { ZodError } from "zod";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatError(error: any) {
  if (error instanceof ZodError) {
    return error.issues.map((e) => e.message).join(". ");
  } else {
    return typeof error?.message === "string"
      ? error.message
      : JSON.stringify(error);
  }
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export const avatarColors = [
  // "bg-primary/20 border-primary/30",
  // "bg-primary-shade-20/20 border-primary-shade-20/30",
  // "bg-primary-shade-40/20 border-primary-shade-40/30",
  // "bg-primary-shade-60/20 border-primary-shade-60/30",
  // "bg-white/30 border-white-shade-30",
  // "bg-blue-600",
  // "bg-lime-600",
  // "bg-green-600",
  // "bg-emerald-600",
  // "bg-cyan-600",
  // "bg-sky-600",
  // "bg-violet-600",
  // "bg-pink-600",
  // "bg-rose-600",
  // "bg-indigo-600",
  // "bg-fuchsia-600",
  "bg-primary"
];

export function getColorClass(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % avatarColors.length;
  return avatarColors[index];
}



export function getInitials(name: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((part) => part[0]?.toUpperCase())
    .join("")
    .slice(0, 2);
}

export const formatDate = (dateString: string | Date) => {
  if (!dateString) return null
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}