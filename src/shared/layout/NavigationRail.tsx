import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BRAND_SHELL_COPY,
  RAIL_ITEMS,
  SHARED_ASSETS,
  type NavTabId,
} from '../content/shell.content';
import { prefetchRouteOnIntent } from '../media/mediaPrefetch';
import { M3_EXPRESSIVE_SPRINGS, M3_SPRING } from '../motion/M3Motion';
import { ThemeToggleButton, type ThemeRevealOrigin } from './ThemeToggleButton';

interface NavigationRailProps {
  activeItem: NavTabId;
  isSearchOpen: boolean;
  onSelectItem: (id: NavTabId) => void;
  onToggleSearch: () => void;
  isDark: boolean;
  onToggleTheme: (origin: ThemeRevealOrigin) => void;
}

export function NavigationRail({
  activeItem,
  isSearchOpen,
  onSelectItem,
  onToggleSearch,
  isDark,
  onToggleTheme,
}: NavigationRailProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleDrawerNavigate = (id: NavTabId) => {
    setDrawerOpen(false);
    onSelectItem(id);
  };

  const handleToggleSearchFromHeader = () => {
    setDrawerOpen(false);
    onToggleSearch();
  };

  return (
    <>
      {/* ریل ناوبری دسکتاپ متریال ۳ (لبه راست در چیدمان راست‌به‌چپ) */}
      <aside
        aria-label={BRAND_SHELL_COPY.railAriaLabel}
        className="hidden md:flex fixed top-0 right-0 bottom-0 z-50 w-[88px] flex-col items-center justify-between py-5 bg-[var(--md-sys-color-surface-container-low)] transition-colors duration-200"
      >
        <div className="flex flex-col items-center gap-6 w-full">
          <button
            type="button"
            onClick={() => onSelectItem('home')}
            onMouseEnter={() => prefetchRouteOnIntent('home')}
            aria-label={BRAND_SHELL_COPY.homeAriaLabel}
            className="relative overflow-hidden w-12 h-11 rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-95"
          >
            <md-ripple />
            <md-focus-ring />
            <img
              src={SHARED_ASSETS.logoWhite}
              alt="لوگوی مهرآب"
              referrerPolicy="no-referrer"
              className="relative z-10 block h-[34px] w-[38px] object-contain [filter:brightness(0)_saturate(100%)_invert(32%)_sepia(36%)_saturate(900%)_hue-rotate(183deg)_brightness(92%)_contrast(90%)] transition-[filter] duration-[240ms] dark:[filter:brightness(0)_saturate(100%)_invert(78%)_sepia(24%)_saturate(850%)_hue-rotate(185deg)_brightness(102%)_contrast(98%)]"
            />
          </button>

          {/* دکمه جستجو که در نمای سرچ به دکمه ضربدر بستن تبدیل می‌شود */}
          <md-filled-tonal-icon-button
            onClick={onToggleSearch}
            aria-label={
              isSearchOpen
                ? BRAND_SHELL_COPY.closeSearchLabel
                : BRAND_SHELL_COPY.searchButtonLabel
            }
            aria-pressed={isSearchOpen}
            title={
              isSearchOpen
                ? BRAND_SHELL_COPY.closeSearchTitle
                : BRAND_SHELL_COPY.searchTitle
            }
            className={`h-14 w-14 [--md-filled-tonal-icon-button-container-width:56px] [--md-filled-tonal-icon-button-container-height:56px] [--md-filled-tonal-icon-button-container-shape:16px] [--md-filled-tonal-icon-button-icon-size:24px] ${
              isSearchOpen
                ? '[--md-filled-tonal-icon-button-container-color:var(--md-sys-color-secondary-container)] [--md-filled-tonal-icon-button-icon-color:var(--md-sys-color-on-secondary-container)]'
                : '[--md-filled-tonal-icon-button-container-color:var(--md-sys-color-primary-container)] [--md-filled-tonal-icon-button-icon-color:var(--md-sys-color-on-primary-container)]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isSearchOpen ? 'close-icon' : 'search-icon'}
                initial={{ opacity: 0, rotate: isSearchOpen ? -90 : 90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: isSearchOpen ? 90 : -90, scale: 0.7 }}
                transition={M3_EXPRESSIVE_SPRINGS.snappy}
                className="inline-flex items-center justify-center"
              >
                <md-icon>{isSearchOpen ? 'close' : 'search'}</md-icon>
              </motion.span>
            </AnimatePresence>
          </md-filled-tonal-icon-button>

          <nav className="flex flex-col items-center gap-3.5 w-full px-1.5 pt-1">
            {RAIL_ITEMS.map((item) => {
              const isActive = !isSearchOpen && activeItem === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectItem(item.id)}
                  onMouseEnter={() => prefetchRouteOnIntent(item.id)}
                  onFocus={() => prefetchRouteOnIntent(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex flex-col items-center gap-1 w-full py-0.5 cursor-pointer rounded-xl relative"
                >
                  <md-focus-ring />
                  <span className="relative overflow-hidden flex items-center justify-center w-14 h-8 rounded-full">
                    {isActive && (
                      <motion.span
                        layoutId="m3-rail-active-pill"
                        transition={M3_SPRING}
                        className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                      />
                    )}
                    <md-ripple />
                    <md-icon
                      className={`relative z-10 text-[21px] ${
                        isActive
                          ? 'filled text-[var(--md-sys-color-on-secondary-container)]'
                          : 'text-[var(--md-sys-color-on-surface-variant)]'
                      }`}
                    >
                      {item.icon}
                    </md-icon>
                  </span>
                  <span
                    className={`text-[11.5px] leading-tight whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? 'font-bold text-[var(--md-sys-color-on-surface)]'
                        : 'font-medium text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-surface)]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <ThemeToggleButton
          isDark={isDark}
          ariaLabel={isDark ? BRAND_SHELL_COPY.themeToLight : BRAND_SHELL_COPY.themeToDark}
          title={isDark ? BRAND_SHELL_COPY.themeTitleLight : BRAND_SHELL_COPY.themeTitleDark}
          onToggle={onToggleTheme}
        />
      </aside>

      {/* نوار بالای موبایل با دکمه همبرگری مشابه سایت متریال ۳ */}
      <header className="md:hidden sticky top-0 z-50 h-16 flex items-center justify-between px-3 border-b border-[var(--md-sys-color-outline-variant)]/25 bg-[var(--md-sys-color-surface-container-low)] transition-colors duration-200">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? BRAND_SHELL_COPY.closeMenuLabel : BRAND_SHELL_COPY.openMenuLabel}
            className="relative overflow-hidden grid h-11 w-11 min-h-11 min-w-11 place-items-center rounded-full text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)] cursor-pointer transition-colors"
          >
            <md-ripple />
            <md-icon className="text-[24px]">{drawerOpen ? 'close' : 'menu'}</md-icon>
          </button>

          <button
            type="button"
            onClick={() => handleDrawerNavigate('home')}
            className="flex items-center gap-2 min-h-11 px-1.5 rounded-xl cursor-pointer"
          >
            <img
              src={SHARED_ASSETS.logoWhite}
              alt="لوگوی مهرآب"
              referrerPolicy="no-referrer"
              className="block h-[30px] w-[34px] object-contain [filter:brightness(0)_saturate(100%)_invert(32%)_sepia(36%)_saturate(900%)_hue-rotate(183deg)_brightness(92%)_contrast(90%)] transition-[filter] duration-[240ms] dark:[filter:brightness(0)_saturate(100%)_invert(78%)_sepia(24%)_saturate(850%)_hue-rotate(185deg)_brightness(102%)_contrast(98%)]"
            />
            <span className="text-[15px] font-bold text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
              {BRAND_SHELL_COPY.companyShort}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <md-filled-tonal-icon-button
            aria-label={
              isSearchOpen
                ? BRAND_SHELL_COPY.closeSearchLabel
                : BRAND_SHELL_COPY.searchTitle
            }
            aria-pressed={isSearchOpen}
            onClick={handleToggleSearchFromHeader}
            className="h-11 w-11 [--md-filled-tonal-icon-button-container-width:44px] [--md-filled-tonal-icon-button-container-height:44px]"
          >
            <md-icon>{isSearchOpen ? 'close' : 'search'}</md-icon>
          </md-filled-tonal-icon-button>

          <ThemeToggleButton
            isDark={isDark}
            ariaLabel={isDark ? BRAND_SHELL_COPY.themeToLight : BRAND_SHELL_COPY.themeToDark}
            title={isDark ? BRAND_SHELL_COPY.themeTitleLight : BRAND_SHELL_COPY.themeTitleDark}
            onToggle={onToggleTheme}
          />
        </div>
      </header>

      {/* منوی کشویی موبایل (Material 3 Modal Navigation Drawer) */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="md:hidden fixed inset-0 z-[58]">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={BRAND_SHELL_COPY.mobileNavAriaLabel}
              initial={reducedMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reducedMotion ? undefined : { x: '100%' }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="fixed top-0 bottom-0 right-0 z-[60] w-[min(320px,84vw)] rounded-l-[28px] bg-[var(--md-sys-color-surface-container-low)] shadow-2xl flex flex-col justify-between p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 px-2 pb-4 border-b border-[var(--md-sys-color-outline-variant)]/30">
                  <button
                    type="button"
                    onClick={() => handleDrawerNavigate('home')}
                    className="flex items-center gap-2.5 min-h-11 rounded-xl cursor-pointer"
                  >
                    <img
                      src={SHARED_ASSETS.logoWhite}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="block h-[30px] w-[34px] object-contain [filter:brightness(0)_saturate(100%)_invert(32%)_sepia(36%)_saturate(900%)_hue-rotate(183deg)_brightness(92%)_contrast(90%)] dark:[filter:brightness(0)_saturate(100%)_invert(78%)_sepia(24%)_saturate(850%)_hue-rotate(185deg)_brightness(102%)_contrast(98%)]"
                    />
                    <span className="text-base font-bold text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
                      {BRAND_SHELL_COPY.companyShort}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={BRAND_SHELL_COPY.closeMenuLabel}
                    className="relative overflow-hidden grid h-11 w-11 min-h-11 min-w-11 place-items-center rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] cursor-pointer"
                  >
                    <md-ripple />
                    <md-icon className="text-[22px]">close</md-icon>
                  </button>
                </div>

                <nav className="mt-4 flex flex-col gap-1.5" aria-label={BRAND_SHELL_COPY.railAriaLabel}>
                  {RAIL_ITEMS.map((item) => {
                    const isActive = !isSearchOpen && activeItem === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleDrawerNavigate(item.id)}
                        onTouchStart={() => prefetchRouteOnIntent(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group relative overflow-hidden flex items-center gap-3.5 h-14 px-4 rounded-full text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-bold'
                            : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] font-medium'
                        }`}
                      >
                        <md-ripple />
                        <md-icon className={`text-[22px] ${isActive ? 'filled' : ''}`}>
                          {item.icon}
                        </md-icon>
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    );
                  })}

                  <div className="my-2 border-t border-[var(--md-sys-color-outline-variant)]/30" />

                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      if (!isSearchOpen) onToggleSearch();
                    }}
                    className="relative overflow-hidden flex items-center gap-3.5 h-14 px-4 rounded-full text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] hover:text-[var(--md-sys-color-on-surface)] transition-colors cursor-pointer"
                  >
                    <md-ripple />
                    <md-icon className="text-[22px]">search</md-icon>
                    <span className="whitespace-nowrap">{BRAND_SHELL_COPY.searchButtonLabel}</span>
                  </button>
                </nav>
              </div>

              <div className="border-t border-[var(--md-sys-color-outline-variant)]/30 pt-4 px-2">
                <p className="m-0 text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                  {BRAND_SHELL_COPY.companyFull}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
