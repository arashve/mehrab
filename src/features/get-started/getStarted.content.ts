import {
  APP_PREVIEW_CONTENT,
  SHARED_ASSETS,
  WEB_PORTAL_PREVIEW_CONTENT,
} from '../../shared/content/shell.content';
import { HOME_GOALS_CYCLE_CONTENT } from '../home/home.content';

/**
 * فایل محتوای صفحه «شروع کار»
 * تمامی متون معرفی، کارت‌های پرش سریع، راهنمای نقش‌ها و محتوای پنل چسبان از این فایل خوانده می‌شوند.
 */

export type GetStartedSectionId =
  | 'overview-tech'
  | 'intelligence-reporting'
  | 'sales-after-sales'
  | 'gis-customization'
  | 'security-monitoring';

export type GetStartedRoleId = 'sales' | 'after-sales' | 'admin';

export interface QuickJumpCardContent {
  id: GetStartedSectionId;
  title: string;
  subtitle: string;
  highlighted?: boolean;
}

export interface RoleGuideContent {
  label: string;
  icon: string;
  steps: { num: string; title: string; detail: string }[];
}

export interface CoreCapabilityItemContent {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  icon: string;
  targetSection: GetStartedSectionId;
}

export const GET_STARTED_SECTION_IDS: GetStartedSectionId[] = [
  'overview-tech',
  'intelligence-reporting',
  'sales-after-sales',
  'gis-customization',
  'security-monitoring',
];

export const GET_STARTED_HERO_CONTENT = {
  ariaLabel: 'شروع کار با سامانه مهرآب',
  title: 'شروع کار',
  subtitle:
    'آشنایی با ارکان اصلی سامانه مهرآب: هوش، جی‌آی‌اس (GIS)، امنیت، خدمات فروش و پس از فروش، گزارش‌گیری، مانیتورینگ، شخصی‌سازی و تکنولوژی‌های به‌روز.',
  jumpCards: [
    {
      id: 'overview-tech',
      title: 'معرفی سامانه و تکنولوژی‌های به‌روز',
      subtitle: 'معماری مدرن وب و موبایل و یکپارچگی زیرساخت‌های مهرآب',
    },
    {
      id: 'intelligence-reporting',
      title: 'هوش و گزارش‌گیری پیشرفته',
      subtitle: 'تحلیل هوشمند داده‌ها، داشبوردهای مدیریتی و گزارش‌سازی پویا',
      highlighted: true,
    },
    {
      id: 'sales-after-sales',
      title: 'خدمات فروش و خدمات پس از فروش',
      subtitle: 'مسیر گام‌به‌گام از پذیرش و فروش تا پشتیبانی و کارتابل مشترکین',
    },
    {
      id: 'gis-customization',
      title: 'جی‌آی‌اس (GIS) و شخصی‌سازی سامانه',
      subtitle: 'مدیریت مکانی روی نقشه و پیکربندی ساختار و قوانین سازمانی',
    },
    {
      id: 'security-monitoring',
      title: 'امنیت و مانیتورینگ برخط',
      subtitle: 'حفاظت از داده‌ها، کنترل دسترسی، ممیزی و پایش لحظه‌ای سرویس‌ها',
    },
  ] as QuickJumpCardContent[],
};

