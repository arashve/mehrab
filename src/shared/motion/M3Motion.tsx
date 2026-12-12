import React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
  type Variants,
} from 'motion/react';

/**
 * توکن‌های رسمی سیستم حرکت متریال دیزاین ۳
 */
export const M3_EASING = {
  emphasizedDecelerate: [0.05, 0.7, 0.1, 1.0] as const,
  emphasizedAccelerate: [0.3, 0.0, 0.8, 0.15] as const,
  standard: [0.2, 0.0, 0.0, 1.0] as const,
};

export const M3_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

export const M3_EXPRESSIVE_SPRINGS = {
  spatial: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 22,
    mass: 0.82,
  },
  snappy: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 26,
    mass: 0.72,
  },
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

const m3ScrollSequenceVariants: Variants = {
  hidden: {
    transition: {
      staggerChildren: 0.065,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.11,
    },
  },
};

const m3ScrollCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.975,
    transition: {
      ...M3_EXPRESSIVE_SPRINGS.snappy,
      opacity: {
        duration: 0.16,
        ease: M3_EASING.emphasizedAccelerate,
      },
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...M3_EXPRESSIVE_SPRINGS.spatial,
      opacity: {
        duration: M3_DURATION.medium4,
        ease: M3_EASING.emphasizedDecelerate,
      },
    },
  },
};

export function M3ScrollSequence({
  children,
  className = '',
  ...props
}: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -48px 0px' }}
      variants={m3ScrollSequenceVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function M3ScrollCard({
  children,
  className = '',
  ...props
}: HTMLMotionProps<'div'>) {
  return (
    <motion.div variants={m3ScrollCardVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

interface M3RevealSectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  immediate?: boolean;
}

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

export function M3ExpressiveCard({
  children,
  className = '',
  onClick,
  ...props
}: HTMLMotionProps<'button'>) {
  return (
    <motion.button
      type="button"
      variants={m3TileVariants}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.982 }}
      transition={M3_EXPRESSIVE_SPRINGS.spatial}
      onClick={onClick}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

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
      className="fixed top-0 left-0 right-0 md:right-[88px] h-[3px] z-[60] bg-[var(--md-sys-color-primary)] pointer-events-none"
    />
  );
}
