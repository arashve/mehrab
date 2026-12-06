import { motion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';
import { HERO_SHELL } from '../../../shared/styles/tailwind';
import { GET_STARTED_HERO_CONTENT, type GetStartedSectionId } from '../getStarted.content';

interface GetStartedHeroProps {
  onJumpToSection: (id: GetStartedSectionId) => void;
}

export function GetStartedHero({ onJumpToSection }: GetStartedHeroProps) {
  return (
    <div className={HERO_SHELL}>
      <section
        aria-label={GET_STARTED_HERO_CONTENT.ariaLabel}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] px-5 py-12 sm:px-10 sm:py-16 lg:py-20"
      >
        <svg
          viewBox="0 0 1200 620"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-60,-40 C190,10 270,280 120,440 C20,545 -60,510 -60,510 Z"
            fill="var(--md-sys-color-secondary-container)"
            opacity="0.92"
          />
          <path
            d="M1260,-30 C1020,20 930,270 1070,430 C1160,530 1260,500 1260,500 Z"
            fill="var(--md-sys-color-secondary-container)"
            opacity="0.92"
          />
          <path
            d="M180,640 C210,500 350,480 410,640 Z"
            fill="var(--md-sys-color-tertiary-container)"
            opacity="0.9"
          />
          <path
            d="M840,640 C900,470 1060,485 1110,640 Z"
            fill="var(--md-sys-color-tertiary-container)"
            opacity="0.9"
          />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2.5 mb-5" aria-hidden="true">
            <span className="w-7 h-7 rounded-lg rotate-12 bg-[var(--md-sys-color-primary)] opacity-85" />
            <span className="w-8 h-7 rounded-full bg-[var(--md-sys-color-secondary)] opacity-90" />
            <span className="w-7 h-7 rounded-lg -rotate-12 bg-[var(--md-sys-color-tertiary)] opacity-85" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--md-sys-color-on-surface)]">
            {GET_STARTED_HERO_CONTENT.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base font-medium text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
            {GET_STARTED_HERO_CONTENT.subtitle}
          </p>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-right">
            {GET_STARTED_HERO_CONTENT.jumpCards.map((card) => (
              <motion.button
                key={card.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={M3_EXPRESSIVE_SPRINGS.spatial}
                onClick={() => onJumpToSection(card.id)}
                className={`group relative overflow-hidden rounded-[24px] hover:rounded-[30px] px-6 py-5 transition-[border-radius,background-color] duration-300 text-right cursor-pointer ${
                  card.highlighted
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                <md-ripple />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base sm:text-lg font-bold">{card.title}</div>
                    <div className="text-xs sm:text-sm opacity-80 mt-1 leading-relaxed">
                      {card.subtitle}
                    </div>
                  </div>
                  <md-icon className="text-[20px] opacity-65 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-1">
                    arrow_downward
                  </md-icon>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
