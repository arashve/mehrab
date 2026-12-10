import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { HOME_HERO_CONTENT } from '../home.content';

const HERO_LOOP_VIDEO_SRC = '/assets/aistudio/mehrab_hero_loop_blue.mp4';

export function HeroLoopStage() {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? Boolean(prefersReducedMotion);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPaused) {
      video.pause();
      if (prefersReducedMotion && userPaused === null && video.readyState >= 1) {
        video.currentTime = 1.2;
      }
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // در برخی مرورگرها تا زمان آماده شدن مدیا، پخش خودکار به تعویق می‌افتد
      });
    }
  }, [isPaused, prefersReducedMotion, userPaused]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion && userPaused === null) {
      video.pause();
      video.currentTime = 1.2;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
      aria-label={HOME_HERO_CONTENT.stageAriaLabel}
      className="relative h-[380px] min-h-0 overflow-hidden rounded-[28px] bg-[#3C56B8] lg:h-[516px] lg:rounded-[32px]"
    >
      <video
        ref={videoRef}
        src={HERO_LOOP_VIDEO_SRC}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        aria-hidden="true"
        className="block h-full w-full object-contain pointer-events-none select-none"
      />

      <button
        type="button"
        onClick={() => setUserPaused((prev) => !(prev ?? Boolean(prefersReducedMotion)))}
        aria-pressed={isPaused}
        aria-label={isPaused ? HOME_HERO_CONTENT.playLabel : HOME_HERO_CONTENT.pauseLabel}
        title={isPaused ? HOME_HERO_CONTENT.playTitle : HOME_HERO_CONTENT.pauseTitle}
        className="absolute bottom-3.5 left-3.5 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--md-sys-color-outline-variant)]/60 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-on-primary)]"
      >
        <md-ripple />
        <md-icon className="filled text-[22px]">{isPaused ? 'play_arrow' : 'pause'}</md-icon>
      </button>
    </motion.div>
  );
}
