import { historyEntries } from '../content/history';
import type { HistoryEntry } from '../types/content';

/**
 * Data boundary prepared for backend integration.
 * Once the API contract is agreed, change ONLY this function, e.g.:
 *   const res = await fetch(`${import.meta.env.VITE_API_URL}/history`);
 *   if (!res.ok) throw new Error(`HTTP ${res.status}`);
 *   return (await res.json()) as HistoryEntry[];
 * The History page already handles loading, error and empty states.
 */
export async function loadHistory(): Promise<HistoryEntry[]> {
  return [...historyEntries].sort((a, b) => b.year - a.year);
}
