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

export const SITE_CONTENT_DEFAULTS = {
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
