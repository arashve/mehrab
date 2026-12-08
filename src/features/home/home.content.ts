import gisBannerImg from '../../assets/images/mehrab_gis_minimal_map_1796453557301.jpeg';
import securityBannerImg from '../../assets/images/mehrab_security_monitoring_1796490743233.png';
import analyticsImg from '../../assets/images/mehrab_analytics_179649074323.png';  
import UpgradeImg from '../../assets/images/mehrab_upgrade_1796490743233.png';
import aiBannerImg from '../../assets/images/mehrab_ai_decision_support_1796490743233.png';
import { SHARED_ASSETS } from '../../shared/content/shell.content';
import { UpscaleImageResponse } from '@google/genai';

/**
 * فایل محتوای صفحه خانه (Home)
 * برای تغییر متون، تیترها، آمار و تصاویر صفحه اصلی، تنها کافی است مقادیر این فایل را ویرایش کنید.
 */

export type HomeActionTarget = 'app' | 'web' | 'contact' | 'get-started' | 'support';

export interface HomeProductCardContent {
  id: string;
  meta: string;
  metaTone: 'primary' | 'secondary';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  action: HomeActionTarget;
}

export interface HomeCapabilityVisualCardContent {
  id: string;
  meta: string;
  metaTone: 'primary' | 'secondary';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  action: HomeActionTarget;
}

export interface HomeCapabilityWidgetCardContent {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  action: HomeActionTarget;
}

export interface HomeGoalCardContent {
  id: string;
  title: string;
  shortDesc: string;
  kpiValue: string;
  kpiLabel: string;
  metric: string;
  icon: string;
  tone: 'secondary' | 'tertiary';
}

export interface HomeCycleStepContent {
  step: string;
  title: string;
  summary: string;
  outcome: string;
}

/**
 * ۱. بخش معرفی بالای صفحه (Hero) و کارت‌های متحرک نمایشگر
 */
export const HOME_HERO_CONTENT = {
  sectionAriaLabel: 'معرفی سامانه مهرآب',
  reelAriaLabel: 'نمایش زنده اجزای سامانه مهرآب',
  title: 'سامانه مهرآب',
  subtitle:
    'پلتفرم یکپارچه مدیریت خدمات مشترکین، کارتابل پشتیبانی و اپلیکیشن وصول مطالبات شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب.',
  primaryCta: 'شروع کار',
  pauseLabel: 'توقف حرکت نمایشگر',
  playLabel: 'پخش حرکت نمایشگر',
  pauseTitle: 'توقف حرکت',
  playTitle: 'پخش حرکت',
  reel: {
    appCard: {
      eyebrow: 'اپلیکیشن اندروید',
      title: 'وصول مطالبات',
      image: SHARED_ASSETS.appScreenshot,
      imageAlt: 'نمای اپلیکیشن وصول مطالبات',
    },
    identityCard: {
      eyebrow: 'هویت بصری مهرآب',
      title: 'طراحی متریال ۳',
      logo: SHARED_ASSETS.logoWhite,
    },
    syncCard: {
      badge: 'آفلاین و برخط',
      title: 'ثبت عملیات میدانی و ارسال مطمئن',
    },
    webCard: {
      eyebrow: 'پورتال تحت وب',
      title: 'میز خدمت و کارتابل',
      image: SHARED_ASSETS.webScreenshot,
      imageAlt: 'نمای سامانه تحت وب مهرآب',
    },
    revenueCard: {
      title: 'گزارش درآمد قبوض',
      badge: 'خروجی اکسل',
    },
    sculpturesCard: {
      image: '/assets/aistudio/mehrab-sculptures.png',
      imageAlt: 'اشکال گرافیکی سامانه مهرآب',
    },
    provincialCard: {
      uptime: '۹۹٫۹۶٪',
      title: '۳۱ درگاه استانی',
      subtitle: 'پایش لحظه‌ای سرویس وصول',
    },
    patternCard: {
      image: '/assets/aistudio/mehrab-pattern.jpeg',
      imageAlt: 'نقوش طراحی متریال مهرآب',
    },
    cartableCard: {
      badge: 'ارجاع متوازن',
      title: 'کارتابل اختصاصی پشتیبانی',
      subtitle: 'ثبت و پیگیری مستند درخواست‌ها',
    },
    darkModeCard: {
      title: 'پشتیبانی حالت تاریک',
      subtitle: 'کاهش خستگی در شیفت میدانی',
    },
  },
} as const;

