import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { APP_SCREENSHOT_PATH, WEB_SCREENSHOT_PATH } from '../data/mehrabData';
import { M3_DURATION, M3_EASING } from './M3Motion';
import { SiteFooter } from './SiteFooter';

const slides = [
  {
    id: 'app',
    icon: 'android',
    eyebrow: 'اپلیکیشن اندرویدی',
    title: 'اپلیکیشن وصول مطالبات',
    description: 'ثبت عملیات میدانی، جست‌وجوی اشتراک و پیگیری اطلاعات در هر زمان.',
    widths: [85, 15],
    expanded: [1, 0],
    action: 'app',
  },
  {
    id: 'web',
    icon: 'language',
    eyebrow: 'سامانه تحت وب',
    title: 'سامانه مدیریت خدمات مشترکین',
    description: 'میز خدمت، کارتابل و گزارش‌ها در یک فضای ساده و یکپارچه.',
    widths: [15, 85],
    expanded: [0, 1],
    action: 'web',
  },
] as const;

const carouselPages = [0, 1];
type CarouselSlide = (typeof slides)[number];

function CarouselItem({
  item,
  index,
  progress,
  active,
  onOpen,
}: {
  item: CarouselSlide;
  index: number;
  progress: MotionValue<number>;
  active: boolean;
  onOpen: () => void;
}) {
  const flexGrow = useTransform(progress, carouselPages, [...item.widths]);
  const captionOpacity = useTransform(progress, carouselPages, [...item.expanded]);
  const peekOpacity = useTransform(progress, carouselPages, item.expanded.map((expanded) => 1 - expanded));

  return (
    <motion.div
      className="hero-carousel-item"
      style={{ flexGrow }}
      data-expanded={active ? 'true' : 'false'}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} از ${slides.length}: ${item.title}`}
    >
      <md-filled-card className="hero-carousel-card">
        <button
          className={`hero-carousel-card-button hero-carousel-card-${item.id}`}
          type="button"
          aria-label={`${active ? 'باز کردن' : 'نمایش'} ${item.title}`}
          onClick={onOpen}
        >
          <md-ripple />
          <md-focus-ring />
          {item.id === 'app' ? (
            <span className="hero-carousel-media hero-carousel-media-app" aria-hidden="true">
              <img src={APP_SCREENSHOT_PATH} alt="" draggable={false} />
            </span>
          ) : (
            <span className="hero-carousel-media hero-carousel-media-web" aria-hidden="true">
              <span className="hero-carousel-media-frame">
                <span className="hero-carousel-browser-bar"><i /><i /><i /></span>
                <img src={WEB_SCREENSHOT_PATH} alt="" draggable={false} />
              </span>
            </span>
          )}
          <motion.span className="hero-carousel-caption" style={{ opacity: captionOpacity }}>
            <md-icon className="hero-carousel-icon">{item.icon}</md-icon>
            <span className="hero-carousel-eyebrow">{item.eyebrow}</span>
            <span className="hero-carousel-title">{item.title}</span>
            <span className="hero-carousel-description">
              {item.description}
            </span>
            <span className="hero-carousel-action">آشنایی بیشتر <md-icon>arrow_back</md-icon></span>
          </motion.span>
          <motion.span className="hero-carousel-peek-mark" style={{ opacity: peekOpacity }} aria-hidden="true">
            <md-icon>{item.icon}</md-icon>
          </motion.span>
        </button>
      </md-filled-card>
    </motion.div>
  );
}

export function HomePage({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
}: {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}) {
  const [activePage, setActivePage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const reducedMotion = useReducedMotion();
  const carouselProgress = useMotionValue(0);
  const pointerStart = useRef<{ x: number; progress: number } | null>(null);
  const suppressClick = useRef(false);
  const lastPage = slides.length - 1;

  const goToPage = (page: number) => {
    const nextPage = Math.max(0, Math.min(lastPage, page));
    setActivePage(nextPage);
    animate(carouselProgress, nextPage, {
      duration: reducedMotion ? 0 : M3_DURATION.long3,
      ease: M3_EASING.emphasizedDecelerate,
    });
  };

  const handleSlideClick = (item: CarouselSlide) => {
    if (!item.expanded[activePage]) {
      goToPage(item.id === 'app' ? 0 : 1);
      return;
    }

    if (item.action === 'app') onOpenAppPreview();
    else onOpenWebPreview();
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    animate(carouselProgress, carouselProgress.get(), { duration: 0 });
    pointerStart.current = {
      x: event.clientX,
      progress: carouselProgress.get(),
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;
    const distance = event.clientX - pointerStart.current.x;
    const viewportWidth = Math.max(event.currentTarget.clientWidth * 0.48, 1);
    const nextProgress = Math.max(
      0,
      Math.min(lastPage, pointerStart.current.progress - distance / viewportWidth)
    );
    carouselProgress.set(nextProgress);

    if (Math.abs(distance) > 8) {
      setIsDragging(true);
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;
    const distance = event.clientX - pointerStart.current.x;
    pointerStart.current = null;
    setIsDragging(false);

    if (Math.abs(distance) > 8) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 180);
    }
    goToPage(Math.round(carouselProgress.get()));
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPage(activePage + 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToPage(activePage - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToPage(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToPage(lastPage);
    }
  };

  return (
    <>
      <main className="home-main">
        <section className="hero-row" id="home" aria-label="معرفی سامانه مهرآب">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: M3_EASING.emphasizedDecelerate }}
          >
            <div>
              <h1>سامانه مهرآب<span>مدیریت خدمات مشترکین</span></h1>
              <p>کارتابل مدیریت و ارتباط با پشتیبانی شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب</p>
            </div>
            <md-filled-button className="hero-contact" onClick={onContactClick}>
              <md-icon slot="icon">emoji_people</md-icon>
              ارتباط با ما
            </md-filled-button>
          </motion.div>

          <div className="hero-showcase">
            <div
              className={`hero-carousel ${isDragging ? 'is-dragging' : ''}`}
              role="region"
              aria-roledescription="carousel"
              aria-label="محصولات مهرآب"
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                pointerStart.current = null;
                setIsDragging(false);
                goToPage(Math.round(carouselProgress.get()));
              }}
              onClickCapture={(event) => {
                if (!suppressClick.current) return;
                event.preventDefault();
                event.stopPropagation();
                suppressClick.current = false;
              }}
              onKeyDown={handleCarouselKeyDown}
            >
              <div className="hero-carousel-track">
                {slides.map((item, index) => (
                  <CarouselItem
                    key={item.id}
                    item={item}
                    index={index}
                    progress={carouselProgress}
                    active={Boolean(item.expanded[activePage])}
                    onOpen={() => handleSlideClick(item)}
                  />
                ))}
              </div>
            </div>
            <div className="hero-dots" role="group" aria-label="معرفی محصولات">
              {carouselPages.map((page) => (
                <button
                  className={page === activePage ? 'hero-dot active' : 'hero-dot'}
                  type="button"
                  aria-pressed={page === activePage}
                  aria-label={page === 0 ? 'اپلیکیشن وصول مطالبات' : 'سامانه مدیریت خدمات مشترکین'}
                  key={page}
                  onClick={() => goToPage(page)}
                >
                  <md-ripple />
                  <span className="hero-dot-indicator" aria-hidden="true" />
                  <md-focus-ring />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="feature-grid" id="products" aria-label="محصولات مهرآب">
          <md-filled-card className="feature-card">
            <button className="feature-art pattern-art" type="button" onClick={onOpenAppPreview} aria-label="نمایش اپلیکیشن مهرآب">
              <md-ripple />
              <img
                className="feature-artwork"
                src="/assets/aistudio/mehrab-pattern.jpeg"
                alt="نقوش انتزاعی آبی مهرآب"
              />
            </button>
            <div className="feature-copy">
              <div>
                <span className="feature-kicker">اپلیکیشن اندرویدی</span>
                <h2>وصول مطالبات، ساده و همراه</h2>
                <p>ثبت عملیات میدانی و دسترسی سریع به اطلاعات اشتراک‌ها.</p>
              </div>
              <md-text-button onClick={onOpenAppPreview}>
                <md-icon slot="icon">arrow_back</md-icon>
                آشنایی با اپلیکیشن
              </md-text-button>
            </div>
          </md-filled-card>

          <md-filled-card className="feature-card">
            <button className="feature-art sculpt-art" type="button" onClick={onOpenWebPreview} aria-label="نمایش سامانه تحت وب مهرآب">
              <md-ripple />
              <img
                className="feature-artwork"
                src="/assets/aistudio/mehrab-sculptures.png"
                alt="اشکال سه‌بعدی آبی"
              />
            </button>
            <div className="feature-copy">
              <div>
                <span className="feature-kicker">پنل تحت وب</span>
                <h2>مدیریت یکپارچه خدمات مشترکین</h2>
                <p>درخواست‌ها، گزارش‌ها و کارتابل پشتیبانی در یک پنل.</p>
              </div>
              <md-text-button onClick={onOpenWebPreview}>
                <md-icon slot="icon">arrow_back</md-icon>
                دیدن سامانه
              </md-text-button>
            </div>
          </md-filled-card>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
