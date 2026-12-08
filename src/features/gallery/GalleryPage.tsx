import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { M3_EASING } from '../../shared/motion/M3Motion';
import { PAGE_SHELL } from '../../shared/styles/tailwind';
import { GalleryPostCard } from './components/GalleryPostCard';
import { GallerySidebar } from './components/GallerySidebar';
import {
  GALLERY_PAGE_COPY,
  GALLERY_POSTS,
  type GalleryCategoryId,
  type GalleryPost,
} from './gallery.content';

interface GalleryPageProps {
  onNotify: (message: string) => void;
}

interface TimelineGroup {
  dateKey: string;
  dateLabel: string;
  posts: GalleryPost[];
}

export function GalleryPage({ onNotify }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');

  const categoryCounts = useMemo<Record<GalleryCategoryId, number>>(() => {
    return {
      all: GALLERY_POSTS.length,
      android: GALLERY_POSTS.filter((p) => p.category === 'android').length,
      web: GALLERY_POSTS.filter((p) => p.category === 'web').length,
      abfa: GALLERY_POSTS.filter((p) => p.category === 'abfa').length,
    };
  }, []);

  const { featuredPosts, timelineGroups } = useMemo(() => {
    const filtered =
      activeCategory === 'all'
        ? GALLERY_POSTS
        : GALLERY_POSTS.filter((post) => post.category === activeCategory);

    // در حالت همه پست‌ها دو کارت ویژه بالا نمایش داده می‌شوند؛ در فیلتر دسته‌ای هم دو پست نخست بالای صفحه قرار می‌گیرند
    const pinned = filtered.filter((post) => post.featured);
    const topFeatured = pinned.length >= 2 ? pinned.slice(0, 2) : filtered.slice(0, 2);
    const featuredIds = new Set(topFeatured.map((post) => post.id));

    const remaining = filtered.filter((post) => !featuredIds.has(post.id));
    const groupedMap = new Map<string, TimelineGroup>();

    for (const post of remaining) {
      const existing = groupedMap.get(post.dateKey);
      if (existing) {
        existing.posts.push(post);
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
  }, [activeCategory]);

  const handleSelectPost = (post: GalleryPost) => {
    onNotify(GALLERY_PAGE_COPY.cardClickNotice(post.title));
  };

  return (
    <main className={`${PAGE_SHELL} pb-20 md:pb-6`}>
        <div
          aria-label={GALLERY_PAGE_COPY.sectionAriaLabel}
          className="flex min-h-screen flex-col lg:flex-row"
        >
          <GallerySidebar
            activeCategory={activeCategory}
            counts={categoryCounts}
            onSelectCategory={setActiveCategory}
          />

          <div className="flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: M3_EASING.emphasizedDecelerate }}
              className="mx-auto flex w-full max-w-[1280px] flex-col gap-10"
            >
              {/* ردیف دو کارت بزرگ ویژه بالای گالری */}
              {featuredPosts.length > 0 && (
                <section aria-label={GALLERY_PAGE_COPY.featuredAriaLabel}>
                  <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                    {featuredPosts.map((post) => (
                      <GalleryPostCard
                        key={post.id}
                        post={post}
                        variant="featured"
                        onSelect={handleSelectPost}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* ردیف‌های گروه‌بندی‌شده بر اساس تاریخ، سه‌ستونه */}
              {timelineGroups.length > 0 && (
                <section
                  aria-label={GALLERY_PAGE_COPY.timelineAriaLabel}
                  className="flex flex-col gap-9 pb-6"
                >
                  {timelineGroups.map((group) => (
                    <div key={group.dateKey} className="flex flex-col gap-4">
                      <h2 className="m-0 text-right text-lg font-bold tracking-[-0.01em] text-[var(--md-sys-color-on-surface)] tabular-nums sm:text-xl">
                        {group.dateLabel}
                      </h2>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {group.posts.map((post) => (
                          <GalleryPostCard
                            key={post.id}
                            post={post}
                            variant="timeline"
                            onSelect={handleSelectPost}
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
            </motion.div>
          </div>
        </div>
      </main>
  );
}
