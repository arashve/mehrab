import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MACRO_GOALS } from '../data/mehrabData';
import {
  M3RevealSection,
  M3_EASING,
  m3HeadingVariants,
  m3TileVariants,
} from './M3Motion';
import { M3_EXPRESSIVE_SPRING, M3_SPRING } from './M3Shapes';

/**
 * Material You Tactile Split-Layout for "اهداف کلان":
 * - Right (lg:col-span-5): 4 clickable pill-like tonal cards with right-aligned icons (RTL)
 *   and zero generic gray borders.
 * - Left (lg:col-span-7): Large expressive `primary-container` highlight showcase prominently
 *   displaying the giant tabular KPI ("۴۵٪", "۱۰۰٪", etc.) and organic rotating shape.
 */
export function GoalsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const selectedGoal = MACRO_GOALS[selectedIndex] ?? MACRO_GOALS[0];

  return (
    <M3RevealSection
      id="goals"
      aria-labelledby="goals-heading"
      className="scroll-mt-8 space-y-6"
    >
      {/* Stacked, Right-Aligned RTL Section Header — Oversized Bold Display */}
      <motion.div
        variants={m3HeadingVariants}
        className="flex flex-col items-start text-right gap-1.5 px-1"
      >
        <h2
          id="goals-heading"
          className="text-3xl sm:text-[42px] font-black text-[var(--md-sys-color-on-surface)] tracking-tight leading-[1.15]"
        >
          اهداف کلان پلتفرم مهرآب
        </h2>
        <p className="text-sm sm:text-[15.5px] text-[var(--md-sys-color-on-surface-variant)] max-w-2xl leading-relaxed">
          ارزش‌های عملیاتی و چشم‌انداز توسعه سامانه‌های هوشمند خدمات مشترکین
        </p>
      </motion.div>

      {/* Tactile Material You Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* RIGHT SIDE (RTL): 4 Clickable Pill-Like Tonal Cards */}
        <motion.div
          variants={m3TileVariants}
          role="tablist"
          aria-label="محورهای کلان سامانه مهرآب"
          className="lg:col-span-5 flex flex-col gap-3"
        >
          {MACRO_GOALS.map((goal, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={goal.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative overflow-hidden px-5 py-4 sm:py-5 text-right flex items-center gap-4 cursor-pointer transition-[background-color,border-radius,transform] duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.99] ${
                  isSelected
                    ? 'rounded-[22px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'rounded-[32px] hover:rounded-[22px] bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                <md-ripple />
                <md-focus-ring inward />

                {/* Expressive Spring Active Pill Bar on Right Edge (RTL) */}
                {isSelected && (
                  <motion.span
                    layoutId="goals-active-indicator"
                    transition={M3_SPRING}
                    className="absolute right-0 top-4 bottom-4 w-1.5 rounded-l-full bg-[var(--md-sys-color-primary)]"
                  />
                )}

                {/* Right-Aligned Icon Next to Text */}
                <span
                  className={`relative z-10 w-12 h-12 shrink-0 flex items-center justify-center transition-[border-radius,transform,background-color] duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isSelected
                      ? 'rounded-2xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] rotate-6 scale-105'
                      : 'rounded-full group-hover:rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-primary)] group-hover:scale-105'
                  }`}
                >
                  <md-icon className="filled text-[22px]">{goal.icon}</md-icon>
                </span>

                {/* Text Content */}
                <div className="relative z-10 min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15.5px] sm:text-base font-extrabold leading-snug truncate">
                      {goal.title}
                    </h3>
                    <span
                      className={`text-xs font-black tabular-nums shrink-0 ${
                        isSelected
                          ? 'text-[var(--md-sys-color-primary)]'
                          : 'text-[var(--md-sys-color-on-surface-variant)]'
                      }`}
                    >
                      ۰{idx + 1}
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed line-clamp-1 ${
                      isSelected
                        ? 'text-[var(--md-sys-color-on-secondary-container)]/80'
                        : 'text-[var(--md-sys-color-on-surface-variant)]'
                    }`}
                  >
                    {goal.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* LEFT SIDE (RTL): Large Expressive Material You `primary-container` Highlight Card */}
        <motion.div
          variants={m3TileVariants}
          className="lg:col-span-7 rounded-[32px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-7 sm:p-9 lg:p-10 flex flex-col justify-between overflow-hidden relative transition-colors duration-300"
        >
          {/* Organic Rotating Material You Scallop Backdrop */}
          <motion.svg
            viewBox="0 0 100 100"
            animate={{ rotate: selectedIndex * 36 }}
            transition={M3_EXPRESSIVE_SPRING}
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -left-16 w-60 h-60 text-[var(--md-sys-color-tertiary-container)]/70 dark:text-[var(--md-sys-color-primary)]/18 transition-colors duration-300"
          >
            <path
              fill="currentColor"
              d="M50 3.5C54.2 3.5 57.5 7.4 61.5 8.5C65.5 9.6 70.3 7.7 73.7 10.2C77.1 12.7 77.7 17.8 80.5 20.9C83.3 24 88.4 24.9 90.6 28.5C92.8 32.1 90.6 36.8 91.5 40.9C92.4 45 96.5 48.1 96.5 52.3C96.5 56.5 92.4 59.6 91.5 63.7C90.6 67.8 92.8 72.5 90.6 76.1C88.4 79.7 83.3 80.6 80.5 83.7C77.7 86.8 77.1 91.9 73.7 94.4C70.3 96.9 65.5 95 61.5 96.1C57.5 97.2 54.2 99.5 50 99.5C45.8 99.5 42.5 97.2 38.5 96.1C34.5 95 29.7 96.9 26.3 94.4C22.9 91.9 22.3 86.8 19.5 83.7C16.7 80.6 11.6 79.7 9.4 76.1C7.2 72.5 9.4 67.8 8.5 63.7C7.6 59.6 3.5 56.5 3.5 52.3C3.5 48.1 7.6 45 8.5 40.9C9.4 36.8 7.2 32.1 9.4 28.5C11.6 24.9 16.7 24 19.5 20.9C22.3 17.8 22.9 12.7 26.3 10.2C29.7 7.7 34.5 9.6 38.5 8.5C42.5 7.4 45.8 3.5 50 3.5Z"
            />
          </motion.svg>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGoal.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.34,
                ease: M3_EASING.emphasizedDecelerate,
              }}
              className="relative z-10 h-full flex flex-col justify-between gap-7"
            >
              {/* Top: Expressive Headline + Giant Tabular KPI Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-md text-right">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--md-sys-color-primary)] dark:text-[var(--md-sys-color-on-primary-container)]/85">
                    <md-icon className="filled text-[18px]">
                      {selectedGoal.icon}
                    </md-icon>
                    <span>محور راهبردی مهرآب</span>
                  </div>
                  <h3 className="text-2xl sm:text-[28px] font-black text-[var(--md-sys-color-on-primary-container)] leading-snug">
                    {selectedGoal.title}
                  </h3>
                </div>

                {/* Prominent Giant KPI Capsule */}
                <div className="rounded-[28px] bg-[var(--md-sys-color-surface-container-lowest)]/90 dark:bg-[var(--md-sys-color-surface-container-low)]/90 px-7 py-5 text-right shrink-0">
                  <div className="text-4xl sm:text-[52px] font-black leading-none text-[var(--md-sys-color-primary)] tabular-nums tracking-tight">
                    {selectedGoal.kpiValue}
                  </div>
                  <div className="text-xs font-bold text-[var(--md-sys-color-on-surface-variant)] mt-2">
                    {selectedGoal.kpiLabel}
                  </div>
                </div>
              </div>

              {/* Middle: Key Metric Statement + Detailed Narrative */}
              <div className="space-y-3 text-right">
                <p className="text-[15px] sm:text-base font-extrabold text-[var(--md-sys-color-on-primary-container)] tabular-nums">
                  {selectedGoal.metric}
                </p>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.9] text-[var(--md-sys-color-on-primary-container)]/82">
                  {selectedGoal.detail}
                </p>
              </div>

              {/* Bottom: Soft Tonal Enterprise Outcomes (Zero Borders) */}
              <ul className="grid grid-cols-1 gap-2.5 pt-1">
                {selectedGoal.highlights.map((point) => (
                  <li
                    key={point}
                    className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)]/65 dark:bg-[var(--md-sys-color-surface-container-lowest)]/35 px-4 py-3 flex items-center gap-3 text-sm font-medium text-[var(--md-sys-color-on-primary-container)]"
                  >
                    <md-icon className="filled text-[20px] text-[var(--md-sys-color-tertiary)] shrink-0">
                      check_circle
                    </md-icon>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </M3RevealSection>
  );
}
