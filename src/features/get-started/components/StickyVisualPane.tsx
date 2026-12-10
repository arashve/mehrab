import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import type { GetStartedSectionId } from '../getStarted.content';

interface StickyVisualPaneProps {
  activeSection: GetStartedSectionId;
}

const VIDEO_BY_SECTION: Record<GetStartedSectionId, { src: string }> = {
  'overview-tech': {
    src: '/assets/get-started/architecture-loop.mp4',
  },
  'web-reporting': {
    src: '/assets/get-started/web-reporting-loop.mp4',
  },
  'android-field': {
    src: '/assets/get-started/android-field-loop.mp4',
  },
  'gis-customization': {
    src: '/assets/get-started/web-reporting-loop.mp4',
  },
  'security-monitoring': {
    src: '/assets/get-started/architecture-loop.mp4',
  },
};

export function StickyVisualPane({ activeSection }: StickyVisualPaneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeVideo = VIDEO_BY_SECTION[activeSection];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (userPaused) {
      video.pause();
      return;
    }

    const startPlayback = () => {
      void video.play().catch(() => {
        // Muted autoplay can still be delayed by the browser until media is ready.
      });
    };

    video.addEventListener('canplay', startPlayback, { once: true });
    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) startPlayback();

    return () => video.removeEventListener('canplay', startPlayback);
  }, [activeVideo.src, userPaused]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#14204A] sm:rounded-[32px]">
      <motion.video
        key={activeVideo.src}
        ref={videoRef}
        src={activeVideo.src}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: M3_EASING.standard }}
        autoPlay={!userPaused}
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={(event) => {
          if (!userPaused) {
            void event.currentTarget.play().catch(() => {
              // The effect retries when the browser reports that media can play.
            });
          }
        }}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={() => setUserPaused((paused) => !paused)}
        aria-pressed={userPaused}
        aria-label={userPaused ? 'پخش موشن‌گرافی' : 'توقف موشن‌گرافی'}
        title={userPaused ? 'پخش موشن‌گرافی' : 'توقف موشن‌گرافی'}
        className="absolute bottom-4 left-4 z-10 grid h-12 w-12 cursor-pointer place-items-center overflow-hidden rounded-full border border-white/35 bg-white/95 text-[#18245C] shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <md-ripple />
        <md-icon className="filled text-[24px]">{userPaused ? 'play_arrow' : 'pause'}</md-icon>
      </button>
    </div>
  );
}
