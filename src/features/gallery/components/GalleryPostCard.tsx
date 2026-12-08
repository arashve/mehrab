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

  return (
    <button
      type="button"
      onClick={() => onSelect(post)}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden text-right transition-[background-color,border-radius,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
        isFeatured
          ? 'rounded-[28px] p-3 bg-[var(--md-sys-color-surface-container-lowest)] dark:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/40 hover:bg-[var(--md-sys-color-surface-container-low)] dark:hover:bg-[var(--md-sys-color-surface-container)] hover:rounded-[32px]'
          : 'rounded-[24px] p-2.5 bg-[var(--md-sys-color-surface-container-lowest)] dark:bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/40 hover:bg-[var(--md-sys-color-surface-container-low)] dark:hover:bg-[var(--md-sys-color-surface-container)] hover:rounded-[28px]'
      }`}
    >
      <md-ripple />

      {/* کادر تصویر با گوشه گرد متناسب و کادر جایگزین ایمن */}
      <div
        className={`relative w-full overflow-hidden bg-[var(--md-sys-color-primary-container)] ${
          isFeatured ? 'aspect-[16/9] rounded-[18px]' : 'aspect-[16/10] rounded-[16px]'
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
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--md-sys-color-primary-container)] to-[var(--md-sys-color-secondary-container)] px-4 text-center text-[var(--md-sys-color-on-primary-container)]">
            <md-icon className="text-3xl opacity-80">image</md-icon>
            <span className="text-xs font-semibold line-clamp-1">{post.title}</span>
          </div>
        )}
      </div>

      {/* بدنه متنی کارت با متادیتای ساده و بدون کپسول */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          isFeatured ? 'gap-2 px-3 pt-4 pb-2.5' : 'gap-1.5 px-2.5 pt-3.5 pb-2'
        }`}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
            <span className="font-semibold text-[var(--md-sys-color-primary)]">
              {post.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            {isFeatured && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{post.dateLabel}</span>
              </>
            )}
          </div>

          <h3
            className={`m-0 font-bold leading-[1.45] text-[var(--md-sys-color-on-surface)] ${
              isFeatured ? 'text-lg sm:text-[19px]' : 'text-[15.5px] line-clamp-2'
            }`}
          >
            {post.title}
          </h3>

          <p
            className={`m-0 leading-[1.7] text-[var(--md-sys-color-on-surface-variant)] ${
              isFeatured ? 'text-[13.5px] line-clamp-2' : 'text-[12.5px] line-clamp-2'
            }`}
          >
            {post.summary}
          </p>
        </div>

        <div className="pt-2 text-[11.5px] font-medium text-[var(--md-sys-color-on-surface-variant)]/85">
          {post.author}
        </div>
      </div>
    </button>
  );
}
