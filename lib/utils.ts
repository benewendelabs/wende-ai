// Wende.ai — Utilitaires généraux
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Fusion de classes Tailwind sans conflits
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Formater un nombre de crédits
export function formatCredits(credits: number): string {
  return credits % 1 === 0 ? credits.toString() : credits.toFixed(1);
}

// Tronquer un texte
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

// Délai (utile pour le debounce/retry)
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
