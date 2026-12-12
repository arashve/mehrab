import React, { useRef, useState } from 'react';
import { useSiteContent } from '../content/SiteContentProvider';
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
  const { shell } = useSiteContent();
  const contactCopy = shell.contact;
  const dialogRef = useRef<MdDialogElement | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useMdDialogSync(dialogRef, open, onClose);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError(contactCopy.nameRequiredError);
      return;
    }
    if (!isValidIranPhone(phone)) {
      setError(contactCopy.phoneInvalidError);
      return;
    }

    setError('');
    setName('');
    setPhone('');
    setNote('');
    onClose();
    onNotify(contactCopy.successMessage);
  };

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '520px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-3 sm:gap-4 w-full">
        <span className="min-w-0 flex-1 truncate text-base sm:text-lg font-bold text-[var(--md-sys-color-on-surface)]">
          {contactCopy.title}
        </span>
        <md-icon-button aria-label="بستن" onClick={onClose} className="shrink-0">
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <form id="contact-dialog-form" slot="content" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
          {contactCopy.lead}
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder={contactCopy.namePlaceholder}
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
            placeholder={contactCopy.phonePlaceholder}
            className="w-full rounded-2xl px-4 py-3 text-sm text-right tabular-nums bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={contactCopy.notePlaceholder}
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
        <md-text-button onClick={onClose}>{contactCopy.cancelLabel}</md-text-button>
        <md-filled-button
          onClick={() => {
            const form = document.getElementById('contact-dialog-form') as HTMLFormElement | null;
            form?.requestSubmit();
          }}
        >
          {contactCopy.submitLabel}
        </md-filled-button>
      </div>
    </md-dialog>
  );
}
