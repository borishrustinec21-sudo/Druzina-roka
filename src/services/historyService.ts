import { historyEntries } from '../content/history';
import type { HistoryEntry } from '../types/content';

/**
 * Odtiaľto stránka História berie dáta. Teraz vracia súbor src/content/history.ts.
 * Keď bude hotové API, stačí zmeniť iba túto funkciu, napríklad:
 *   const res = await fetch(`${import.meta.env.VITE_API_URL}/history`);
 *   if (!res.ok) throw new Error(`HTTP ${res.status}`);
 *   return (await res.json()) as HistoryEntry[];
 * Stránka už vie ukázať načítavanie, chybu aj prázdny výsledok.
 */
export async function loadHistory(): Promise<HistoryEntry[]> {
  return [...historyEntries].sort((a, b) => b.year - a.year);
}
