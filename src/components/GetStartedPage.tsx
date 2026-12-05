import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  APP_HIGHLIGHTS,
  APP_SCREENSHOT_PATH,
  CARTABLE_GUIDE_STEPS,
  MONITORING_SERVICES,
  WEB_PORTAL_HIGHLIGHTS,
  WEB_SCREENSHOT_PATH,
} from '../data/mehrabData';
import { M3_EASING } from './M3Motion';
import { MaterialShape } from './MaterialShape';
import { SiteFooter } from './SiteFooter';

type SectionId =
  | 'what-is-mehrab'
  | 'expressive-ux'
  | 'using-mehrab'
  | 'portal-design'
  | 'app-develop';

interface QuickJumpItem {
  id: SectionId;
  title: string;
  subtitle: string;
  highlighted?: boolean;
}

const HERO_JUMP_CARDS: QuickJumpItem[] = [
  {
    id: 'what-is-mehrab',
    title: 'سامانه مهرآب چیست؟',
    subtitle: 'آشنایی با ساختار یکپارچه خدمات مشترکین و وصول مطالبات',
  },
  {
    id: 'expressive-ux',
    title: 'چرا طراحی متریال ۳ در مهرآب؟',
    subtitle: 'سرعت عملیات میدانی، خوانایی بالا و تجربه کاربری سازگار',
    highlighted: true,
  },
  {
    id: 'using-mehrab',
    title: 'نحوه استفاده و چرخه کارتابل',
    subtitle: 'مسیر گام‌به‌گام از ثبت درخواست تا ارجاع و پاسخ‌گویی',
  },
  {
    id: 'portal-design',
    title: 'میز خدمت و پورتال تحت وب',
    subtitle: 'گزارش‌ساز داینامیک، کارتابل مدیران و آرشیو اسناد استانی',
  },
  {
    id: 'app-develop',
    title: 'اپلیکیشن اندرویدی و درگاه‌ها',
    subtitle: 'ثبت آفلاین عملیات میدانی و اتصال به درگاه ۳۱ استان',
  },
];

type RoleId = 'manager' | 'support' | 'field';

const ROLE_GUIDES: Record<
  RoleId,
  { label: string; icon: string; steps: { num: string; title: string; detail: string }[] }
> = {
  manager: {
    label: 'مدیر استان',
    icon: 'admin_panel_settings',
    steps: [
      {
        num: '۰۱',
        title: 'تعریف ساختار استانی',
        detail: 'پیکربندی واحدهای تابعه و قوانین بومی استان بدون نیاز به تغییر کد.',
      },
      {
        num: '۰۲',
        title: 'مدیریت کارتابل و گزارش‌ها',
        detail: 'تخصیص صف‌های پشتیبانی و دریافت خروجی اکسل شاخص‌های عملکرد.',
      },
    ],
  },
  support: {
    label: 'کارشناس کارتابل',
    icon: 'support_agent',
    steps: [
      {
        num: '۰۱',
        title: 'پذیرش و بررسی درخواست‌ها',
        detail: 'ثبت انشعاب، تغییر نام و پیگیری تیکت‌ها در صف اولویت‌بندی‌شده.',
      },
      {
        num: '۰۲',
        title: 'ارجاع مستند با مهر زمانی',
        detail: 'ثبت یادداشت فنی و تاریخچه کامل تعاملات برای ممیزی دقیق.',
      },
    ],
  },
  field: {
    label: 'مامور وصول',
    icon: 'smartphone',
    steps: [
      {
        num: '۰۱',
        title: 'جست‌وجو و ثبت در محل',
        detail: 'دسترسی فوری به آخرین اشتراک و ویرایش شماره بدنه در اپلیکیشن.',
      },
      {
        num: '۰۲',
        title: 'ارسال مطمئن و آفلاین',
        detail: 'ذخیره اطلاعات در شرایط بدون آنتن و همگام‌سازی خودکار با سرور.',
      },
    ],
  },
};

