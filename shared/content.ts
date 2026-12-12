export type GalleryCategoryId = 'all' | 'android' | 'web' | 'abfa';
export type GalleryPostCategory = Exclude<GalleryCategoryId, 'all'>;

export interface GalleryPost {
  id: string;
  category: GalleryPostCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  readTime: string;
  author: string;
}

export type ContentValue = string | number | boolean | null | ContentValue[] | { [key: string]: ContentValue };
export type ContentOverrides = Record<string, ContentValue>;
export interface ContentResponse { overrides?: ContentOverrides }

const protectedFields = new Set(['id', 'action', 'sectionId', 'targetSection', 'tone', 'itemCount']);
export function normalizeContentPath(input: string): string {
  const pathValue = input.trim();
  if (!/^[a-zA-Z][a-zA-Z0-9]*(?:\.[a-zA-Z][a-zA-Z0-9]*|\[[a-zA-Z0-9_-]+\])*$/.test(pathValue)) {
    throw new Error('ساختار مسیر معتبر نیست. نمونه: gallery.posts[feat-web-portal-v4].title');
  }
  const segments = pathValue.match(/[^.[\]]+|\[([^\]]+)\]/g)?.map((segment) =>
    segment.startsWith('[') ? segment.slice(1, -1) : segment,
  );
  if (
    !segments ||
    segments.length < 2 ||
    !['home', 'about', 'gallery', 'shell'].includes(segments[0]) ||
    segments.some((segment) => protectedFields.has(segment)) ||
    segments.some((segment) => !segment || ['__proto__', 'prototype', 'constructor'].includes(segment))
  ) {
    throw new Error('مسیر محتوا معتبر نیست. نمونه: gallery.posts[feat-web-portal-v4].title');
  }
  return pathValue;
}

export function isGalleryPost(value: unknown): value is GalleryPost {
  if (!value || Array.isArray(value) || typeof value !== 'object') return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.id === 'string' &&
    (post.category === 'android' || post.category === 'web' || post.category === 'abfa') &&
    ['categoryLabel', 'title', 'summary', 'image', 'imageAlt', 'readTime', 'author'].every(
      key => typeof post[key] === 'string',
    )
  );
}

export function isGalleryPostList(value: ContentValue): boolean {
  if (!Array.isArray(value)) return false;
  const ids = new Set<string>();
  return value.every(post => {
    if (!isGalleryPost(post) || !post.id || ids.has(post.id)) return false;
    ids.add(post.id);
    return true;
  });
}
