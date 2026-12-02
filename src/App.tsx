import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  AppPreviewDialog,
  ContactDialog,
  SearchDialog,
  WebPortalPreviewDialog,
} from './components/Dialogs';
import { HeroCarousel } from './components/HeroCarousel';
import { M3_EASING } from './components/M3Motion';
import { NavigationRail } from './components/NavigationRail';

/**
 * Exact implementation of Frame_26085513:
 * - Right side: Pure white Material 3 Navigation Rail (Logo, Search FAB, 3 items, Dark/Light FAB)
 * - Main canvas (#EEF1F8):
 *   1. Top row: Frameless Hero title/CTA on right + Vertical 3-dot indicator + White M3 Carousel on left
 *   2. Generous open canvas space ready for upcoming designed sections
 *   3. Bottom-left white surface sheet with rounded top-right corner matching Frame_26085513
 */
export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = window.localStorage.getItem('mehrab-theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
    } catch {
      // Ignore storage errors
    }
    return false;
  });

  const [activeNav, setActiveNav] = useState<string>('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appPreviewOpen, setAppPreviewOpen] = useState(false);
  const [webPreviewOpen, setWebPreviewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('mehrab-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const handleSelectNav = useCallback((id: string) => {
    setActiveNav(id);
    if (id === 'contact') {
      setContactOpen(true);
    } else if (id === 'products') {
      setAppPreviewOpen(true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNotify = useCallback((message: string) => {
    setSnackbar(message);
  }, []);

  useEffect(() => {
    if (!snackbar) return;
    const timer = window.setTimeout(() => setSnackbar(null), 3600);
    return () => window.clearTimeout(timer);
  }, [snackbar]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] transition-colors duration-200 flex flex-col">
        {/* Right-Side Pure White Material 3 Navigation Rail */}
        <NavigationRail
          activeItem={activeNav}
          onSelectItem={handleSelectNav}
          onOpenSearch={() => setSearchOpen(true)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        {/* Main #EEF1F8 Canvas */}
        <div className="md:pr-[84px] flex-1 flex flex-col justify-between min-h-screen">
          {/* Top Hero + Carousel Section */}
          <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-16">
            <HeroCarousel
              onContactClick={() => setContactOpen(true)}
              onOpenAppPreview={() => setAppPreviewOpen(true)}
              onOpenWebPreview={() => setWebPreviewOpen(true)}
            />
          </main>

          {/* Bottom White Rounded Surface Sheet (exact match to bottom of Frame_26085513, ready for next sections) */}
          <div className="w-full pl-0 pr-0 sm:pr-6 lg:pr-8 pt-24 sm:pt-36">
            <div className="w-full min-h-[120px] sm:min-h-[150px] rounded-tr-[36px] bg-[var(--md-sys-color-surface-container-lowest)] transition-colors duration-200" />
          </div>
        </div>

        {/* Official Material 3 Dialogs */}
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

        {/* Flat Material 3 Snackbar */}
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
              className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-50 max-w-md rounded-2xl bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] px-5 py-3.5 text-sm flex items-center justify-between gap-4"
            >
              <span>{snackbar}</span>
              <button
                type="button"
                onClick={() => setSnackbar(null)}
                className="text-xs font-semibold text-[var(--md-sys-color-inverse-primary)] hover:underline cursor-pointer shrink-0"
              >
                بستن
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