function WavyDivider() {
  return (
    <div className="my-12 flex justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 120 14"
        className="w-28 h-3.5 text-[var(--md-sys-color-primary)] opacity-55"
      >
        <path
          d="M2 7 Q 9 1, 16 7 T 30 7 T 44 7 T 58 7 T 72 7 T 86 7 T 100 7 T 114 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function StickyVisualPane({
  activeSection,
  onOpenAppPreview,
  onOpenWebPreview,
}: {
  activeSection: SectionId;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}) {
  return (
    <div className="w-full h-full rounded-[28px] overflow-hidden relative transition-colors duration-500">
      <AnimatePresence mode="wait">
        {activeSection === 'what-is-mehrab' && (
          <motion.div
            key="vis-what"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>اکوسیستم یکپارچه مهرآب</span>
              <span className="tabular-nums">۰۱ / ۰۵</span>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4">
              <div className="w-64 h-64 sm:w-72 sm:h-72 relative grid place-items-center text-[var(--md-sys-color-primary)]">
                <MaterialShape active />
                <img
                  src="/assets/aistudio/mehrab-logo-white.png"
                  alt="لوگوی مهرآب"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-28 h-auto object-contain"
                />
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">پلتفرم جامع خدمات مشترکین</div>
              <p className="text-xs opacity-80 leading-relaxed">
                اتصال مستقیم میان اپلیکیشن میدانی وصول، میز خدمت وب و کارتابل مدیریتی استان‌ها.
              </p>
            </div>
          </motion.div>
        )}

        {activeSection === 'expressive-ux' && (
          <motion.div
            key="vis-ux"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>زبان طراحی متریال ۳</span>
              <span className="tabular-nums">۰۲ / ۰۵</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-4 my-4">
              <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
                <div className="h-24 rounded-3xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] p-4 flex flex-col justify-between">
                  <md-icon>palette</md-icon>
                  <span className="text-xs font-bold">پویا</span>
                </div>
                <div className="h-24 rounded-full bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)] p-4 flex flex-col items-center justify-center gap-1">
                  <md-icon>contrast</md-icon>
                  <span className="text-xs font-bold">خوانا</span>
                </div>
                <div className="h-24 rounded-3xl bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] p-4 flex flex-col justify-between">
                  <md-icon>speed</md-icon>
                  <span className="text-xs font-bold">چابک</span>
                </div>
              </div>
              <div className="w-full max-w-sm rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-5 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold">حالت روشن و تاریک بومی</div>
                  <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                    کاهش خستگی چشم در شیفت‌های طولانی
                  </div>
                </div>
                <md-icon className="text-[var(--md-sys-color-secondary)]">dark_mode</md-icon>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">تجربه کاربری بی‌نیاز از آموزش پیچیده</div>
              <p className="text-xs opacity-85 leading-relaxed">
                ساختار آشنا و یکپارچه در وب و موبایل برای تسریع پذیرش تیم‌های استانی.
              </p>
            </div>
          </motion.div>
        )}

        {activeSection === 'using-mehrab' && (
          <motion.div
            key="vis-using"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>چرخه یکپارچه کارتابل</span>
              <span className="tabular-nums">۰۳ / ۰۵</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-2.5 my-4 max-w-sm mx-auto w-full">
              {CARTABLE_GUIDE_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="tabular-nums w-8 h-8 rounded-xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] grid place-items-center text-xs font-extrabold shrink-0">
                    {step.step}
                  </span>
                  <div className="min-w-0 text-right">
                    <div className="text-xs font-bold truncate">{step.title}</div>
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {step.outcome}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">مسیری شفاف برای هر درخواست</div>
              <p className="text-xs opacity-85 leading-relaxed">
                از لحظه ورود تیکت تا ارجاع متوازن و خروجی تحلیلی مدیران.
              </p>
            </div>
          </motion.div>
        )}

        {activeSection === 'portal-design' && (
          <motion.div
            key="vis-portal"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>پورتال تحت وب مهرآب</span>
              <span className="tabular-nums">۰۴ / ۰۵</span>
            </div>

            <button
              type="button"
              onClick={onOpenWebPreview}
              className="group my-4 rounded-2xl overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] text-right cursor-pointer"
            >
              <div className="h-7 bg-[var(--md-sys-color-surface-container)] flex items-center gap-1.5 px-3">
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
              </div>
              <img
                src={WEB_SCREENSHOT_PATH}
                alt="پیش‌نمایش پورتال تحت وب مهرآب"
                referrerPolicy="no-referrer"
                className="w-full h-64 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">میز خدمت و گزارش‌سازی داینامیک</div>
              <p className="text-xs opacity-85 leading-relaxed">
                برای بزرگ‌نمایی و بررسی جزئیات کامل پورتال وب کلیک کنید.
              </p>
            </div>
          </motion.div>
        )}

        {activeSection === 'app-develop' && (
          <motion.div
            key="vis-app"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>اپلیکیشن وصول و درگاه استانی</span>
              <span className="tabular-nums">۰۵ / ۰۵</span>
            </div>

            <div className="flex-1 flex items-center justify-center my-4">
              <button
                type="button"
                onClick={onOpenAppPreview}
                className="group w-[200px] rounded-[26px] overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] cursor-pointer"
              >
                <img
                  src={APP_SCREENSHOT_PATH}
                  alt="پیش‌نمایش اپلیکیشن اندرویدی مهرآب"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">آماده برای عملیات میدانی</div>
              <p className="text-xs opacity-85 leading-relaxed">
                همگام‌سازی سریع با ۳۱ درگاه استانی و ثبت آفلاین مطمئن.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GetStartedPage({
  onContactClick,
  onOpenAppPreview,
  onOpenWebPreview,
  onNavigateTab,
}: {
  onContactClick: () => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
  onNavigateTab: (tab: 'home' | 'get-started' | 'support') => void;
}) {
  const [activeSection, setActiveSection] = useState<SectionId>('what-is-mehrab');
  const [selectedRole, setSelectedRole] = useState<RoleId>('manager');
  const sectionRefs = useRef<Partial<Record<SectionId, HTMLElement | null>>>({});

  useEffect(() => {
    const ids: SectionId[] = [
      'what-is-mehrab',
      'expressive-ux',
      'using-mehrab',
      'portal-design',
      'app-develop',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    ids.forEach((id) => {
      const el = sectionRefs.current[id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: SectionId) => {
    setActiveSection(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentRole = ROLE_GUIDES[selectedRole];

  return (
    <>
      <main className="m3-page-shell flex-1">
        {/* 1. Expressive Full-Width Hero Card (Full-Bleed Edge-to-Edge like m3.material.io/get-started) */}
        <div className="m3-hero-shell">
          <section
            aria-label="شروع کار با سامانه مهرآب"
            className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] px-5 py-12 sm:px-10 sm:py-16 lg:py-20"
          >
          {/* Organic Expressive Color Shapes (Primary + Secondary Teal + Tertiary Berry) */}
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M-60,-40 C190,10 270,280 120,440 C20,545 -60,510 -60,510 Z"
              fill="var(--md-sys-color-secondary-container)"
              opacity="0.92"
            />
            <path
              d="M1260,-30 C1020,20 930,270 1070,430 C1160,530 1260,500 1260,500 Z"
              fill="var(--md-sys-color-secondary-container)"
              opacity="0.92"
            />
            <path
              d="M180,640 C210,500 350,480 410,640 Z"
              fill="var(--md-sys-color-tertiary-container)"
              opacity="0.9"
            />
            <path
              d="M840,640 C900,470 1060,485 1110,640 Z"
              fill="var(--md-sys-color-tertiary-container)"
              opacity="0.9"
            />
          </svg>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* 3 Material Shape Motif */}
            <div className="flex items-center justify-center gap-2.5 mb-5" aria-hidden="true">
              <span className="w-7 h-7 rounded-lg rotate-12 bg-[var(--md-sys-color-primary)] opacity-85" />
              <span className="w-8 h-7 rounded-full bg-[var(--md-sys-color-secondary)] opacity-90" />
              <span className="w-7 h-7 rounded-lg -rotate-12 bg-[var(--md-sys-color-tertiary)] opacity-85" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--md-sys-color-on-surface)]">
              شروع کار
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base font-medium text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
              با سامانه مهرآب آشنا شوید — از ساختار کارتابل و ابزارهای طراحی یکپارچه تا اپلیکیشن میدانی وصول مطالبات و درگاه‌های استانی.
            </p>

            {/* 5 Quick-Jump Cards Grid (2 + 2 + 1 just like Screenshot 1) */}
            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-right">
              {HERO_JUMP_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => jumpToSection(card.id)}
                  className={`relative overflow-hidden rounded-[22px] px-6 py-5 transition-transform duration-200 hover:-translate-y-0.5 text-right cursor-pointer ${
                    card.highlighted
                      ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                      : 'bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)]'
                  }`}
                >
                  <md-ripple />
                  <div className="text-base sm:text-lg font-bold">{card.title}</div>
                  <div className="text-xs sm:text-sm opacity-80 mt-1 leading-relaxed">
                    {card.subtitle}
                  </div>
                </button>
              ))}
            </div>
          </div>
          </section>
        </div>

        {/* 2. Two-Pane Sticky Scrollytelling Section (Centered Content Width) */}
        <div className="m3-content-shell m3-content-shell-wide">
          <section
            aria-label="راهنمای تفصیلی شروع کار"
            className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
          {/* Scrolling Editorial Column (Content scrolls naturally) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Section 1: What is Mehrab */}
            <article
              id="what-is-mehrab"
              ref={(el) => {
                sectionRefs.current['what-is-mehrab'] = el;
              }}
              className="scroll-mt-8 py-4"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                سامانه مهرآب چیست؟
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                <p>
                  مهرآب یک بستر یکپارچه برای مدیریت خدمات مشترکین و عملیات وصول مطالبات در سطح شرکت‌های آب و فاضلاب استانی است که فرآیندهای میدانی و ستادی را در یک چرخه شفاف به هم متصل می‌کند.
                </p>
                <p>
                  این سامانه شامل کارتابل تحت وب برای کارشناسان و مدیران، اپلیکیشن اندرویدی برای نیروهای عملیاتی و درگاه‌های اتصال استانی است تا تمامی ارجاعات بدون گلوگاه دستی انجام شود.
                </p>
              </div>

              <div className="mt-7 space-y-2.5">
                <button
                  type="button"
                  onClick={() => jumpToSection('expressive-ux')}
                  className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                      مبانی طراحی و تجربه کاربری
                    </div>
                    <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                      ساختار رنگی، تایپوگرافی فارسی و دسترسی‌پذیری متریال ۳
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-primary)] grid place-items-center shrink-0">
                    <md-icon>layers</md-icon>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenAppPreview}
                  className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                      اپلیکیشن اندرویدی وصول مطالبات
                    </div>
                    <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                      ثبت آفلاین عملیات میدانی و همگام‌سازی فوری با سرور
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-secondary)] grid place-items-center shrink-0">
                    <md-icon>android</md-icon>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateTab('support')}
                  className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                      پایش برخط و گزارش‌های استانی
                    </div>
                    <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                      مشاهده وضعیت درگاه‌ها و رخدادهای ثبت‌شده در استان‌ها
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-tertiary)] grid place-items-center shrink-0">
                    <md-icon>monitoring</md-icon>
                  </span>
                </button>
              </div>
            </article>

            <WavyDivider />

            {/* Section 2: Expressive UX */}
            <article
              id="expressive-ux"
              ref={(el) => {
                sectionRefs.current['expressive-ux'] = el;
              }}
              className="scroll-mt-8 py-4"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                چرا طراحی متریال ۳ در مهرآب؟
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                <p>
                  کارشناسان میز خدمت و نیروهای وصول مطالبات ساعت‌های طولانی با سامانه کار می‌کنند. استفاده از سلسله‌مراتب واضح، تفکیک سطوح رنگی و تفکیک شفاف میان کنش اصلی و فرعی، خطای ثبت اطلاعات را به حداقل می‌رساند.
                </p>
                <p>
                  پشتیبانی کامل از حالت تاریک و روشن، تایپوگرافی خوانای فارسی با ارقام هم‌عرض (`tabular-nums`) و تطبیق خودکار با نمایشگرهای موبایل، تبلت و دسکتاپ بخشی از استاندارد پایه مهرآب است.
                </p>
              </div>
            </article>

            <WavyDivider />

            {/* Section 3: Using Mehrab (Role Switcher + Steps) */}
            <article
              id="using-mehrab"
              ref={(el) => {
                sectionRefs.current['using-mehrab'] = el;
              }}
              className="scroll-mt-8 py-4"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                نحوه استفاده و چرخه کارتابل
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                مسیر شروع به کار متناسب با نقش شما در سازمان طراحی شده است. نقش خود را انتخاب کنید تا گام‌های اختصاصی نمایش داده شود:
              </p>

              <div
                role="tablist"
                aria-label="انتخاب نقش سازمانی"
                className="mt-5 inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[var(--md-sys-color-surface-container-low)]"
              >
                {(Object.keys(ROLE_GUIDES) as RoleId[]).map((roleKey) => {
                  const role = ROLE_GUIDES[roleKey];
                  const active = selectedRole === roleKey;
                  return (
                    <button
                      key={roleKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedRole(roleKey)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                      }`}
                    >
                      <md-icon className="text-[17px]">{role.icon}</md-icon>
                      <span>{role.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-2.5">
                {currentRole.steps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl bg-[var(--md-sys-color-surface-container-low)] p-5 flex items-start gap-3.5"
                  >
                    <span className="tabular-nums w-9 h-9 rounded-xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] grid place-items-center text-xs font-extrabold shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                        {step.title}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <WavyDivider />

            {/* Section 4: Web Portal */}
            <article
              id="portal-design"
              ref={(el) => {
                sectionRefs.current['portal-design'] = el;
              }}
              className="scroll-mt-8 py-4"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                میز خدمت و پورتال تحت وب
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                پورتال تحت وب مهرآب تمام ابزارهای پذیرش درخواست‌ها، مدیریت کارتابل و گزارش‌گیری مدیریتی را در یک محیط منسجم متمرکز کرده است.
              </p>

              <div className="mt-6 space-y-2.5">
                {WEB_PORTAL_HIGHLIGHTS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={onOpenWebPreview}
                    className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                    <md-icon className="text-[var(--md-sys-color-primary)] shrink-0">
                      open_in_new
                    </md-icon>
                  </button>
                ))}
              </div>
            </article>

            <WavyDivider />

            {/* Section 5: Android App & Gateways */}
            <article
              id="app-develop"
              ref={(el) => {
                sectionRefs.current['app-develop'] = el;
              }}
              className="scroll-mt-8 py-4"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
                اپلیکیشن اندرویدی و درگاه‌ها
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
                اپلیکیشن بومی اندروید به همراه سرویس‌های همگام‌سازی استانی، ارتباطی پایدار میان ماموران میدانی و هسته مرکزی برقرار می‌کند.
              </p>

              <div className="mt-6 space-y-2.5">
                {APP_HIGHLIGHTS.slice(0, 2).map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={onOpenAppPreview}
                    className="w-full rounded-2xl bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-surface-container)] p-4 flex items-center justify-between gap-4 text-right transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                    <md-icon className="text-[var(--md-sys-color-secondary)] shrink-0">
                      smartphone
                    </md-icon>
                  </button>
                ))}

                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full rounded-2xl bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold">
                      آماده استقرار در سازمان خود هستید؟
                    </div>
                    <div className="text-xs opacity-85 mt-1">
                      {MONITORING_SERVICES[2].throughput} · درخواست جلسه معارفه و راه‌اندازی استانی
                    </div>
                  </div>
                  <md-icon className="shrink-0">arrow_back</md-icon>
                </button>
              </div>
            </article>
          </div>

          {/* Sticky Visual Column — Pinned while editorial content scrolls! */}
          <aside className="lg:col-span-6 lg:sticky lg:top-5 h-[420px] lg:h-[calc(100dvh-40px)]">
            <StickyVisualPane
              activeSection={activeSection}
              onOpenAppPreview={onOpenAppPreview}
              onOpenWebPreview={onOpenWebPreview}
            />
            </aside>
          </section>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
