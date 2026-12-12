import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS } from '../motion/M3Motion';

export interface ThemeRevealOrigin {
  x: number;
  y: number;
}

interface ThemeToggleButtonProps {
  isDark: boolean;
  ariaLabel: string;
  title: string;
  onToggle: (origin: ThemeRevealOrigin) => void;
}

export function ThemeToggleButton({
  isDark,
  ariaLabel,
  title,
  onToggle,
}: ThemeToggleButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    onToggle({
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
    });
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={title}
      aria-pressed={isDark}
      onClick={handleClick}
      className="relative grid h-11 w-11 md:h-12 md:w-12 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-[var(--md-sys-color-outline)] bg-transparent text-[var(--md-sys-color-on-surface)] transition-[background-color,transform] duration-200 hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
    >
      <md-ripple />
      <md-focus-ring />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun-icon' : 'moon-icon'}
          initial={{ opacity: 0, rotate: isDark ? -90 : 90, scale: 0.65 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: isDark ? 90 : -90, scale: 0.65 }}
          transition={M3_EXPRESSIVE_SPRINGS.snappy}
          className="relative z-10 inline-flex items-center justify-center"
        >
          <md-icon className="text-2xl">{isDark ? 'light_mode' : 'dark_mode'}</md-icon>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
