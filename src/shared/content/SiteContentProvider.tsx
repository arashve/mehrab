import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  HOME_CAPABILITIES_CONTENT,
  HOME_GOALS_CYCLE_CONTENT,
  HOME_HERO_CONTENT,
  HOME_PRODUCTS_CONTENT,
} from '../../features/home/home.content';
import {
  GALLERY_CATEGORIES,
  GALLERY_PAGE_COPY,
  GALLERY_POSTS,
} from '../../features/gallery/gallery.content';
import {
  GET_STARTED_HERO_CONTENT,
  GET_STARTED_SECTIONS_CONTENT,
} from '../../features/get-started/getStarted.content';
import {
  APP_PREVIEW_CONTENT,
  BRAND_SHELL_COPY,
  CONTACT_DIALOG_CONTENT,
  FOOTER_CONTENT,
  RAIL_ITEMS,
  SEARCH_DIALOG_CONTENT,
  WEB_PORTAL_PREVIEW_CONTENT,
} from './shell.content';

const SITE_CONTENT_DEFAULTS = {
  home: {
    hero: HOME_HERO_CONTENT,
    products: HOME_PRODUCTS_CONTENT,
    capabilities: HOME_CAPABILITIES_CONTENT,
    goals: HOME_GOALS_CYCLE_CONTENT,
  },
  about: {
    hero: GET_STARTED_HERO_CONTENT,
    sections: GET_STARTED_SECTIONS_CONTENT,
  },
  gallery: {
    copy: GALLERY_PAGE_COPY,
    categories: GALLERY_CATEGORIES,
    posts: GALLERY_POSTS,
  },
  shell: {
    brand: BRAND_SHELL_COPY,
    railItems: RAIL_ITEMS,
    footer: FOOTER_CONTENT,
    search: SEARCH_DIALOG_CONTENT,
    contact: CONTACT_DIALOG_CONTENT,
    appPreview: APP_PREVIEW_CONTENT,
    webPreview: WEB_PORTAL_PREVIEW_CONTENT,
  },
};

export type SiteContent = typeof SITE_CONTENT_DEFAULTS;
type SiteContentOverride = string | number | boolean | null | SiteContentOverride[] | { [key: string]: SiteContentOverride };
type SiteContentOverrides = Record<string, SiteContentOverride>;

const SiteContentContext = createContext<SiteContent>(SITE_CONTENT_DEFAULTS);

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

function loadContentOverrides(): Promise<SiteContent> {
  return fetch('/api/site-content', { cache: 'no-store' })
    .then(async (response) => {
      if (!response.ok) throw new Error('Content API unavailable');
      const payload = (await response.json()) as { overrides?: SiteContentOverrides };
      const content = cloneValue(SITE_CONTENT_DEFAULTS);
      for (const [path, value] of Object.entries(payload.overrides ?? {})) {
        applyOverride(content, path, value);
      }
      return content;
    });
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(SITE_CONTENT_DEFAULTS);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void loadContentOverrides()
        .then((nextContent) => {
          if (active) setContent(nextContent);
        })
        .catch(() => {
          // The site keeps its bundled content when the optional API is offline.
        });
    };

    refresh();
    const intervalId = window.setInterval(refresh, 30_000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
