import { useState } from 'react';
import {
  EDITORIAL_CARD,
  EDITORIAL_IMAGE,
  EDITORIAL_MEDIA,
} from '../../../shared/styles/tailwind';
import type { GalleryPost } from '../gallery.content';

interface GalleryPostCardProps {
  post: GalleryPost;
  onSelect: (post: GalleryPost) => void;
}

export function GalleryPostCard({ post, onSelect }: GalleryPostCardProps) {
  const [imageError, setImageError] = useState(false);
  const categoryIcon =
    post.category === 'android' ? 'android' : post.category === 'web' ? 'language' : 'water_drop';

  return (
    <button
      type="button"
      onClick={() => onSelect(post)}
      className={EDITORIAL_CARD}
    >
      <md-ripple />

      {/* رسانه تمام‌عرض با رنگ جایگزین از پالت پویا */}
      <div
        className={`${EDITORIAL_MEDIA} aspect-[16/10] bg-[var(--md-sys-color-surface-container-high)]`}
      >
        {!imageError ? (
          <img
            src={post.image}
            alt={post.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={EDITORIAL_IMAGE}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-[var(--md-sys-color-on-surface-variant)]">
            <md-icon className="text-3xl opacity-80">image</md-icon>
            <span className="text-xs font-semibold line-clamp-1">{post.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 px-4 py-4">
        <div className="space-y-2.5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--md-sys-color-primary)]">
            <md-icon className="text-base">{categoryIcon}</md-icon>
            {post.categoryLabel}
          </span>

          <h3
            className="m-0 line-clamp-2 text-base font-bold leading-[1.45] text-[var(--md-sys-color-on-surface)]"
          >
            {post.title}
          </h3>

          <p
            className="m-0 line-clamp-2 text-[13px] leading-[1.7] text-[var(--md-sys-color-on-surface-variant)]"
          >
            {post.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
          <span className="inline-flex items-center gap-1.5">
            <md-icon className="text-base">schedule</md-icon>
            {post.readTime}
          </span>
        </div>
      </div>
    </button>
  );
}
