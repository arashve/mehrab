import { useRef } from 'react';
import { SHARED_ASSETS } from '../content/shell.content';
import { useSiteContent } from '../content/SiteContentProvider';
import { SmartImage } from '../ui/SmartMedia';
import { useMdDialogSync, type MdDialogElement } from './useMdDialogSync';

export function AppPreviewDialog({
  open,
  onClose,
  onContactClick,
}: {
  open: boolean;
  onClose: () => void;
  onContactClick: () => void;
}) {
  const { shell } = useSiteContent();
  const copy = shell.appPreview;
  const dialogRef = useRef<MdDialogElement | null>(null);
  useMdDialogSync(dialogRef, open, onClose);

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '720px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-3 sm:gap-4 w-full">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-primary)] flex items-center justify-center shrink-0">
            <md-icon className="text-[24px]">android</md-icon>
          </span>
          <div className="min-w-0">
            <div className="text-base sm:text-lg font-bold text-[var(--md-sys-color-on-surface)] truncate">
              {copy.title}
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] tabular-nums truncate">
              {copy.subtitle}
            </div>
          </div>
        </div>
        <md-icon-button aria-label={copy.closeLabel} onClick={onClose} className="shrink-0">
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <SmartImage
            src={SHARED_ASSETS.appScreenshot}
            alt={copy.imageAlt}
            priority
            wrapperClassName="relative w-[175px] sm:w-[210px] aspect-[9/16] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[var(--md-sys-color-primary-container)]"
            className="w-full h-full object-cover block"
            fallback={
              <div className="h-[340px] flex flex-col items-center justify-center gap-2 p-4 text-[var(--md-sys-color-primary)]">
                <md-icon className="text-[36px]">smartphone</md-icon>
                <span className="text-xs font-semibold text-center">
                  {copy.fallbackTitle}
                </span>
              </div>
            }
          />
        </div>

        <div className="sm:col-span-7 space-y-3">
          {copy.highlights.map((item) => (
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

      <div slot="actions" className="flex flex-wrap items-center justify-end gap-2">
        <md-text-button onClick={onClose}>{copy.closeLabel}</md-text-button>
        <md-filled-button
          onClick={() => {
            onClose();
            onContactClick();
          }}
        >
          {copy.ctaLabel}
        </md-filled-button>
      </div>
    </md-dialog>
  );
}
