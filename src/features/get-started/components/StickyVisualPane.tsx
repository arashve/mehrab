import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { isVideoReady, markVideoReady } from '../../../shared/media/mediaPrefetch';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { VideoStageSkeleton } from '../../../shared/ui/SectionSkeleton';
import type { GetStartedSectionId } from '../getStarted.content';

interface StickyVisualPaneProps {
  activeSection: GetStartedSectionId;
  compact?: boolean;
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

export function StickyVisualPane({ activeSection, compact = false }: StickyVisualPaneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(!compact);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeVideo = VIDEO_BY_SECTION[activeSection];
  const [videoReady, setVideoReady] = useState(() => isVideoReady(activeVideo.src));

  useEffect(() => {
    setVideoReady(isVideoReady(activeVideo.src));
  }, [activeVideo.src]);

  useEffect(() => {
    if (!compact) {
      setInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '160px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [compact]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      markVideoReady(activeVideo.src);
      setVideoReady(true);
    }

    if (userPaused || !inView) {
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
  }, [activeVideo.src, userPaused, inView]);

  const handleVideoReady = () => {
    markVideoReady(activeVideo.src);
    setVideoReady(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#14204A] sm:rounded-[28px] lg:rounded-[32px]"
    >
      {!videoReady && (
        <VideoStageSkeleton darkSurface className="absolute inset-0 z-10 h-full w-full" />
      )}

      <motion.video
        key={activeVideo.src}
        ref={videoRef}
        src={activeVideo.src}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.015 }}
        animate={{ opacity: videoReady ? 1 : 0, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: M3_EASING.standard }}
        autoPlay={!userPaused && inView}
        loop
        muted
        playsInline
        preload={compact ? (inView ? 'auto' : 'metadata') : 'auto'}
        onLoadedData={handleVideoReady}
        onPlaying={handleVideoReady}
        onCanPlay={(event) => {
          handleVideoReady();
          if (!userPaused && inView) {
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
        className="absolute bottom-3 left-3 z-20 grid h-10 w-10 cursor-pointer place-items-center overflow-hidden rounded-full border border-white/35 bg-white/95 text-[#18245C] shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-4 sm:left-4 sm:h-12 sm:w-12"
      >
        <md-ripple />
        <md-icon className="filled text-[20px] sm:text-[24px]">{userPaused ? 'play_arrow' : 'pause'}</md-icon>
      </button>
    </div>
  );
}
