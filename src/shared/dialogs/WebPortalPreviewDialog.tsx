import { useRef, useState } from 'react';
import { SHARED_ASSETS, WEB_PORTAL_PREVIEW_CONTENT } from '../content/shell.content';
import { useMdDialogSync, type MdDialogElement } from './useMdDialogSync';

export function WebPortalPreviewDialog({
  open,
  onClose,
  onContactClick,
}: {
  open: boolean;
  onClose: () => void;
  onContactClick: () => void;
}) {
  const dialogRef = useRef<MdDialogElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  useMdDialogSync(dialogRef, open, onClose);

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '880px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-primary)] flex items-center justify-center shrink-0">
            <md-icon className="text-[24px]">language</md-icon>
          </span>
          <div>
            <div className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
              {WEB_PORTAL_PREVIEW_CONTENT.title}
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
              {WEB_PORTAL_PREVIEW_CONTENT.subtitle}
            </div>
          </div>
        </div>
        <md-icon-button aria-label={WEB_PORTAL_PREVIEW_CONTENT.closeLabel} onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="space-y-5">
        <div className="rounded-2xl overflow-hidden bg-[var(--md-sys-color-surface)]">
          {!imgFailed ? (
            <img
              src={SHARED_ASSETS.webScreenshot}
              alt={WEB_PORTAL_PREVIEW_CONTENT.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block"
            />
          ) : (
            <div className="h-[260px] flex flex-col items-center justify-center gap-2 p-4 text-[var(--md-sys-color-primary)]">
              <md-icon className="text-[40px]">web</md-icon>
              <span className="text-sm font-semibold">
                {WEB_PORTAL_PREVIEW_CONTENT.fallbackTitle}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WEB_PORTAL_PREVIEW_CONTENT.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[var(--md-sys-color-surface)] p-4 space-y-1"
            >
              <h4 className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                {item.title}
              </h4>
              <p className="text-xs leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div slot="actions" className="flex items-center gap-2">
        <md-text-button onClick={onClose}>{WEB_PORTAL_PREVIEW_CONTENT.closeLabel}</md-text-button>
        <md-filled-button
          onClick={() => {
            onClose();
            onContactClick();
          }}
        >
          {WEB_PORTAL_PREVIEW_CONTENT.ctaLabel}
        </md-filled-button>
      </div>
    </md-dialog>
  );
}
