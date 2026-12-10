import { useState } from 'react';
import type { GalleryPost } from '../gallery.content';

interface GalleryPostCardProps {
  post: GalleryPost;
  variant: 'featured' | 'timeline';
  onSelect: (post: GalleryPost) => void;
}

export function GalleryPostCard({ post, variant, onSelect }: GalleryPostCardProps) {
  const [imageError, setImageError] = useState(false);
  const isFeatured = variant === 'featured';
  const categoryIcon =
    post.category === 'android' ? 'android' : post.category === 'web' ? 'language' : 'water_drop';

  return (
    <button
      type="button"
      onClick={() => onSelect(post)}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden text-right text-[var(--md-sys-color-on-surface)] transition-[background-color,border-radius,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
        isFeatured
          ? 'rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] hover:shadow-md'
          : 'rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] hover:shadow-md'
      }`}
    >
      <md-ripple />

      {/* رسانه تمام‌عرض با رنگ جایگزین از پالت پویا */}
      <div
        className={`relative w-full overflow-hidden bg-[var(--md-sys-color-secondary-container)] ${
          isFeatured ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {!imageError ? (
          <img
            src={post.image}
            alt={post.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-[var(--md-sys-color-on-secondary-container)]">
            <md-icon className="text-3xl opacity-80">image</md-icon>
            <span className="text-xs font-semibold line-clamp-1">{post.title}</span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-3 ${
          isFeatured ? 'px-5 py-5 sm:px-6 sm:py-6' : 'px-4 py-4'
        }`}
      >
        <div className="space-y-2.5">
          <span className="inline-flex min-h-8 items-center gap-2 rounded-full bg-[var(--md-sys-color-secondary-container)] px-3 text-xs font-semibold text-[var(--md-sys-color-on-secondary-container)]">
            <md-icon className="text-base">{categoryIcon}</md-icon>
            {post.categoryLabel}
          </span>

          <h3
            className={`m-0 font-bold leading-[1.45] text-[var(--md-sys-color-on-surface)] ${
              isFeatured ? 'text-lg sm:text-xl' : 'text-base line-clamp-2'
            }`}
          >
            {post.title}
          </h3>

          <p
            className={`m-0 leading-[1.7] text-[var(--md-sys-color-on-surface-variant)] ${
              isFeatured ? 'text-sm line-clamp-2' : 'text-[13px] line-clamp-2'
            }`}
          >
            {post.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--md-sys-color-outline-variant)]/50 pt-3 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
          <span className="inline-flex items-center gap-1.5">
            <md-icon className="text-base">schedule</md-icon>
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <md-icon className="text-base">calendar_today</md-icon>
            <span className="tabular-nums">{post.dateLabel}</span>
          </span>
        </div>
      </div>
    </button>
  );
}
