import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { APP_SCREENSHOT_PATH, WEB_SCREENSHOT_PATH } from '../data/mehrabData';
import { M3_EASING } from './M3Motion';

interface HeroCarouselProps {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}

const SLIDE_COUNT = 3;

/**
 * Pixel-faithful Hero + Material 3 Carousel matching Frame_26085513:
 * - Right side (RTL): Frameless typography directly on the #EEF1F8 canvas:
 *   "سامانه مهرآب / مدیریت خدمات مشترکین", 2-line subtitle, and single
 *   #355E95 M3 filled pill button "ارتباط با ما" (emoji_people icon).
 * - Center-Left: Vertical 3-dot page indicator aligned near the bottom-right
 *   edge of the white carousel card.
 * - Left: Pure white (#FFFFFF) rounded-[28px] active slide card + pure white
 *   peeking rounded-[28px] pill card on the far left edge (clickable / swipeable).
 * - Zero borders, zero drop shadows.
 */
export function HeroCarousel({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
}: HeroCarouselProps) {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [appImgFailed, setAppImgFailed] = useState(false);
  const [webImgFailed, setWebImgFailed] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const goToSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + SLIDE_COUNT) % SLIDE_COUNT;
    setDirection(wrapped > activeSlide ? 1 : -1);
    setActiveSlide(wrapped);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, md-filled-button, md-filled-tonal-button')) {
      return;
    }
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;

    if (deltaX > 44) {
      handleNext();
    } else if (deltaX < -44) {
      handlePrev();
    }
  };

  return (
    <section
      id="hero"
      aria-label="معرفی سامانه مهرآب"
      className="w-full"
    >
      <div className="flex flex-col lg:flex-row items-stretch gap-7 lg:gap-8">
        {/* =================================================================
            RIGHT SIDE (RTL): Frameless Hero Typography directly on #EEF1F8
           ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: M3_EASING.emphasizedDecelerate }}
          className="lg:w-[40%] xl:w-[39%] shrink-0 flex flex-col justify-between pt-2 pb-1 text-right"
        >
          <div className="space-y-4">
            <h1 className="text-[clamp(2rem,3.1vw,2.75rem)] font-extrabold leading-[1.35] tracking-tight text-[var(--md-sys-color-on-surface)]">
              سامانه مهرآب
              <span className="block mt-0.5">مدیریت خدمات مشترکین</span>
            </h1>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)] max-w-[400px]">
              کارتابل مدیریت و ارتباط با پشتیبانی شرکت توسعه سازه‌های اطلاعاتی
              نوین مهرآب
            </p>
          </div>

          <div className="pt-8 lg:pt-12 flex items-center justify-start">
            <md-filled-button
              onClick={onContactClick}
              style={{
                height: '54px',
                paddingInline: '32px',
                fontSize: '15px',
              }}
            >
              <md-icon slot="icon">emoji_people</md-icon>
              ارتباط با ما
            </md-filled-button>
          </div>
        </motion.div>

        {/* =================================================================
            LEFT SIDE (RTL): Vertical 3-Dot Indicator + Pure White M3 Carousel
           ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.52,
            delay: 0.06,
            ease: M3_EASING.emphasizedDecelerate,
          }}
          className="flex-1 min-w-0 flex items-stretch gap-3.5"
        >
          {/* Vertical 3-Dot Material 3 Indicator (exact placement bottom-right of card) */}
          <div
            role="tablist"
            aria-label="اسلایدهای معرفی محصولات مهرآب"
            className="hidden sm:flex flex-col items-center justify-end pb-4 gap-2 shrink-0"
          >
            {[0, 1, 2].map((idx) => {
              const isActive = activeSlide === idx;
              const labels = [
                'اپلیکیشن وصول مطالبات',
                'سامانه تحت وب مهرآب',
                'کارتابل اختصاصی ادمین',
              ];
              return (
                <button
                  key={idx}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-label={labels[idx]}
                  onClick={() => goToSlide(idx)}
                  className={`w-[5px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer ${
                    isActive
                      ? 'h-[20px] bg-[var(--md-sys-color-primary)]'
                      : 'h-[6px] bg-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-outline)]'
                  }`}
                />
              );
            })}
          </div>

          {/* Active Pure White Carousel Card (#FFFFFF, rounded-[28px], zero border, zero shadow) */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="کاروسل محصولات سامانه مهرآب"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartX.current = null;
            }}
            className="flex-1 min-w-0 h-[330px] sm:h-[346px] rounded-[28px] bg-[var(--md-sys-color-surface-container-lowest)] overflow-hidden relative select-none cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeSlide === 0 && (
                <motion.div
                  key="slide-app"
                  initial={{ opacity: 0, x: direction * -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * 24 }}
                  transition={{
                    duration: 0.36,
                    ease: M3_EASING.emphasizedDecelerate,
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 h-full w-full"
                >
                  {/* Right Text Side (exact layout of Frame_26085513) */}
                  <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-start gap-4 text-right">
                    <div className="text-[var(--md-sys-color-primary)]">
                      <md-icon className="text-[28px]">android</md-icon>
                    </div>

                    <div className="space-y-3">
                      <h2 className="text-xl sm:text-[23px] font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                        اپلیکیشن وصول مطالبات
                      </h2>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)]">
                        نسخه 1.0.0 اپلیکیشن اندرویدی با تم متریال 3 و بهینه شده
                        برای مصرف کم باتری
                      </p>
                    </div>
                  </div>

                  {/* Left Phone Mockup Side (exact placement of Frame_26085513) */}
                  <div className="sm:col-span-6 px-5 pt-5 pb-0 flex items-end justify-center sm:justify-end">
                    <button
                      type="button"
                      onClick={onOpenAppPreview}
                      aria-label="نمایش کامل اپلیکیشن وصول مطالبات"
                      className="relative w-[205px] sm:w-[222px] h-[250px] sm:h-[322px] rounded-t-[24px] overflow-hidden bg-[#EBF1FF] cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1"
                    >
                      <md-ripple />
                      {!appImgFailed ? (
                        <img
                          src={APP_SCREENSHOT_PATH}
                          alt="تصویر محیط کاربری اپلیکیشن اندرویدی وصول مطالبات مهرآب"
                          referrerPolicy="no-referrer"
                          onError={() => setAppImgFailed(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--md-sys-color-primary)]">
                          <md-icon className="text-[36px]">smartphone</md-icon>
                        </div>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeSlide === 1 && (
                <motion.div
                  key="slide-web"
                  initial={{ opacity: 0, x: direction * -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * 24 }}
                  transition={{
                    duration: 0.36,
                    ease: M3_EASING.emphasizedDecelerate,
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 h-full w-full"
                >
                  <div className="sm:col-span-5 p-7 sm:p-8 flex flex-col justify-between text-right">
                    <div className="space-y-4">
                      <div className="text-[var(--md-sys-color-primary)]">
                        <md-icon className="text-[28px]">language</md-icon>
                      </div>
                      <div className="space-y-3">
                        <h2 className="text-xl sm:text-[23px] font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                          سامانه تحت وب مهرآب
                        </h2>
                        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)]">
                          میز خدمت مشترکین، گزارش‌گیری داینامیک با خروجی اکسل و
                          پایش برخط استانی
                        </p>
                      </div>
                    </div>

                    <div className="pt-3">
                      <md-filled-tonal-button onClick={onOpenWebPreview}>
                        <md-icon slot="icon">open_in_full</md-icon>
                        نمای کامل
                      </md-filled-tonal-button>
                    </div>
                  </div>

                  <div className="sm:col-span-7 p-5 sm:pl-6 sm:py-6 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={onOpenWebPreview}
                      aria-label="نمایش کامل سامانه تحت وب مهرآب"
                      className="relative w-full h-full min-h-[190px] rounded-[20px] overflow-hidden bg-[var(--md-sys-color-surface-container-low)] cursor-pointer group"
                    >
                      <md-ripple />
                      {!webImgFailed ? (
                        <img
                          src={WEB_SCREENSHOT_PATH}
                          alt="تصویر سامانه تحت وب مدیریت خدمات مشترکین مهرآب"
                          referrerPolicy="no-referrer"
                          onError={() => setWebImgFailed(true)}
                          className="w-full h-full object-cover object-top transition-transform duration-400 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--md-sys-color-primary)]">
                          <md-icon className="text-[36px]">web</md-icon>
                        </div>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeSlide === 2 && (
                <motion.div
                  key="slide-cartable"
                  initial={{ opacity: 0, x: direction * -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * 24 }}
                  transition={{
                    duration: 0.36,
                    ease: M3_EASING.emphasizedDecelerate,
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 h-full w-full"
                >
                  <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-start gap-4 text-right">
                    <div className="text-[var(--md-sys-color-primary)]">
                      <md-icon className="text-[28px]">assignment</md-icon>
                    </div>

                    <div className="space-y-3">
                      <h2 className="text-xl sm:text-[23px] font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                        کارتابل اختصاصی ادمین
                      </h2>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)]">
                        دسته‌بندی مبتنی بر وضعیت، ارجاع بهینه درخواست‌ها و پایش
                        لحظه‌ای سرویس‌ها
                      </p>
                    </div>
                  </div>

                  {/* Clean Flat M3 Tonal Preview */}
                  <div className="sm:col-span-6 p-6 flex items-center justify-center">
                    <div className="w-full h-full rounded-[22px] bg-[var(--md-sys-color-surface)] p-5 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between">
                        <span className="w-10 h-10 rounded-2xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] flex items-center justify-center">
                          <md-icon className="filled text-[20px]">
                            monitoring
                          </md-icon>
                        </span>
                        <span className="text-xs font-bold text-[var(--md-sys-color-primary)] tabular-nums">
                          ۹۹٫۹۶٪ پایداری
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {[
                          { label: 'توزیع متوازن کارتابل', value: 'فعال' },
                          { label: 'همگام‌سازی اپلیکیشن وصول', value: 'برخط' },
                          { label: 'ثبت لاگ و گزارش رخدادها', value: 'کامل' },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] px-4 py-2.5 flex items-center justify-between text-xs"
                          >
                            <span className="font-medium text-[var(--md-sys-color-on-surface)]">
                              {row.label}
                            </span>
                            <span className="font-bold text-[var(--md-sys-color-primary)]">
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Far-Left Pure White Peeking M3 Carousel Card (exact match to Frame_26085513) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="اسلاید بعدی کاروسل"
            title="اسلاید بعدی"
            className="hidden sm:block relative overflow-hidden w-[82px] xl:w-[92px] h-[346px] shrink-0 rounded-[28px] bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface-container-low)] transition-colors duration-200 cursor-pointer"
          >
            <md-ripple />
            <md-focus-ring inward />
          </button>
        </motion.div>
      </div>

      {/* Mobile Horizontal Indicator Dots (< sm) */}
      <div className="sm:hidden flex items-center justify-center gap-2 pt-3">
        {[0, 1, 2].map((idx) => {
          const isActive = activeSlide === idx;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`اسلاید ${idx + 1}`}
              onClick={() => goToSlide(idx)}
              className={`h-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-[22px] bg-[var(--md-sys-color-primary)]'
                  : 'w-[6px] bg-[var(--md-sys-color-outline-variant)]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
