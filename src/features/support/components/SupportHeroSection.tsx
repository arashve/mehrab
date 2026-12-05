import { motion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { SUPPORT_FORM_CONTENT, SUPPORT_HERO_CONTENT } from '../support.content';

interface SupportHeroSectionProps {
  onNavigateGetStarted: () => void;
}

export function SupportHeroSection({ onNavigateGetStarted }: SupportHeroSectionProps) {
  return (
    <div className="m3-hero-shell">
      <section className="hero-split-grid" aria-label={SUPPORT_HERO_CONTENT.ariaLabel}>
        <motion.div
          className="hero-statement-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
        >
          <span className="text-xs font-bold text-[var(--md-sys-color-tertiary)] mb-2">
            {SUPPORT_HERO_CONTENT.eyebrow}
          </span>
          <h1 className="hero-statement-title">{SUPPORT_HERO_CONTENT.title}</h1>
          <p className="hero-statement-subtitle">{SUPPORT_HERO_CONTENT.subtitle}</p>
          <div className="hero-statement-actions">
            <md-filled-button
              className="hero-primary-btn"
              onClick={() =>
                document
                  .getElementById(SUPPORT_FORM_CONTENT.sectionId)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            >
              <md-icon slot="icon">support_agent</md-icon>
              {SUPPORT_HERO_CONTENT.primaryCta}
            </md-filled-button>
            <md-filled-tonal-button className="hero-tonal-btn" onClick={onNavigateGetStarted}>
              <md-icon slot="icon">menu_book</md-icon>
              {SUPPORT_HERO_CONTENT.secondaryCta}
            </md-filled-tonal-button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
          className="rounded-[28px] lg:rounded-[32px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-8 sm:p-10 flex flex-col justify-between min-h-[320px] lg:h-[516px]"
        >
          <div className="flex items-center justify-between">
            <span className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-tertiary)] grid place-items-center">
              <md-icon className="text-[26px]">health_and_safety</md-icon>
            </span>
            <span className="tabular-nums text-xs sm:text-sm font-bold bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] px-4 py-2 rounded-full">
              {SUPPORT_HERO_CONTENT.badgeLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 my-6">
            {SUPPORT_HERO_CONTENT.kpiGoals.map((goal) => (
              <div
                key={goal.id}
                className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] p-4 text-right"
              >
                <div className="tabular-nums text-xl sm:text-2xl font-extrabold text-[var(--md-sys-color-on-surface)]">
                  {goal.kpiValue}
                </div>
                <div className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mt-1">
                  {goal.kpiLabel}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
            <span>{SUPPORT_HERO_CONTENT.companyFooterLabel}</span>
            <md-icon>verified_user</md-icon>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
