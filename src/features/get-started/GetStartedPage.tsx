import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  M3_EASING,
  M3_EXPRESSIVE_SPRINGS,
  M3ScrollCard,
  M3ScrollSequence,
} from '../../shared/motion/M3Motion';
import { PAGE_SHELL } from '../../shared/styles/tailwind';
import { useSiteContent } from '../../shared/content/SiteContentProvider';
import { GetStartedHero } from './components/GetStartedHero';
import { RoleGuideBlock } from './components/RoleGuideBlock';
import { StickyVisualPane } from './components/StickyVisualPane';
import { WavyDivider } from './components/WavyDivider';
import {
  GET_STARTED_SECTION_IDS,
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
  const reducedMotion = useReducedMotion();
  const { about } = useSiteContent();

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
      { rootMargin: '-24% 0px -46% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    GET_STARTED_SECTION_IDS.forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: GetStartedSectionId) => {
    setActiveSection(id);
    sectionRefs.current[id]?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const {
    guideAriaLabel,
    overviewTech,
    webReporting,
    gisCustomization,
    securityMonitoring,
  } = about.sections;

  return (
    <main className={`${PAGE_SHELL} pb-10 md:pb-14`}>
      <GetStartedHero onJumpToSection={jumpToSection} />

      <div className="w-full px-3 sm:px-4 pb-3 md:pb-4">
        <section
          aria-label={guideAriaLabel}
          className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* ستون راست (RTL): محتوای تحریریه ۵ ایستگاه اصلی همراه با جداکننده‌های موج‌دار */}
          <div className="min-w-0 lg:col-span-6 lg:max-w-[760px] lg:justify-self-end space-y-2 sm:space-y-4">
            {/* ۰۱: معماری یکپارچه و فناوری‌های نوین */}
            <motion.article
              id="overview-tech"
              ref={(el) => {
                sectionRefs.current['overview-tech'] = el;
              }}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
              className="scroll-mt-20 lg:scroll-mt-8 py-2 sm:py-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                {overviewTech.title}
              </h2>
              <div className="mt-3 sm:mt-5 space-y-3 sm:space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-7 sm:leading-8">
                {overviewTech.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="lg:hidden mt-5 h-[220px] sm:h-[280px] w-full">
                <StickyVisualPane activeSection="overview-tech" compact />
              </div>

              <M3ScrollSequence className="mt-5 sm:mt-7 flex flex-col gap-2.5">
                {overviewTech.highlights.map((cap) => (
                  <M3ScrollCard key={cap.id}>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { x: -4 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      transition={M3_EXPRESSIVE_SPRINGS.snappy}
                      onClick={() => jumpToSection(cap.targetSection)}
                      className="group relative overflow-hidden w-full rounded-[20px] sm:rounded-[22px] hover:rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4 text-right transition-[border-radius,background-color] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                    >
                      <md-ripple />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                          {cap.title} — {cap.category}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5 leading-relaxed">
                          {cap.shortDesc}
                        </div>
                      </div>
                      <span className="w-10 h-10 rounded-xl group-hover:rounded-full bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-primary)] grid place-items-center shrink-0 transition-[border-radius] duration-300">
                        <md-icon>{cap.icon}</md-icon>
                      </span>
                    </motion.button>
                  </M3ScrollCard>
                ))}
              </M3ScrollSequence>
            </motion.article>

            <WavyDivider />

            {/* ۰۲: پورتال تحت وب و گزارش‌گیری پویا */}
            <motion.article
              id="web-reporting"
              ref={(el) => {
                sectionRefs.current['web-reporting'] = el;
              }}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
              className="scroll-mt-20 lg:scroll-mt-8 py-2 sm:py-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                {webReporting.title}
              </h2>
              <div className="mt-3 sm:mt-5 space-y-3 sm:space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-7 sm:leading-8">
                {webReporting.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="lg:hidden mt-5 h-[220px] sm:h-[280px] w-full">
                <StickyVisualPane activeSection="web-reporting" compact />
              </div>

              <M3ScrollSequence className="mt-5 sm:mt-6 flex flex-col gap-2.5">
                {webReporting.highlights.map((item) => (
                  <M3ScrollCard key={item.title}>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { x: -4 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      transition={M3_EXPRESSIVE_SPRINGS.snappy}
                      onClick={onOpenWebPreview}
                      className="group relative overflow-hidden w-full rounded-[20px] sm:rounded-[22px] hover:rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4 text-right transition-[border-radius,background-color] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                    >
                      <md-ripple />
                      <div className="min-w-0 flex-1">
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
                    </motion.button>
                  </M3ScrollCard>
                ))}
              </M3ScrollSequence>
            </motion.article>

            <WavyDivider />

            {/* ۰۳: اپلیکیشن اندرویدی و عملیات میدانی */}
            <motion.article
              id="android-field"
              ref={(el) => {
                sectionRefs.current['android-field'] = el;
              }}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
              className="scroll-mt-20 lg:scroll-mt-8 py-2 sm:py-4"
            >
              <RoleGuideBlock
                onOpenAppPreview={onOpenAppPreview}
                mobileStage={
                  <div className="lg:hidden mt-5 h-[220px] sm:h-[280px] w-full">
                    <StickyVisualPane activeSection="android-field" compact />
                  </div>
                }
              />
            </motion.article>

            <WavyDivider />

            {/* ۰۴: سامانه مکانی GIS و شخصی‌سازی */}
            <motion.article
              id="gis-customization"
              ref={(el) => {
                sectionRefs.current['gis-customization'] = el;
              }}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
              className="scroll-mt-20 lg:scroll-mt-8 py-2 sm:py-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                {gisCustomization.title}
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-7 sm:leading-8">
                {gisCustomization.lead}
              </p>

              <div className="lg:hidden mt-5 h-[220px] sm:h-[280px] w-full">
                <StickyVisualPane activeSection="gis-customization" compact />
              </div>

              <M3ScrollSequence className="mt-5 sm:mt-6 flex flex-col gap-2.5">
                {gisCustomization.portalHighlights.map((item) => (
                  <M3ScrollCard key={item.title}>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { x: -4 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      transition={M3_EXPRESSIVE_SPRINGS.snappy}
                      onClick={onOpenWebPreview}
                      className="relative overflow-hidden w-full rounded-[20px] sm:rounded-[22px] hover:rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4 text-right transition-[border-radius,background-color] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                    >
                      <md-ripple />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                          {item.desc}
                        </div>
                      </div>
                      <md-icon className="text-[var(--md-sys-color-primary)] shrink-0">
                        map
                      </md-icon>
                    </motion.button>
                  </M3ScrollCard>
                ))}
              </M3ScrollSequence>
            </motion.article>

            <WavyDivider />

            {/* ۰۵: امنیت چندلایه و پایش برخط سامانه */}
            <motion.article
              id="security-monitoring"
              ref={(el) => {
                sectionRefs.current['security-monitoring'] = el;
              }}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
              className="scroll-mt-20 lg:scroll-mt-8 py-2 sm:py-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                {securityMonitoring.title}
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-7 sm:leading-8">
                {securityMonitoring.lead}
              </p>

              <div className="lg:hidden mt-5 h-[220px] sm:h-[280px] w-full">
                <StickyVisualPane activeSection="security-monitoring" compact />
              </div>

              <M3ScrollSequence className="mt-5 sm:mt-6 flex flex-col gap-2.5">
                {securityMonitoring.highlights.map((item) => (
                  <M3ScrollCard key={item.title}>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { x: -4 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      transition={M3_EXPRESSIVE_SPRINGS.snappy}
                      onClick={onOpenAppPreview}
                      className="relative overflow-hidden w-full rounded-[20px] sm:rounded-[22px] hover:rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4 text-right transition-[border-radius,background-color] duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                    >
                      <md-ripple />
                      <div className="min-w-0 flex-1">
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
                    </motion.button>
                  </M3ScrollCard>
                ))}

                <M3ScrollCard>
                  <motion.button
                    type="button"
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                    transition={M3_EXPRESSIVE_SPRINGS.spatial}
                    onClick={onContactClick}
                    className="group relative overflow-hidden w-full rounded-[22px] sm:rounded-[24px] hover:rounded-[30px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4 text-right cursor-pointer transition-[border-radius] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
                  >
                    <md-ripple />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold">
                        {securityMonitoring.contactBanner.title}
                      </div>
                      <div className="text-xs opacity-85 mt-1">
                        {securityMonitoring.contactBanner.subtitle}
                      </div>
                    </div>
                    <md-icon className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1">
                      arrow_back
                    </md-icon>
                  </motion.button>
                </M3ScrollCard>
              </M3ScrollSequence>
            </motion.article>
          </div>

          {/* ستون چپ (RTL): پنل تصویری چسبان همگام با اسکرول در دسکتاپ */}
          <aside
            aria-label="موشن‌گرافی همگام با بخش فعال"
            className="hidden lg:block lg:col-span-6 lg:sticky lg:top-3 lg:h-[calc(100dvh-24px)]"
          >
            <StickyVisualPane activeSection={activeSection} />
          </aside>
        </section>
      </div>
    </main>
  );
}
