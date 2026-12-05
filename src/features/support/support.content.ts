import { HOME_GOALS_CYCLE_CONTENT } from '../home/home.content';

/**
 * فایل محتوای صفحه «پشتیبانی و ارتباط»
 * تمامی متون هیرو، آمارها، وضعیت سرویس‌های مانیتورینگ، لاگ‌های نمونه و فیلدهای فرم پشتیبانی در اینجا تعریف شده‌اند.
 */

export type LogCategory = 'همه' | 'مانیتورینگ' | 'پس از فروش' | 'امنیت';

export interface MonitoringServiceContent {
  id: string;
  name: string;
  subtitle: string;
  uptime: string;
  responseMs: string;
  activeNodes: string;
  throughput: string;
  points: number[];
}

export interface SampleLogEntryContent {
  id: string;
  time: string;
  province: string;
  endpoint: string;
  category: Exclude<LogCategory, 'همه'>;
  status: 'موفق' | 'هشدار';
  message: string;
}

export interface SupportHighlightGoal {
  id: string;
  title: string;
  shortDesc: string;
  kpiValue: string;
  kpiLabel: string;
  icon: string;
}

export const SUPPORT_HERO_CONTENT = {
  ariaLabel: 'پشتیبانی و پایش سرویس‌های مهرآب',
  eyebrow: 'مرکز ارتباط و پایش استانی',
  title: 'پشتیبانی و ارتباط',
  subtitle:
    'بررسی وضعیت سرویس‌های استانی، رصد گزارش‌های نمونه و ثبت مستقیم درخواست پشتیبانی یا دموی اختصاصی برای سازمان شما.',
  primaryCta: 'ثبت درخواست تماس',
  secondaryCta: 'راهنمای شروع کار',
  badgeLabel: 'پاسخ‌گویی مستند و شفاف',
  companyFooterLabel: 'شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب',
  kpiGoals: [
    ...HOME_GOALS_CYCLE_CONTENT.goals.map(({ id, title, shortDesc, kpiValue, kpiLabel, icon }) => ({
      id,
      title,
      shortDesc,
      kpiValue,
      kpiLabel,
      icon,
    })),
    {
      id: 'sales-after-sales',
      title: 'خدمات فروش و خدمات پس از فروش',
      shortDesc: 'چرخه منسجم از ثبت تقاضا و فروش تا پشتیبانی و پیگیری پس از فروش',
      kpiValue: '۴۲ms',
      kpiLabel: 'میانگین پاسخ سرویس‌ها',
      icon: 'support_agent',
    },
    {
      id: 'gis-customization',
      title: 'جی‌آی‌اس، شخصی‌سازی و تکنولوژی‌های به‌روز',
      shortDesc: 'انطباق با لایه‌های مکانی، پیکربندی پویا و معماری مدرن',
      kpiValue: '۳۱ استان',
      kpiLabel: 'شخصی‌سازی و انطباق سازمانی',
      icon: 'tune',
    },
  ] as SupportHighlightGoal[],
};

export const SUPPORT_MONITORING_CONTENT = {
  ariaLabel: 'وضعیت سرویس‌ها و درگاه‌های استانی',
  heading: 'سرویس‌های کلیدی و پایداری شبکه',
  lead: 'پایش مداوم سرویس وصول، کارتابل ادمین و اتصال درگاه‌های استانی برای حفظ تداوم خدمت‌رسانی.',
  services: [
    {
      id: 'collection',
      name: 'سرویس مانیتورینگ و عملیات',
      subtitle: 'پایش لحظه‌ای سرویس‌ها و همگام‌سازی داده‌ها',
      uptime: '۹۹٫۹۶٪',
      responseMs: '۴۲ میلی‌ثانیه',
      activeNodes: '۱۴ گره فعال',
      throughput: '۱,۸۴۰ درخواست/دقیقه',
      points: [26, 38, 30, 52, 46, 64, 58, 72, 66, 82],
    },
    {
      id: 'cartable',
      name: 'خدمات فروش و پس از فروش',
      subtitle: 'کارتابل متمرکز پذیرش، ارجاع و پشتیبانی',
      uptime: '۹۹٫۹۲٪',
      responseMs: '۵۸ میلی‌ثانیه',
      activeNodes: '۸ سرویس‌دهنده',
      throughput: '۹۶۰ ارجاع/ساعت',
      points: [18, 34, 44, 36, 56, 48, 68, 62, 76, 70],
    },
    {
      id: 'provincial',
      name: 'زیرساخت GIS و امنیت',
      subtitle: 'اتصال امن لایه‌های مکانی و سامانه‌های سازمانی',
      uptime: '۹۹٫۸۹٪',
      responseMs: '۷۴ میلی‌ثانیه',
      activeNodes: '۳۱ اتصال استانی',
      throughput: '۳۱ شبکه متصل',
      points: [38, 32, 48, 42, 54, 62, 52, 70, 74, 64],
    },
  ] as MonitoringServiceContent[],
};

