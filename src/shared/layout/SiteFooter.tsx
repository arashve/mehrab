import { SmartImage } from '../ui/SmartMedia';
import { useSiteContent } from '../content/SiteContentProvider';
import blakLogoUrl from '../../assets/images/blak_logo.svg';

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
  const { shell } = useSiteContent();
  const { brand, footer } = shell;
  return (
    <footer
      id="about"
      aria-label={footer.ariaLabel}
      className="mt-16 sm:mt-24 lg:mt-28 border-t border-[var(--md-sys-color-outline-variant)]/60 [direction:rtl]"
    >
      <div className="mx-auto max-w-[1320px] px-4 pb-8 pt-9 sm:px-8 sm:pt-12 md:pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.7fr_repeat(3,minmax(0,1fr))] lg:gap-12">
          <div className="col-span-2 max-w-[390px] lg:col-span-1">
            <a
              href="#home"
              aria-label={brand.homeAriaLabel}
              className="mb-5 inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]"
            >
              <SmartImage
                src={blakLogoUrl}
                alt=""
                wrapperClassName="relative h-12 w-12 overflow-hidden rounded-xl shrink-0"
                className="h-full w-full object-contain"
              />
              <span className="text-base font-bold text-[var(--md-sys-color-on-surface)]">
                {brand.companyShort}
              </span>
            </a>
            <p className="m-0 max-w-[360px] text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
              {footer.companyName}<br />
              {footer.description}
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              {footer.quickLinksHeading}
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li><a className={footerLinkClass} href="#home">{footer.homeLink}</a></li>
              <li>
                <button className={footerLinkClass} type="button" onClick={() => onNavigateTab('get-started')}>
                  {footer.aboutLink}
                </button>
              </li>
              <li>
                <button className={footerLinkClass} type="button" onClick={() => onNavigateTab('gallery')}>
                  {footer.galleryLink}
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label="محصولات مهرآب">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              {footer.productsHeading}
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <button className={footerLinkClass} type="button" onClick={onOpenWebPreview}>
                  {footer.webProductLink}
                </button>
              </li>
              <li>
                <button className={footerLinkClass} type="button" onClick={onOpenAppPreview}>
                  {footer.appProductLink}
                </button>
              </li>
              <li><a className={footerLinkClass} href="#capabilities">{footer.capabilitiesLink}</a></li>
            </ul>
          </nav>

          <nav aria-label="ارتباط با مهرآب">
            <h2 className="mb-4 mt-1 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
              {footer.contactHeading}
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <button className={footerLinkClass} type="button" onClick={onContactClick}>
                  {footer.supportButtonLabel}
                </button>
              </li>
              <li><a className={footerLinkClass} href="#products">{footer.unifiedPlatformsLink}</a></li>
              <li><a className={`${footerLinkClass}`} href="#home">{footer.backToTopLink}</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--md-sys-color-outline-variant)]/70 pt-5 text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)] sm:flex-row sm:items-center sm:justify-between">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