export const GET_STARTED_SECTIONS_CONTENT = {
  guideAriaLabel: 'راهنمای تفصیلی قابلیت‌های مهرآب',
  overviewTech: {
    title: 'معرفی سامانه و تکنولوژی‌های به‌روز',
    paragraphs: [
      'سامانه مهرآب بر پایه تکنولوژی‌های به‌روز وب و موبایل طراحی شده است تا تمامی فرآیندهای سازمانی، عملیاتی و خدماتی با سرعت بالا، مقیاس‌پذیری و تجربه کاربری استاندارد در دسترس باشند.',
      'معماری ماژولار این بستر امکان اتصال بی‌وقفه میان ماژول‌های هوش، GIS، خدمات فروش، خدمات پس از فروش، گزارش‌گیری، مانیتورینگ و شخصی‌سازی را فراهم می‌کند.',
    ],
    highlights: [
      {
        id: 'intelligence',
        title: 'هوش',
        category: 'تحلیل و تصمیم‌یار',
        shortDesc:
          'تحلیل الگوهای عملیاتی، اولویت‌بندی هوشمند درخواست‌ها و کمک به تصمیم‌گیری دقیق مدیریتی.',
        icon: 'psychology',
        targetSection: 'intelligence-reporting',
      },
      {
        id: 'gis',
        title: 'جی‌آی‌اس (GIS)',
        category: 'سامانه اطلاعات جغرافیایی',
        shortDesc:
          'نمایش مکانی مشترکین، لایه‌های شبکه و اتصال مستقیم داده‌های جغرافیایی به عملیات میدانی.',
        icon: 'map',
        targetSection: 'gis-customization',
      },
      {
        id: 'security',
        title: 'امنیت',
        category: 'حفاظت و کنترل دسترسی',
        shortDesc:
          'مدیریت سطوح دسترسی مبتنی بر نقش، رمزنگاری ارتباطات و ثبت ممیزی کامل رخدادهای سامانه.',
        icon: 'shield_lock',
        targetSection: 'security-monitoring',
      },
    ] as CoreCapabilityItemContent[],
  },
  intelligenceReporting: {
    title: 'هوش و گزارش‌گیری پیشرفته',
    paragraphs: [
      'ماژول هوش سامانه مهرآب با تحلیل داده‌های عملیاتی، شناسایی الگوهای تکرارشونده و اولویت‌بندی هوشمند درخواست‌ها، دقت و سرعت تصمیم‌گیری را در سطوح کارشناسی و مدیریتی ارتقا می‌دهد.',
      'در کنار آن، ابزار گزارش‌گیری داینامیک امکان طراحی گزارش‌های آماری، نموداری و دریافت خروجی‌های اکسل را بدون نیاز به تغییرات فنی در اختیار سازمان قرار می‌دهد.',
    ],
  },
  salesAfterSales: {
    title: 'خدمات فروش و خدمات پس از فروش',
    lead: 'چرخه خدمات از پذیرش و فروش تا پشتیبانی پس از فروش و راهبری سامانه به‌صورت نقش‌محور طراحی شده است:',
    tabListAriaLabel: 'انتخاب بخش سازمانی',
    roles: {
      sales: {
        label: 'خدمات فروش',
        icon: 'point_of_sale',
        steps: [
          {
            num: '۰۱',
            title: 'پذیرش و ثبت درخواست فروش',
            detail: 'ثبت مشخصات متقاضی، بررسی مکانی روی GIS و محاسبه خودکار تعرفه.',
          },
          {
            num: '۰۲',
            title: 'تایید و واگذاری ساختاریافته',
            detail: 'ارسال خودکار پرونده به مراحل بعدی با مستندسازی کامل و بدون تاخیر.',
          },
        ],
      },
      'after-sales': {
        label: 'خدمات پس از فروش',
        icon: 'support_agent',
        steps: [
          {
            num: '۰۱',
            title: 'کارتابل پشتیبانی و پیگیری',
            detail: 'توزیع متوازن و هوشمند تیکت‌ها و درخواست‌های تغییرات میان کارشناسان.',
          },
          {
            num: '۰۲',
            title: 'پاسخ‌گویی شفاف و ثبت تاریخچه',
            detail: 'نگهداری سوابق تعاملات با مهر زمانی دقیق و خروجی گزارش‌گیری.',
          },
        ],
      },
      admin: {
        label: 'شخصی‌سازی و مدیریت',
        icon: 'tune',
        steps: [
          {
            num: '۰۱',
            title: 'تنظیم ساختار و سطوح دسترسی',
            detail: 'مدیریت نقش‌ها، قوانین بومی و شخصی‌سازی فرم‌ها و فرآیندهای سامانه.',
          },
          {
            num: '۰۲',
            title: 'پایش امنیت و مانیتورینگ',
            detail: 'رصد برخط سلامت سرویس‌ها، ممیزی امنیتی و دریافت گزارش‌های تحلیلی.',
          },
        ],
      },
    } as Record<GetStartedRoleId, RoleGuideContent>,
  },
  gisCustomization: {
    title: 'جی‌آی‌اس (GIS) و شخصی‌سازی و مدیریت سامانه',
    lead: 'اتصال مستقیم به لایه‌های جی‌آی‌اس (GIS) همراه با قابلیت‌های شخصی‌سازی و مدیریت سامانه، انطباق کامل با ساختار هر سازمان را بدون تغییر در هسته نرم‌افزار ممکن می‌سازد.',
    portalHighlights: WEB_PORTAL_PREVIEW_CONTENT.highlights,
  },
  securityMonitoring: {
    title: 'امنیت و مانیتورینگ یکپارچه',
    lead: 'امنیت اطلاعات با کنترل دسترسی دقیق و ممیزی رخدادها در کنار مانیتورینگ لحظه‌ای سرویس‌ها، تداوم و سلامت کامل سامانه را تضمین می‌کند.',
    highlights: APP_PREVIEW_CONTENT.highlights.slice(0, 2),
    contactBanner: {
      title: 'نیاز به معرفی تخصصی یا شخصی‌سازی برای سازمان خود دارید؟',
      subtitle: 'مشاهده جزئیات در بخش مانیتورینگ و پشتیبانی یا ثبت درخواست تماس',
    },
  },
};