export const SUPPORT_LOGS_CONTENT = {
  ariaLabel: 'نمونه گزارش رخدادهای سامانه',
  heading: 'گزارش و ممیزی رخدادها',
  lead: 'ثبت تمامی ارجاعات و همگام‌سازی‌های استانی با مهر زمانی دقیق و قابلیت فیلتر بر اساس بخش.',
  tabListAriaLabel: 'فیلتر نوع رخداد',
  categories: ['همه', 'مانیتورینگ', 'پس از فروش', 'امنیت'] as LogCategory[],
  logs: [
    {
      id: 'LOG-8491',
      time: '۰۹:۳۱:۱۴',
      province: 'اصفهان',
      endpoint: 'POST /api/v1/gis/sync',
      category: 'مانیتورینگ',
      status: 'موفق',
      message: 'همگام‌سازی موفق داده‌های مکانی GIS و ثبت گزارش عملیاتی در سرور مرکزی',
    },
    {
      id: 'LOG-8490',
      time: '۰۹:۲۹:۴۸',
      province: 'تهران',
      endpoint: 'PATCH /api/v1/after-sales/assign',
      category: 'پس از فروش',
      status: 'موفق',
      message: 'ارجاع هوشمند درخواست خدمات پس از فروش به کارتابل کارشناس مرتبط',
    },
    {
      id: 'LOG-8489',
      time: '۰۹:۲۷:۰۵',
      province: 'فارس',
      endpoint: 'GET /api/v1/monitoring/health',
      category: 'مانیتورینگ',
      status: 'هشدار',
      message: 'تشخیص افزایش تاخیر در یکی از سرویس‌ها — فعال‌سازی مسیر پشتیبان',
    },
    {
      id: 'LOG-8488',
      time: '۰۹:۲۴:۱۹',
      province: 'خراسان رضوی',
      endpoint: 'PUT /api/v1/security/audit',
      category: 'امنیت',
      status: 'موفق',
      message: 'به‌روزرسانی تنظیمات شخصی‌سازی سامانه و ثبت ممیزی امنیتی دسترسی‌ها',
    },
  ] as SampleLogEntryContent[],
};

export const SUPPORT_FORM_CONTENT = {
  sectionId: 'support-form-section',
  ariaLabel: 'فرم ارتباط با پشتیبانی',
  heading: 'ارسال مستقیم درخواست پشتیبانی یا دمو',
  lead: 'مشخصات تماس خود را ثبت کنید تا تیم فنی شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب در کوتاه‌ترین زمان با شما ارتباط بگیرد.',
  namePlaceholder: 'نام و نام خانوادگی / نام سازمان',
  phonePlaceholder: '09123456789',
  provincePlaceholder: 'استان یا واحد سازمانی (اختیاری)',
  notePlaceholder: 'شرح کوتاه درخواست یا موضوع پشتیبانی',
  nameRequiredError: 'لطفاً نام خود یا سازمان را وارد کنید.',
  phoneInvalidError: 'لطفاً یک شماره تماس معتبر (مثلاً 09123456789) وارد کنید.',
  successMessage:
    'درخواست پشتیبانی شما ثبت شد؛ کارشناسان مهرآب به‌زودی با شما تماس می‌گیرند.',
  submitLabel: 'ثبت درخواست پشتیبانی',
  sideGoals: SUPPORT_HERO_CONTENT.kpiGoals.slice(2, 4),
} as const;
