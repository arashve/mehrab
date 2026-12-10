import { motion, useReducedMotion, type Variants } from 'motion/react';
import { M3_EASING, M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';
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
        className="relative isolate flex min-h-[calc(100svh-16px)] items-center justify-center overflow-hidden rounded-[28px] bg-[var(--md-sys-color-primary-container)] px-4 py-10 sm:rounded-[34px] sm:px-8 sm:py-12 lg:px-10 lg:py-14"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={GET_STARTED_HERO_CONTENT.bannerImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#101A4C]/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3" aria-hidden="true">
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [12, 45, 12], borderRadius: ['8px', '14px', '8px'] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-7 w-7 bg-white/90"
              style={{ borderRadius: '8px' }}
            />
            <motion.span
              animate={reducedMotion ? undefined : { scale: [1, 1.14, 1], y: [0, -3, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-7 w-8 rounded-full bg-[var(--md-sys-color-primary-fixed)]"
            />
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [-12, -48, -12], scale: [1, 1.08, 1] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-7 w-7 rounded-[10px] bg-white/75"
            />
          </div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
            className="m-0 text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl"
          >
            {GET_STARTED_HERO_CONTENT.title}
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: M3_EASING.emphasizedDecelerate }}
            className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
          >
            {GET_STARTED_HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            variants={heroGridVariants}
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-2.5 text-right sm:grid-cols-2"
          >
            {GET_STARTED_HERO_CONTENT.jumpCards.map((card) => (
              <motion.button
                key={card.id}
                type="button"
                variants={heroCardVariants}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={M3_EXPRESSIVE_SPRINGS.spatial}
                onClick={() => onJumpToSection(card.id)}
                className="group relative flex min-h-[108px] cursor-pointer flex-col justify-center overflow-hidden rounded-[24px] bg-[var(--md-sys-color-surface-container-lowest)] px-6 py-5 text-right text-[var(--md-sys-color-on-surface)] transition-[border-radius,background-color] duration-300 hover:rounded-[30px] hover:bg-[var(--md-sys-color-surface-container-low)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <md-ripple />
                <span className="relative z-10 text-base font-bold leading-snug sm:text-lg">
                  {card.title}
                </span>
                <span className="relative z-10 mt-1 text-xs leading-relaxed text-[var(--md-sys-color-on-surface-variant)] sm:text-sm">
                  {card.subtitle}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
