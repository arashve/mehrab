export type NavTabId = 'home' | 'get-started' | 'gallery';

export interface RailItem {
  id: NavTabId;
  label: string;
  icon: string;
}

export interface PreviewHighlight {
  title: string;
  desc: string;
}

/**
 * مسیر تصاویر و اسکرین‌شات‌های مشترک سامانه
 */
export const SHARED_ASSETS = {
  logoWhite: '/assets/aistudio/mehrab-logo-white.png',
  appScreenshot: '/assets/aistudio/Frame_26085510_1__1_bf5722cd.png',
  webScreenshot: '/assets/aistudio/Untitled_1d127951.jpeg',
} as const;

/**
 * آیتم‌های نوار ناوبری کناری (دسکتاپ) و پایین (موبایل)
 */
export const RAIL_ITEMS: RailItem[] = [
  { id: 'home', label: 'خانه', icon: 'home' },
  { id: 'get-started', label: 'درباره ما', icon: 'info' },
  { id: 'gallery', label: 'گالری', icon: 'photo_library' },
];

export const BRAND_SHELL_COPY = {
  companyShort: 'سامانه مهرآب',
  companyFull: 'شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب',
  railAriaLabel: 'ناوبری سامانه مهرآب',
  mobileNavAriaLabel: 'ناوبری موبایل',
  homeAriaLabel: 'صفحه اصلی سامانه مهرآب',
  searchButtonLabel: 'جستجو در سامانه مهرآب',
  searchTitle: 'جستجو',
  closeSearchLabel: 'بستن جستجو',
  closeSearchTitle: 'بستن',
  themeToLight: 'تغییر به حالت روشن',
  themeToDark: 'تغییر به حالت تاریک',
  themeTitleLight: 'حالت روشن',
  themeTitleDark: 'حالت تاریک',
  snackbarClose: 'بستن',
} as const;

/**
 * محتوای فوتر بازشونده سامانه
 */
export const FOOTER_CONTENT = {
  ariaLabel: 'درباره مهرآب',
  companyName: 'شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب',
  collapsedHint: 'برای مشاهده اصول و معرفی سامانه اسکرول کنید یا دکمه باز کردن را بزنید',
  expandLabel: 'باز کردن فوتر',
  collapseLabel: 'جمع کردن فوتر',
  copyright: '© ۱۴۰۵ شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب — تمامی حقوق محفوظ است.',
  supportButtonLabel: 'ارتباط با پشتیبانی',
  cards: [
    {
      icon: 'psychology',
      title: 'هوش، گزارش‌گیری و GIS',
      description: 'تحلیل هوشمند داده‌ها، نقشه مکانی و گزارش‌سازی پویا در یک بستر.',
    },
    {
      icon: 'support_agent',
      title: 'خدمات فروش و پس از فروش',
      description: 'مدیریت یکپارچه پذیرش، پشتیبانی و کارتابل اختصاصی مشترکین.',
    },
    {
      icon: 'shield_lock',
      title: 'امنیت، مانیتورینگ و شخصی‌سازی',
      description: 'پایش برخط، حفاظت داده و مدیریت سامانه با تکنولوژی‌های به‌روز.',
    },
  ],
} as const;

/**
 * محتوای نمای جستجو
 */
export type SearchActionId = 'app' | 'web' | 'gallery' | 'get-started' | 'contact';

export interface SearchResultItem {
  id: SearchActionId;
  title: string;
  subtitle: string;
  icon: string;
}

export const SEARCH_DIALOG_CONTENT = {
  title: 'جستجو در سامانه مهرآب',
  placeholder: 'جستجو در سامانه مهرآب...',
  recentSearchesLabel: 'جستجوهای اخیر',
  clearRecentLabel: 'پاک کردن همه',
  clearInputLabel: 'پاک کردن متن جستجو',
  emptyText: 'موردی با این عبارت یافت نشد.',
  closeLabel: 'بستن',
  items: [
    {
      id: 'app',
      title: 'اپلیکیشن وصول مطالبات',
      subtitle: 'نسخه ۱.۰.۰ اندروید با طراحی متریال ۳',
      icon: 'android',
    },
    {
      id: 'web',
      title: 'سامانه تحت وب مهرآب',
      subtitle: 'میز خدمت، کارتابل و گزارش‌گیری داینامیک',
      icon: 'language',
    },
    {
      id: 'gallery',
      title: 'گالری پست‌ها و رویدادهای مهرآب',
      subtitle: 'تازه‌ترین پست‌های اندروید، وب و پروژه‌های آبفا',
      icon: 'photo_library',
    },
    {
      id: 'contact',
      title: 'ارتباط و درخواست دمو',
      subtitle: 'ثبت درخواست معرفی و استقرار استانی',
      icon: 'call',
    },
  ] as SearchResultItem[],
};

