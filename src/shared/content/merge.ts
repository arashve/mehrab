import { SITE_CONTENT_DEFAULTS, type SiteContent } from './defaults';
import { isGalleryPost, type ContentValue as SiteContentOverride, type ContentOverrides } from '../../../shared/content';

function cloneValue<T>(value: T): T {
  if (Array.isArray(value)) return value.map(cloneValue) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, cloneValue(child)]),
    ) as T;
  }
  return value;
}

function parsePath(path: string) {
  return path.match(/[^.[\]]+|\[([^\]]+)\]/g)?.map((segment) =>
    segment.startsWith('[') ? segment.slice(1, -1) : segment,
  );
}

function applyOverride(content: SiteContent, path: string, value: SiteContentOverride) {
  const segments = parsePath(path);
  if (!segments || segments.length < 2 || !['home', 'about', 'gallery', 'shell'].includes(segments[0])) return;

  let current: unknown = content;
  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    const isLast = index === segments.length - 1;

    if (Array.isArray(current)) {
      const itemIndex = /^\d+$/.test(segment)
        ? Number(segment)
        : current.findIndex(
            (item) => item && typeof item === 'object' && 'id' in item && item.id === segment,
          );
      if (itemIndex < 0 || itemIndex >= current.length) return;
      if (isLast) current[itemIndex] = value;
      else current = current[itemIndex];
      continue;
    }

    if (!current || typeof current !== 'object' || !(segment in current)) return;
    if (isLast) {
      const previous = (current as Record<string, unknown>)[segment];
      const validReplacement =
        (Array.isArray(previous) && Array.isArray(value)) ||
        (previous === null && value === null) ||
        (typeof previous === 'string' && typeof value === 'string') ||
        (typeof previous === 'number' && typeof value === 'number') ||
        (typeof previous === 'boolean' && typeof value === 'boolean') ||
        (typeof previous === 'object' && previous !== null && !Array.isArray(previous) &&
          typeof value === 'object' && value !== null && !Array.isArray(value));
      if (validReplacement) (current as Record<string, unknown>)[segment] = value;
      return;
    }
    current = (current as Record<string, unknown>)[segment];
  }
}

export function mergeContentOverrides(overrides: ContentOverrides): SiteContent {
  const content = cloneValue(SITE_CONTENT_DEFAULTS);
  const entries = Object.entries(overrides).sort(([left], [right]) => left.length - right.length);
  const postFieldOverrides = entries.filter(([path]) => path.startsWith('gallery.posts['));
  for (const [path, value] of entries) {
    if (path.startsWith('gallery.additionalPosts[') || path === 'gallery.hiddenPostIds') continue;
    applyOverride(content, path, value);
  }

  const extraPosts = entries
    .filter(([path]) => path.startsWith('gallery.additionalPosts['))
    .map(([, value]) => value);
  const knownIds = new Set(content.gallery.posts.map((post) => post.id));
  for (const post of extraPosts) {
    if (!isGalleryPost(post) || knownIds.has(post.id)) continue;
    knownIds.add(post.id);
    content.gallery.posts.push(post);
  }
  for (const [path, value] of postFieldOverrides) applyOverride(content, path, value);

  const hiddenPostIds = overrides['gallery.hiddenPostIds'];
  if (Array.isArray(hiddenPostIds)) {
    const hidden = new Set(hiddenPostIds.filter((id): id is string => typeof id === 'string'));
    content.gallery.posts = content.gallery.posts.filter((post) => !hidden.has(post.id));
  }
  return content;
}
