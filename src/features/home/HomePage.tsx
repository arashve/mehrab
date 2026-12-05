import { useCallback } from 'react';
import { SiteFooter } from '../../shared/layout/SiteFooter';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { GoalsCycleSection } from './components/GoalsCycleSection';
import { HomeHeroSection } from './components/HomeHeroSection';
import { ProductsSection } from './components/ProductsSection';
import type { HomeActionTarget } from './home.content';

interface HomePageProps {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
  onNavigateTab: (tab: 'get-started' | 'support') => void;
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
      <main className="m3-page-shell flex-1">
        <HomeHeroSection onAction={handleAction} />

        <div className="m3-content-shell">
          <div className="m3-section-stack">
            <ProductsSection onAction={handleAction} />
            <CapabilitiesSection onAction={handleAction} />
            <GoalsCycleSection onAction={handleAction} />
          </div>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
