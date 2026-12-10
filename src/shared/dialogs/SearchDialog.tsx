import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_POSTS } from '../../features/gallery/gallery.content';
import { GET_STARTED_HERO_CONTENT } from '../../features/get-started/getStarted.content';
import { SEARCH_DIALOG_CONTENT, type SearchActionId } from '../content/shell.content';
import { M3_EASING } from '../motion/M3Motion';

const RECENT_SEARCHES_KEY = 'mehrab-recent-searches';
const MAX_RECENT = 6;

interface SearchEntry {
  key: string;
  action: SearchActionId;
  title: string;
  subtitle: string;
  icon: string;
}

function loadRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveRecentSearches(items: string[]) {
  try {
    window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(items));
  } catch {
    // خطاهای حافظه مرورگر نادیده گرفته می‌شوند
  }
}

export function SearchDialog({
  open,
  onClose,
  onSelectResult,
}: {
  open: boolean;
  onClose: () => void;
  onSelectResult: (action: SearchActionId) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(loadRecentSearches);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const addRecentSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((item) => item !== clean)].slice(0, MAX_RECENT);
      saveRecentSearches(next);
      return next;
    });
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => {
      const next = prev.filter((item) => item !== term);
      saveRecentSearches(next);
      return next;
    });
  };

  const clearAllRecent = () => {
    setRecentSearches([]);
    saveRecentSearches([]);
  };

  const allEntries: SearchEntry[] = useMemo(() => {
    const baseItems: SearchEntry[] = SEARCH_DIALOG_CONTENT.items.map((item) => ({
      key: `core-${item.id}`,
      action: item.id,
      title: item.title,
      subtitle: item.subtitle,
      icon: item.icon,
    }));

    const guideItems: SearchEntry[] = GET_STARTED_HERO_CONTENT.jumpCards.map((card) => ({
      key: `guide-${card.id}`,
      action: 'get-started',
      title: card.title,
      subtitle: `درباره ما — ${card.subtitle}`,
      icon: card.icon,
    }));

    const postItems: SearchEntry[] = GALLERY_POSTS.map((post) => ({
      key: `post-${post.id}`,
      action: 'gallery',
      title: post.title,
      subtitle: `${post.categoryLabel} — ${post.summary}`,
      icon: 'article',
    }));

    return [...baseItems, ...guideItems, ...postItems];
  }, []);

  const trimmed = query.trim();
  const normalized = trimmed.toLowerCase();
  const filteredEntries = useMemo(() => {
    if (!normalized) return [];
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(normalized) ||
        entry.subtitle.toLowerCase().includes(normalized)
    );
  }, [allEntries, normalized]);

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-label={SEARCH_DIALOG_CONTENT.title}
          initial={reducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: M3_EASING.emphasizedDecelerate }}
          className="fixed top-[62px] bottom-16 inset-x-0 md:inset-y-0 md:left-0 md:right-[88px] z-40 bg-[var(--md-sys-color-surface-container)] flex flex-col overflow-y-auto"
        >
          {/* نوار جستجوی کپسولی تمام‌عرض بالای صفحه مشابه صفحه سرچ متریال ۳ */}
          <div className="p-2.5 sm:p-4 pb-2 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (trimmed) {
                  addRecentSearch(trimmed);
                }
              }}
              className="h-14 sm:h-[60px] w-full rounded-full bg-[var(--md-sys-color-surface-container-lowest)] dark:bg-[var(--md-sys-color-surface-container-high)] flex items-center px-6 sm:px-7 gap-3 focus-within:ring-2 focus-within:ring-[var(--md-sys-color-primary)] transition-shadow"
            >
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={SEARCH_DIALOG_CONTENT.placeholder}
                className="w-full bg-transparent text-base sm:text-lg text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/75 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <md-icon-button
                  type="button"
                  aria-label={SEARCH_DIALOG_CONTENT.clearInputLabel}
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                >
                  <md-icon>close</md-icon>
                </md-icon-button>
              )}
            </form>
          </div>

          {/* بدنه نتایج یا جستجوهای اخیر */}
          <div className="px-6 sm:px-10 pt-3 pb-10 flex-1 max-w-5xl w-full">
            {!trimmed ? (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                    {SEARCH_DIALOG_CONTENT.recentSearchesLabel}
                  </h2>
                  {recentSearches.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllRecent}
                      className="text-xs font-medium text-[var(--md-sys-color-primary)] hover:underline cursor-pointer"
                    >
                      {SEARCH_DIALOG_CONTENT.clearRecentLabel}
                    </button>
                  )}
                </div>

                {recentSearches.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {recentSearches.map((term) => (
                      <li
                        key={term}
                        className="flex items-center justify-between gap-3 rounded-2xl hover:bg-[var(--md-sys-color-surface-container-lowest)]/75 dark:hover:bg-[var(--md-sys-color-surface-container-high)]/75 px-3 py-2 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            inputRef.current?.focus();
                          }}
                          className="flex items-center gap-3 flex-1 min-w-0 text-right cursor-pointer py-1"
                        >
                          <md-icon className="text-[20px] text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                            history
                          </md-icon>
                          <span className="text-sm text-[var(--md-sys-color-on-surface)] truncate">
                            {term}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={`${SEARCH_DIALOG_CONTENT.closeLabel} ${term}`}
                          onClick={() => removeRecentSearch(term)}
                          className="w-8 h-8 rounded-full grid place-items-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)] cursor-pointer shrink-0"
                        >
                          <md-icon className="text-[18px]">close</md-icon>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredEntries.map((entry) => (
                  <button
                    key={entry.key}
                    type="button"
                    onClick={() => {
                      addRecentSearch(trimmed || entry.title);
                      onClose();
                      onSelectResult(entry.action);
                    }}
                    className="relative overflow-hidden w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] dark:bg-[var(--md-sys-color-surface-container-high)] hover:bg-[var(--md-sys-color-primary-container)]/75 px-5 py-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                  >
                    <md-ripple />
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] grid place-items-center shrink-0">
                        <md-icon className="text-[20px]">{entry.icon}</md-icon>
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)] truncate">
                          {entry.title}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5 line-clamp-1">
                          {entry.subtitle}
                        </div>
                      </div>
                    </div>
                    <md-icon className="text-[18px] text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                      arrow_back
                    </md-icon>
                  </button>
                ))}

                {filteredEntries.length === 0 && (
                  <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] py-6">
                    {SEARCH_DIALOG_CONTENT.emptyText}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
