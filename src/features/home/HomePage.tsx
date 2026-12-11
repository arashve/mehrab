import { useCallback } from 'react';
import { SiteFooter } from '../../shared/layout/SiteFooter';
import { CONTENT_SHELL, PAGE_SHELL, SECTION_STACK } from '../../shared/styles/tailwind';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { GoalsCycleSection } from './components/GoalsCycleSection';
import { HomeHeroSection } from './components/HomeHeroSection';
import { ProductsSection } from './components/ProductsSection';
import type { HomeActionTarget } from './home.content';

interface HomePageProps {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
  onNavigateTab: (tab: 'get-started' | 'gallery') => void;
}

export function HomePage({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
  onNavigateTab,
}: HomePageProps) {
  const handleAction = useCallback(
    (target: HomeActionTarget) => {
      if (target === 'app') onOpenAppPreview();
      else if (target === 'web') onOpenWebPreview();
      else if (target === 'contact') onContactClick();
      else onNavigateTab(target);
    },
    [onContactClick, onNavigateTab, onOpenAppPreview, onOpenWebPreview]
  );

  return (
    <>
      <main className={PAGE_SHELL}>
        <HomeHeroSection onAction={handleAction} />

        <div className={CONTENT_SHELL}>
          <div className={SECTION_STACK}>
            <ProductsSection onAction={handleAction} />
            <CapabilitiesSection onAction={handleAction} />
            {/* <GoalsCycleSection onAction={handleAction} /> */}
          </div>
        </div>
      </main>

      <SiteFooter
        onContactClick={onContactClick}
        onOpenAppPreview={onOpenAppPreview}
        onOpenWebPreview={onOpenWebPreview}
        onNavigateTab={onNavigateTab}
      />
    </>
  );
}