/**
 * ۲. بخش بسترها و محصولات یکپارچه مهرآب
 */
export const HOME_PRODUCTS_CONTENT = {
  sectionId: 'products',
  ariaLabel: 'بسترها و محصولات مهرآب',
  heading: 'بسترهای یکپارچه مهرآب',
  lead: 'ارتباط مستقیم میان عملیات میدانی وصول مطالبات، میز خدمت مشترکین و کارتابل نظارتی مدیران در یک اکوسیستم منسجم.',
  featured: {
    meta: 'پورتال تحت وب و اپلیکیشن اندروید · طراحی متریال ۳',
    title: 'همگام‌سازی کامل میز خدمت وب و اپلیکیشن میدانی',
    description:
      'ارتباط مستقیم میان پورتال مدیریت و اپلیکیشن اندروید برای ثبت عملیات، جست‌وجوی فوری اشتراک و گزارش‌گیری داینامیک در یک محیط یکپارچه.',
    image: '/assets/aistudio/Component_1_3__47d03198.png',
    imageAlt: 'نمای یکپارچه سامانه تحت وب و اپلیکیشن اندرویدی مهرآب',
    action: 'app' as HomeActionTarget,
  },
  cards: [
    {
      id: 'web-portal',
      meta: 'پورتال تحت وب · میز خدمت و گزارش‌گیری',
      metaTone: 'primary',
      title: 'سامانه مدیریت خدمات مشترکین',
      description:
        'پذیرش درخواست‌ها، گزارش‌های داینامیک با خروجی اکسل و آرشیو اسناد مالی و فنی در یک پنل یکپارچه.',
      image: '/assets/aistudio/mehrab-sculptures.png',
      imageAlt: 'نمای سامانه تحت وب مدیریت خدمات مشترکین مهرآب',
      action: 'web',
    },
    {
      id: 'provincial-monitoring',
      meta: 'زیرساخت و سلامت درگاه‌ها',
      metaTone: 'secondary',
      title: 'مانیتورینگ لحظه‌ای و اتصال استانی',
      description:
        'پایش پاسخ‌دهی سرویس وصول، کارتابل ادمین و درگاه ۳۱ استان با انتقال خودکار به مسیر پشتیبان.',
      image: '/assets/aistudio/mehrab-pattern.jpeg',
      imageAlt: 'نمای گرافیکی مانیتورینگ لحظه‌ای و اتصال استانی مهرآب',
      action: 'support',
    },
  ] as HomeProductCardContent[],
};

/**
 * ۳. بخش امکانات (GIS، هوش مصنوعی مهرآب و ویجت‌های تجربه کاربری)
 */
export const HOME_CAPABILITIES_CONTENT = {
  sectionId: 'capabilities',
  ariaLabel: 'قابلیت‌های کلیدی سامانه مهرآب',
  heading: 'امکانات و طراحی تجربه کاربری',
  lead: 'ابزارهایی دقیق برای توزیع متوازن کارها، گزارش‌گیری بدون وابستگی فنی و همگام‌سازی سریع در سراسر استان‌ها.',
  visualCards: [
    {
      id: 'gis',
      meta: 'سامانه اطلاعات جغرافیایی · GIS',
      metaTone: 'secondary',
      title: 'مدیریت مکانی و لایه‌های جغرافیایی (GIS)',
      description:
        'نمایش نقشه شبکه، موقعیت مکانی مشترکین و اتصال مستقیم داده‌های جغرافیایی به عملیات میدانی و کارتابل مدیریتی.',
      image: gisBannerImg,
      imageAlt: 'سامانه اطلاعات جغرافیایی GIS و مدیریت مکانی مهرآب',
      action: 'get-started',
    },
    {
      id: 'ai',
      meta: 'هوش مصنوعی مهرآب ',
      metaTone: 'primary',
      title: 'هوش مصنوعی مهرآب و تحلیل هوشمند',
      description:
        'تحلیل الگوهای کارتابل، اولویت‌بندی خودکار پرونده‌ها و پیشنهاد هوشمند مسیر رسیدگی برای تصمیم‌گیری دقیق مدیریتی.',
      image: securityBannerImg,
      imageAlt: 'هوش مصنوعی مهرآب و تصمیم‌یار هوشمند',
      action: 'get-started',
    },
  ] as HomeCapabilityVisualCardContent[],
  widgetCards: [
    {
      id: 'balanced-cartable',
      title: 'توزیع متوازن کارتابل',
      description:
        'ارجاع هوشمند درخواست‌ها متناسب با ظرفیت کارشناسان و حذف صف‌های انباشته.',
      image: analyticsImg,
      imageAlt: 'توزیع متوازن کارتابل مهرآب',
      action: 'web',
    },
    {
      id: 'ai',
      title: 'هوش مصنوعی مهرآب · تصمیم‌یار',
      image: aiBannerImg,
      imageAlt: 'هوش مصنوعی مهرآب و تصمیم‌یار هوشمند',
      description:
        'تحلیل الگوهای کارتابل، اولویت‌بندی خودکار پرونده‌ها و پیشنهاد هوشمند مسیر رسیدگی برای تصمیم‌گیری دقیق مدیریتی.',
      action: 'app',
    },
    {
      id: 'provincial-config',
      title: 'پیکربندی پویا برای ۳۱ استان',
      description:
        'انطباق کامل با قوانین بومی و ساختار سازمانی هر شرکت آب و فاضلاب استانی.',
      image: UpgradeImg,
      imageAlt: 'پیکربندی پویا برای استان‌های سامانه مهرآب',
      action: 'get-started',
    },
  ] as HomeCapabilityWidgetCardContent[],
};

