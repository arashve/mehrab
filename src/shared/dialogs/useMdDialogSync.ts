import { useEffect, type RefObject } from 'react';

export interface MdDialogElement extends HTMLElement {
  open: boolean;
  show: () => void;
  close: () => void;
}

/**
 * هوک همگام‌سازی وضعیت open بین ری‌اکت و وب‌کامپوننت <md-dialog>
 */
export function useMdDialogSync(
  ref: RefObject<MdDialogElement | null>,
  open: boolean,
  onClose: () => void
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleClosed = () => onClose();
    el.addEventListener('closed', handleClosed);
    return () => el.removeEventListener('closed', handleClosed);
  }, [ref, onClose]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (open && !el.open) {
      el.show();
    } else if (!open && el.open) {
      el.close();
    }
  }, [ref, open]);
}
