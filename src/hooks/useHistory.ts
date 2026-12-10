import { useCallback, useEffect, useState } from 'react';
import { loadHistory } from '../services/historyService';
import type { HistoryEntry } from '../types/content';

export type HistoryState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; entries: HistoryEntry[] };

/** Načíta históriu cez historyService (dnes lokálne dáta, neskôr API). */
export function useHistory() {
  const [state, setState] = useState<HistoryState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setState({ status: 'loading' });
    loadHistory()
      .then(entries => { if (active) setState({ status: 'ready', entries }); })
      .catch(() => { if (active) setState({ status: 'error' }); });
    return () => { active = false; };
  }, [attempt]);
  const reload = useCallback(() => setAttempt(a => a + 1), []);
  return { state, reload };
}
