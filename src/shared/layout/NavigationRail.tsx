import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_SHELL_COPY,
  RAIL_ITEMS,
  SHARED_ASSETS,
  type NavTabId,
} from '../content/shell.content';
import { M3_EXPRESSIVE_SPRINGS, M3_SPRING } from '../motion/M3Motion';

interface NavigationRailProps {
  activeItem: NavTabId;
  isSearchOpen: boolean;
  onSelectItem: (id: NavTabId) => void;
  onToggleSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function NavigationRail({
  activeItem,
  isSearchOpen,
  onSelectItem,
  onToggleSearch,
  isDark,
  onToggleTheme,
}: NavigationRailProps) {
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

        {/* دکمه تغییر حالت روشن / تاریک سیستم آبی متریال */}
        <md-fab
          variant="primary"
          size="small"
          lowered
          aria-label={isDark ? BRAND_SHELL_COPY.themeToLight : BRAND_SHELL_COPY.themeToDark}
          title={isDark ? BRAND_SHELL_COPY.themeTitleLight : BRAND_SHELL_COPY.themeTitleDark}
          onClick={onToggleTheme}
        >
          <md-icon slot="icon" className="filled">
            {isDark ? 'light_mode' : 'dark_mode'}
          </md-icon>
        </md-fab>
      </aside>

      {/* نوار بالای موبایل */}
      <header className="md:hidden sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-[var(--md-sys-color-surface-container-low)]">
        <button
          type="button"
          onClick={() => onSelectItem('home')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <img
            src={SHARED_ASSETS.logoWhite}
            alt="لوگوی مهرآب"
            referrerPolicy="no-referrer"
            className="block h-[34px] w-[38px] object-contain [filter:brightness(0)_saturate(100%)_invert(32%)_sepia(36%)_saturate(900%)_hue-rotate(183deg)_brightness(92%)_contrast(90%)] transition-[filter] duration-[240ms] dark:[filter:brightness(0)_saturate(100%)_invert(78%)_sepia(24%)_saturate(850%)_hue-rotate(185deg)_brightness(102%)_contrast(98%)]"
          />
          <span className="text-base font-bold text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
            {BRAND_SHELL_COPY.companyShort}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <md-filled-tonal-icon-button
            aria-label={
              isSearchOpen
                ? BRAND_SHELL_COPY.closeSearchLabel
                : BRAND_SHELL_COPY.searchTitle
            }
            aria-pressed={isSearchOpen}
            onClick={onToggleSearch}
          >
            <md-icon>{isSearchOpen ? 'close' : 'search'}</md-icon>
          </md-filled-tonal-icon-button>

          <md-filled-tonal-icon-button
            aria-label={isDark ? BRAND_SHELL_COPY.themeToLight : BRAND_SHELL_COPY.themeToDark}
            onClick={onToggleTheme}
          >
            <md-icon className="filled">
              {isDark ? 'light_mode' : 'dark_mode'}
            </md-icon>
          </md-filled-tonal-icon-button>
        </div>
      </header>

      {/* نوار ناوبری پایین موبایل متریال ۳ */}
      <nav
        aria-label={BRAND_SHELL_COPY.mobileNavAriaLabel}
        className="md:hidden fixed bottom-0 inset-x-0 z-50 h-16 bg-[var(--md-sys-color-surface-container-low)] flex items-center justify-around px-2"
      >
        {RAIL_ITEMS.map((item) => {
          const isActive = !isSearchOpen && activeItem === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-0.5 min-w-[72px] py-1 cursor-pointer"
            >
              <span className="relative overflow-hidden flex items-center justify-center w-14 h-7 rounded-full">
                {isActive && (
                  <motion.span
                    layoutId="m3-mobile-nav-pill"
                    transition={M3_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                  />
                )}
                <md-ripple />
                <md-icon
                  className={`relative z-10 text-[20px] ${
                    isActive
                      ? 'filled text-[var(--md-sys-color-on-secondary-container)]'
                      : 'text-[var(--md-sys-color-on-surface-variant)]'
                  }`}
                >
                  {item.icon}
                </md-icon>
              </span>
              <span
                className={`text-[11px] whitespace-nowrap ${
                  isActive
                    ? 'font-bold text-[var(--md-sys-color-on-surface)]'
                    : 'font-medium text-[var(--md-sys-color-on-surface-variant)]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
