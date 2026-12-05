import { useRef, useState } from 'react';
import { SEARCH_DIALOG_CONTENT, type SearchActionId } from '../content/shell.content';
import { useMdDialogSync, type MdDialogElement } from './useMdDialogSync';

export function SearchDialog({
  open,
  onClose,
  onSelectResult,
}: {
  open: boolean;
  onClose: () => void;
  onSelectResult: (action: SearchActionId) => void;
}) {
  const dialogRef = useRef<MdDialogElement | null>(null);
  const [query, setQuery] = useState('');
  useMdDialogSync(dialogRef, open, onClose);

  const trimmed = query.trim();
  const items = SEARCH_DIALOG_CONTENT.items.filter(
    (item) => !trimmed || item.title.includes(trimmed) || item.subtitle.includes(trimmed)
  );

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '520px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-4 w-full">
        <span className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
          {SEARCH_DIALOG_CONTENT.title}
        </span>
        <md-icon-button aria-label={SEARCH_DIALOG_CONTENT.closeLabel} onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={SEARCH_DIALOG_CONTENT.placeholder}
          className="w-full rounded-full px-5 py-3 text-sm bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
        />

        <div className="space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectResult(item.id);
              }}
              className="relative overflow-hidden w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-primary-container)]/60 p-3.5 flex items-center gap-3.5 text-right transition-colors cursor-pointer"
            >
              <md-ripple />
              <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-primary)] flex items-center justify-center shrink-0">
                <md-icon>{item.icon}</md-icon>
              </span>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                  {item.title}
                </div>
                <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                  {item.subtitle}
                </div>
              </div>
            </button>
          ))}
          {items.length === 0 && (
            <p className="text-center text-xs text-[var(--md-sys-color-on-surface-variant)] py-6">
              {SEARCH_DIALOG_CONTENT.emptyText}
            </p>
          )}
        </div>
      </div>

      <div slot="actions">
        <md-text-button onClick={onClose}>{SEARCH_DIALOG_CONTENT.closeLabel}</md-text-button>
      </div>
    </md-dialog>
  );
}
