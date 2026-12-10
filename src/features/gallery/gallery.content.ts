import featuredWebPortalImg from '../../assets/images/gallery_featured_web_portal_1796710616000.jpg';
import featuredAndroidAppImg from '../../assets/images/gallery_featured_android_app_1796710616996.jpg';
import androidOfflineSyncImg from '../../assets/images/gallery_android_offline_sync_1796710617296.jpg';
import webReportBuilderImg from '../../assets/images/gallery_web_report_builder_1796710617279.jpg';
import abfaGisNetworkImg from '../../assets/images/gallery_abfa_gis_network_1796710617318.jpg';
import abfaSmartMeteringImg from '../../assets/images/gallery_abfa_smart_metering_1796710619181.jpg';
import gisMapImg from '../../assets/images/mehrab_gis_minimal_map_1796453557301.jpeg';
import analyticsImg from '../../assets/images/mehrab_analytics_179649074323.png';
import securityImg from '../../assets/images/mehrab_security_monitoring_1796490743233.png';
import aiSupportImg from '../../assets/images/mehrab_ai_decision_support_1796490743233.png';
import upgradeImg from '../../assets/images/mehrab_upgrade_1796490743233.png';

export type GalleryCategoryId = 'all' | 'android' | 'web' | 'abfa';
export type GalleryPostCategory = Exclude<GalleryCategoryId, 'all'>;

export interface GalleryCategoryItem {
  id: GalleryCategoryId;
  label: string;
  icon: string;
}

export interface GalleryPost {
  id: string;
  category: GalleryPostCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  dateKey: string;
  dateLabel: string;
  readTime: string;
  author: string;
  featured?: boolean;
}

export const GALLERY_PAGE_COPY = {
  sectionAriaLabel: 'گالری پست‌ها و گزارش‌های سامانه مهرآب',
  sidebarAriaLabel: 'دسته‌بندی پست‌های گالری',
  heading: 'گالری مهرآب',
  description: 'روایت قابلیت‌ها، تجربه‌های میدانی و به‌روزرسانی‌های سامانه',
  featuredAriaLabel: 'پست‌های ویژه گالری',
  timelineAriaLabel: 'فهرست زمانی پست‌های گالری',
  emptyHeading: 'پستی در این دسته‌بندی ثبت نشده است',
  emptyDescription: 'برای مشاهده همه پست‌های منتشرشده، فیلتر تمامی پست‌ها را انتخاب کنید.',
  emptyResetLabel: 'نمایش تمامی پست‌ها',
  backToGalleryLabel: 'بازگشت به گالری',
  previousLabel: 'مطلب قبلی',
  nextLabel: 'مطلب بعدی',
  itemCount: (current: number, total: number) => `مطلب ${current} از ${total}`,
} as const;

export const GALLERY_CATEGORIES: GalleryCategoryItem[] = [
  { id: 'all', label: 'تمامی پست‌ها', icon: 'photo_library' },
  { id: 'android', label: 'پست‌های اندروید', icon: 'android' },
  { id: 'web', label: 'پست‌های وب', icon: 'language' },
  { id: 'abfa', label: 'پست‌های آبفا', icon: 'water_drop' },
];

