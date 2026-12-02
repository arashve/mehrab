import React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
  type Variants,
} from 'motion/react';

/**
 * Official Material Design 3 Motion System Tokens
 * https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
 */
export const M3_EASING = {
  /** Emphasized Decelerate — primary curve for entering elements (fade + slide up) */
  emphasizedDecelerate: [0.05, 0.7, 0.1, 1.0] as const,
  /** Emphasized Accelerate — exiting elements */
  emphasizedAccelerate: [0.3, 0.0, 0.8, 0.15] as const,
  /** Standard — on-screen spatial & state transitions */
  standard: [0.2, 0.0, 0.0, 1.0] as const,
};

export const M3_DURATION = {
  medium3: 0.35,
  medium4: 0.4,
  long2: 0.5,
  long3: 0.56,
} as const;

export const M3_VIEWPORT = {
  once: true,
  amount: 0.12 as const,
  margin: '0px 0px -48px 0px',
};

/** Orchestrated parent container for section-level staggered reveals */
export const m3SectionVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: M3_DURATION.medium3,
      ease: M3_EASING.emphasizedDecelerate,
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
};

/** Material 3 Emphasized Decelerate fade-in + gentle upward glide for headings */
export const m3HeadingVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: M3_DURATION.long2,
      ease: M3_EASING.emphasizedDecelerate,
    },
  },
};

/** Material 3 Expressive fade-in + subtle upward slide & scale settle for tiles */
export const m3TileVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: M3_DURATION.long3,
      ease: M3_EASING.emphasizedDecelerate,
    },
  },
};

interface M3RevealSectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  immediate?: boolean;
}

/**
 * Scroll-triggered Material 3 Section wrapper.
 * Orchestrates child M3RevealItem & M3RevealHeader entrances as the section enters the viewport.
 */
export function M3RevealSection({
  children,
  immediate = false,
  ...props
}: M3RevealSectionProps) {
  return (
    <motion.section
      variants={m3SectionVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: M3_VIEWPORT })}
      {...props}
    >
      {children}
    </motion.section>
  );
}

/**
 * Material 3 Linear Scroll Progress Bar using Expressive Spring physics.
 * Subtle 3px primary indicator anchored at the top edge of the viewport.
 */
export function M3ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '100% 50%' }}
      className="fixed top-0 left-0 right-0 md:right-[88px] h-[3px] z-50 bg-[var(--md-sys-color-primary)] pointer-events-none"
    />
  );
}
