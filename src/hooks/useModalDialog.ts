import { useEffect, useRef } from 'react';

/** Prepojí stav `open` s natívnym <dialog> (zamknutý fokus, Esc zatvorí, pozadie je neaktívne). */
export function useModalDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}