export const GALLERY_POSTS: GalleryPost[] = [
  // دو کارت بزرگ ویژه بالای گالری
  {
    id: 'feat-web-portal-v4',
    category: 'web',
    categoryLabel: 'پست‌های وب',
    title: 'رونمایی از نسل جدید کارتابل تحت وب مدیریت مشترکین مهرآب',
    summary:
      'بازطراحی کامل میز خدمت وب با زبان بصری متریال ۳، گزارش‌سازی پویا و همگام‌سازی لحظه‌ای با پرونده‌های استانی.',
    image: featuredWebPortalImg,
    imageAlt: 'نمای گرافیکی نسل جدید کارتابل تحت وب سامانه مهرآب',
    dateKey: '1405-01-23',
    dateLabel: 'دوشنبه ۲۳ / ۰۱ / ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    author: 'تیم محصول وب مهرآب',
    featured: true,
  },
  {
    id: 'feat-android-field',
    category: 'android',
    categoryLabel: 'پست‌های اندروید',
    title: 'تجربه میدانی وصول مطالبات با نسخه بومی اندروید متریال ۳',
    summary:
      'ثبت موقعیت مکانی مشترکین، مدیریت مسیرهای روزانه ماموران و صدور قبض و رسید آنی در بستر آفلاین و آنلاین.',
    image: featuredAndroidAppImg,
    imageAlt: 'نمای اپلیکیشن اندرویدی وصول مطالبات مهرآب روی موبایل',
    dateKey: '1405-01-23',
    dateLabel: 'دوشنبه ۲۳ / ۰۱ / ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    author: 'تیم مهندسی موبایل مهرآب',
    featured: true,
  },

  // گروه تاریخ ۱: دوشنبه ۲۳ / ۰۱ / ۱۴۰۵
  {
    id: 'post-android-offline-sync',
    category: 'android',
    categoryLabel: 'پست‌های اندروید',
    title: 'همگام‌سازی هوشمند آفلاین در مناطق فاقد پوشش اینترنت',
    summary:
      'ذخیره‌سازی رمزنگاری‌شده رکوردهای میدانی روی دستگاه و ارسال خودکار و بدون تداخل به سرور مرکزی پس از اتصال.',
    image: androidOfflineSyncImg,
    imageAlt: 'همگام‌سازی آفلاین داده‌های اپلیکیشن اندرویدی مهرآب',
    dateKey: '1405-01-23',
    dateLabel: 'دوشنبه ۲۳ / ۰۱ / ۱۴۰۵',
    readTime: '۳ دقیقه مطالعه',
    author: 'واحد توسعه اندروید',
  },
  {
    id: 'post-web-dynamic-reports',
    category: 'web',
    categoryLabel: 'پست‌های وب',
    title: 'ساخت گزارش‌های ترکیبی و داشبوردهای مدیریتی بدون کدنویسی',
    summary:
      'امکان طراحی قالب‌های گزارش سفارشی، فیلترهای چندلایه و خروجی استاندارد اکسل برای مدیران ستادی و مناطق.',
    image: webReportBuilderImg,
    imageAlt: 'سازنده گزارش‌های پویا و تحلیل آماری تحت وب مهرآب',
    dateKey: '1405-01-23',
    dateLabel: 'دوشنبه ۲۳ / ۰۱ / ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    author: 'گروه هوش تجاری مهرآب',
  },
  {
    id: 'post-abfa-gis-layers',
    category: 'abfa',
    categoryLabel: 'پست‌های آبفا',
    title: 'اتصال لایه‌های GIS شبکه توزیع به پرونده انشعابات در ۸ استان',
    summary:
      'مشاهده هم‌زمان خطوط انشعاب، پروفیل مصرف مشترک و کارتابل حوادث بر بستر نقشه یکپارچه شرکت‌های آب و فاضلاب.',
    image: abfaGisNetworkImg,
    imageAlt: 'اتصال لایه‌های GIS به شبکه آبفا در سامانه مهرآب',
    dateKey: '1405-01-23',
    dateLabel: 'دوشنبه ۲۳ / ۰۱ / ۱۴۰۵',
    readTime: '۶ دقیقه مطالعه',
    author: 'واحد استقرار آبفای استان‌ها',
  },

  // گروه تاریخ ۲: چهارشنبه ۱۸ / ۰۱ / ۱۴۰۵
  {
    id: 'post-abfa-smart-telemetry',
    category: 'abfa',
    categoryLabel: 'پست‌های آبفا',
    title: 'پایش هوشمند کنتورها و تله‌متری فشار شبکه در مناطق پایلوت',
    summary:
      'دریافت خودکار داده‌های قرائت از راه دور و تطبیق لحظه‌ای با الگوی مصرف برای شناسایی نشتی و انشعابات غیرمجاز.',
    image: abfaSmartMeteringImg,
    imageAlt: 'پایش هوشمند کنتورها و تله‌متری شبکه آب و فاضلاب',
    dateKey: '1405-01-18',
    dateLabel: 'چهارشنبه ۱۸ / ۰۱ / ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    author: 'تیم زیرساخت و تله‌متری',
  },
  {
    id: 'post-web-security-audit',
    category: 'web',
    categoryLabel: 'پست‌های وب',
    title: 'ممیزی دقیق رخدادها و کنترل دسترسی نقش‌محور در پورتال سازمانی',
    summary:
      'ثبت کامل ردپای تغییرات حساس، تفکیک سطوح دسترسی نواحی و اعمال سیاست‌های امنیتی مطابق الزامات افتا.',
    image: securityImg,
    imageAlt: 'سپر امنیتی و ممیزی رخدادها در پورتال تحت وب مهرآب',
    dateKey: '1405-01-18',
    dateLabel: 'چهارشنبه ۱۸ / ۰۱ / ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    author: 'کمیته امنیت نرم‌افزار',
  },
  {
    id: 'post-android-ui-refresh',
    category: 'android',
    categoryLabel: 'پست‌های اندروید',
    title: 'بهبود خوانایی فرم‌های میدانی در نور مستقیم آفتاب و حالت تاریک',
    summary:
      'تنظیم کنتراست توکن‌های رنگی متریال ۳ و ساده‌سازی گام‌های ثبت اخطار و قطع و وصل انشعاب برای ماموران.',
    image: '/assets/aistudio/Component_1_3__47d03198.png',
    imageAlt: 'رابط کاربری بهینه‌شده اپلیکیشن اندرویدی مهرآب',
    dateKey: '1405-01-18',
    dateLabel: 'چهارشنبه ۱۸ / ۰۱ / ۱۴۰۵',
    readTime: '۳ دقیقه مطالعه',
    author: 'استودیو طراحی مهرآب',
  },

  // گروه تاریخ ۳: یکشنبه ۰۸ / ۰۱ / ۱۴۰۵
  {
    id: 'post-abfa-8-provinces',
    category: 'abfa',
    categoryLabel: 'پست‌های آبفا',
    title: 'گزارش عملکرد یک‌ساله استقرار مهرآب در ۸ شرکت آبفای استانی',
    summary:
      'کاهش میانگین زمان رسیدگی به درخواست‌های مشترکین و افزایش نرخ وصول بهنگام مطالبات در مقیاس استانی.',
    image: '/assets/aistudio/mehrab-pattern.jpeg',
    imageAlt: 'گزارش استقرار استانی سامانه مهرآب در ۸ استان',
    dateKey: '1405-01-08',
    dateLabel: 'یکشنبه ۰۸ / ۰۱ / ۱۴۰۵',
    readTime: '۷ دقیقه مطالعه',
    author: 'مدیریت پروژه‌های ملی',
  },
  {
    id: 'post-web-ai-assistant',
    category: 'web',
    categoryLabel: 'پست‌های وب',
    title: 'تصمیم‌یار هوشمند اولویت‌بندی پرونده‌های وصول و خدمات مشترکین',
    summary:
      'تحلیل خودکار سوابق پرداخت و رتبه‌بندی پرونده‌ها بر اساس اولویت پیگیری برای افزایش بهره‌وری کارتابل.',
    image: aiSupportImg,
    imageAlt: 'تصمیم‌یار هوش مصنوعی در سامانه تحت وب مهرآب',
    dateKey: '1405-01-08',
    dateLabel: 'یکشنبه ۰۸ / ۰۱ / ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    author: 'واحد علم داده مهرآب',
  },
  {
    id: 'post-android-gis-routing',
    category: 'android',
    categoryLabel: 'پست‌های اندروید',
    title: 'مسیریابی هوشمند ماموران میدانی بر اساس خوشه‌بندی مکانی',
    summary:
      'چینش بهینه ترتیب بازدید اشتراک‌ها روی نقشه موبایل برای کاهش زمان تردد و پوشش کامل محدوده‌های شهری.',
    image: gisMapImg,
    imageAlt: 'مسیریابی مکانی ماموران در اپلیکیشن اندروید مهرآب',
    dateKey: '1405-01-08',
    dateLabel: 'یکشنبه ۰۸ / ۰۱ / ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    author: 'تیم GIS و موبایل',
  },

  // گروه تاریخ ۴: سه‌شنبه ۲۶ / ۱۲ / ۱۴۰۴
  {
    id: 'post-web-analytics-engine',
    category: 'web',
    categoryLabel: 'پست‌های وب',
    title: 'موتور تحلیل آماری مصرف و پیش‌بینی روند وصول فصلی',
    summary:
      'مقایسه شاخص‌های عملکرد مناطق در بازه‌های زمانی متنوع با نمودارهای تعاملی و رتبه‌بندی دقیق واحدها.',
    image: analyticsImg,
    imageAlt: 'نمودارهای تحلیل آماری در سامانه تحت وب مهرآب',
    dateKey: '1404-12-26',
    dateLabel: 'سه‌شنبه ۲۶ / ۱۲ / ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    author: 'تیم محصول وب مهرآب',
  },
  {
    id: 'post-abfa-architecture-upgrade',
    category: 'abfa',
    categoryLabel: 'پست‌های آبفا',
    title: 'به‌روزرسانی هسته پردازش تراکنش‌ها برای میزبانی پرترافیک استانی',
    summary:
      'ارتقای پایداری سرویس‌های ابری و کاهش زمان پاسخ‌گویی استعلام‌های بین‌سازمانی در ساعات اوج کاری.',
    image: upgradeImg,
    imageAlt: 'ارتقای معماری و هسته پردازشی سامانه مهرآب',
    dateKey: '1404-12-26',
    dateLabel: 'سه‌شنبه ۲۶ / ۱۲ / ۱۴۰۴',
    readTime: '۵ دقیقه مطالعه',
    author: 'واحد معماری نرم‌افزار',
  },
  {
    id: 'post-android-receipt-print',
    category: 'android',
    categoryLabel: 'پست‌های اندروید',
    title: 'پشتیبانی بومی از چاپگرهای بلوتوثی و صدور برگه اخطار در محل',
    summary:
      'تولید آنی برگه پیگیری با رمزینه پاسخ سریع (QR) جهت پرداخت مستقیم از طریق درگاه‌های بانکی مشترکین.',
    image: '/assets/aistudio/mehrab-sculptures.png',
    imageAlt: 'امکانات چاپگر بلوتوثی در اپلیکیشن وصول مطالبات',
    dateKey: '1404-12-26',
    dateLabel: 'سه‌شنبه ۲۶ / ۱۲ / ۱۴۰۴',
    readTime: '۳ دقیقه مطالعه',
    author: 'تیم مهندسی موبایل مهرآب',
  },
];
