import { motion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { HOME_HERO_CONTENT, type HomeActionTarget } from '../home.content';
import { HeroMotionReel } from './HeroMotionReel';

interface HomeHeroSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function HomeHeroSection({ onAction }: HomeHeroSectionProps) {
  return (
    <div className="m3-hero-shell">
      <section id="home" className="hero-split-grid" aria-label={HOME_HERO_CONTENT.sectionAriaLabel}>
        <motion.div
          className="hero-statement-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
        >
          <h1 className="hero-statement-title">{HOME_HERO_CONTENT.title}</h1>
          <p className="hero-statement-subtitle">{HOME_HERO_CONTENT.subtitle}</p>
          <div className="hero-statement-actions">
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
