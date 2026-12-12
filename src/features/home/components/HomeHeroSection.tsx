import { motion } from 'motion/react';
import { prefetchRouteOnIntent } from '../../../shared/media/mediaPrefetch';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import { HERO_SHELL } from '../../../shared/styles/tailwind';
import type { HomeActionTarget } from '../home.content';
import { HeroLoopStage } from './HeroLoopStage';

interface HomeHeroSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function HomeHeroSection({ onAction }: HomeHeroSectionProps) {
  const { home } = useSiteContent();
  const hero = home.hero;
  return (
    <div className={HERO_SHELL}>
      <section
        id="home"
        className="grid grid-cols-1 gap-2 lg:h-[516px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
        aria-label={hero.sectionAriaLabel}
      >
        <motion.div
          className="flex flex-col items-start justify-center rounded-[24px] sm:rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] px-5 py-7 sm:px-8 sm:py-10 text-right lg:rounded-[32px] lg:px-[52px] lg:py-12"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
        >
          <h1 className="m-0 text-[clamp(2.5rem,11vw,5.35rem)] font-extrabold leading-[1.16] tracking-[-0.025em] text-[var(--md-sys-color-on-surface)]">
            {hero.title}
          </h1>
          <p className="mb-0 mt-3.5 sm:mt-[18px] max-w-[60ch] text-[15px] sm:text-[17px] lg:text-[18px] font-medium leading-[1.85] sm:leading-[2] text-[var(--md-sys-color-on-surface-variant)]">
            {hero.subtitle}
          </p>
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="hero-primary-btn"
              onMouseEnter={() => prefetchRouteOnIntent('get-started')}
              onFocus={() => prefetchRouteOnIntent('get-started')}
              onTouchStart={() => prefetchRouteOnIntent('get-started')}
              onClick={() => onAction('get-started')}
            >
              <md-ripple />
              {hero.primaryCta}
            </button>
          </div>
        </motion.div>

        <HeroLoopStage />
      </section>
    </div>
  );
}
