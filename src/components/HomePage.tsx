import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  APP_SCREENSHOT_PATH,
  CARTABLE_GUIDE_STEPS,
  MACRO_GOALS,
  MONITORING_SERVICES,
  WEB_SCREENSHOT_PATH,
} from '../data/mehrabData';
import { M3_EASING, M3RevealSection } from './M3Motion';
import { MaterialShape } from './MaterialShape';
import { SiteFooter } from './SiteFooter';

export function HomePage({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
  onNavigateTab,
}: {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
  onNavigateTab: (tab: 'get-started' | 'support') => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const isPaused = userPaused ?? Boolean(prefersReducedMotion);
  const primaryService = MONITORING_SERVICES[0];

  const col1Cards = (
    <>
      <button
        type="button"
        onClick={onOpenAppPreview}
        aria-label="پیش‌نمایش اپلیکیشن اندرویدی وصول مطالبات"
        className="w-full rounded-[22px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] pt-4 px-3.5 flex flex-col justify-between items-center overflow-hidden cursor-pointer text-right"
      >
        <div className="w-full px-1 pb-3">
          <div className="text-[10.5px] font-bold opacity-80">اپلیکیشن اندروید</div>
          <div className="text-sm font-extrabold mt-0.5">وصول مطالبات</div>
        </div>
        <img
          src={APP_SCREENSHOT_PATH}
          alt="نمای اپلیکیشن وصول مطالبات"
          referrerPolicy="no-referrer"
          className="w-[88%] h-auto rounded-t-[18px] border border-b-0 border-[var(--md-sys-color-outline-variant)]"
        />
      </button>

      <button
        type="button"
        onClick={() => onNavigateTab('get-started')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-4 flex items-center justify-between gap-3 cursor-pointer text-right"
      >
        <div>
          <div className="text-[10.5px] font-bold text-[var(--md-sys-color-primary)]">
            هویت بصری مهرآب
          </div>
          <div className="text-sm font-bold mt-0.5">طراحی متریال ۳</div>
        </div>
        <div className="w-14 h-14 relative grid place-items-center text-[var(--md-sys-color-primary)] shrink-0">
          <MaterialShape active={!isPaused} />
          <img
            src="/assets/aistudio/mehrab-logo-white.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="relative z-10 w-6 h-auto object-contain"
          />
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenAppPreview}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-4 flex flex-col gap-3 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <md-icon className="text-[20px]">sync</md-icon>
          <span className="text-[11px] font-bold">آفلاین و برخط</span>
        </div>
        <svg viewBox="0 0 120 26" className="w-full h-6" aria-hidden="true">
          <path
            d="M2 13 Q 16 3, 30 13 T 58 13 T 86 13 T 116 13"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="text-xs font-bold">ثبت عملیات میدانی و ارسال مطمئن</div>
      </button>
    </>
  );

  const col2Cards = (
    <>
      <button
        type="button"
        onClick={onOpenWebPreview}
        aria-label="پیش‌نمایش سامانه تحت وب مهرآب"
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] pt-4 px-3.5 flex flex-col gap-3 overflow-hidden cursor-pointer text-right"
      >
        <div className="flex items-center justify-between px-1">
          <div>
            <div className="text-[10.5px] font-bold text-[var(--md-sys-color-primary)]">
              پورتال تحت وب
            </div>
            <div className="text-sm font-bold">میز خدمت و کارتابل</div>
          </div>
          <md-icon className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]">
            language
          </md-icon>
        </div>
        <div className="w-full h-36 rounded-t-xl overflow-hidden border border-b-0 border-[var(--md-sys-color-outline-variant)]">
          <img
            src={WEB_SCREENSHOT_PATH}
            alt="نمای سامانه تحت وب مهرآب"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenWebPreview}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 flex flex-col gap-3 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">گزارش درآمد قبوض</span>
          <span className="text-[10.5px] font-extrabold">خروجی اکسل</span>
        </div>
        <div className="grid grid-cols-5 items-end gap-1.5 h-14">
          <div className="h-6 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-10 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-8 rounded-md bg-[var(--md-sys-color-surface-container-lowest)]/75" />
          <div className="h-14 rounded-md bg-[var(--md-sys-color-secondary)]" />
          <div className="h-11 rounded-md bg-[var(--md-sys-color-primary)]" />
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenWebPreview}
        className="w-full rounded-[22px] overflow-hidden h-48 cursor-pointer"
      >
        <img
          src="/assets/aistudio/mehrab-sculptures.png"
          alt="اشکال گرافیکی سامانه مهرآب"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </button>
    </>
  );

  const col3Cards = (
    <>
      <button
        type="button"
        onClick={() => onNavigateTab('support')}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-4 flex flex-col gap-2 cursor-pointer text-right"
      >
        <div className="flex items-center justify-between">
          <md-icon className="text-[19px]">hub</md-icon>
          <span className="tabular-nums text-xs font-extrabold">{primaryService.uptime}</span>
        </div>
        <div className="text-sm font-bold">۳۱ درگاه استانی</div>
        <div className="text-[11px] opacity-85">پایش لحظه‌ای سرویس وصول</div>
      </button>

      <button
        type="button"
        onClick={onOpenAppPreview}
        className="w-full rounded-[22px] overflow-hidden h-48 cursor-pointer"
      >
        <img
          src="/assets/aistudio/mehrab-pattern.jpeg"
          alt="نقوش طراحی متریال مهرآب"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </button>

      <button
        type="button"
        onClick={onContactClick}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-4 flex flex-col gap-2.5 cursor-pointer text-right"
      >
        <span className="inline-flex w-fit items-center gap-1 px-3 py-1 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-[11px] font-bold">
          <md-icon className="text-[14px]">check</md-icon>
          ارجاع متوازن
        </span>
        <div className="text-xs font-bold">کارتابل اختصاصی پشتیبانی</div>
        <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
          ثبت و پیگیری مستند درخواست‌ها
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenAppPreview}
        className="w-full rounded-[22px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-4 flex items-center justify-between gap-2 cursor-pointer text-right"
      >
        <div>
          <div className="text-xs font-bold">پشتیبانی حالت تاریک</div>
          <div className="text-[11px] opacity-80 mt-0.5">کاهش خستگی در شیفت میدانی</div>
        </div>
        <md-icon className="text-[20px]">dark_mode</md-icon>
      </button>
    </>
  );

  return (
    <>
      <main className="m3-page-shell flex-1">
        {/* 1. Material Design Homepage Split Hero (Full-Bleed Edge-to-Edge like m3.material.io) */}
        <div className="m3-hero-shell">
          <section id="home" className="hero-split-grid" aria-label="معرفی سامانه مهرآب">
            <motion.div
              className="hero-statement-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
            >
              <h1 className="hero-statement-title">سامانه مهرآب</h1>
              <p className="hero-statement-subtitle">
                پلتفرم یکپارچه مدیریت خدمات مشترکین، کارتابل پشتیبانی و اپلیکیشن وصول مطالبات شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب.
              </p>
              <div className="hero-statement-actions">
                <md-filled-button
                  className="hero-primary-btn"
                  onClick={() => onNavigateTab('get-started')}
                >
                  شروع کار
                </md-filled-button>
              </div>
            </motion.div>

            {/* Left Hero Video-Like Motion Reel with Play/Stop Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
              aria-label="نمایش زنده اجزای سامانه مهرآب"
              className={`relative rounded-[28px] lg:rounded-[32px] bg-[var(--md-sys-color-surface-container)] overflow-hidden h-[380px] lg:h-[500px] min-h-0 ${
                isPaused ? 'hero-reel-paused' : ''
              }`}
            >
            {/* Moving 3-Column UI Reel */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 px-2.5 h-full">
              {/* Column 1 — Glides Up */}
              <div className="overflow-hidden h-full">
                <div className="hero-reel-track-up flex flex-col gap-2.5 pb-2.5">
                  <div className="flex flex-col gap-2.5">{col1Cards}</div>
                  <div className="flex flex-col gap-2.5" aria-hidden="true">
                    {col1Cards}
                  </div>
                </div>
              </div>

              {/* Column 2 — Glides Down (Parallax Counter-Motion) */}
              <div className="overflow-hidden h-full">
                <div className="hero-reel-track-down flex flex-col gap-2.5 pb-2.5">
                  <div className="flex flex-col gap-2.5">{col2Cards}</div>
                  <div className="flex flex-col gap-2.5" aria-hidden="true">
                    {col2Cards}
                  </div>
                </div>
              </div>

              {/* Column 3 — Glides Up (Desktop/Tablet) */}
              <div className="hidden sm:block overflow-hidden h-full">
                <div className="hero-reel-track-up-fast flex flex-col gap-2.5 pb-2.5">
                  <div className="flex flex-col gap-2.5">{col3Cards}</div>
                  <div className="flex flex-col gap-2.5" aria-hidden="true">
                    {col3Cards}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Top & Bottom Edge Fade for Seamless Reel Depth */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--md-sys-color-surface-container)]/75 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--md-sys-color-surface-container)]/85 to-transparent"
              aria-hidden="true"
            />

            {/* Stop / Play Motion Toggle Button (matches m3.material.io corner control) */}
            <button
              type="button"
              onClick={() => setUserPaused((prev) => !(prev ?? Boolean(prefersReducedMotion)))}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'پخش حرکت نمایشگر' : 'توقف حرکت نمایشگر'}
              title={isPaused ? 'پخش حرکت' : 'توقف حرکت'}
              className="absolute bottom-3.5 left-3.5 z-20 w-11 h-11 rounded-full bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] grid place-items-center cursor-pointer transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)]"
            >
              <md-ripple />
              <md-icon className="filled text-[22px]">
                {isPaused ? 'play_arrow' : 'pause'}
              </md-icon>
            </button>
            </motion.div>
          </section>
        </div>

        <div className="m3-content-shell">
          <div className="m3-section-stack">
            {/* 2. Products Section — 1 Split Featured + 2 Equal Cards */}
          <M3RevealSection id="products" aria-label="بسترها و محصولات مهرآب" className="scroll-mt-6">
            <div className="mb-5">
              <h2 className="m3-section-heading">بسترهای یکپارچه مهرآب</h2>
              <p className="m3-section-lead">
                ارتباط مستقیم میان عملیات میدانی وصول مطالبات، میز خدمت مشترکین و کارتابل نظارتی مدیران در یک اکوسیستم منسجم.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {/* Featured Horizontal Split Card */}
              <button
                type="button"
                onClick={onOpenAppPreview}
                className="m3-split-feature-card group"
              >
                <div className="m3-editorial-media min-h-[240px] md:min-h-[300px] bg-[var(--md-sys-color-primary-container)] flex items-end justify-center pt-6 px-6 overflow-hidden">
                  <img
                    src={APP_SCREENSHOT_PATH}
                    alt="نمای اپلیکیشن اندرویدی وصول مطالبات مهرآب"
                    referrerPolicy="no-referrer"
                    className="!w-[200px] sm:!w-[220px] !h-auto rounded-t-[24px] border border-b-0 border-[var(--md-sys-color-outline-variant)] transition-transform duration-500 group-hover:-translate-y-1.5"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 gap-2.5 text-right">
                  <span className="m3-editorial-meta text-[var(--md-sys-color-primary)]">
                    نسخه سازمانی اندروید · طراحی بومی متریال ۳
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                    اپلیکیشن وصول مطالبات؛ همراه همیشگی نیروهای میدانی
                  </h3>
                  <p className="m3-editorial-desc max-w-lg">
                    ثبت عملیات، جست‌وجوی فوری اشتراک، ویرایش شماره بدنه و همگام‌سازی مطمئن با کارتابل مرکزی حتی در شرایط شبکه ناپایدار.
                  </p>
                </div>
              </button>

              {/* 2-Column Secondary Product Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenWebPreview}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[230px] sm:h-[260px]">
                    <img
                      src="/assets/aistudio/mehrab-sculptures.png"
                      alt="نمای سامانه تحت وب مدیریت خدمات مشترکین مهرآب"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="m3-editorial-body">
                    <span className="m3-editorial-meta text-[var(--md-sys-color-primary)]">
                      پورتال تحت وب · میز خدمت و گزارش‌گیری
                    </span>
                    <h3 className="m3-editorial-title">سامانه مدیریت خدمات مشترکین</h3>
                    <p className="m3-editorial-desc">
                      پذیرش درخواست‌ها، گزارش‌های داینامیک با خروجی اکسل و آرشیو اسناد مالی و فنی در یک پنل یکپارچه.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('support')}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[230px] sm:h-[260px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4 w-full text-right">
                      <div>
                        <span className="text-xs font-bold text-[var(--md-sys-color-secondary)]">
                          پایش برخط شبکه استانی
                        </span>
                        <div className="text-lg font-bold mt-0.5">
                          {primaryService.name} · ۳۱ درگاه متصل
                        </div>
                      </div>
                      <span className="tabular-nums text-sm font-bold text-[var(--md-sys-color-on-secondary)] bg-[var(--md-sys-color-secondary)] px-3 py-1.5 rounded-xl">
                        {primaryService.uptime} پایداری
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 360 96"
                      className="w-full h-24 text-[var(--md-sys-color-secondary)] transition-transform duration-500 group-hover:scale-[1.02]"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 78 C 36 74, 52 54, 88 58 C 124 62, 144 36, 180 42 C 216 48, 240 24, 276 28 C 310 32, 332 14, 360 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="88" cy="58" r="5" fill="currentColor" />
                      <circle cx="180" cy="42" r="5" fill="currentColor" />
                      <circle cx="276" cy="28" r="5" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="m3-editorial-body">
                    <span className="m3-editorial-meta text-[var(--md-sys-color-secondary)]">
                      زیرساخت و سلامت درگاه‌ها
                    </span>
                    <h3 className="m3-editorial-title">مانیتورینگ لحظه‌ای و اتصال استانی</h3>
                    <p className="m3-editorial-desc">
                      پایش پاسخ‌دهی سرویس وصول، کارتابل ادمین و درگاه ۳۱ استان با انتقال خودکار به مسیر پشتیبان.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </M3RevealSection>

          {/* 3. Capabilities Section — 2-col row + 3-col row */}
          <M3RevealSection id="capabilities" aria-label="قابلیت‌های کلیدی سامانه مهرآب" className="scroll-mt-6">
            <div className="mb-5">
              <h2 className="m3-section-heading">امکانات و طراحی تجربه کاربری</h2>
              <p className="m3-section-lead">
                ابزارهایی دقیق برای توزیع متوازن کارها، گزارش‌گیری بدون وابستگی فنی و همگام‌سازی سریع در سراسر استان‌ها.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenWebPreview}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[220px] sm:h-[250px] bg-[var(--md-sys-color-secondary-container)] flex items-center justify-center p-6">
                    <div className="w-full max-w-[340px] rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] p-4 flex flex-col gap-3 transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--md-sys-color-on-surface)]">
                          گزارش درآمد و قبوض
                        </span>
                        <span className="text-[11px] font-bold text-[var(--md-sys-color-secondary)]">
                          خروجی اکسل
                        </span>
                      </div>
                      <div className="grid grid-cols-5 items-end gap-2 h-20 pt-2">
                        <div className="h-9 rounded-lg bg-[var(--md-sys-color-primary-container)]" />
                        <div className="h-14 rounded-lg bg-[var(--md-sys-color-secondary-container)]" />
                        <div className="h-11 rounded-lg bg-[var(--md-sys-color-primary-container)]" />
                        <div className="h-20 rounded-lg bg-[var(--md-sys-color-secondary)]" />
                        <div className="h-16 rounded-lg bg-[var(--md-sys-color-primary)]" />
                      </div>
                    </div>
                  </div>
                  <div className="m3-editorial-body">
                    <span className="m3-editorial-meta text-[var(--md-sys-color-secondary)]">
                      تحلیل و گزارش‌سازی
                    </span>
                    <h3 className="m3-editorial-title">گزارش‌ساز داینامیک با خروجی اکسل</h3>
                    <p className="m3-editorial-desc">
                      ساخت گزارش‌های آماری و نموداری از داده‌های مشترکین و اسناد مالی بدون نیاز به تغییر کد یا تیم برنامه‌نویسی.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenAppPreview}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[220px] sm:h-[250px]">
                    <img
                      src="/assets/aistudio/mehrab-pattern.jpeg"
                      alt="نقوش طراحی متریال مهرآب"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="m3-editorial-body">
                    <span className="m3-editorial-meta text-[var(--md-sys-color-primary)]">
                      همراه و بهینه
                    </span>
                    <h3 className="m3-editorial-title">تجربه کاربری یکپارچه و کم‌مصرف</h3>
                    <p className="m3-editorial-desc">
                      پشتیبانی از حالت روشن و تاریک و معماری سبک برای یک شیفت کامل عملیات میدانی با حداقل مصرف باتری.
                    </p>
                  </div>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenWebPreview}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-primary-container)] flex items-center justify-center p-5">
                    <div className="flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
                      <span className="px-4 py-2.5 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs font-bold flex items-center gap-1.5">
                        <md-icon className="text-[17px]">check</md-icon>
                        ارجاع خودکار
                      </span>
                      <span className="w-10 h-10 rounded-full bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] grid place-items-center">
                        <md-icon className="text-[18px]">expand_more</md-icon>
                      </span>
                    </div>
                  </div>
                  <div className="m3-editorial-body">
                    <h3 className="m3-editorial-title">توزیع متوازن کارتابل</h3>
                    <p className="m3-editorial-desc">
                      ارجاع هوشمند درخواست‌ها متناسب با ظرفیت کارشناسان و حذف صف‌های انباشته.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onOpenAppPreview}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-secondary-container)] flex items-center justify-center p-5">
                    <div className="flex items-center gap-4 text-[var(--md-sys-color-on-secondary-container)] transition-transform duration-300 group-hover:scale-105">
                      <svg viewBox="0 0 120 32" className="w-28 h-8" aria-hidden="true">
                        <path
                          d="M4 16 Q 18 4, 32 16 T 60 16 T 88 16 L 116 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="w-10 h-10 rounded-full border-4 border-[var(--md-sys-color-secondary)] border-t-transparent" />
                    </div>
                  </div>
                  <div className="m3-editorial-body">
                    <h3 className="m3-editorial-title">ثبت آفلاین و ارسال فوری</h3>
                    <p className="m3-editorial-desc">
                      ذخیره امن عملیات در محل و همگام‌سازی خودکار به محض برقراری اتصال شبکه.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('get-started')}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-tertiary-container)] flex items-center justify-center p-5">
                    <div className="flex items-center gap-1.5 bg-[var(--md-sys-color-surface-container-lowest)] p-1.5 rounded-full transition-transform duration-300 group-hover:scale-105">
                      <span className="px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] text-xs font-bold">
                        استانی
                      </span>
                      <span className="px-3 py-1.5 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                        ستادی
                      </span>
                      <span className="px-3 py-1.5 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                        میدانی
                      </span>
                    </div>
                  </div>
                  <div className="m3-editorial-body">
                    <h3 className="m3-editorial-title">پیکربندی پویا برای ۳۱ استان</h3>
                    <p className="m3-editorial-desc">
                      انطباق کامل با قوانین بومی و ساختار سازمانی هر شرکت آب و فاضلاب استانی.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </M3RevealSection>

          {/* 4. Macro Goals & Next Steps */}
          <M3RevealSection aria-label="اهداف کلان و مراحل استقرار">
            <div className="mb-5">
              <h2 className="m3-section-heading">دستاوردها و مسیر استقرار</h2>
              <p className="m3-section-lead">
                از ثبت اولیه درخواست تا گزارش‌گیری مدیریتی؛ هر مرحله با مستندسازی دقیق و شاخص‌های قابل سنجش.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-12">
              {MACRO_GOALS.slice(0, 2).map((goal, idx) => (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => onNavigateTab('get-started')}
                  className="m3-editorial-card group"
                >
                  <md-ripple />
                  <div
                    className={`m3-editorial-media h-[200px] p-7 flex flex-col justify-between ${
                      idx === 0
                        ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                        : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`w-11 h-11 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] grid place-items-center ${
                          idx === 0
                            ? 'text-[var(--md-sys-color-secondary)]'
                            : 'text-[var(--md-sys-color-tertiary)]'
                        }`}
                      >
                        <md-icon className="text-[22px]">{goal.icon}</md-icon>
                      </span>
                      <span className="tabular-nums text-3xl sm:text-4xl font-extrabold tracking-tight">
                        {goal.kpiValue}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold opacity-80">{goal.kpiLabel}</div>
                      <div className="text-sm font-bold mt-1">{goal.metric}</div>
                    </div>
                  </div>
                  <div className="m3-editorial-body">
                    <h3 className="m3-editorial-title">{goal.title}</h3>
                    <p className="m3-editorial-desc">{goal.shortDesc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mb-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)]">
                گام‌های چرخه پاسخ‌گویی در مهرآب
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {CARTABLE_GUIDE_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => onNavigateTab('get-started')}
                  className="m3-editorial-card !p-6 flex-row items-start justify-between gap-4"
                >
                  <md-ripple />
                  <div className="flex flex-col gap-1.5 text-right">
                    <span
                      className={`tabular-nums text-xs font-bold ${
                        idx % 2 === 0
                          ? 'text-[var(--md-sys-color-primary)]'
                          : 'text-[var(--md-sys-color-secondary)]'
                      }`}
                    >
                      گام {item.step} · {item.outcome}
                    </span>
                    <span className="text-base font-bold text-[var(--md-sys-color-on-surface)]">
                      {item.title}
                    </span>
                    <span className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                      {item.summary}
                    </span>
                  </div>
                  <md-icon className="text-[var(--md-sys-color-on-surface-variant)] shrink-0 mt-1">
                    arrow_back
                  </md-icon>
                </button>
              ))}
            </div>
            </M3RevealSection>
          </div>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
