import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  M3_EASING,
  M3_EXPRESSIVE_SPRINGS,
} from '../../../shared/motion/M3Motion';
import { MaterialShape } from '../../../shared/shapes/MaterialShape';
import { HERO_SHELL } from '../../../shared/styles/tailwind';
import { GET_STARTED_HERO_CONTENT, type GetStartedSectionId } from '../getStarted.content';

interface GetStartedHeroProps {
  onJumpToSection: (id: GetStartedSectionId) => void;
}

const heroGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.14,
    },
  },
};

const heroCardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: M3_EXPRESSIVE_SPRINGS.spatial,
  },
};

export function GetStartedHero({ onJumpToSection }: GetStartedHeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={HERO_SHELL}>
      <section
        aria-label={GET_STARTED_HERO_CONTENT.ariaLabel}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] px-5 py-12 sm:px-10 sm:py-16 lg:py-20"
      >
        {/* اشکال ارگانیک زنده متریال در پس‌زمینه هیرو */}
        <svg
          viewBox="0 0 1200 620"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <motion.path
            d="M-60,-40 C190,10 270,280 120,440 C20,545 -60,510 -60,510 Z"
            fill="var(--md-sys-color-secondary-container)"
            opacity="0.92"
            animate={
              reducedMotion
                ? undefined
                : {
                    x: [0, 14, -6, 0],
                    y: [0, 10, -8, 0],
                    scale: [1, 1.04, 0.98, 1],
                  }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '0% 25%' }}
          />
          <motion.path
            d="M1260,-30 C1020,20 930,270 1070,430 C1160,530 1260,500 1260,500 Z"
            fill="var(--md-sys-color-secondary-container)"
            opacity="0.92"
            animate={
              reducedMotion
                ? undefined
                : {
                    x: [0, -14, 6, 0],
                    y: [0, -8, 10, 0],
                    scale: [1, 1.03, 0.98, 1],
                  }
            }
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '100% 30%' }}
          />
          <motion.path
            d="M180,640 C210,500 350,480 410,640 Z"
            fill="var(--md-sys-color-tertiary-container)"
            opacity="0.9"
            animate={
              reducedMotion
                ? undefined
                : {
                    scaleY: [1, 1.12, 0.96, 1],
                    x: [0, 12, -8, 0],
                  }
            }
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '30% 100%' }}
          />
          <motion.path
            d="M840,640 C900,470 1060,485 1110,640 Z"
            fill="var(--md-sys-color-tertiary-container)"
            opacity="0.9"
            animate={
              reducedMotion
                ? undefined
                : {
                    scaleY: [1, 1.1, 0.95, 1],
                    x: [0, -10, 8, 0],
                  }
            }
            transition={{
              duration: 12.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '80% 100%' }}
          />
        </svg>

        {/* اشکال چندضلعی دگرگون‌شونده گوشه‌های هیرو (متریال ۳ اکسپرسیو) */}
        <div
          className="hidden sm:block pointer-events-none absolute -top-8 -right-8 w-36 h-36 text-[var(--md-sys-color-primary)] opacity-15"
          aria-hidden="true"
        >
          <MaterialShape active />
        </div>
        <div
          className="hidden sm:block pointer-events-none absolute -bottom-10 -left-8 w-40 h-40 text-[var(--md-sys-color-tertiary)] opacity-20"
          aria-hidden="true"
        >
          <MaterialShape active />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* سه‌گانه نمادهای هندسی متحرک بالای تیتر مطابق صفحه مرجع متریال */}
          <div className="flex items-center justify-center gap-3 mb-5" aria-hidden="true">
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [12, 45, 12], borderRadius: ['8px', '14px', '8px'] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 bg-[var(--md-sys-color-primary)] opacity-85"
              style={{ borderRadius: '8px' }}
            />
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [1, 1.14, 1], y: [0, -3, 0] }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-7 rounded-full bg-[var(--md-sys-color-secondary)] opacity-90"
            />
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [-12, -48, -12], scale: [1, 1.08, 1] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-7 h-7 rounded-[10px] bg-[var(--md-sys-color-tertiary)] opacity-85"
            />
          </div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--md-sys-color-on-surface)]"
          >
            {GET_STARTED_HERO_CONTENT.title}
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: M3_EASING.emphasizedDecelerate }}
            className="mt-4 max-w-2xl mx-auto text-sm sm:text-base font-medium text-[var(--md-sys-color-on-surface-variant)] leading-relaxed"
          >
            {GET_STARTED_HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            variants={heroGridVariants}
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-3 text-right"
          >
            {GET_STARTED_HERO_CONTENT.jumpCards.map((card) => (
              <motion.button
                key={card.id}
                type="button"
                variants={heroCardVariants}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                whileTap={reducedMotion ? undefined : { scale: 0.982 }}
                transition={M3_EXPRESSIVE_SPRINGS.spatial}
                onClick={() => onJumpToSection(card.id)}
                className={`group relative overflow-hidden rounded-[24px] hover:rounded-[32px] px-6 py-5 transition-[border-radius,background-color] duration-300 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
                  card.fullWidth ? 'md:col-span-2' : ''
                } ${
                  card.highlighted
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                <md-ripple />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`mt-0.5 w-10 h-10 rounded-[14px] group-hover:rounded-full grid place-items-center shrink-0 transition-[border-radius,transform] duration-300 group-hover:scale-105 ${
                        card.highlighted
                          ? 'bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)]'
                          : 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]'
                      }`}
                    >
                      <md-icon className="text-[20px]">{card.icon}</md-icon>
                    </span>
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-bold leading-snug">
                        {card.title}
                      </div>
                      <div className="text-xs sm:text-sm opacity-80 mt-1 leading-relaxed">
                        {card.subtitle}
                      </div>
                    </div>
                  </div>
                  <md-icon className="text-[20px] opacity-65 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-1.5">
                    arrow_downward
                  </md-icon>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