/**
 * ۴. بخش دستاوردها، شاخص‌های کلیدی و گام‌های چرخه پاسخ‌گویی
 */
export const HOME_GOALS_CYCLE_CONTENT = {
  ariaLabel: 'اهداف کلان و مراحل استقرار',
  heading: 'دستاوردها و مسیر استقرار',
  lead: 'از ثبت اولیه درخواست تا گزارش‌گیری مدیریتی؛ هر مرحله با مستندسازی دقیق و شاخص‌های قابل سنجش.',
  stepsHeading: 'گام‌های چرخه پاسخ‌گویی در مهرآب',
  goals: [
    {
      id: 'intelligence-reporting',
      title: 'هوش و گزارش‌گیری پیشرفته',
      shortDesc: 'تحلیل داده‌ها، پیش‌بینی الگوها و ساخت گزارش‌های داینامیک مدیریتی',
      kpiValue: '۴۵٪',
      kpiLabel: 'تسریع در تحلیل و تصمیم‌گیری',
      metric: 'کاهش چشمگیر زمان تهیه گزارش‌ها و تحلیل فرآیندها',
      icon: 'psychology',
      tone: 'secondary',
    },
    {
      id: 'security-monitoring',
      title: 'امنیت و مانیتورینگ یکپارچه',
      shortDesc: 'کنترل دسترسی دقیق، ممیزی رخدادها و پایش لحظه‌ای سلامت سامانه',
      kpiValue: '۱۰۰٪',
      kpiLabel: 'ثبت و ممیزی امنیتی رخدادها',
      metric: 'پایش مداوم با ثبت دقیق تاریخچه و هشدارهای هوشمند',
      icon: 'shield_lock',
      tone: 'tertiary',
    },
  ] as HomeGoalCardContent[],
  steps: [
    {
      step: '۰۱',
      title: 'خدمات فروش و پذیرش هوشمند',
      summary:
        'ثبت و دسته‌بندی درخواست‌های فروش، واگذاری و امور مشترکین با اعتبارسنجی خودکار در مبدا.',
      outcome: 'شروع دقیق و بدون خطای فرآیند',
    },
    {
      step: '۰۲',
      title: 'جی‌آی‌اس (GIS) و عملیات مکانی',
      summary:
        'انطباق اطلاعات مشترکین و ارجاعات عملیاتی بر روی نقشه و لایه‌های جغرافیایی سازمانی.',
      outcome: 'دقت مکانی در مدیریت شبکه و عملیات',
    },
    {
      step: '۰۳',
      title: 'خدمات پس از فروش و امنیت',
      summary:
        'پیگیری مستند در کارتابل پشتیبانی با ثبت کامل سابقه تعاملات، کنترل دسترسی و ممیزی امنیتی.',
      outcome: 'پاسخ‌گویی شفاف و حفاظت از داده‌ها',
    },
    {
      step: '۰۴',
      title: 'گزارش‌گیری، مانیتورینگ و شخصی‌سازی',
      summary:
        'پایش برخط سرویس‌ها، ساخت گزارش‌های پویا و تنظیم ساختار سامانه متناسب با نیاز هر واحد.',
      outcome: 'تصمیم‌گیری هوشمند مبتنی بر داده',
    },
  ] as HomeCycleStepContent[],
};
