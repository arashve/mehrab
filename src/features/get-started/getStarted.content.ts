import {
  APP_PREVIEW_CONTENT,
  WEB_PORTAL_PREVIEW_CONTENT,
} from '../../shared/content/shell.content';

/**
 * فایل محتوای بخش «درباره ما» سامانه مهرآب
 * سازمان‌دهی‌شده بر محور چهار ماژول اصلی: وب، اندروید، GIS و امنیت
 * همراه با معرفی معماری یکپارچه و پنل ویدیویی همگام با اسکرول.
 */

export type GetStartedSectionId =
  | 'overview-tech'
  | 'web-reporting'
  | 'android-field'
  | 'gis-customization'
  | 'security-monitoring';

export type GetStartedRoleId = 'field' | 'subscribers' | 'admin';

export interface QuickJumpCardContent {
  id: GetStartedSectionId;
  title: string;
  subtitle: string;
  icon: string;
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
  'web-reporting',
  'android-field',
  'gis-customization',
  'security-monitoring',
];

export const GET_STARTED_HERO_CONTENT = {
  ariaLabel: 'درباره سامانه مهرآب',
  title: 'درباره ما',
  bannerImage: '/assets/get-started/about-banner.jpeg',
  subtitle:
    'با اکوسیستم یکپارچه مهرآب آشنا شوید؛ مسیری ساختاریافته در میان ماژول‌های پورتال وب، اپلیکیشن اندروید، سامانه مکانی GIS و زیرساخت امنیت چندلایه.',
  jumpCards: [
    {
      id: 'overview-tech',
      title: 'معماری یکپارچه و فناوری‌های نوین',
      subtitle: 'هسته مشترک وب، موبایل، GIS و امنیت در یک پلتفرم استاندارد',
      icon: 'hub',
    },
    {
      id: 'web-reporting',
      title: 'پورتال تحت وب و گزارش‌گیری پویا',
      subtitle: 'کارتابل مدیریتی، گزارش‌ساز داینامیک، نمودارهای تحلیلی و خروجی اکسل',
      icon: 'language',
      highlighted: true,
    },
    {
      id: 'android-field',
      title: 'اپلیکیشن اندرویدی و عملیات میدانی',
      subtitle: 'وصول مطالبات، ثبت موقعیت میدانی و همگام‌سازی برخط با سرور مرکزی',
      icon: 'android',
    },
    {
      id: 'gis-customization',
      title: 'مدیریت مکانی GIS و شخصی‌سازی',
      subtitle: 'نمایش لایه‌های شبکه آبفا، موقعیت مشترکین و پیکربندی قوانین سازمانی',
      icon: 'map',
    },
    {
      id: 'security-monitoring',
      title: 'امنیت چندلایه و پایش برخط سامانه',
      subtitle: 'کنترل دسترسی مبتنی بر نقش، ثبت ممیزی کامل و مانیتورینگ لحظه‌ای سرویس‌ها',
      icon: 'shield_lock',
    },
  ] as QuickJumpCardContent[],
};

