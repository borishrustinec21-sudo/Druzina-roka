import { useEffect } from 'react';
import { site } from '../content/site';

/** Nastaví názov karty v prehliadači, napr. „Pravidlá · Družina roka“. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.brand}` : `${site.brand} · ${site.organizer}`;
  }, [title]);
}
