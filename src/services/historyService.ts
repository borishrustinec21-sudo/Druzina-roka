import { historyEntries } from '../content/history';
import type { HistoryEntry } from '../types/content';

/**
 * Data boundary prepared for backend integration.
 * Once the contract is agreed, change ONLY this function to fetch('/api/history').
 * No fake authentication or network request is made in the frontend demo.
 */
export async function loadHistory(): Promise<HistoryEntry[]> {
  return historyEntries;
}
