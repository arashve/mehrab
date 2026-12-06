import { SiteFooter } from '../../shared/layout/SiteFooter';
import { CONTENT_SHELL, PAGE_SHELL, SECTION_STACK } from '../../shared/styles/tailwind';
import { AuditLogsSection } from './components/AuditLogsSection';
import { MonitoringServicesSection } from './components/MonitoringServicesSection';
import { SupportContactSection } from './components/SupportContactSection';
import { SupportHeroSection } from './components/SupportHeroSection';

interface SupportPageProps {
  onContactClick: () => void;
  onNotify: (message: string) => void;
  onNavigateTab: (tab: 'home' | 'get-started' | 'support') => void;
}

export function SupportPage({
  onContactClick,
  onNotify,
  onNavigateTab,
}: SupportPageProps) {
  return (
    <>
      <main className={PAGE_SHELL}>
        <SupportHeroSection onNavigateGetStarted={() => onNavigateTab('get-started')} />

        <div className={CONTENT_SHELL}>
          <div className={SECTION_STACK}>
            <MonitoringServicesSection />
            <AuditLogsSection />
            <SupportContactSection onNotify={onNotify} />
          </div>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
