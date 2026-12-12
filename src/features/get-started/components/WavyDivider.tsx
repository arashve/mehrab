import { motion, useReducedMotion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';

const WAVE_PATH =
  'M2 9 Q 11 2, 20 9 T 38 9 T 56 9 T 74 9 T 92 9 T 110 9 T 128 9 T 146 9';

export function WavyDivider() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="my-8 sm:my-12 flex justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 148 18"
        className="w-36 h-4 text-[var(--md-sys-color-primary)]"
      >
        <motion.path
          d={WAVE_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={reducedMotion ? { pathLength: 1, opacity: 0.65 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.72 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.85, ease: M3_EASING.emphasizedDecelerate }}
        />
      </svg>
    </div>
  );
}
