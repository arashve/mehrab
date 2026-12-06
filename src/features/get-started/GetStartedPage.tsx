import { useEffect, useRef, useState } from 'react';
import { SiteFooter } from '../../shared/layout/SiteFooter';
import { CONTENT_SHELL_WIDE, PAGE_SHELL } from '../../shared/styles/tailwind';
import { GetStartedHero } from './components/GetStartedHero';
import { RoleGuideBlock } from './components/RoleGuideBlock';
import { StickyVisualPane } from './components/StickyVisualPane';
import { WavyDivider } from './components/WavyDivider';
import {
  GET_STARTED_SECTION_IDS,
  GET_STARTED_SECTIONS_CONTENT,
  type GetStartedSectionId,
} from './getStarted.content';

interface GetStartedPageProps {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}

export function GetStartedPage({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
}: GetStartedPageProps) {
  const [activeSection, setActiveSection] = useState<GetStartedSectionId>('overview-tech');
  const sectionRefs = useRef<Partial<Record<GetStartedSectionId, HTMLElement | null>>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id as GetStartedSectionId);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    GET_STARTED_SECTION_IDS.forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: GetStartedSectionId) => {
    setActiveSection(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const {
    guideAriaLabel,
    overviewTech,
    intelligenceReporting,
    gisCustomization,
    securityMonitoring,
  } = GET_STARTED_SECTIONS_CONTENT;

  return (
    <>
      <main className={PAGE_SHELL}>
        <GetStartedHero onJumpToSection={jumpToSection} />

        <div className={CONTENT_SHELL_WIDE}>
          <section
            aria-label={guideAriaLabel}
            className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-6 space-y-4">
              <article
                id="overview-tech"
                ref={(el) => {
                  sectionRefs.current['overview-tech'] = el;
                }}
                className="scroll-mt-8 py-4"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                  {overviewTech.title}
                </h2>
                <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                  {overviewTech.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 space-y-2.5">
                  {overviewTech.highlights.map((cap) => (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => jumpToSection(cap.targetSection)}
                      className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                          {cap.title} — {cap.category}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                          {cap.shortDesc}
                        </div>
                      </div>
                      <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-primary)] grid place-items-center shrink-0">
                        <md-icon>{cap.icon}</md-icon>
                      </span>
                    </button>
                  ))}
                </div>
              </article>

              <WavyDivider />

              <article
                id="intelligence-reporting"
                ref={(el) => {
                  sectionRefs.current['intelligence-reporting'] = el;
                }}
                className="scroll-mt-8 py-4"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                  {intelligenceReporting.title}
                </h2>
                <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                  {intelligenceReporting.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>

              <WavyDivider />

              <article
                id="sales-after-sales"
                ref={(el) => {
                  sectionRefs.current['sales-after-sales'] = el;
                }}
                className="scroll-mt-8 py-4"
              >
                <RoleGuideBlock />
              </article>

              <WavyDivider />

              <article
                id="gis-customization"
                ref={(el) => {
                  sectionRefs.current['gis-customization'] = el;
                }}
                className="scroll-mt-8 py-4"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                  {gisCustomization.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                  {gisCustomization.lead}
                </p>

                <div className="mt-6 space-y-2.5">
                  {gisCustomization.portalHighlights.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={onOpenWebPreview}
                      className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                      <md-icon className="text-[var(--md-sys-color-primary)] shrink-0">
                        open_in_new
                      </md-icon>
                    </button>
                  ))}
                </div>
              </article>

              <WavyDivider />

              <article
                id="security-monitoring"
                ref={(el) => {
                  sectionRefs.current['security-monitoring'] = el;
                }}
                className="scroll-mt-8 py-4"
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                  {securityMonitoring.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                  {securityMonitoring.lead}
                </p>

                <div className="mt-6 space-y-2.5">
                  {securityMonitoring.highlights.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={onOpenAppPreview}
                      className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                      <md-icon className="text-[var(--md-sys-color-secondary)] shrink-0">
                        shield_lock
                      </md-icon>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={onContactClick}
                    className="w-full rounded-2xl bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold">
                        {securityMonitoring.contactBanner.title}
                      </div>
                      <div className="text-xs opacity-85 mt-1">
                        {securityMonitoring.contactBanner.subtitle}
                      </div>
                    </div>
                    <md-icon className="shrink-0">arrow_back</md-icon>
                  </button>
                </div>
              </article>
            </div>

            <aside className="lg:col-span-6 lg:sticky lg:top-5 h-[420px] lg:h-[calc(100dvh-40px)]">
              <StickyVisualPane
                activeSection={activeSection}
                onOpenAppPreview={onOpenAppPreview}
                onOpenWebPreview={onOpenWebPreview}
              />
            </aside>
          </section>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