export const GET_STARTED_SECTIONS_CONTENT = {
  guideAriaLabel: 'راهنمای ماژول‌های اصلی سامانه مهرآب',
  overviewTech: {
    title: 'معماری یکپارچه و فناوری‌های نوین',
    paragraphs: [
      'سامانه مهرآب بر پایه فناوری‌های به‌روز وب و موبایل و مطابق با اصول طراحی متریال ۳ ساخته شده است تا تمامی فرآیندهای شرکت‌های آب و فاضلاب با سرعت بالا، مقیاس‌پذیری و تجربه کاربری یکنواخت اجرا شوند.',
      'معماری ماژولار این بستر، چهار رکن اصلی پورتال وب، اپلیکیشن اندروید، سامانه اطلاعات جغرافیایی (GIS) و هسته امنیت را بدون گسست داده‌ای به یکدیگر متصل می‌کند.',
    ],
    highlights: [
      {
        id: 'web-module',
        title: 'ماژول وب',
        category: 'پورتال و گزارش‌گیری',
        shortDesc:
          'کارتابل متمرکز کارشناسان، داشبوردهای مدیریتی و گزارش‌ساز داینامیک با خروجی اکسل.',
        icon: 'language',
        targetSection: 'web-reporting',
      },
      {
        id: 'android-module',
        title: 'ماژول اندروید',
        category: 'عملیات میدانی و وصول',
        shortDesc:
          'اپلیکیشن بومی با رابط متریال ۳ برای پیگیری مطالبات و ثبت گزارش‌های میدانی.',
        icon: 'android',
        targetSection: 'android-field',
      },
      {
        id: 'gis-module',
        title: 'ماژول GIS',
        category: 'مدیریت مکانی و لایه‌ها',
        shortDesc:
          'اتصال مستقیم داده‌های اشتراک و عملیات میدانی به نقشه‌های جغرافیایی شبکه.',
        icon: 'map',
        targetSection: 'gis-customization',
      },
      {
        id: 'security-module',
        title: 'ماژول امنیت',
        category: 'حفاظت و مانیتورینگ',
        shortDesc:
          'احراز هویت امن، مدیریت سطوح دسترسی، رمزنگاری ارتباطات و ثبت ممیزی رخدادها.',
        icon: 'shield_lock',
        targetSection: 'security-monitoring',
      },
    ] as CoreCapabilityItemContent[],
  },
  webReporting: {
    title: 'پورتال تحت وب و گزارش‌گیری پویا',
    paragraphs: [
      'پورتال تحت وب مهرآب مرکز فرماندهی عملیات و پاسخ‌گویی است؛ جایی که میز خدمت، کارتابل درخواست‌ها، گردش کار تاییدها و پایش عملکرد مناطق در یک محیط سریع و یکپارچه در دسترس قرار می‌گیرد.',
      'بخش گزارش‌گیری داینامیک و تحلیل هوشمند به مدیران اجازه می‌دهد بدون نیاز به تغییر کد، گزارش‌های آماری، نمودارهای مقایسه‌ای و خروجی‌های مستقیم اکسل را متناسب با شاخص‌های هر استان بسازند.',
    ],
    highlights: WEB_PORTAL_PREVIEW_CONTENT.highlights.slice(0, 2),
    previewButtonLabel: 'مشاهده پیش‌نمایش پورتال وب',
  },
  androidField: {
    title: 'اپلیکیشن اندرویدی و عملیات میدانی',
    lead: 'اپلیکیشن بومی اندروید مهرآب جریان کار را از توزیع ماموریت در کارتابل تا ثبت مستندات در محل و بازتاب آنی در سامانه وب پوشش می‌دهد:',
    tabListAriaLabel: 'انتخاب سناریوی اپلیکیشن و عملیات',
    previewButtonLabel: 'مشاهده پیش‌نمایش اپلیکیشن اندروید',
    roles: {
      field: {
        label: 'عملیات میدانی',
        icon: 'directions_walk',
        steps: [
          {
            num: '۰۱',
            title: 'دریافت کارتابل ماموریت روی نقشه',
            detail: 'مشاهده فهرست اشتراک‌ها و مسیر بهینه مراجعه روی لایه مکانی همراه با سوابق کامل.',
          },
          {
            num: '۰۲',
            title: 'ثبت گزارش، تصویر و موقعیت دقیق',
            detail: 'تکمیل فرم‌های هوشمند در محل و ارسال خودکار به کارتابل وب حتی در شرایط اینترنت ناپایدار.',
          },
        ],
      },
      subscribers: {
        label: 'خدمات مشترکین',
        icon: 'support_agent',
        steps: [
          {
            num: '۰۱',
            title: 'پرونده واحد فروش و پس از فروش',
            detail: 'دسترسی یکجا به درخواست‌های انشعاب، تغییر تعرفه، پیگیری وصول و تاریخچه تعاملات.',
          },
          {
            num: '۰۲',
            title: 'اطلاع‌رسانی ساختاریافته و شفاف',
            detail: 'پاسخ‌گویی زمان‌بندی‌شده به پرونده‌ها همراه با ثبت دقیق مهر زمانی هر اقدام.',
          },
        ],
      },
      admin: {
        label: 'تنظیمات و راهبری',
        icon: 'tune',
        steps: [
          {
            num: '۰۱',
            title: 'مدیریت نسخه‌ها و دستگاه‌های مجاز',
            detail: 'کنترل دسترسی کاربران میدانی، اعمال سیاست‌های امنیتی موبایل و به‌روزرسانی پیکربندی‌ها.',
          },
          {
            num: '۰۲',
            title: 'رصد لحظه‌ای عملکرد تیم‌ها',
            detail: 'مشاهده وضعیت همگام‌سازی، حجم پرونده‌های تکمیل‌شده و تحلیل بهره‌وری روزانه.',
          },
        ],
      },
    } as Record<GetStartedRoleId, RoleGuideContent>,
  },
  gisCustomization: {
    title: 'سامانه مکانی GIS و شخصی‌سازی',
    lead: 'اتصال مستقیم لایه‌های اطلاعات جغرافیایی (GIS) به پرونده‌های مشترکین در کنار موتور شخصی‌سازی سامانه، انطباق کامل با ساختار اداری هر شرکت آبفا را ممکن می‌سازد.',
    portalHighlights: WEB_PORTAL_PREVIEW_CONTENT.highlights.slice(2, 4),
  },
  securityMonitoring: {
    title: 'امنیت چندلایه و پایش برخط سامانه',
    lead: 'امنیت داده‌های سازمانی از لایه ارتباطی اپلیکیشن تا پایگاه داده مرکزی با کنترل دسترسی دقیق، ثبت ممیزی غیرقابل تغییر و مانیتورینگ مستمر سرویس‌ها تضمین می‌شود.',
    highlights: APP_PREVIEW_CONTENT.highlights.slice(2, 4),
    contactBanner: {
      title: 'آماده مشاهده دموی اختصاصی برای سازمان خود هستید؟',
      subtitle: 'درخواست جلسه معرفی تخصصی ماژول‌های وب، اندروید، GIS و امنیت مهرآب',
    },
  },
};
