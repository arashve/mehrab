import { motion } from 'motion/react';
import { M3_SPRING } from '../../../shared/motion/M3Motion';
import {
  GALLERY_CATEGORIES,
  GALLERY_PAGE_COPY,
  type GalleryCategoryId,
} from '../gallery.content';

interface GallerySidebarProps {
  activeCategory: GalleryCategoryId;
  counts: Record<GalleryCategoryId, number>;
  onSelectCategory: (category: GalleryCategoryId) => void;
}

export function GallerySidebar({
  activeCategory,
  counts,
  onSelectCategory,
}: GallerySidebarProps) {
  return (
    <>
      {/* سایدبار کشویی متریال ۳ روی دسکتاپ (متصل به لبه راست پس از ریل ناوبری) */}
      <aside
        aria-label={GALLERY_PAGE_COPY.sidebarAriaLabel}
        className="hidden lg:flex w-[248px] shrink-0 flex-col border-l border-[var(--md-sys-color-outline-variant)]/40 bg-[var(--md-sys-color-surface-container-lowest)] px-3.5 py-6 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto"
      >
        <nav className="flex flex-col gap-1.5">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative flex min-h-[48px] w-full items-center justify-between gap-3 overflow-hidden rounded-full px-4 py-2.5 text-right text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
                  isActive
                    ? 'font-bold text-[var(--md-sys-color-on-secondary-container)]'
                    : 'font-medium text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-low)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-drawer-active-pill"
                    transition={M3_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                  />
                )}
                <md-ripple />
                <span className="relative z-10 flex items-center gap-3 min-w-0">
                  <md-icon
                    className={`text-[20px] shrink-0 ${
                      isActive
                        ? 'filled text-[var(--md-sys-color-on-secondary-container)]'
                        : 'text-[var(--md-sys-color-on-surface-variant)]'
                    }`}
                  >
                    {category.icon}
                  </md-icon>
                  <span className="truncate whitespace-nowrap">{category.label}</span>
                </span>
                <span
                  className={`relative z-10 text-xs tabular-nums shrink-0 ${
                    isActive
                      ? 'text-[var(--md-sys-color-on-secondary-container)]/85'
                      : 'text-[var(--md-sys-color-on-surface-variant)]/75'
                  }`}
                >
                  {counts[category.id].toLocaleString('fa-IR')}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* نوار فیلتر دسته‌بندی برای موبایل و تبلت */}
      <nav
        aria-label={GALLERY_PAGE_COPY.sidebarAriaLabel}
        className="lg:hidden flex items-center gap-2 overflow-x-auto px-4 pt-4 pb-1"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={isActive}
              className={`relative flex min-h-[44px] shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
                isActive
                  ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                  : 'bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)]'
              }`}
            >
              <md-ripple />
              <md-icon className={`text-[18px] ${isActive ? 'filled' : ''}`}>
                {category.icon}
              </md-icon>
              <span>{category.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
