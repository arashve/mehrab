import { SiteFooter } from '../../shared/layout/SiteFooter';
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
      <main className="m3-page-shell flex-1">
        <SupportHeroSection onNavigateGetStarted={() => onNavigateTab('get-started')} />

        <div className="m3-content-shell">
          <div className="m3-section-stack">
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
