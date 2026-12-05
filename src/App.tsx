import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  AppPreviewDialog,
  ContactDialog,
  SearchDialog,
  WebPortalPreviewDialog,
} from './components/Dialogs';
import { GetStartedPage } from './components/GetStartedPage';
import { HomePage } from './components/HomePage';
import { NavigationRail, type NavTabId } from './components/NavigationRail';
import { SupportPage } from './components/SupportPage';
import { M3_EASING, M3ScrollProgress } from './components/M3Motion';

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

  const [activeTab, setActiveTab] = useState<NavTabId>('home');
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

  const handleSelectTab = useCallback((tab: NavTabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        <M3ScrollProgress />

        <NavigationRail
          activeItem={activeTab}
          onSelectItem={handleSelectTab}
          onOpenSearch={() => setSearchOpen(true)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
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
            <GetStartedPage
              key="tab-get-started"
              onContactClick={() => setContactOpen(true)}
              onOpenAppPreview={() => setAppPreviewOpen(true)}
              onOpenWebPreview={() => setWebPreviewOpen(true)}
              onNavigateTab={handleSelectTab}
            />
          )}

          {activeTab === 'support' && (
            <SupportPage
              key="tab-support"
              onContactClick={() => setContactOpen(true)}
              onNotify={handleNotify}
              onNavigateTab={handleSelectTab}
            />
          )}
        </div>

        {/* Material 3 Dialogs */}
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
