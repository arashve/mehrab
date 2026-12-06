import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { MaterialShape } from '../../../shared/shapes/MaterialShape';
import { HOME_HERO_CONTENT, type HomeActionTarget } from '../home.content';

interface HeroMotionReelProps {
  onAction: (target: HomeActionTarget) => void;
}

export function HeroMotionReel({ onAction }: HeroMotionReelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? Boolean(prefersReducedMotion);
  const { reel } = HOME_HERO_CONTENT;

  const col1Cards = (
    <>
      <button
        type="button"
        onClick={() => onAction('app')}
        aria-label="پیش‌نمایش اپلیکیشن اندرویدی وصول مطالبات"
        className="w-full rounded-[22px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] py-4 px-3.5 flex flex-col justify-between items-center overflow-hidden cursor-pointer text-right"
      >
        <div className="w-full px-1 pb-3">
          <div className="text-[10.5px] font-bold opacity-80">{reel.appCard.eyebrow}</div>
          <div className="text-sm font-extrabold mt-0.5">{reel.appCard.title}</div>
        </div>
        <img
          src={reel.appCard.image}
          alt={reel.appCard.imageAlt}
          referrerPolicy="no-referrer"
          className="w-[88%] h-auto rounded-t-[18px] border border-b-0 border-[var(--md-sys-color-outline-variant)]"
        />
      </button>

      <button
        type="button"
        onClick={() => onAction('get-started')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-4 flex items-center justify-between gap-3 cursor-pointer text-right"
      >
        <div>
          <div className="text-[10.5px] font-bold text-[var(--md-sys-color-primary)]">
            {reel.identityCard.eyebrow}
          </div>
          <div className="text-sm font-bold mt-0.5">{reel.identityCard.title}</div>
        </div>
        <div className="w-14 h-14 relative grid place-items-center text-[var(--md-sys-color-primary)] shrink-0">
          <MaterialShape active={!isPaused} />
          <img
            src={reel.identityCard.logo}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="relative z-10 w-6 h-auto object-contain"
          />
        </div>
      </button>

      <button
        type="button"
        onClick={() => onAction('app')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-4 flex flex-col gap-3 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <md-icon className="text-[20px]">sync</md-icon>
          <span className="text-[11px] font-bold">{reel.syncCard.badge}</span>
        </div>
        <svg viewBox="0 0 120 26" className="w-full h-6" aria-hidden="true">
          <path
            d="M2 13 Q 16 3, 30 13 T 58 13 T 86 13 T 116 13"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="text-xs font-bold">{reel.syncCard.title}</div>
      </button>
    </>
  );

  const col2Cards = (
    <>
      <button
        type="button"
        onClick={() => onAction('web')}
        aria-label="پیش‌نمایش سامانه تحت وب مهرآب"
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] pt-4 px-3.5 flex flex-col gap-3 overflow-hidden cursor-pointer text-right"
      >
        <div className="flex items-center justify-between px-1">
          <div>
            <div className="text-[10.5px] font-bold text-[var(--md-sys-color-primary)]">
              {reel.webCard.eyebrow}
            </div>
            <div className="text-sm font-bold">{reel.webCard.title}</div>
          </div>
          <md-icon className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]">
            language
          </md-icon>
        </div>
        <div className="w-full h-36 rounded-t-xl overflow-hidden border border-b-0 border-[var(--md-sys-color-outline-variant)]">
          <img
            src={reel.webCard.image}
            alt={reel.webCard.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </button>

      <button
        type="button"
        onClick={() => onAction('web')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 flex flex-col gap-3 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">{reel.revenueCard.title}</span>
          <span className="text-[10.5px] font-extrabold">{reel.revenueCard.badge}</span>
        </div>
        <div className="grid grid-cols-5 items-end gap-1.5 h-14">
          <div className="h-6 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-10 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-8 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-14 rounded-md bg-[var(--md-sys-color-secondary)]" />
          <div className="h-11 rounded-md bg-[var(--md-sys-color-primary)]" />
        </div>
      </button>

      <button
        type="button"
        onClick={() => onAction('web')}
        className="w-full rounded-[22px] overflow-hidden h-48 cursor-pointer"
      >
        <img
          src={reel.sculpturesCard.image}
          alt={reel.sculpturesCard.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </button>
    </>
  );

  const col3Cards = (
    <>
      <button
        type="button"
        onClick={() => onAction('support')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 flex flex-col gap-2 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <md-icon className="text-[19px]">hub</md-icon>
          <span className="tabular-nums text-xs font-extrabold">{reel.provincialCard.uptime}</span>
        </div>
        <div className="text-sm font-bold">{reel.provincialCard.title}</div>
        <div className="text-[11px] opacity-85">{reel.provincialCard.subtitle}</div>
      </button>

      <button
        type="button"
        onClick={() => onAction('app')}
        className="w-full rounded-[22px] overflow-hidden h-48 cursor-pointer"
      >
        <img
          src={reel.patternCard.image}
          alt={reel.patternCard.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </button>

      <button
        type="button"
        onClick={() => onAction('contact')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-4 flex flex-col gap-2.5 cursor-pointer text-right"
      >
        <span className="inline-flex w-fit items-center gap-1 px-3 py-1 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-[11px] font-bold">
          <md-icon className="text-[14px]">check</md-icon>
          {reel.cartableCard.badge}
        </span>
        <div className="text-xs font-bold">{reel.cartableCard.title}</div>
        <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
          {reel.cartableCard.subtitle}
        </div>
      </button>

      <button
        type="button"
        onClick={() => onAction('app')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-4 flex items-center justify-between gap-2 cursor-pointer text-right"
      >
        <div>
          <div className="text-xs font-bold">{reel.darkModeCard.title}</div>
          <div className="text-[11px] opacity-80 mt-0.5">{reel.darkModeCard.subtitle}</div>
        </div>
        <md-icon className="text-[20px]">dark_mode</md-icon>
      </button>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
      aria-label={HOME_HERO_CONTENT.reelAriaLabel}
      className="relative min-h-0 h-[380px] overflow-hidden rounded-[28px] bg-[var(--md-sys-color-surface-container)] lg:h-[516px] lg:rounded-[32px]"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 px-2.5 h-full">
        <div className="overflow-hidden h-full">
          <div className={`flex flex-col gap-2.5 pb-2.5 [animation:mehrab-reel-up_26s_linear_infinite] [will-change:transform] ${isPaused ? '[animation-play-state:paused]' : ''}`}>
            <div className="flex flex-col gap-2.5">{col1Cards}</div>
            <div className="flex flex-col gap-2.5" aria-hidden="true">
              {col1Cards}
            </div>
          </div>
        </div>

        <div className="overflow-hidden h-full">
          <div className={`flex flex-col gap-2.5 pb-2.5 [animation:mehrab-reel-down_30s_linear_infinite] [will-change:transform] ${isPaused ? '[animation-play-state:paused]' : ''}`}>
            <div className="flex flex-col gap-2.5">{col2Cards}</div>
            <div className="flex flex-col gap-2.5" aria-hidden="true">
              {col2Cards}
            </div>
          </div>
        </div>

        <div className="hidden sm:block overflow-hidden h-full">
          <div className={`flex flex-col gap-2.5 pb-2.5 [animation:mehrab-reel-up_22s_linear_infinite] [will-change:transform] ${isPaused ? '[animation-play-state:paused]' : ''}`}>
            <div className="flex flex-col gap-2.5">{col3Cards}</div>
            <div className="flex flex-col gap-2.5" aria-hidden="true">
              {col3Cards}
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--md-sys-color-surface-container)]/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--md-sys-color-surface-container)]/85 to-transparent"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => setUserPaused((prev) => !(prev ?? Boolean(prefersReducedMotion)))}
        aria-pressed={isPaused}
        aria-label={isPaused ? HOME_HERO_CONTENT.playLabel : HOME_HERO_CONTENT.pauseLabel}
        title={isPaused ? HOME_HERO_CONTENT.playTitle : HOME_HERO_CONTENT.pauseTitle}
        className="absolute bottom-3.5 left-3.5 z-20 w-11 h-11 rounded-full bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] grid place-items-center cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)]"
      >
        <md-ripple />
        <md-icon className="filled text-[22px]">{isPaused ? 'play_arrow' : 'pause'}</md-icon>
      </button>
    </motion.div>
  );
}
