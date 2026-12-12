import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { HomePage } from './features/home/HomePage';
import { BRAND_SHELL_COPY, type NavTabId } from './shared/content/shell.content';
import { SiteContentProvider } from './shared/content/SiteContentProvider';
import {
  AppPreviewDialog,
  ContactDialog,
  SearchDialog,
  WebPortalPreviewDialog,
} from './shared/dialogs';
import { NavigationRail } from './shared/layout/NavigationRail';
import type { ThemeRevealOrigin } from './shared/layout/ThemeToggleButton';
import { scheduleBackgroundMediaPrefetch } from './shared/media/mediaPrefetch';
import { M3_EASING, M3ScrollProgress } from './shared/motion/M3Motion';
import { applyMaterialBlueTheme } from './shared/theme/materialBlueTheme';
import { PageSkeleton } from './shared/ui/SectionSkeleton';

const GetStartedPage = lazy(() =>
  import('./features/get-started/GetStartedPage').then((mod) => ({
    default: mod.GetStartedPage,
  })),
);

const GalleryPage = lazy(() =>
  import('./features/gallery/GalleryPage').then((mod) => ({
    default: mod.GalleryPage,
  })),
);

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = window.localStorage.getItem('mehrab-theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
    } catch {
      // خطاهای دسترسی به حافظه مرورگر نادیده گرفته می‌شوند
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<NavTabId>('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appPreviewOpen, setAppPreviewOpen] = useState(false);
  const [webPreviewOpen, setWebPreviewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);
  const themeTransitionId = useRef(0);

  useEffect(() => {
    applyMaterialBlueTheme(isDark);

    try {
      window.localStorage.setItem('mehrab-theme', isDark ? 'dark' : 'light');
    } catch {
      // خطاهای دسترسی به حافظه مرورگر نادیده گرفته می‌شوند
    }
  }, [isDark]);

  useEffect(() => {
    scheduleBackgroundMediaPrefetch();
  }, []);

  const handleSelectTab = useCallback((tab: NavTabId) => {
    setSearchOpen(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNotify = useCallback((message: string) => {
    setSnackbar(message);
  }, []);

  const handleThemeToggle = useCallback(
    (origin: ThemeRevealOrigin) => {
      const transitionId = ++themeTransitionId.current;
      const nextIsDark = !isDark;
      const root = document.documentElement;
      const startViewTransition = document.startViewTransition;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const applyTheme = () => {
        applyMaterialBlueTheme(nextIsDark);
        flushSync(() => setIsDark(nextIsDark));
      };
      const clearRevealOrigin = () => {
        if (themeTransitionId.current !== transitionId) return;
        root.classList.remove('theme-transition-active');
        root.style.removeProperty('--theme-reveal-x');
        root.style.removeProperty('--theme-reveal-y');
        root.style.removeProperty('--theme-reveal-radius');
      };

      if (!startViewTransition || prefersReducedMotion) {
        applyTheme();
        return;
      }

      const farthestX = Math.max(origin.x, window.innerWidth - origin.x);
      const farthestY = Math.max(origin.y, window.innerHeight - origin.y);
      root.style.setProperty('--theme-reveal-x', `${origin.x}px`);
      root.style.setProperty('--theme-reveal-y', `${origin.y}px`);
      root.style.setProperty('--theme-reveal-radius', `${Math.hypot(farthestX, farthestY)}px`);
      root.classList.add('theme-transition-active');

      try {
        const transition = startViewTransition.call(document, applyTheme);
        void transition.finished.then(clearRevealOrigin, clearRevealOrigin);
      } catch {
        clearRevealOrigin();
        applyTheme();
      }
    },
    [isDark],
  );

  useEffect(() => {
    if (!snackbar) return;
    const timer = window.setTimeout(() => setSnackbar(null), 3600);
    return () => window.clearTimeout(timer);
  }, [snackbar]);

  return (
    <SiteContentProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] transition-colors duration-200 flex flex-col">
        <M3ScrollProgress />

        <NavigationRail
          activeItem={activeTab}
          isSearchOpen={searchOpen}
          onSelectItem={handleSelectTab}
          onToggleSearch={() => setSearchOpen((prev) => !prev)}
          isDark={isDark}
          onToggleTheme={handleThemeToggle}
        />

        <div className="md:pr-[88px] flex-1 min-h-screen flex flex-col">
          {activeTab === 'home' && (
            <HomePage
              key="tab-home"
              onContactClick={() => setContactOpen(true)}
              onOpenAppPreview={() => setAppPreviewOpen(true)}
              onOpenWebPreview={() => setWebPreviewOpen(true)}
              onNavigateTab={handleSelectTab}
            />
          )}

          {activeTab === 'get-started' && (
            <Suspense fallback={<PageSkeleton variant="get-started" />}>
              <GetStartedPage
                key="tab-get-started"
                onContactClick={() => setContactOpen(true)}
                onOpenAppPreview={() => setAppPreviewOpen(true)}
                onOpenWebPreview={() => setWebPreviewOpen(true)}
              />
            </Suspense>
          )}

          {activeTab === 'gallery' && (
            <Suspense fallback={<PageSkeleton variant="gallery" />}>
              <GalleryPage key="tab-gallery" />
            </Suspense>
          )}
        </div>

        <ContactDialog
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          onNotify={handleNotify}
        />

        <SearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectResult={(action) => {
            if (action === 'app') setAppPreviewOpen(true);
            else if (action === 'web') setWebPreviewOpen(true);
            else if (action === 'gallery') handleSelectTab('gallery');
            else if (action === 'get-started') handleSelectTab('get-started');
            else setContactOpen(true);
          }}
        />

        <AppPreviewDialog
          open={appPreviewOpen}
          onClose={() => setAppPreviewOpen(false)}
          onContactClick={() => setContactOpen(true)}
        />

        <WebPortalPreviewDialog
          open={webPreviewOpen}
          onClose={() => setWebPreviewOpen(false)}
          onContactClick={() => setContactOpen(true)}
        />

        <AnimatePresence>
          {snackbar && (
            <motion.div
              key="m3-snackbar"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{
                duration: 0.32,
                ease: M3_EASING.emphasizedDecelerate,
              }}
              className="fixed bottom-5 md:bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-50 max-w-md rounded-2xl bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] px-5 py-3.5 text-sm flex items-center justify-between gap-4"
            >
              <span>{snackbar}</span>
              <button
                type="button"
                onClick={() => setSnackbar(null)}
                className="text-xs font-semibold text-[var(--md-sys-color-inverse-primary)] hover:underline cursor-pointer shrink-0"
              >
                {BRAND_SHELL_COPY.snackbarClose}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </MotionConfig>
    </SiteContentProvider>
  );
}
