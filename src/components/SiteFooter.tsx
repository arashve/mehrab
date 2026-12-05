import { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { MaterialShape } from './MaterialShape';

const contentSpring = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 2 * 0.8 * Math.sqrt(380),
  mass: 1,
};
const COLLAPSED_HEIGHT = 88;
const REVEAL_DISTANCE = 110;

const footerValues = [
  {
    icon: 'fact_check',
    title: 'مسیر روشن برای هر درخواست',
    description: 'ثبت، پیگیری و پاسخ‌گویی در بستری یکپارچه.',
  },
  {
    icon: 'devices',
    title: 'ابزار مناسب هر نقش',
    description: 'از اپلیکیشن میدانی تا کارتابل مدیریتی.',
  },
  {
    icon: 'hub',
    title: 'آماده برای توسعه',
    description: 'سامانه‌ای هماهنگ با نیازهای در حال رشد سازمان.',
  },
];

export function SiteFooter({ onContactClick }: { onContactClick: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const expandedRef = useRef(false);
  const autoScrollRef = useRef(false);
  const scrollAnimationRef = useRef<{ stop: () => void } | null>(null);
  const previewResetRef = useRef<number | null>(null);
  const visible = useInView(footerRef);
  const [isExpanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const revealProgress = useMotionValue(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === 'undefined' ? 1200 : window.innerWidth
  );
  const isMobile = viewportWidth <= 640;
  const isTablet = viewportWidth > 640 && viewportWidth <= 900;
  const hasBottomNav = viewportWidth < 768;
  const expandedHeight = isMobile ? 590 : 540;

  const collapsedBadge = {
    left: isMobile ? 16 : isTablet ? 28 : 40,
    top: 10,
    width: 68,
    height: 68,
  };
  const expandedBadge = {
    left: isMobile ? 16 : isTablet ? 28 : 88,
    top: isMobile ? 14 : isTablet ? 140 : 108,
    width: isMobile ? 112 : isTablet ? 210 : 300,
    height: isMobile ? 112 : isTablet ? 210 : 300,
  };
  const badgeLeft = useTransform(revealProgress, [0, 1], [collapsedBadge.left, expandedBadge.left]);
  const badgeTop = useTransform(revealProgress, [0, 1], [collapsedBadge.top, expandedBadge.top]);
  const badgeWidth = useTransform(revealProgress, [0, 1], [collapsedBadge.width, expandedBadge.width]);
  const badgeHeight = useTransform(revealProgress, [0, 1], [collapsedBadge.height, expandedBadge.height]);

  // Keep the sheet's bottom anchored above the viewport bottom (or mobile nav) while expanding
  const applyProgress = useCallback(
    (progress: number, followSheet: boolean) => {
      const footerTop = (stageRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
      const height = COLLAPSED_HEIGHT + (expandedHeight - COLLAPSED_HEIGHT) * progress;
      const bottomOffset = hasBottomNav ? 64 : 0;
      revealProgress.set(progress);
      if (footerRef.current) footerRef.current.style.height = `${height}px`;
      if (followSheet) {
        window.scrollTo(0, Math.max(0, footerTop + height + bottomOffset - window.innerHeight));
      }
    },
    [expandedHeight, hasBottomNav, revealProgress]
  );

  const revealFooter = useCallback(() => {
    if (expandedRef.current) return;
    if (previewResetRef.current !== null) window.clearTimeout(previewResetRef.current);
    scrollAnimationRef.current?.stop();
    expandedRef.current = true;
    autoScrollRef.current = true;
    document.documentElement.classList.add('footer-dragging');
    setExpanded(true);

    if (reducedMotion) {
      applyProgress(1, true);
      autoScrollRef.current = false;
      document.documentElement.classList.remove('footer-dragging');
      return;
    }

    scrollAnimationRef.current = animate(revealProgress.get(), 1, {
      type: 'spring',
      stiffness: 150,
      damping: 20,
      onUpdate: (value) => applyProgress(value, true),
      onComplete: () => {
        applyProgress(1, true);
        autoScrollRef.current = false;
        scrollAnimationRef.current = null;
        document.documentElement.classList.remove('footer-dragging');
      },
    });
  }, [applyProgress, reducedMotion, revealProgress]);

  const collapseFooter = useCallback(
    (followSheet: boolean) => {
      if (previewResetRef.current !== null) window.clearTimeout(previewResetRef.current);
      scrollAnimationRef.current?.stop();
      autoScrollRef.current = followSheet;
      expandedRef.current = false;
      if (followSheet) document.documentElement.classList.add('footer-dragging');
      setExpanded(false);

      if (reducedMotion) {
        applyProgress(0, followSheet);
        autoScrollRef.current = false;
        document.documentElement.classList.remove('footer-dragging');
        return;
      }

      scrollAnimationRef.current = animate(revealProgress.get(), 0, {
        type: 'spring',
        stiffness: 170,
        damping: 22,
        onUpdate: (value) => applyProgress(value, followSheet),
        onComplete: () => {
          applyProgress(0, followSheet);
          autoScrollRef.current = false;
          scrollAnimationRef.current = null;
          document.documentElement.classList.remove('footer-dragging');
        },
      });
    },
    [applyProgress, reducedMotion, revealProgress]
  );

  useEffect(() => {
    let wheelDistance = 0;
    let lastWheelTime = 0;
    let touchStartY: number | null = null;

    const isAtPageBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;

    const settlePreview = () => {
      if (expandedRef.current) return;
      wheelDistance = 0;
      scrollAnimationRef.current?.stop();
      if (reducedMotion) {
        applyProgress(0, true);
        document.documentElement.classList.remove('footer-dragging');
        return;
      }
      scrollAnimationRef.current = animate(revealProgress.get(), 0, {
        type: 'spring',
        stiffness: 240,
        damping: 22,
        onUpdate: (value) => applyProgress(value, true),
        onComplete: () => {
          applyProgress(0, true);
          scrollAnimationRef.current = null;
          document.documentElement.classList.remove('footer-dragging');
        },
      });
    };

    const preview = (distance: number) => {
      if (previewResetRef.current !== null) window.clearTimeout(previewResetRef.current);
      scrollAnimationRef.current?.stop();
      document.documentElement.classList.add('footer-dragging');
      applyProgress(0.12 * (1 - Math.exp(-distance / 55)), true);
      previewResetRef.current = window.setTimeout(settlePreview, 320);
    };

    const onScroll = () => {
      if (autoScrollRef.current || !expandedRef.current) return;
      const bottom = stageRef.current?.getBoundingClientRect().bottom ?? 0;
      const bottomOffset = hasBottomNav ? 64 : 0;
      if (bottom > window.innerHeight - bottomOffset + 80) {
        collapseFooter(false);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (autoScrollRef.current) {
        event.preventDefault();
        if (expandedRef.current && event.deltaY < 0) collapseFooter(true);
        return;
      }
      if (
        event.ctrlKey ||
        event.metaKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      if (expandedRef.current) {
        if (event.deltaY < 0) {
          event.preventDefault();
          collapseFooter(true);
        }
        return;
      }

      if (!isAtPageBottom()) return;

      if (event.deltaY <= 0) {
        wheelDistance = 0;
        if (revealProgress.get() > 0) settlePreview();
        return;
      }

      event.preventDefault();
      if (event.timeStamp - lastWheelTime > 900) wheelDistance = 0;
      lastWheelTime = event.timeStamp;
      wheelDistance +=
        event.deltaY *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (wheelDistance >= REVEAL_DISTANCE) {
        wheelDistance = 0;
        revealFooter();
      } else {
        preview(wheelDistance);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      if (autoScrollRef.current) {
        event.preventDefault();
        if (
          expandedRef.current &&
          touchStartY !== null &&
          currentY !== null &&
          currentY > touchStartY + 8
        ) {
          collapseFooter(true);
        }
        return;
      }
      if (expandedRef.current) {
        if (touchStartY !== null && currentY !== null && currentY > touchStartY) {
          event.preventDefault();
          if (currentY > touchStartY + 8) collapseFooter(true);
        }
        return;
      }
      if (touchStartY === null || !isAtPageBottom()) return;
      const distance = touchStartY - (currentY ?? touchStartY);
      if (distance <= 0) return;
      event.preventDefault();
      if (distance >= REVEAL_DISTANCE) {
        touchStartY = null;
        revealFooter();
      } else {
        preview(distance);
      }
    };

    const onTouchEnd = () => {
      touchStartY = null;
      if (!autoScrollRef.current && !expandedRef.current && revealProgress.get() > 0) {
        settlePreview();
      }
    };

    const onRevealRequest = () => revealFooter();
    const onResize = () => setViewportWidth(window.innerWidth);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('mehrab:reveal-footer', onRevealRequest);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mehrab:reveal-footer', onRevealRequest);
      if (previewResetRef.current !== null) window.clearTimeout(previewResetRef.current);
      scrollAnimationRef.current?.stop();
      autoScrollRef.current = false;
      document.documentElement.classList.remove('footer-dragging');
    };
  }, [applyProgress, collapseFooter, hasBottomNav, reducedMotion, revealFooter, revealProgress]);

  return (
    <div ref={stageRef} id="about" className="site-footer-stage">
      <motion.footer
        ref={footerRef}
        className={`site-footer${isExpanded ? ' is-expanded' : ''}`}
        aria-label="درباره مهرآب"
        style={{ height: COLLAPSED_HEIGHT }}
      >
        <motion.div
          className="site-footer-brand"
          style={{ left: badgeLeft, top: badgeTop, width: badgeWidth, height: badgeHeight }}
        >
          <MaterialShape active={isExpanded && visible} />
          <img
            className="site-footer-logo"
            src="/assets/aistudio/mehrab-logo-white.png"
            alt="لوگوی مهرآب"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="site-footer-collapsed-bar">
          <div className="min-w-0">
            <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)] truncate">
              شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] hidden sm:block mt-0.5">
              برای مشاهده اصول و معرفی سامانه اسکرول کنید یا دکمه باز کردن را بزنید
            </div>
          </div>
        </div>

        <md-icon-button
          type="button"
          className="site-footer-toggle"
          aria-label={isExpanded ? 'جمع کردن فوتر' : 'باز کردن فوتر'}
          aria-expanded={isExpanded}
          aria-controls="footer-details"
          onClick={() => {
            if (!expandedRef.current) revealFooter();
            else collapseFooter(true);
          }}
        >
          <md-icon>{isExpanded ? 'expand_more' : 'expand_less'}</md-icon>
        </md-icon-button>
        <span className="site-footer-scroll-indicator" aria-hidden="true" />

        <div
          id="footer-details"
          className="site-footer-cards"
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          {footerValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={false}
              animate={
                isExpanded
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 32, scale: 0.96 }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      ...contentSpring,
                      delay: isExpanded ? 0.1 + index * 0.07 : 0,
                      opacity: { duration: isExpanded ? 0.2 : 0.1 },
                    }
              }
            >
              <md-elevated-card className="site-footer-card">
                <span className="site-footer-card-icon">
                  <md-icon>{value.icon}</md-icon>
                </span>
                <div>
                  <h2>{value.title}</h2>
                  <p>{value.description}</p>
                </div>
              </md-elevated-card>
            </motion.div>
          ))}
        </div>

        <div className="site-footer-meta-bar" aria-hidden={!isExpanded} inert={!isExpanded}>
          <span>© ۱۴۰۵ شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب — تمامی حقوق محفوظ است.</span>
          <md-text-button onClick={onContactClick}>
            <md-icon slot="icon">support_agent</md-icon>
            ارتباط با پشتیبانی
          </md-text-button>
        </div>
      </motion.footer>
    </div>
  );
}