/**
 * محتوای مودال تماس و ثبت درخواست
 */
export const CONTACT_DIALOG_CONTENT = {
  title: 'ارتباط با پشتیبانی مهرآب',
  lead: 'شماره تماس و نام سازمان خود را ثبت کنید تا کارشناسان شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب با شما تماس بگیرند.',
  namePlaceholder: 'نام و نام خانوادگی / نام سازمان',
  phonePlaceholder: '09123456789',
  notePlaceholder: 'شرح کوتاه درخواست (اختیاری)',
  nameRequiredError: 'لطفاً نام خود یا نام سازمان را وارد کنید.',
  phoneInvalidError: 'لطفاً یک شماره تماس معتبر (مثلاً 09123456789) وارد کنید.',
  successMessage: 'درخواست ارتباط شما ثبت شد؛ تیم پشتیبانی مهرآب با شما تماس می‌گیرد.',
  cancelLabel: 'انصراف',
  submitLabel: 'ارسال درخواست',
} as const;

/**
 * محتوای مودال پیش‌نمایش اپلیکیشن اندروید
 */
export const APP_PREVIEW_CONTENT = {
  title: 'اپلیکیشن اندرویدی وصول مطالبات',
  subtitle: 'نسخه ۱.۰.۰ · طراحی بومی Material Design 3',
  imageAlt: 'نمایی کامل از اپلیکیشن اندرویدی وصول مطالبات مهرآب',
  fallbackTitle: 'پیش‌نمایش اپلیکیشن وصول مطالبات',
  closeLabel: 'بستن',
  ctaLabel: 'درخواست نسخه سازمانی',
  highlights: [
    {
      title: 'تکنولوژی‌های به‌روز و تجربه کاربری یکپارچه',
      desc: 'ساخته‌شده با استانداردهای مدرن موبایل، حالت تاریک و روشن و هماهنگی کامل با سامانه تحت وب.',
    },
    {
      title: 'اتصال به جی‌آی‌اس (GIS) و ثبت مکانی',
      desc: 'مشاهده موقعیت جغرافیایی، ثبت مختصات عملیات میدانی و همگام‌سازی با نقشه شبکه.',
    },
    {
      title: 'پشتیبانی از خدمات فروش و پس از فروش',
      desc: 'دسترسی سریع به سوابق مشترک، ثبت درخواست‌ها و ارسال مطمئن اطلاعات به سرور مرکزی.',
    },
    {
      title: 'امنیت ارتباط و ثبت لحظه‌ای رخدادها',
      desc: 'انتقال امن داده‌ها و انعکاس آنی وضعیت عملیات در بخش مانیتورینگ و گزارش‌گیری.',
    },
  ] as PreviewHighlight[],
};

/**
 * محتوای مودال پیش‌نمایش سامانه تحت وب
 */
export const WEB_PORTAL_PREVIEW_CONTENT = {
  title: 'سامانه تحت وب مدیریت خدمات مشترکین مهرآب',
  subtitle: 'میز خدمت، گزارش‌گیری داینامیک، کارتابل و پایش لحظه‌ای',
  imageAlt: 'نمای کامل سامانه تحت وب مدیریت خدمات مشترکین مهرآب',
  fallbackTitle: 'پورتال تحت وب سامانه مهرآب',
  closeLabel: 'بستن',
  ctaLabel: 'درخواست دموی سامانه وب',
  highlights: [
    {
      title: 'گزارش‌گیری پویا و تحلیل هوشمند',
      desc: 'ساخت گزارش‌های آماری و نموداری، تحلیل داده با کمک هوش سامانه و خروجی مستقیم اکسل.',
    },
    {
      title: 'خدمات فروش و خدمات پس از فروش',
      desc: 'مدیریت کامل چرخه پذیرش، واگذاری، کارتابل پشتیبانی و پیگیری درخواست‌ها در یک پنل.',
    },
    {
      title: 'مانیتورینگ و امنیت متمرکز',
      desc: 'پایش برخط سرویس‌ها، مدیریت نقش‌های امنیتی و بررسی دقیق ممیزی رخدادها.',
    },
    {
      title: 'شخصی‌سازی و مدیریت سامانه با GIS',
      desc: 'پیکربندی پویا پارامترهای سازمانی همراه با بهره‌گیری از لایه‌های اطلاعاتی GIS.',
    },
  ] as PreviewHighlight[],
};
