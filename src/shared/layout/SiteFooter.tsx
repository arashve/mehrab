import { BRAND_SHELL_COPY, FOOTER_CONTENT, SHARED_ASSETS } from '../content/shell.content';

type FooterTab = 'get-started' | 'gallery';

interface SiteFooterProps {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
  onNavigateTab: (tab: FooterTab) => void;
}

const footerLinkClass =
  'w-fit border-0 bg-transparent p-0 text-right text-sm text-[var(--md-sys-color-on-surface-variant)] transition-colors hover:text-[var(--md-sys-color-primary)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]';

export function SiteFooter({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
  onNavigateTab,
}: SiteFooterProps) {
  return (
    <footer
      id="about"
      aria-label={FOOTER_CONTENT.ariaLabel}
      className="mt-28 border-t border-[var(--md-sys-color-outline-variant)]/60  [direction:rtl]"
    >
      <div className="mx-auto max-w-[1320px] px-5 pb-8 pt-10 sm:px-8 sm:pt-12 md:pb-7">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_repeat(3,minmax(0,1fr))] lg:gap-12">
          <div className="max-w-[390px]">
            <a
              href="#home"
              aria-label={BRAND_SHELL_COPY.homeAriaLabel}
              className="mb-5 inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]"
            >
              <img
                src="/assets/aistudio/mehrab-logo-mark.png"
                alt=""
                className="h-12 w-12 object-contain"
              />
              <span className="text-base font-bold text-[var(--md-sys-color-on-surface)]">
                {BRAND_SHELL_COPY.companyShort}
              </span>
            </a>
            <p className="m-0 max-w-[360px] text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
              {FOOTER_CONTENT.companyName}<br />
              {FOOTER_CONTENT.description}
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              دسترسی سریع
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li><a className={footerLinkClass} href="#home">خانه</a></li>
              <li>
                <button className={footerLinkClass} type="button" onClick={() => onNavigateTab('get-started')}>
                  درباره مهرآب
                </button>
              </li>
              <li>
                <button className={footerLinkClass} type="button" onClick={() => onNavigateTab('gallery')}>
                  گالری
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label="محصولات مهرآب">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              محصولات
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <button className={footerLinkClass} type="button" onClick={onOpenWebPreview}>
                  پورتال تحت وب
                </button>
              </li>
              <li>
                <button className={footerLinkClass} type="button" onClick={onOpenAppPreview}>
                  اپلیکیشن اندروید
                </button>
              </li>
              <li><a className={footerLinkClass} href="#capabilities">امکانات سامانه</a></li>
            </ul>
          </nav>

          <nav aria-label="ارتباط با مهرآب">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              ارتباط
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <button className={footerLinkClass} type="button" onClick={onContactClick}>
                  ارتباط با پشتیبانی
                </button>
              </li>
              <li><a className={footerLinkClass} href="#products">بسترهای یکپارچه</a></li>
              <li><a className={`${footerLinkClass}`} href="#home">بازگشت به بالا</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--md-sys-color-outline-variant)]/70 pt-5 text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)] sm:flex-row sm:items-center sm:justify-between">
          <span>{FOOTER_CONTENT.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
