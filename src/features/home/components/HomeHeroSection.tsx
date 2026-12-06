import { motion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { HERO_SHELL } from '../../../shared/styles/tailwind';
import { HOME_HERO_CONTENT, type HomeActionTarget } from '../home.content';
import { HeroMotionReel } from './HeroMotionReel';

interface HomeHeroSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function HomeHeroSection({ onAction }: HomeHeroSectionProps) {
  return (
    <div className={HERO_SHELL}>
      <section
        id="home"
        className="grid grid-cols-1 gap-2 lg:h-[516px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
        aria-label={HOME_HERO_CONTENT.sectionAriaLabel}
      >
        <motion.div
          className="flex flex-col items-start justify-center rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] p-9 px-7 text-right lg:rounded-[32px] lg:px-[52px] lg:py-12"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
        >
          <h1 className="m-0 text-[clamp(2.5rem,4.7vw,4.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--md-sys-color-on-surface)]">
            {HOME_HERO_CONTENT.title}
          </h1>
          <p className="mb-0 mt-[18px] max-w-[46ch] text-[clamp(15px,1.2vw,18px)] font-medium leading-[1.7] text-[var(--md-sys-color-on-surface-variant)]">
            {HOME_HERO_CONTENT.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <md-filled-button
              className="hero-primary-btn"
              onClick={() => onAction('get-started')}
            >
              {HOME_HERO_CONTENT.primaryCta}
            </md-filled-button>
          </div>
        </motion.div>

        <HeroMotionReel onAction={onAction} />
      </section>
    </div>
  );
}
