import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { isVideoReady, markVideoReady } from '../../../shared/media/mediaPrefetch';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { VideoStageSkeleton } from '../../../shared/ui/SectionSkeleton';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';

const HERO_LOOP_VIDEO_SRC = '/assets/aistudio/mehrab_hero_loop_blue.mp4';

export function HeroLoopStage() {
  const { home } = useSiteContent();
  const hero = home.hero;
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [videoReady, setVideoReady] = useState(() => isVideoReady(HERO_LOOP_VIDEO_SRC));
  const isPaused = userPaused ?? Boolean(prefersReducedMotion);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      markVideoReady(HERO_LOOP_VIDEO_SRC);
      setVideoReady(true);
    }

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

  const markReady = () => {
    markVideoReady(HERO_LOOP_VIDEO_SRC);
    setVideoReady(true);
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion && userPaused === null) {
      video.pause();
      video.currentTime = 1.2;
      markReady();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
      aria-label={hero.stageAriaLabel}
      className="relative aspect-[160/137] w-full min-h-0 overflow-hidden rounded-[24px] bg-[#3C56B8] sm:aspect-auto sm:h-[360px] sm:rounded-[28px] lg:h-[516px] lg:rounded-[32px]"
    >
      {!videoReady && (
        <VideoStageSkeleton darkSurface className="absolute inset-0 z-10 h-full w-full" />
      )}

      <video
        ref={videoRef}
        src={HERO_LOOP_VIDEO_SRC}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onLoadedData={markReady}
        onPlaying={markReady}
        aria-hidden="true"
        className={`block h-full w-full object-cover sm:object-contain pointer-events-none select-none transition-opacity duration-300 ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <button
        type="button"
        onClick={() => setUserPaused((prev) => !(prev ?? Boolean(prefersReducedMotion)))}
        aria-pressed={isPaused}
        aria-label={isPaused ? hero.playLabel : hero.pauseLabel}
        title={isPaused ? hero.playTitle : hero.pauseTitle}
        className="absolute bottom-3.5 left-3.5 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--md-sys-color-outline-variant)]/60 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-on-primary)]"
      >
        <md-ripple />
        <md-icon className="filled text-[22px]">{isPaused ? 'play_arrow' : 'pause'}</md-icon>
      </button>
    </motion.div>
  );
}
