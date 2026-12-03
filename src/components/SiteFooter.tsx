import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { MaterialShape } from './MaterialShape';

// ExpressiveMotionTokens: slow spatial (200, .8), default spatial (380, .8).
const footerSpring = { type: 'spring' as const, stiffness: 200, damping: 2 * 0.8 * Math.sqrt(200), mass: 1 };
const contentSpring = { type: 'spring' as const, stiffness: 380, damping: 2 * 0.8 * Math.sqrt(380), mass: 1 };
const COLLAPSED_HEIGHT = 88;
const footerValues = [
  { icon: 'fact_check', title: 'مسیر روشن برای هر درخواست', description: 'ثبت، پیگیری و پاسخ‌گویی در بستری یکپارچه.' },
  { icon: 'devices', title: 'ابزار مناسب هر نقش', description: 'از اپلیکیشن میدانی تا کارتابل مدیریتی.' },
  { icon: 'hub', title: 'آماده برای توسعه', description: 'سامانه‌ای هماهنگ با نیازهای در حال رشد سازمان.' },
];

export function SiteFooter() {
  const stageRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const manualScrollRef = useRef<number | null>(null);
  const visible = useInView(footerRef);
  const [isExpanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === 'undefined' ? 1200 : window.innerWidth
  );
  const isMobile = viewportWidth <= 640;
  const isTablet = viewportWidth > 640 && viewportWidth <= 900;
  const expandedHeight = isMobile ? 540 : 535;

  useEffect(() => {
    const onScroll = () => {
      if (manualScrollRef.current !== null && Math.abs(window.scrollY - manualScrollRef.current) < 24) return;
      manualScrollRef.current = null;
      const top = stageRef.current?.getBoundingClientRect().top ?? Infinity;
      setExpanded(window.scrollY > 0 && top < window.innerHeight);
    };
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0 || window.scrollY > 1) return;
      const top = stageRef.current?.getBoundingClientRect().top ?? Infinity;
      if (top < window.innerHeight) setExpanded(true);
    };
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const collapsedBadge = { left: isMobile ? 16 : isTablet ? 28 : 40, top: 10, width: 68, height: 68 };
  const expandedBadge = {
    left: isMobile ? 16 : isTablet ? 28 : 88,
    top: isMobile ? 12 : isTablet ? 157 : 126,
    width: isMobile ? 116 : isTablet ? 220 : 320,
    height: isMobile ? 116 : isTablet ? 220 : 320,
  };

  return (
    <div ref={stageRef} id="about" className="site-footer-stage">
        <motion.footer
          ref={footerRef}
          className={`site-footer${isExpanded ? ' is-expanded' : ''}`}
          aria-label="درباره مهرآب"
          initial={false}
          animate={{ height: isExpanded ? expandedHeight : COLLAPSED_HEIGHT }}
          transition={reducedMotion ? { duration: 0 } : footerSpring}
        >
          <motion.div
            className="site-footer-brand"
            initial={false}
            animate={isExpanded ? expandedBadge : collapsedBadge}
            transition={reducedMotion ? { duration: 0 } : footerSpring}
          >
            <MaterialShape active={isExpanded && visible} />
            <img className="site-footer-logo" src="/assets/aistudio/mehrab-logo-white.png" alt="لوگوی مهرآب" />
          </motion.div>

          <md-icon-button
            className="site-footer-toggle"
            aria-label={isExpanded ? 'جمع کردن فوتر' : 'باز کردن فوتر'}
            aria-expanded={isExpanded}
            aria-controls="footer-details"
            onClick={() => {
              manualScrollRef.current = window.scrollY;
              setExpanded((expanded) => !expanded);
            }}
          >
            <md-icon>{isExpanded ? 'expand_more' : 'expand_less'}</md-icon>
          </md-icon-button>
          <span className="site-footer-scroll-indicator" aria-hidden="true" />

          <div id="footer-details" className="site-footer-cards" aria-hidden={!isExpanded} inert={!isExpanded}>
            {footerValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={false}
                animate={isExpanded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.96 }}
                transition={reducedMotion ? { duration: 0 } : {
                  ...contentSpring,
                  delay: isExpanded ? 0.1 + index * 0.07 : 0,
                  opacity: { duration: isExpanded ? 0.2 : 0.1 },
                }}
              >
                <md-elevated-card className="site-footer-card">
                  <span className="site-footer-card-icon"><md-icon>{value.icon}</md-icon></span>
                  <div><h2>{value.title}</h2><p>{value.description}</p></div>
                </md-elevated-card>
              </motion.div>
            ))}
          </div>
        </motion.footer>
    </div>
  );
}
