import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  M3_EASING,
  M3ScrollCard,
  M3ScrollSequence,
} from '../../shared/motion/M3Motion';
import { PAGE_SHELL } from '../../shared/styles/tailwind';
import { useSiteContent } from '../../shared/content/SiteContentProvider';
import { GalleryCategoryFilters } from './components/GalleryCategoryFilters';
import { GalleryPostCard } from './components/GalleryPostCard';
import { GalleryPostDetail } from './components/GalleryPostDetail';
import { GallerySidebar } from './components/GallerySidebar';
import type { GalleryCategoryId, GalleryPost } from './gallery.content';

export function GalleryPage() {
  const { gallery } = useSiteContent();
  const { posts, copy } = gallery;
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const categoryCounts = useMemo<Record<GalleryCategoryId, number>>(
    () => ({
      all: posts.length,
      android: posts.filter((post) => post.category === 'android').length,
      web: posts.filter((post) => post.category === 'web').length,
      abfa: posts.filter((post) => post.category === 'abfa').length,
    }),
    [posts],
  );

  const filteredPosts = useMemo(
    () =>
      activeCategory === 'all'
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts],
  );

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
      aria-label={copy.sectionAriaLabel}
      className={`${PAGE_SHELL} min-h-screen pb-10 md:pb-8`}
    >
      <AnimatePresence mode="wait">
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
              <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-5 sm:gap-6 px-3 py-4 sm:px-6 sm:py-8 lg:gap-8 lg:px-10">
                <section
                  aria-label={copy.sidebarAriaLabel}
                  className="flex flex-col gap-3 rounded-[22px] sm:rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] px-4 py-4 sm:px-6 sm:py-5 lg:hidden"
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
                  {filteredPosts.length > 0 && (
                    <M3ScrollSequence className="grid grid-cols-1 gap-4 pb-6 sm:grid-cols-2 xl:grid-cols-3">
                      {filteredPosts.map((post) => (
                        <M3ScrollCard key={post.id}>
                          <GalleryPostCard
                            post={post}
                            onSelect={showPost}
                          />
                        </M3ScrollCard>
                      ))}
                    </M3ScrollSequence>
                  )}

                  {filteredPosts.length === 0 && (
                    <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] px-6 py-16 text-center">
                      <md-icon className="text-4xl text-[var(--md-sys-color-on-surface-variant)]">
                        photo_library
                      </md-icon>
                      <h2 className="m-0 text-lg font-bold text-[var(--md-sys-color-on-surface)]">
                        {copy.emptyHeading}
                      </h2>
                      <p className="m-0 max-w-md text-sm text-[var(--md-sys-color-on-surface-variant)]">
                        {copy.emptyDescription}
                      </p>
                      <md-filled-tonal-button
                        className="mt-2"
                        onClick={() => setActiveCategory('all')}
                      >
                        {copy.emptyResetLabel}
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
