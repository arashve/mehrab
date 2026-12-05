import React, { useEffect, useRef, useState } from 'react';
import {
  APP_HIGHLIGHTS,
  APP_SCREENSHOT_PATH,
  WEB_PORTAL_HIGHLIGHTS,
  WEB_SCREENSHOT_PATH,
} from '../data/mehrabData';

interface MdDialogElement extends HTMLElement {
  open: boolean;
  show: () => void;
  close: () => void;
}

function useMdDialogSync(
  ref: React.RefObject<MdDialogElement | null>,
  open: boolean,
  onClose: () => void
) {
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
    const normalizedPhone = phone
      .trim()
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/[\s-]/g, '');

    if (!name.trim()) {
      setError('لطفاً نام خود یا نام سازمان را وارد کنید.');
      return;
    }
    if (!/^(\+98|0)?9\d{9}$|^0\d{2,3}\d{7,8}$/.test(normalizedPhone)) {
      setError('لطفاً یک شماره تماس معتبر (مثلاً 09123456789) وارد کنید.');
      return;
    }
    setError('');
    setName('');
    setPhone('');
    setNote('');
    onClose();
    onNotify('درخواست ارتباط شما ثبت شد؛ تیم پشتیبانی مهرآب با شما تماس می‌گیرد.');
  };

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '520px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-4 w-full">
        <span className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
          ارتباط با پشتیبانی مهرآب
        </span>
        <md-icon-button aria-label="بستن" onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <form id="contact-dialog-form" slot="content" onSubmit={handleSubmit} className="space-y-4">
        <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
          شماره تماس و نام سازمان خود را ثبت کنید تا کارشناسان شرکت توسعه
          سازه‌های اطلاعاتی نوین مهرآب با شما تماس بگیرند.
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="نام و نام خانوادگی / نام سازمان"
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
            placeholder="09123456789"
            className="w-full rounded-2xl px-4 py-3 text-sm text-right tabular-nums bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />

          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="شرح کوتاه درخواست (اختیاری)"
            className="w-full rounded-2xl px-4 py-3 text-sm resize-none bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
          />
        </div>

        {error && (
          <p className="text-xs font-medium text-[var(--md-sys-color-error)]">
            {error}
          </p>
        )}
      </form>

      <div slot="actions" className="flex items-center gap-2">
        <md-text-button onClick={onClose}>انصراف</md-text-button>
        <md-filled-button
          onClick={() => {
            const form = document.getElementById(
              'contact-dialog-form'
            ) as HTMLFormElement | null;
            form?.requestSubmit();
          }}
        >
          ارسال درخواست
        </md-filled-button>
      </div>
    </md-dialog>
  );
}

export function SearchDialog({
  open,
  onClose,
  onSelectResult,
}: {
  open: boolean;
  onClose: () => void;
  onSelectResult: (action: 'app' | 'web' | 'contact') => void;
}) {
  const dialogRef = useRef<MdDialogElement | null>(null);
  const [query, setQuery] = useState('');
  useMdDialogSync(dialogRef, open, onClose);

  const items = [
    {
      id: 'app' as const,
      title: 'اپلیکیشن وصول مطالبات',
      subtitle: 'نسخه ۱.۰.۰ اندروید با طراحی متریال ۳',
      icon: 'android',
    },
    {
      id: 'web' as const,
      title: 'سامانه تحت وب مهرآب',
      subtitle: 'میز خدمت، کارتابل و گزارش‌گیری داینامیک',
      icon: 'language',
    },
    {
      id: 'contact' as const,
      title: 'ارتباط با پشتیبانی و مشاوره',
      subtitle: 'ثبت درخواست معرفی و استقرار استانی',
      icon: 'support_agent',
    },
  ].filter(
    (it) =>
      !query.trim() ||
      it.title.includes(query.trim()) ||
      it.subtitle.includes(query.trim())
  );

  return (
    <md-dialog
      ref={dialogRef}
      style={{ maxWidth: '520px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-4 w-full">
        <span className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
          جستجو در سامانه مهرآب
        </span>
        <md-icon-button aria-label="بستن" onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجو در اپلیکیشن، سامانه وب یا پشتیبانی..."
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
              موردی یافت نشد.
            </p>
          )}
        </div>
      </div>

      <div slot="actions">
        <md-text-button onClick={onClose}>بستن</md-text-button>
      </div>
    </md-dialog>
  );
}

export function AppPreviewDialog({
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
      style={{ maxWidth: '720px', width: 'calc(100vw - 32px)' }}
    >
      <div slot="headline" className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-primary)] flex items-center justify-center shrink-0">
            <md-icon className="text-[24px]">android</md-icon>
          </span>
          <div>
            <div className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
              اپلیکیشن اندرویدی وصول مطالبات
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] tabular-nums">
              نسخه ۱.۰.۰ · طراحی بومی Material Design 3
            </div>
          </div>
        </div>
        <md-icon-button aria-label="بستن" onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <div className="w-[210px] rounded-[28px] overflow-hidden bg-[#EBF1FF]">
            {!imgFailed ? (
              <img
                src={APP_SCREENSHOT_PATH}
                alt="نمایی کامل از اپلیکیشن اندرویدی وصول مطالبات مهرآب"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-auto block"
              />
            ) : (
              <div className="h-[340px] flex flex-col items-center justify-center gap-2 p-4 text-[var(--md-sys-color-primary)]">
                <md-icon className="text-[36px]">smartphone</md-icon>
                <span className="text-xs font-semibold text-center">
                  پیش‌نمایش اپلیکیشن وصول مطالبات
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="sm:col-span-7 space-y-3">
          {APP_HIGHLIGHTS.map((item) => (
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
        <md-text-button onClick={onClose}>بستن</md-text-button>
        <md-filled-button
          onClick={() => {
            onClose();
            onContactClick();
          }}
        >
          درخواست نسخه سازمانی
        </md-filled-button>
      </div>
    </md-dialog>
  );
}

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
              سامانه تحت وب مدیریت خدمات مشترکین مهرآب
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
              میز خدمت، گزارش‌گیری داینامیک، کارتابل و پایش لحظه‌ای
            </div>
          </div>
        </div>
        <md-icon-button aria-label="بستن" onClick={onClose}>
          <md-icon>close</md-icon>
        </md-icon-button>
      </div>

      <div slot="content" className="space-y-5">
        <div className="rounded-2xl overflow-hidden bg-[var(--md-sys-color-surface)]">
          {!imgFailed ? (
            <img
              src={WEB_SCREENSHOT_PATH}
              alt="نمای کامل سامانه تحت وب مدیریت خدمات مشترکین مهرآب"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block"
            />
          ) : (
            <div className="h-[260px] flex flex-col items-center justify-center gap-2 p-4 text-[var(--md-sys-color-primary)]">
              <md-icon className="text-[40px]">web</md-icon>
              <span className="text-sm font-semibold">
                پورتال تحت وب سامانه مهرآب
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WEB_PORTAL_HIGHLIGHTS.map((item) => (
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
        <md-text-button onClick={onClose}>بستن</md-text-button>
        <md-filled-button
          onClick={() => {
            onClose();
            onContactClick();
          }}
        >
          درخواست دموی سامانه وب
        </md-filled-button>
      </div>
    </md-dialog>
  );
}
