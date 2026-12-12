import { MotionConfig, motion } from 'motion/react';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import { M3_EXPRESSIVE_SPRINGS, M3_SPRING } from '../../../shared/motion/M3Motion';
import type { GalleryCategoryId } from '../gallery.content';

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
  const { gallery } = useSiteContent();
  const categories = gallery.categories;
  return (
    <MotionConfig reducedMotion="never">
      <motion.aside
        aria-label={gallery.copy.sidebarAriaLabel}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ ...M3_EXPRESSIVE_SPRINGS.spatial, delay: 0.04 }}
        className="hidden w-[248px] shrink-0 self-start flex-col border-l border-[var(--md-sys-color-outline-variant)]/40 bg-[var(--md-sys-color-surface-container-low)] px-3.5 py-6 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:overflow-y-auto"
      >
        <div className="mb-4 flex items-center justify-between px-3">
          <h2 className="m-0 text-sm font-bold text-[var(--md-sys-color-on-surface)]">
            دسته‌بندی مطالب
          </h2>
          <span className="text-xs tabular-nums text-[var(--md-sys-color-on-surface-variant)]">
            {counts.all.toLocaleString('fa-IR')}
          </span>
        </div>

        <nav className="flex flex-col gap-1.5">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isActive}
                className={`group relative flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-full px-4 py-2.5 text-right text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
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
                <span className="relative z-10 flex min-w-0 items-center gap-3">
                  <md-icon
                    className={`shrink-0 text-[20px] ${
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
                  className={`relative z-10 shrink-0 text-xs tabular-nums ${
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
      </motion.aside>
    </MotionConfig>
  );
}
