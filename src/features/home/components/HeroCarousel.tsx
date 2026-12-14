import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';

const cards = [
  { src: '/assets/home/hero-android.jpg', label: 'اپلیکیشن اندروید مهرآب' },
  { src: '/assets/home/hero-web.jpg', label: 'سامانه تحت وب مهرآب' },
];

/** Start-aligned M3 hero carousel: a focal card and a masked preview. */
export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const select = (index: number) => setActive(Math.max(0, Math.min(cards.length - 1, index)));

  return (
    <section
      aria-label="محصولات مهرآب"
      aria-roledescription="کاروسل"
      tabIndex={0}
      className="relative min-w-0 touch-pan-y rounded-[24px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)] sm:rounded-[28px] lg:rounded-[32px]"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); select(active + 1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); select(active - 1); }
        if (event.key === 'Home') { event.preventDefault(); select(0); }
        if (event.key === 'End') { event.preventDefault(); select(cards.length - 1); }
      }}
      onPointerDown={(event) => {
        pointerStart.current = { x: event.clientX, y: event.clientY };
        dragged.current = false;
      }}
      onPointerUp={(event) => {
        const start = pointerStart.current;
        pointerStart.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          dragged.current = true;
          select(active + (dx > 0 ? 1 : -1));
        }
      }}
      onPointerCancel={() => { pointerStart.current = null; }}
    >
      <div className="flex aspect-[1.65] h-full min-h-[240px] gap-2 overflow-hidden" dir="rtl">
        {cards.map((card, index) => (
          <motion.button
            key={card.src}
            type="button"
            aria-label={`نمایش ${card.label}`}
            aria-pressed={active === index}
            animate={{ flexGrow: active === index ? 1 : 0, flexBasis: active === index ? '85%' : '12%' }}
            transition={reducedMotion ? { duration: 0 } : M3_EXPRESSIVE_SPRINGS.spatial}
            onClick={() => { if (!dragged.current) select(index); }}
            className="relative min-w-0 shrink-0 cursor-pointer overflow-hidden rounded-[24px] border-0 bg-[#f5f2fb] p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)] sm:rounded-[28px] lg:rounded-[32px]"
          >
            <img
              src={card.src}
              alt={card.label}
              width={index === 0 ? 723 : 714}
              height={517}
              draggable={false}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-left"
            />
          </motion.button>
        ))}
      </div>
      <div className="absolute bottom-3 right-3 flex gap-2 sm:bottom-4 sm:right-4" dir="ltr">
        <button
          type="button"
          aria-label="کارت بعدی"
          disabled={active === cards.length - 1}
          onClick={() => select(active + 1)}
          className="relative grid h-12 w-14 cursor-pointer place-items-center overflow-hidden rounded-full border-0 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] disabled:cursor-default disabled:bg-[var(--md-sys-color-secondary)] disabled:text-[var(--md-sys-color-on-secondary)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <md-ripple />
          <ChevronLeft aria-hidden="true" size={22} />
        </button>
        <button
          type="button"
          aria-label="کارت قبلی"
          disabled={active === 0}
          onClick={() => select(active - 1)}
          className="relative grid h-12 w-14 cursor-pointer place-items-center overflow-hidden rounded-full border-0 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] disabled:cursor-default disabled:bg-[var(--md-sys-color-secondary)] disabled:text-[var(--md-sys-color-on-secondary)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <md-ripple />
          <ChevronRight aria-hidden="true" size={22} />
        </button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{cards[active].label}؛ {active + 1} از {cards.length}</p>
    </section>
  );
}
