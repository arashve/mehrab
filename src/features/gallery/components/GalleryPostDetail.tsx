import { useState } from 'react';
import { motion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { GALLERY_PAGE_COPY, type GalleryPost } from '../gallery.content';

interface GalleryPostDetailProps {
  post: GalleryPost;
  position: number;
  total: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onBack: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function GalleryPostDetail({
  post,
  position,
  total,
  hasPrevious,
  hasNext,
  onBack,
  onPrevious,
  onNext,
}: GalleryPostDetailProps) {
  const [imageError, setImageError] = useState(false);
  const categoryIcon =
    post.category === 'android' ? 'android' : post.category === 'web' ? 'language' : 'water_drop';

  return (
    <motion.section
      key={post.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: M3_EASING.emphasizedDecelerate }}
      aria-label={post.title}
      className="mx-auto flex w-full max-w-[1120px] flex-col gap-5 px-4 py-5 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <md-text-button onClick={onBack}>
          <md-icon slot="icon">arrow_forward</md-icon>
          {GALLERY_PAGE_COPY.backToGalleryLabel}
        </md-text-button>
        <span className="rounded-full bg-[var(--md-sys-color-secondary-container)] px-4 py-2 text-xs font-semibold text-[var(--md-sys-color-on-secondary-container)] tabular-nums">
          {GALLERY_PAGE_COPY.itemCount(position, total)}
        </span>
      </div>

      <article className="overflow-hidden rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] sm:rounded-[32px]">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--md-sys-color-primary-container)]">
          {!imageError ? (
            <img
              src={post.image}
              alt={post.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-[var(--md-sys-color-on-primary-container)]">
              <md-icon className="text-5xl">image</md-icon>
              <span className="font-semibold">{post.title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)]">
            <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-[var(--md-sys-color-secondary-container)] px-3 text-xs font-semibold text-[var(--md-sys-color-on-secondary-container)]">
              <md-icon className="text-base">{categoryIcon}</md-icon>
              {post.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <md-icon className="text-base">schedule</md-icon>
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <md-icon className="text-base">calendar_today</md-icon>
              {post.dateLabel}
            </span>
          </div>

          <h1 className="m-0 max-w-4xl text-2xl font-bold leading-[1.5] text-[var(--md-sys-color-on-surface)] sm:text-3xl lg:text-4xl">
            {post.title}
          </h1>
          <p className="m-0 max-w-4xl text-base leading-[1.9] text-[var(--md-sys-color-on-surface-variant)] sm:text-lg">
            {post.summary}
          </p>

          <md-divider />

          <div className="flex items-center gap-2 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)]">
            <md-icon className="text-[20px]">person</md-icon>
            <span>{post.author}</span>
          </div>
        </div>
      </article>

      <nav aria-label="پیمایش مطالب گالری" className="flex items-center justify-between gap-3">
        <md-outlined-button disabled={!hasPrevious} onClick={onPrevious}>
          <md-icon slot="icon">arrow_forward</md-icon>
          {GALLERY_PAGE_COPY.previousLabel}
        </md-outlined-button>
        <md-filled-tonal-button disabled={!hasNext} onClick={onNext}>
          <md-icon slot="icon">arrow_back</md-icon>
          {GALLERY_PAGE_COPY.nextLabel}
        </md-filled-tonal-button>
      </nav>
    </motion.section>
  );
}