export const STICKY_VISUAL_PANE_CONTENT = {
  overviewTech: {
    tag: 'تکنولوژی‌های به‌روز',
    counter: '۰۱ / ۰۵',
    logo: SHARED_ASSETS.logoWhite,
    title: 'معماری یکپارچه وب و موبایل',
    description: 'بهره‌گیری از تکنولوژی‌های به‌روز و استاندارد متریال ۳ برای عملکرد پایدار و سریع.',
  },
  intelligenceReporting: {
    tag: 'هوش و گزارش‌گیری',
    counter: '۰۲ / ۰۵',
    tiles: [
      { icon: 'psychology', label: 'هوش' },
      { icon: 'analytics', label: 'تحلیل' },
      { icon: 'table_view', label: 'گزارش' },
    ],
    cardTitle: 'گزارش‌ساز داینامیک با خروجی اکسل',
    cardSubtitle: 'استخراج سریع شاخص‌ها و نمودارهای تصمیم‌یار',
    title: 'تبدیل داده‌های خام به بینش مدیریتی',
    description: 'هم‌افزایی هوش عملیاتی و گزارش‌گیری پویا در تصمیم‌گیری‌های کلان سازمانی.',
  },
  salesAfterSales: {
    tag: 'خدمات فروش و پس از فروش',
    counter: '۰۳ / ۰۵',
    steps: HOME_GOALS_CYCLE_CONTENT.steps,
    title: 'چرخه کامل فروش تا پشتیبانی',
    description: 'یکپارچگی کامل از ثبت درخواست و واگذاری تا کارتابل خدمات پس از فروش.',
  },
  gisCustomization: {
    tag: 'GIS و شخصی‌سازی سامانه',
    counter: '۰۴ / ۰۵',
    image: SHARED_ASSETS.webScreenshot,
    imageAlt: 'پیش‌نمایش پورتال وب و شخصی‌سازی سامانه مهرآب',
    title: 'جی‌آی‌اس و مدیریت ساختاریافته',
    description: 'انطباق داده‌های مکانی GIS همراه با شخصی‌سازی و مدیریت کامل سامانه.',
  },
  securityMonitoring: {
    tag: 'امنیت و مانیتورینگ',
    counter: '۰۵ / ۰۵',
    image: SHARED_ASSETS.appScreenshot,
    imageAlt: 'پیش‌نمایش اپلیکیشن امن و مانیتورینگ مهرآب',
    title: 'پایش لحظه‌ای و امنیت چندلایه',
    description: 'کنترل دسترسی دقیق، رمزنگاری ارتباطات و مانیتورینگ مستمر سرویس‌ها.',
  },
} as const;
