import type { NavTabId } from '../content/shell.content';

const loadedImageUrls = new Set<string>();
const readyVideoUrls = new Set<string>();
const prefetchedUrls = new Set<string>();

export function isImageCached(src: string): boolean {
  return Boolean(src) && loadedImageUrls.has(src);
}

export function markImageLoaded(src: string): void {
  if (src) loadedImageUrls.add(src);
}

export function isVideoReady(src: string): boolean {
  return Boolean(src) && readyVideoUrls.has(src);
}

export function markVideoReady(src: string): void {
  if (src) readyVideoUrls.add(src);
}

export function prefetchImage(src: string): void {
  if (!src || loadedImageUrls.has(src) || prefetchedUrls.has(src)) return;
  prefetchedUrls.add(src);

  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.decoding = 'async';
  img.onload = () => {
    loadedImageUrls.add(src);
  };
  img.src = src;
}

export function prefetchMediaUrl(url: string): void {
  if (!url || prefetchedUrls.has(url) || typeof window === 'undefined') return;
  prefetchedUrls.add(url);

  if (/\.(png|jpe?g|webp|avif|svg)(\?.*)?$/i.test(url)) {
    prefetchImage(url);
    return;
  }

  void fetch(url, { cache: 'force-cache', credentials: 'same-origin' }).catch(() => {
    prefetchedUrls.delete(url);
  });
}

const CRITICAL_HOME_IMAGES = [
  '/assets/aistudio/4.png',
  '/assets/aistudio/mehrab-sculptures.png',
  '/assets/aistudio/12.png',
  '/assets/aistudio/mehrab-logo-mark.png',
];

const SECONDARY_MEDIA_URLS = [
  '/assets/get-started/about-banner.jpeg',
  '/assets/get-started/architecture-loop.mp4',
  '/assets/get-started/web-reporting-loop.mp4',
  '/assets/get-started/android-field-loop.mp4',
  '/assets/aistudio/Frame_26085510_1__1_bf5722cd.png',
  '/assets/aistudio/Untitled_1d127951.jpeg',
];

let idlePrefetchScheduled = false;

export function scheduleBackgroundMediaPrefetch(): void {
  if (idlePrefetchScheduled || typeof window === 'undefined') return;
  idlePrefetchScheduled = true;

  prefetchImage('/assets/home/hero-android.jpg');
  prefetchImage('/assets/home/hero-web.jpg');
  CRITICAL_HOME_IMAGES.forEach(prefetchImage);

  const warmSecondary = () => {
    SECONDARY_MEDIA_URLS.forEach(prefetchMediaUrl);
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(warmSecondary, { timeout: 2200 });
  } else {
    globalThis.setTimeout(warmSecondary, 1100);
  }
}

export function prefetchRouteOnIntent(tab: NavTabId): void {
  if (tab === 'home') {
    prefetchImage('/assets/home/hero-android.jpg');
    prefetchImage('/assets/home/hero-web.jpg');
    CRITICAL_HOME_IMAGES.forEach(prefetchImage);
    return;
  }

  if (tab === 'get-started') {
    void import('../../features/get-started/GetStartedPage');
    prefetchImage('/assets/get-started/about-banner.jpeg');
    prefetchMediaUrl('/assets/get-started/architecture-loop.mp4');
    prefetchMediaUrl('/assets/get-started/web-reporting-loop.mp4');
    prefetchMediaUrl('/assets/get-started/android-field-loop.mp4');
    return;
  }

  if (tab === 'gallery') {
    void import('../../features/gallery/GalleryPage');
    prefetchImage('/assets/aistudio/Component_1_3__47d03198.png');
    prefetchImage('/assets/aistudio/mehrab-pattern.jpeg');
  }
}
