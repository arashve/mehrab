import gisBannerImg from '../../assets/images/mehrab_gis_minimal_map_1796453557301.jpeg';
import securityBannerImg from '../../assets/images/mehrab_security_monitoring_1796490743233.png';
import analyticsImg from '../../assets/images/mehrab_analytics_179649074323.png';
import UpgradeImg from '../../assets/images/mehrab_upgrade_1796490743233.png';
import aiBannerImg from '../../assets/images/mehrab_ai_decision_support_1796490743233.png';

/**
 * فایل محتوای صفحه خانه (Home)
 * برای تغییر متون، تیترها، آمار و تصاویر صفحه اصلی، تنها کافی است مقادیر این فایل را ویرایش کنید.
 */

export type HomeActionTarget = 'app' | 'web' | 'contact' | 'get-started' | 'gallery';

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
 * ۱. بخش معرفی بالای صفحه (Hero) و انیمیشن پیوسته متریال ۳
 */
export const HOME_HERO_CONTENT = {
  sectionAriaLabel: 'معرفی سامانه مهرآب',
  stageAriaLabel: 'نمایشگر انیمیشن چرخه ورودی و خروجی متریال ۳ در طیف آبی مهرآب',
  title: 'سامانه مهرآب',
  subtitle:
    'پلتفرم یکپارچه مدیریت خدمات مشترکین، طراحی‌شده توسط شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب.',
  primaryCta: 'شروع کار',
  pauseLabel: 'توقف انیمیشن',
  playLabel: 'پخش انیمیشن',
  pauseTitle: 'توقف حرکت',
  playTitle: 'پخش حرکت',
} as const;

/**
 * ۲. بخش بسترها و محصولات یکپارچه مهرآب
 */
export const HOME_PRODUCTS_CONTENT = {
  sectionId: 'products',
  ariaLabel: 'بسترها و محصولات مهرآب',
  heading: 'بسترهای یکپارچه ',
  lead: 'پیوند مستقیم میان عملیات میدانی وصول مطالبات، میز خدمت مشترکین و کارتابل نظارتی مدیران در یک اکوسیستم منسجم و مقیاس‌پذیر.',
  featured: {
    meta: 'همراه شرکت‌های آب و فاضلاب کشور',
    title: 'اعتماد ۸ استان، یک بستر یکپارچه',
    description:
      '۸ استان کشور از خدمات مهرآب برای مدیریت امور مشترکین، وصول مطالبات و هماهنگی عملیات میدانی استفاده می‌کنند؛ از میز خدمت تا کارتابل مدیران.',
    image: '/assets/aistudio/12.png',
    imageAlt: 'پوشش خدمات مهرآب در ۸ استان کشور',
    action: 'gallery' as HomeActionTarget,
  },
  showcase: {
    provinceLabel: 'استان همراه مهرآب',
    provinceTags: ['خدمات مشترکین', 'وصول مطالبات', 'عملیات میدانی'],
    provinceHighlightSubtitle: 'پیگیری و تسویه برخط',
    technologyTitle: 'هوشمند، امن و آماده توسعه',
    technologyDescription: 'چهار قابلیت در کنار هم؛ برای مدیریت دقیق‌تر داده‌ها، تصمیم‌ها و عملیات.',
    technologyAction: 'آشنایی با قابلیت‌ها',
    technologies: [
      { id: 'security', title: 'امنیت', description: 'کنترل دسترسی و حفاظت از داده‌ها' },
      { id: 'ai', title: 'هوش مصنوعی', description: 'تحلیل داده و تصمیم‌گیری هوشمند' },
      { id: 'gis', title: 'GIS', description: 'اطلاعات مکانی و مدیریت روی نقشه' },
      { id: 'modern-tech', title: 'فناوری‌های مدرن', description: 'معماری مقیاس‌پذیر و توسعه‌پذیر' },
    ],
    servicesTitle: 'از فروش تا خدمات پس از فروش',
    servicesDescription: 'ثبت و پیگیری درخواست‌های فروش و واگذاری، رسیدگی به امور مشترکین و پشتیبانی در یک مسیر یکپارچه؛ با سابقه روشن هر درخواست.',
    servicesAction: 'گفت‌وگو با مهرآب',
  },
  cards: [
    {
      id: 'web-portal',
      meta: 'پورتال تحت وب · میز خدمت و پرونده مشترکین',
      metaTone: 'primary',
      title: 'سامانه مدیریت خدمات مشترکین',
      description:
        'پذیرش هوشمند درخواست‌ها، مدیریت کارتابل پشتیبانی، آرشیو اسناد مالی و فنی و صدور گزارش‌های دقیق در یک پنل یکپارچه.',
      image: '/assets/aistudio/mehrab-sculptures.png',
      imageAlt: 'نمای سامانه تحت وب مدیریت خدمات مشترکین مهرآب',
      action: 'web',
    },
    {
      id: 'provincial-adoption',
      meta: 'پوشش استانی · تجربه اجرایی تاییدشده',
      metaTone: 'secondary',
      title: 'بهره‌برداری فعال در ۸ استان آبفای کشور',
      description:
        'پلتفرم یکپارچه مهرآب هم‌اکنون در ۸ شرکت آب و فاضلاب استانی به‌صورت عملیاتی استفاده می‌شود و خدمات مشترکین و وصول مطالبات را در مقیاس استانی پشتیبانی می‌کند.',
      image: '/assets/aistudio/12.png',
      imageAlt: 'پوشش استانی و بهره‌برداری ۸ استان آبفا از سامانه مهرآب',
      action: 'gallery',
    },
  ] as HomeProductCardContent[],
};

