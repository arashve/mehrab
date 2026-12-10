import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { M3_EASING } from '../../shared/motion/M3Motion';
import { PAGE_SHELL } from '../../shared/styles/tailwind';
import { GalleryCategoryFilters } from './components/GalleryCategoryFilters';
import { GalleryPostCard } from './components/GalleryPostCard';
import { GalleryPostDetail } from './components/GalleryPostDetail';
import { GallerySidebar } from './components/GallerySidebar';
import {
  GALLERY_PAGE_COPY,
  GALLERY_POSTS,
  type GalleryCategoryId,
  type GalleryPost,
} from './gallery.content';

interface TimelineGroup {
  dateKey: string;
  dateLabel: string;
  posts: GalleryPost[];
}

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const categoryCounts = useMemo<Record<GalleryCategoryId, number>>(
    () => ({
      all: GALLERY_POSTS.length,
      android: GALLERY_POSTS.filter((post) => post.category === 'android').length,
      web: GALLERY_POSTS.filter((post) => post.category === 'web').length,
      abfa: GALLERY_POSTS.filter((post) => post.category === 'abfa').length,
    }),
    [],
  );

  const filteredPosts = useMemo(
    () =>
      activeCategory === 'all'
        ? GALLERY_POSTS
        : GALLERY_POSTS.filter((post) => post.category === activeCategory),
    [activeCategory],
  );

  const { featuredPosts, timelineGroups } = useMemo(() => {
    const pinned = filteredPosts.filter((post) => post.featured);
    const topFeatured = pinned.length >= 2 ? pinned.slice(0, 2) : filteredPosts.slice(0, 2);
    const featuredIds = new Set(topFeatured.map((post) => post.id));
    const groupedMap = new Map<string, TimelineGroup>();

    for (const post of filteredPosts) {
      if (featuredIds.has(post.id)) continue;
      const group = groupedMap.get(post.dateKey);
      if (group) {
        group.posts.push(post);
      } else {
        groupedMap.set(post.dateKey, {
          dateKey: post.dateKey,
          dateLabel: post.dateLabel,
          posts: [post],
        });
      }
    }

    return {
      featuredPosts: topFeatured,
      timelineGroups: Array.from(groupedMap.values()),
    };
  }, [filteredPosts]);

  const selectedIndex = selectedPostId
    ? filteredPosts.findIndex((post) => post.id === selectedPostId)
    : -1;
  const selectedPost = selectedIndex >= 0 ? filteredPosts[selectedIndex] : null;

  const showPost = (post: GalleryPost) => {
    setSelectedPostId(post.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showPostAt = (index: number) => {
    const post = filteredPosts[index];
    if (!post) return;
    setSelectedPostId(post.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedPostId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main
      aria-label={GALLERY_PAGE_COPY.sectionAriaLabel}
      className={`${PAGE_SHELL} min-h-screen pb-20 md:pb-8`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {selectedPost ? (
          <GalleryPostDetail
            key={selectedPost.id}
            post={selectedPost}
            position={selectedIndex + 1}
            total={filteredPosts.length}
            hasPrevious={selectedIndex > 0}
            hasNext={selectedIndex < filteredPosts.length - 1}
            onBack={handleBack}
            onPrevious={() => showPostAt(selectedIndex - 1)}
            onNext={() => showPostAt(selectedIndex + 1)}
          />
        ) : (
          <motion.div
            key="gallery-layout"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: M3_EASING.emphasizedDecelerate }}
            className="flex min-h-screen w-full flex-col lg:flex-row"
          >
            <GallerySidebar
              activeCategory={activeCategory}
              counts={categoryCounts}
              onSelectCategory={setActiveCategory}
            />

            <motion.div
              key={`gallery-content-${activeCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: M3_EASING.emphasizedDecelerate }}
              className="min-w-0 flex-1"
            >
              <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-5 sm:px-6 sm:py-7 lg:gap-8 lg:px-10">
                <header className="relative isolate overflow-hidden rounded-[28px] bg-[var(--md-sys-color-primary-container)] px-6 py-7 sm:px-9 sm:py-9 lg:rounded-[32px] lg:px-12 lg:py-11">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-8 -top-12 -z-10 flex h-56 w-56 items-center justify-center rounded-full bg-[var(--md-sys-color-primary)]/10 sm:-left-2 sm:-top-20 sm:h-72 sm:w-72"
                  >
                    <md-icon className="text-[120px] text-[var(--md-sys-color-primary)]/20 sm:text-[160px]">
                      photo_library
                    </md-icon>
                  </div>
                  <div className="relative flex flex-col gap-4 sm:max-w-3xl">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--md-sys-color-surface)]/70 px-3.5 py-2 text-xs font-semibold text-[var(--md-sys-color-on-primary-container)]">
                      <md-icon className="text-base filled">auto_awesome</md-icon>
                      <span>گزارش‌ها و تجربه‌های مهرآب</span>
                    </span>
                    <h1 className="m-0 text-3xl font-bold leading-tight text-[var(--md-sys-color-on-primary-container)] sm:text-4xl lg:text-5xl">
                      {GALLERY_PAGE_COPY.heading}
                    </h1>
                    <p className="m-0 max-w-2xl text-sm leading-7 text-[var(--md-sys-color-on-primary-container)]/85 sm:text-base sm:leading-8">
                      {GALLERY_PAGE_COPY.description}
                    </p>
                    <span className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--md-sys-color-on-primary-container)]">
                      <md-icon className="text-lg">article</md-icon>
                      {categoryCounts[activeCategory].toLocaleString('fa-IR')} مطلب
                    </span>
                  </div>
                </header>

                <section
                  aria-label={GALLERY_PAGE_COPY.sidebarAriaLabel}
                  className="flex flex-col gap-4 rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] px-4 py-5 sm:px-6 lg:hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="m-0 text-base font-bold text-[var(--md-sys-color-on-surface)]">
                      دسته‌بندی مطالب
                    </h2>
                    <span className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                      انتخاب دسته برای فیلتر گالری
                    </span>
                  </div>
                  <GalleryCategoryFilters
                    activeCategory={activeCategory}
                    counts={categoryCounts}
                    onSelectCategory={setActiveCategory}
                  />
                </section>

                <div className="flex flex-col gap-8">
                  {featuredPosts.length > 0 && (
                    <section aria-label={GALLERY_PAGE_COPY.featuredAriaLabel}>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]">
                          <md-icon className="filled">grade</md-icon>
                        </span>
                        <div>
                          <h2 className="m-0 text-xl font-bold text-[var(--md-sys-color-on-surface)]">
                            {activeCategory === 'all' ? 'منتخب گالری' : 'مطالب این دسته'}
                          </h2>
                          <p className="m-0 mt-0.5 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                            {featuredPosts.length.toLocaleString('fa-IR')} مطلب برای شروع
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                        {featuredPosts.map((post) => (
                          <GalleryPostCard
                            key={post.id}
                            post={post}
                            variant="featured"
                            onSelect={showPost}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {timelineGroups.length > 0 && (
                    <section
                      aria-label={GALLERY_PAGE_COPY.timelineAriaLabel}
                      className="flex flex-col gap-8 pb-6"
                    >
                      {timelineGroups.map((group) => (
                        <div key={group.dateKey} className="flex flex-col gap-4">
                          <div className="flex items-center gap-3">
                            <span className="h-7 w-1 rounded-full bg-[var(--md-sys-color-primary)]" />
                            <h2 className="m-0 text-lg font-bold tracking-[-0.01em] text-[var(--md-sys-color-on-surface)] tabular-nums sm:text-xl">
                              {group.dateLabel}
                            </h2>
                          </div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {group.posts.map((post) => (
                              <GalleryPostCard
                                key={post.id}
                                post={post}
                                variant="timeline"
                                onSelect={showPost}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </section>
                  )}

                  {featuredPosts.length === 0 && timelineGroups.length === 0 && (
                    <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] px-6 py-16 text-center">
                      <md-icon className="text-4xl text-[var(--md-sys-color-on-surface-variant)]">
                        photo_library
                      </md-icon>
                      <h2 className="m-0 text-lg font-bold text-[var(--md-sys-color-on-surface)]">
                        {GALLERY_PAGE_COPY.emptyHeading}
                      </h2>
                      <p className="m-0 max-w-md text-sm text-[var(--md-sys-color-on-surface-variant)]">
                        {GALLERY_PAGE_COPY.emptyDescription}
                      </p>
                      <md-filled-tonal-button
                        className="mt-2"
                        onClick={() => setActiveCategory('all')}
                      >
                        {GALLERY_PAGE_COPY.emptyResetLabel}
                      </md-filled-tonal-button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
