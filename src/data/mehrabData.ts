export type MaterialSeedId = 'blue' | 'teal' | 'indigo' | 'slate';

export interface MaterialSeedOption {
  id: MaterialSeedId;
  label: string;
  swatchLight: string;
  swatchDark: string;
  ringColor: string;
}

export interface NavDestination {
  id: string;
  label: string;
  icon: string;
}

export interface MonitoringService {
  id: string;
  name: string;
  subtitle: string;
  uptime: string;
  responseMs: string;
  activeNodes: string;
  throughput: string;
  points: number[];
}

export interface CartableStep {
  step: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface MacroGoal {
  id: string;
  title: string;
  shortDesc: string;
  detail: string;
  kpiValue: string;
  kpiLabel: string;
  metric: string;
  highlights: string[];
  icon: string;
}

export interface SampleLogEntry {
  id: string;
  time: string;
  province: string;
  endpoint: string;
  category: 'وصول' | 'کارتابل' | 'سیستمی';
  status: 'موفق' | 'هشدار';
  message: string;
}

export const MEHRAB_LOGO_PATH =
  '/assets/aistudio/Screenshot_from_2026-11-29_10-51-41-removebg-preview_1_16d9b4ee.png';

export const APP_SCREENSHOT_PATH =
  '/assets/aistudio/Frame_26085510_1__1_bf5722cd.png';

export const WEB_SCREENSHOT_PATH =
  '/assets/aistudio/Untitled_1d127951.jpeg';

export const MATERIAL_SEEDS: MaterialSeedOption[] = [
  {
    id: 'blue',
    label: 'آبی مهرآب',
    swatchLight: '#395F96',
    swatchDark: '#AAC7FF',
    ringColor: '#395F96',
  },
  {
    id: 'teal',
    label: 'سبز مریم‌گلی',
    swatchLight: '#1E6B64',
    swatchDark: '#89D6CB',
    ringColor: '#1E6B64',
  },
  {
    id: 'indigo',
    label: 'نیلی عمیق',
    swatchLight: '#4B509E',
    swatchDark: '#BCC0FF',
    ringColor: '#4B509E',
  },
  {
    id: 'slate',
    label: 'سنگ گرم',
    swatchLight: '#5B5E4C',
    swatchDark: '#C5C9B3',
    ringColor: '#5B5E4C',
  },
];

export const NAV_DESTINATIONS: NavDestination[] = [
  { id: 'hero', label: 'معرفی', icon: 'home' },
  { id: 'why-mehrab', label: 'قابلیت‌ها', icon: 'layers' },
  { id: 'goals', label: 'اهداف', icon: 'explore' },
  { id: 'contact', label: 'ارتباط', icon: 'support_agent' },
];

export const MONITORING_SERVICES: MonitoringService[] = [
  {
    id: 'collection',
    name: 'سرویس وصول',
    subtitle: 'همگام‌سازی برخط اپلیکیشن‌های میدانی',
    uptime: '۹۹٫۹۶٪',
    responseMs: '۴۲ میلی‌ثانیه',
    activeNodes: '۱۴ گره فعال',
    throughput: '۱,۸۴۰ درخواست/دقیقه',
    points: [26, 38, 30, 52, 46, 64, 58, 72, 66, 82],
  },
  {
    id: 'cartable',
    name: 'کارتابل ادمین',
    subtitle: 'توزیع درخواست‌ها و پیگیری پشتیبانی',
    uptime: '۹۹٫۹۲٪',
    responseMs: '۵۸ میلی‌ثانیه',
    activeNodes: '۸ سرویس‌دهنده',
    throughput: '۹۶۰ ارجاع/ساعت',
    points: [18, 34, 44, 36, 56, 48, 68, 62, 76, 70],
  },
  {
    id: 'provincial',
    name: 'درگاه استانی',
    subtitle: 'اتصال به سامانه‌های مشترکین استان‌ها',
    uptime: '۹۹٫۸۹٪',
    responseMs: '۷۴ میلی‌ثانیه',
    activeNodes: '۳۱ اتصال استانی',
    throughput: '۳۱ شبکه استانی متصل',
    points: [38, 32, 48, 42, 54, 62, 52, 70, 74, 64],
  },
];

export const CARTABLE_GUIDE_STEPS: CartableStep[] = [
  {
    step: '۰۱',
    title: 'ثبت و دسته‌بندی مبتنی بر وضعیت',
    summary:
      'تمامی تیکت‌ها و درخواست‌های مشترکین و کارشناسان استانی به‌صورت خودکار بر اساس اولویت، نوع سرویس و وضعیت صف‌بندی می‌شوند.',
    outcome: 'حذف گلوگاه‌های دستی در ورود درخواست',
  },
  {
    step: '۰۲',
    title: 'ارجاع بهینه و توزیع متوازن بار کاری',
    summary:
      'سامانه ظرفیت هر کارشناس و کارتابل اختصاصی ادمین را بررسی کرده و درخواست‌ها را بدون انباشت در یک صف، میان تیم پشتیبانی توزیع می‌کند.',
    outcome: 'کاهش چشمگیر زمان انتظار پاسخگویی',
  },
  {
    step: '۰۳',
    title: 'پیگیری شفاف و تاریخچه کامل تعاملات',
    summary:
      'هر تغییر وضعیت، یادداشت فنی و ارجاع داخلی با مهر زمانی دقیق ثبت شده و برای مدیران و نهادهای تحت پوشش قابل ردیابی است.',
    outcome: 'پاسخگویی مستند و قابل ممیزی',
  },
  {
    step: '۰۴',
    title: 'ارزیابی عملکرد و گزارش‌گیری مدیریتی',
    summary:
      'خروجی‌های تحلیلی از میانگین زمان حل مسئله، نرخ رضایت و عملکرد واحدهای استانی به‌صورت یکپارچه در اختیار مدیران قرار می‌گیرد.',
    outcome: 'تصمیم‌گیری مبتنی بر داده واقعی',
  },
];

export const MACRO_GOALS: MacroGoal[] = [
  {
    id: 'productivity',
    title: 'افزایش بهره‌وری و کارایی سازمانی',
    shortDesc: 'توزیع متوازن وظایف و حذف دوباره‌کاری در چرخه پشتیبانی',
    detail:
      'با یکپارچه‌سازی کارتابل ادمین، مدیریت کاربران و عملیات میدانی وصول، زمان انجام فرآیندهای روزانه به حداقل رسیده و تمرکز تیم‌ها بر حل مسائل کلیدی و ارتقای کیفیت خدمات مشترکین افزایش می‌یابد.',
    kpiValue: '۴۵٪',
    kpiLabel: 'کاهش زمان چرخه پیگیری',
    metric: 'کاهش تا ۴۵٪ در زمان چرخه پیگیری درخواست‌ها',
    highlights: [
      'توزیع هوشمند و متوازن صف درخواست‌ها میان کارشناسان',
      'حذف پیگیری‌های تلفنی و مکاتبات تکراری میان واحدهای استانی',
      'پایش لحظه‌ای شاخص عملکرد برای هر واحد پشتیبانی',
    ],
    icon: 'trending_up',
  },
  {
    id: 'transparency',
    title: 'ایجاد شفافیت کامل عملیاتی',
    shortDesc: 'ردیابی دقیق تمامی رخدادها، ارجاعات و وضعیت سرویس‌ها در لحظه',
    detail:
      'ثبت کامل لاگ رخدادها، تاریخچه ارجاعات و نمایش برخط وضعیت هر استان و کارشناس، دید ۳۶۰ درجه و کاملاً مستند برای مدیران ارشد و واحدهای نظارتی فراهم می‌آورد.',
    kpiValue: '۱۰۰٪',
    kpiLabel: 'ثبت و ردیابی رخدادها',
    metric: 'ثبت ۱۰۰٪ رویدادها با قابلیت فیلتر چندبعدی و ممیزی',
    highlights: [
      'ثبت دقیق نشانه نهایی، زمان و عامل انجام هر عملیات',
      'فیلتر چندبعدی بر اساس استان، نوع سرویس و وضعیت خطا',
      'خروجی مستقیم اکسل و نمودارهای آماری برای جلسات مدیریتی',
    ],
    icon: 'visibility',
  },
  {
    id: 'speed',
    title: 'تسریع در ارائه خدمات',
    shortDesc: 'ارتباط مستقیم میان اپلیکیشن میدانی و مرکز پشتیبانی بدون تاخیر',
    detail:
      'بهینه‌سازی ارتباط بین اپلیکیشن اندرویدی وصول مطالبات و هسته مرکزی مهرآب باعث می‌شود عملیات ثبت اشتراک، ارسال به سرور و رفع خطاهای میدانی در کوتاه‌ترین زمان انجام شود.',
    kpiValue: '۴۲ms',
    kpiLabel: 'میانگین زمان پاسخ سرویس',
    metric: 'همگام‌سازی فوری با مصرف حداقلی باتری و پهنای باند',
    highlights: [
      'ثبت آفلاین عملیات میدانی و ارسال خودکار پس از اتصال شبکه',
      'جستجوی فوری اشتراک و ویرایش سریع مشخصات در محل',
      'کاهش چشمگیر زمان انتظار مشترکین در میز خدمت',
    ],
    icon: 'bolt',
  },
  {
    id: 'smart',
    title: 'هوشمندسازی فرآیندهای مشترکین',
    shortDesc: 'انطباق پویا با ساختار هر استان و اولویت‌بندی خودکار کارتابل',
    detail:
      'تعریف پارامترها و آیتم‌های اختصاصی هر استان بدون نیاز به تغییر کد، به همراه تحلیل الگوهای خطا و هشدارهای پیش‌دستانه سلامت زیرساخت برای پایداری مداوم.',
    kpiValue: '۳۱ استان',
    kpiLabel: 'پیکربندی پویا و بومی‌سازی',
    metric: 'پیکربندی اختصاصی برای ساختار سازمانی هر شرکت استانی',
    highlights: [
      'تعریف شرکت‌های تحت پوشش و قوانین بومی هر استان از پنل مدیریت',
      'شناسایی پیش‌دستانه اختلال درگاه‌ها پیش از اثرگذاری بر مشترکین',
      'گزارش‌ساز داینامیک بدون وابستگی به تیم برنامه‌نویسی',
    ],
    icon: 'psychology',
  },
];

export const SAMPLE_LOGS: SampleLogEntry[] = [
  {
    id: 'LOG-8491',
    time: '۰۹:۳۱:۱۴',
    province: 'اصفهان',
    endpoint: 'POST /api/v1/collection/sync',
    category: 'وصول',
    status: 'موفق',
    message: 'ارسال موفق اشتراک ۱۱۲۸۵۶۵ از اپلیکیشن وصول مطالبات به سرور مرکزی',
  },
  {
    id: 'LOG-8490',
    time: '۰۹:۲۹:۴۸',
    province: 'تهران',
    endpoint: 'PATCH /api/v1/cartable/assign',
    category: 'کارتابل',
    status: 'موفق',
    message: 'ارجاع متوازن درخواست پشتیبانی به کارتابل کارشناس شیفت صبح',
  },
  {
    id: 'LOG-8489',
    time: '۰۹:۲۷:۰۵',
    province: 'فارس',
    endpoint: 'GET /api/v1/health/gateway',
    category: 'سیستمی',
    status: 'هشدار',
    message: 'افزایش موقت تاخیر پاسخ درگاه استانی — انتقال خودکار به مسیر پشتیبان',
  },
  {
    id: 'LOG-8488',
    time: '۰۹:۲۴:۱۹',
    province: 'خراسان رضوی',
    endpoint: 'PUT /api/v1/subscribers/meter',
    category: 'وصول',
    status: 'موفق',
    message: 'ویرایش نام شماره بدنه و ثبت تغییرات در تاریخچه اشتراک',
  },
];

export const APP_HIGHLIGHTS = [
  {
    title: 'رابط کاربری پویا و هماهنگ با اندروید',
    desc: 'پشتیبانی از طیف رنگی پویا، حالت تاریک و روشن و تجربه کاربری یکپارچه با سامانه وب مهرآب.',
  },
  {
    title: 'بهینه‌سازی شده برای مصرف کم باتری',
    desc: 'معماری سبک و مدیریت هوشمند درخواست‌های پس‌زمینه برای یک شیفت کاری کامل میدانی.',
  },
  {
    title: 'ارسال مطمئن و تاریخچه اشتراک‌ها',
    desc: 'ثبت وضعیت ارسال به سرور، دسترسی سریع به آخرین اشتراک، جستجوی فوری و ویرایش شماره بدنه.',
  },
  {
    title: 'همگام‌سازی یکپارچه با کارتابل مرکزی',
    desc: 'تمامی فعالیت‌ها به‌صورت آنی در گزارش‌گیری و لاگ رخدادهای سامانه مهرآب ثبت می‌شود.',
  },
];

export const WEB_PORTAL_HIGHLIGHTS = [
  {
    title: 'گزارش‌گیری داینامیک با خروجی اکسل',
    desc: 'ساخت گزارش‌های آماری و نموداری از تمامی داده‌های سامانه با امکان دریافت مستقیم فایل اکسل.',
  },
  {
    title: 'میز خدمت و کارتابل درخواست‌ها',
    desc: 'ثبت انشعاب، تغییر نام، بررسی مسئول پذیرش و مدیریت متمرکز درخواست‌های مشترکین هر استان.',
  },
  {
    title: 'پایش و مانیتورینگ لحظه‌ای',
    desc: 'رصد برخط اطلاعات، وضعیت سرویس‌های استانی و دسترسی سریع به علاقه‌مندی‌ها و گزارش‌های پرتکرار.',
  },
  {
    title: 'آرشیو گزارش‌های جامع مالی و فنی',
    desc: 'دسته‌بندی کامل گزارش درآمد قبوض، اسناد مالی و سوابق فنی در یک محیط یکپارچه تحت وب.',
  },
];