/**
 * ۳. بخش امکانات (GIS، امنیت، گزارش‌گیری، هوش مصنوعی و فناوری‌های مدرن)
 */
export const HOME_CAPABILITIES_CONTENT = {
  sectionId: 'capabilities',
  ariaLabel: 'قابلیت‌های کلیدی سامانه مهرآب',
  heading: 'امکانات و طراحی تجربه کاربری',
  lead: 'ترکیبی از مدیریت مکانی، امنیت سازمانی، گزارش‌گیری پویا و هوش مصنوعی بر پایه فناوری‌های مدرن برای عملیات دقیق در سطح استان‌ها.',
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
      id: 'security',
      meta: 'امنیت و حفاظت از داده',
      metaTone: 'primary',
      title: 'امنیت یکپارچه و کنترل دسترسی',
      description:
        'پایش مداوم سلامت سرویس‌ها، کنترل دسترسی نقش‌محور و ثبت دقیق ممیزی رخدادها برای حفاظت از داده‌های سازمانی.',
      image: securityBannerImg,
      imageAlt: 'امنیت یکپارچه، سپر حفاظتی و کنترل دسترسی سامانه مهرآب',
      action: 'get-started',
    },
  ] as HomeCapabilityVisualCardContent[],
  widgetCards: [
    {
      id: 'dynamic-reporting',
      title: 'گزارش‌گیری پویا و تحلیل آماری',
      description:
        'ساخت گزارش‌های مدیریتی و مالی بدون وابستگی فنی، همراه با داشبوردهای تحلیلی و خروجی استاندارد اکسل.',
      image: analyticsImg,
      imageAlt: 'گزارش‌گیری پویا و تحلیل آماری در سامانه مهرآب',
      action: 'web',
    },
    {
      id: 'ai',
      title: 'هوش مصنوعی مهرآب · تصمیم‌یار',
      image: aiBannerImg,
      imageAlt: 'هوش مصنوعی مهرآب و تصمیم‌یار هوشمند',
      description:
        'تحلیل الگوهای کارتابل و سوابق اشتراک، اولویت‌بندی هوشمند پرونده‌ها و پیشنهاد مسیر بهینه رسیدگی.',
      action: 'app',
    },
    {
      id: 'modern-tech',
      title: 'فناوری‌های مدرن و معماری مقیاس‌پذیر',
      description:
        'طراحی‌شده با استانداردهای روز مهندسی نرم‌افزار برای پردازش سریع، پایداری بالا و توسعه پیوسته ماژول‌ها.',
      image: UpgradeImg,
      imageAlt: 'فناوری‌های مدرن و معماری مقیاس‌پذیر سامانه مهرآب',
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
