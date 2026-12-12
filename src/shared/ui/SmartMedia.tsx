import { type ReactNode, useEffect, useRef, useState } from 'react';
import { isImageCached, markImageLoaded } from '../media/mediaPrefetch';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  shimmerClassName?: string;
  priority?: boolean;
  fallback?: ReactNode;
}

export function SmartImage({
  src,
  alt,
  className = 'block h-full w-full object-cover',
  wrapperClassName = 'relative h-full w-full overflow-hidden',
  shimmerClassName = '',
  priority = false,
  fallback,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(() => isImageCached(src));
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    if (isImageCached(src)) {
      setLoaded(true);
      return;
    }

    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      markImageLoaded(src);
      setLoaded(true);
      return;
    }

    setLoaded(false);
  }, [src]);

  if (failed) {
    return (
      <div className={wrapperClassName}>
        {fallback ?? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-[var(--md-sys-color-on-surface-variant)] bg-[var(--md-sys-color-surface-container-high)]">
            <md-icon className="text-3xl opacity-75">image</md-icon>
            {alt && <span className="text-xs font-semibold line-clamp-1">{alt}</span>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`m3-shimmer absolute inset-0 z-10 pointer-events-none ${shimmerClassName}`}
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => {
          markImageLoaded(src);
          setLoaded(true);
        }}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
