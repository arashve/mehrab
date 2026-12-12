import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SITE_CONTENT_DEFAULTS, type SiteContent } from './defaults';
import { loadContentOverrides } from './api';
export type { SiteContent } from './defaults';

const SiteContentContext = createContext<SiteContent>(SITE_CONTENT_DEFAULTS);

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
    return () => {
      active = false;
    };
  }, []);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
