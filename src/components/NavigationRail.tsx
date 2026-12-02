import React from 'react';
import { motion } from 'motion/react';
import { M3_SPRING, MehrabLogo } from './M3Shapes';

export interface RailItem {
  id: string;
  label: string;
  icon: string;
}

export const RAIL_ITEMS: RailItem[] = [
  { id: 'home', label: 'خانه', icon: 'home' },
  { id: 'products', label: 'محصولات', icon: 'apps' },
  { id: 'contact', label: 'تماس', icon: 'mail' },
];

interface NavigationRailProps {
  activeItem: string;
  onSelectItem: (id: string) => void;
  onOpenSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Pixel-faithful Material 3 Navigation Rail matching Frame_26085513:
 * - Pure white (#FFFFFF) surface on right edge (RTL), zero border, zero shadow.
 * - Top: Clean Mehrab Logo directly on the rail.
 * - Below Logo: Tonal rounded-2xl Search button (#DDE5F5).
 * - Below Search: 3 Material 3 rail destinations with active pill indicator.
 * - Bottom: Circular #355E95 Dark/Light Mode FAB.
 */
export function NavigationRail({
  activeItem,
  onSelectItem,
  onOpenSearch,
  isDark,
  onToggleTheme,
}: NavigationRailProps) {
  return (
    <>
      {/* Desktop Material 3 Navigation Rail (Right Edge in RTL) */}
      <aside
        aria-label="ناوبری سامانه مهرآب"
        className="hidden md:flex fixed top-0 right-0 bottom-0 z-40 w-[84px] flex-col items-center justify-between py-6 bg-[var(--md-sys-color-surface-container-lowest)] transition-colors duration-200"
      >
        <div className="flex flex-col items-center gap-6 w-full">
          {/* Mehrab Logo directly on the white rail (matching Frame_26085513) */}
          <button
            type="button"
            onClick={() => onSelectItem('home')}
            aria-label="صفحه اصلی سامانه مهرآب"
            className="relative overflow-hidden w-14 h-12 rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-95"
          >
            <md-ripple />
            <md-focus-ring />
            <MehrabLogo className="w-11 h-9 relative z-10" />
          </button>

          {/* Rounded-Square Tonal Search Button (matching Frame_26085513) */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="جستجو در سامانه مهرآب"
            title="جستجو"
            className="relative overflow-hidden w-12 h-12 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center cursor-pointer transition-[border-radius,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:rounded-[20px] active:scale-95"
          >
            <md-ripple />
            <md-focus-ring />
            <md-icon className="text-[22px] relative z-10">search</md-icon>
          </button>

          {/* 3 Navigation Rail Items */}
          <nav className="flex flex-col items-center gap-4 w-full px-2 pt-1">
            {RAIL_ITEMS.map((item) => {
              const isActive = activeItem === item.id;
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
                    className={`text-[12px] leading-tight whitespace-nowrap transition-colors duration-150 ${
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

        {/* Bottom Circular Material 3 Dark/Light Mode FAB */}
        <md-fab
          variant="primary"
          size="small"
          lowered
          aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
          title={isDark ? 'حالت روشن' : 'حالت تاریک'}
          onClick={onToggleTheme}
        >
          <md-icon slot="icon" className="filled">
            {isDark ? 'light_mode' : 'dark_mode'}
          </md-icon>
        </md-fab>
      </aside>

      {/* Mobile Compact Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[var(--md-sys-color-surface-container-lowest)]">
        <button
          type="button"
          onClick={() => onSelectItem('home')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <MehrabLogo className="w-9 h-8" />
          <span className="text-base font-bold text-[var(--md-sys-color-on-surface)]">
            سامانه مهرآب
          </span>
        </button>

        <div className="flex items-center gap-2">
          <md-filled-tonal-icon-button
            aria-label="جستجو"
            onClick={onOpenSearch}
          >
            <md-icon>search</md-icon>
          </md-filled-tonal-icon-button>

          <md-filled-tonal-icon-button
            aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
            onClick={onToggleTheme}
          >
            <md-icon className="filled">
              {isDark ? 'light_mode' : 'dark_mode'}
            </md-icon>
          </md-filled-tonal-icon-button>
        </div>
      </header>

      {/* Mobile Material 3 Bottom Navigation Bar */}
      <nav
        aria-label="ناوبری موبایل"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-[var(--md-sys-color-surface-container-lowest)] flex items-center justify-around px-2"
      >
        {RAIL_ITEMS.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-1 min-w-[68px] py-1 cursor-pointer"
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
