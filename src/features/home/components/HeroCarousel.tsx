import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';

const cards = [
  { src: '/assets/home/hero-android.jpg', label: 'اپلیکیشن اندروید مهرآب' },
  { src: '/assets/home/hero-web.jpg', label: 'سامانه تحت وب مهرآب' },
] as const;

const CAROUSEL_GAP = 8;

/** Material 3 Expressive Default Spatial Spring (dampingRatio 0.8, stiffness 380) */
const M3_CAROUSEL_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 31,
  mass: 1,
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getCarouselMetrics(containerWidth: number) {
  if (containerWidth <= 0) {
    return { largeWidth: 0, smallWidth: 0, dragSpan: 1 };
  }
  const smallWidth = clamp(Math.round(containerWidth * 0.135), 52, 86);
  const largeWidth = Math.max(smallWidth, containerWidth - CAROUSEL_GAP - smallWidth);
  const dragSpan = Math.max(1, largeWidth - smallWidth);
  return { largeWidth, smallWidth, dragSpan };
}

/** Start-aligned M3 Hero Carousel: masked keyline morphing, focal parallax, and live scrubbing. */
export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = useMotionValue(0);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);

  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startProgress: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    lockedAxis: 'x' | 'y' | null;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const reducedMotion = useReducedMotion();
  const { largeWidth, smallWidth, dragSpan } = getCarouselMetrics(containerWidth);

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) setContainerWidth(next);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      animRef.current?.stop();
    };
  }, []);

  const select = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, cards.length - 1);
      setActive(clamped);
      animRef.current?.stop();

      if (reducedMotion) {
        progress.set(clamped);
        return;
      }

      animRef.current = animate(progress, clamped, M3_CAROUSEL_SPRING);
    },
    [progress, reducedMotion],
  );

  // Coupled mask widths so card0 + gap + card1 === containerWidth at every frame
  const card0Width = useTransform(progress, (p) => {
    if (containerWidth <= 0) return '85%';
    const available = containerWidth - CAROUSEL_GAP;
    const minW = Math.max(40, smallWidth - 10);
    const maxW = available - minW;
    return clamp(largeWidth - dragSpan * p, minW, maxW);
  });

  const card1Width = useTransform(card0Width, (w0) => {
    if (containerWidth <= 0) return 'calc(15% - 8px)';
    if (typeof w0 !== 'number') return 'calc(15% - 8px)';
    return Math.max(40, containerWidth - CAROUSEL_GAP - w0);
  });

  // Unmasked focal artwork width stays locked to largeWidth; parallax & subtle scale glide it cleanly
  const card0ImgX = useTransform(progress, (p) => -Math.round(largeWidth * 0.13 * clamp(p, 0, 1)));
  const card0ImgScale = useTransform(progress, (p) => 1 + 0.04 * clamp(p, 0, 1));

  const card1ImgX = useTransform(progress, (p) => -Math.round(largeWidth * 0.08 * (1 - clamp(p, 0, 1))));
  const card1ImgScale = useTransform(progress, (p) => 1 + 0.04 * (1 - clamp(p, 0, 1)));

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    animRef.current?.stop();
    suppressClick.current = false;

    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startProgress: progress.get(),
      lastX: event.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      lockedAxis: null,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.hypot(dx, dy) < 6) return;
      state.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (state.lockedAxis === 'x') {
        state.moved = true;
        suppressClick.current = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      }
    }

    if (state.lockedAxis !== 'x') return;

    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.velocityX = ((event.clientX - state.lastX) / dt) * 1000;
    state.lastX = event.clientX;
    state.lastTime = now;

    // RTL track: card 0 is on the right, card 1 is on the left; dragging right (+dx) reveals card 1
    const raw = state.startProgress + dx / dragSpan;
    const rubberBanded =
      raw < 0
        ? raw * 0.25
        : raw > cards.length - 1
          ? cards.length - 1 + (raw - (cards.length - 1)) * 0.25
          : raw;

    progress.set(rubberBanded);
  };

  const finishDrag = (event: React.PointerEvent<HTMLElement>) => {
    const state = dragState.current;
    if (!state || state.pointerId !== event.pointerId) return;
    dragState.current = null;
    setIsDragging(false);

    if (state.lockedAxis === 'x') {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore if not captured
      }

      const current = progress.get();
      const projected = current + (state.velocityX / dragSpan) * 0.16;
      const target = clamp(Math.round(projected), 0, cards.length - 1);
      select(target);

      requestAnimationFrame(() => {
        suppressClick.current = false;
      });
    }
  };

  return (
    <section
      aria-label="محصولات مهرآب"
      aria-roledescription="کاروسل"
      tabIndex={0}
      className={`relative min-w-0 touch-pan-y rounded-[24px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)] sm:rounded-[28px] lg:rounded-[32px] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          select(active + 1);
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          select(active - 1);
        }
        if (event.key === 'Home') {
          event.preventDefault();
          select(0);
        }
        if (event.key === 'End') {
          event.preventDefault();
          select(cards.length - 1);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
    >
      <div
        ref={trackRef}
        className="flex aspect-[1.65] h-full min-h-[240px] w-full select-none gap-2 overflow-hidden"
        dir="rtl"
      >
        {cards.map((card, index) => {
          const isFirst = index === 0;
          const widthStyle = isFirst ? card0Width : card1Width;
          const imgX = isFirst ? card0ImgX : card1ImgX;
          const imgScale = isFirst ? card0ImgScale : card1ImgScale;

          return (
            <motion.button
              key={card.src}
              type="button"
              aria-label={`نمایش ${card.label}`}
              aria-pressed={active === index}
              style={{ width: widthStyle }}
              onClick={() => {
                if (!suppressClick.current) select(index);
              }}
              className={`group relative h-full min-w-0 shrink-0 overflow-hidden rounded-[24px] border-0 bg-[#f5f2fb] p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)] sm:rounded-[28px] lg:rounded-[32px] ${
                active === index ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <motion.div
                style={{
                  width: largeWidth > 0 ? largeWidth : '100%',
                  x: reducedMotion || containerWidth <= 0 ? 0 : imgX,
                  scale: reducedMotion || containerWidth <= 0 ? 1 : imgScale,
                }}
                className="pointer-events-none absolute top-0 bottom-0 left-0 will-change-transform"
              >
                <img
                  src={card.src}
                  alt={card.label}
                  width={isFirst ? 723 : 714}
                  height={517}
                  draggable={false}
                  fetchPriority={isFirst ? 'high' : 'auto'}
                  className="pointer-events-none h-full w-full select-none object-cover object-left"
                />
              </motion.div>
              {active !== index && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[var(--md-sys-color-on-surface)]/0 transition-colors duration-200 group-hover:bg-[var(--md-sys-color-on-surface)]/[0.06]"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <div
        className="absolute bottom-3 right-3 z-10 flex gap-2 sm:bottom-4 sm:right-4"
        dir="ltr"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="کارت بعدی"
          disabled={active === cards.length - 1}
          onClick={() => select(active + 1)}
          className="relative grid h-12 w-14 cursor-pointer place-items-center overflow-hidden rounded-full border-0 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] transition-transform duration-150 active:scale-95 disabled:cursor-default disabled:bg-[var(--md-sys-color-secondary)] disabled:text-[var(--md-sys-color-on-secondary)]/40 disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <md-ripple />
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button
          type="button"
          aria-label="کارت قبلی"
          disabled={active === 0}
          onClick={() => select(active - 1)}
          className="relative grid h-12 w-14 cursor-pointer place-items-center overflow-hidden rounded-full border-0 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] transition-transform duration-150 active:scale-95 disabled:cursor-default disabled:bg-[var(--md-sys-color-secondary)] disabled:text-[var(--md-sys-color-on-secondary)]/40 disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <md-ripple />
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {cards[active].label}؛ {active + 1} از {cards.length}
      </p>
    </section>
  );
}
