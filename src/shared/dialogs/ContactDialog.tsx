import React, { useRef, useState } from 'react';
import { CONTACT_DIALOG_CONTENT } from '../content/shell.content';
import { isValidIranPhone } from '../utils/phoneValidation';
import { useMdDialogSync, type MdDialogElement } from './useMdDialogSync';

export function ContactDialog({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}) {
  const dialogRef = useRef<MdDialogElement | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useMdDialogSync(dialogRef, open, onClose);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError(CONTACT_DIALOG_CONTENT.nameRequiredError);
      return;
    }
    if (!isValidIranPhone(phone)) {
      setError(CONTACT_DIALOG_CONTENT.phoneInvalidError);
      return;
    }

    setError('');
    setName('');
    setPhone('');
    setNote('');
    onClose();
    onNotify(CONTACT_DIALOG_CONTENT.successMessage);
  };

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '520px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-3 sm:gap-4 w-full">
        <span className="min-w-0 flex-1 truncate text-base sm:text-lg font-bold text-[var(--md-sys-color-on-surface)]">
          {CONTACT_DIALOG_CONTENT.title}
        </span>
        <md-icon-button aria-label="بستن" onClick={onClose} className="shrink-0">
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <form id="contact-dialog-form" slot="content" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
          {CONTACT_DIALOG_CONTENT.lead}
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder={CONTACT_DIALOG_CONTENT.namePlaceholder}
            className="w-full rounded-2xl px-4 py-3 text-sm bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />

          <input
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (error) setError('');
            }}
            placeholder={CONTACT_DIALOG_CONTENT.phonePlaceholder}
            className="w-full rounded-2xl px-4 py-3 text-sm text-right tabular-nums bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={CONTACT_DIALOG_CONTENT.notePlaceholder}
            className="w-full rounded-2xl px-4 py-3 text-sm resize-none bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />
        </div>

        {error && (
          <p className="text-xs font-medium text-[var(--md-sys-color-error)]">
            {error}
          </p>
        )}
      </form>

      <div slot="actions" className="flex flex-wrap items-center justify-end gap-2">
        <md-text-button onClick={onClose}>{CONTACT_DIALOG_CONTENT.cancelLabel}</md-text-button>
        <md-filled-button
          onClick={() => {
            const form = document.getElementById('contact-dialog-form') as HTMLFormElement | null;
            form?.requestSubmit();
          }}
        >
          {CONTACT_DIALOG_CONTENT.submitLabel}
        </md-filled-button>
      </div>
    </md-dialog>
  );
}
