# استقرار سایت Mehrab روی Arvan Object Storage و Edge

Object Storage فایل‌های استاتیک را میزبانی می‌کند. Edge فقط مسیرهای API و فایل‌های بارگذاری‌شده را به Worker فعلی Cloudflare پروکسی می‌کند؛ بنابراین تغییر محتوای D1 بدون انتشار دوبارهٔ سایت دیده می‌شود.

## ساخت فایل سایت

```bash
npm run package:arvan-static
```

ZIP آماده: `dist/mehrab-arvan-static.zip`. محتویات ZIP را در ریشهٔ یک باکت آپلود کنید، نه خود ZIP را. در تنظیم وب‌سایت استاتیک، `index.html` را فایل index و `error.html` را فایل خطا قرار دهید و دسترسی خواندن عمومی فایل‌های وب‌سایت را فعال کنید.

## اتصال API در Edge

کد `worker/arvan/edge-proxy.js` را در یک پردازش Edge جداگانه قرار دهید. متغیر محیطی `API_ORIGIN` را با URL مستقیم Worker فعلی Cloudflare تنظیم کنید؛ مقدار باید رشتهٔ JSON باشد، مانند `"https://<worker>.<account>.workers.dev"`.

در مسیرهای پردازش Edge، دامنهٔ سایت را به مسیرهای `/api/*` و `/uploads/*` وصل کنید. ترافیک باقی‌مانده را به وب‌سایت استاتیک باکت/CDN بدهید. API در سایت با آدرس هم‌دامنهٔ `/api/site-content` فراخوانی می‌شود؛ Worker فعلی آن را از D1 می‌خواند و بات‌ها می‌توانند محتوا را به‌روزرسانی کنند.

## رفتار انتشار

- ویرایش متن یا گالری از مسیر فعلی Worker/D1 انجام می‌شود و به Build یا آپلود دوبارهٔ سایت نیاز ندارد.
- تغییر کد، ظاهر یا فایل‌های استاتیک نیاز به اجرای `npm run package:arvan-static` و همگام‌سازی محتوای ZIP با باکت دارد.
- فایل‌های رسانه‌ای که از مسیر `/uploads/` سرو می‌شوند از Worker/R2 فعلی می‌آیند.

## مستندات آروان

- [میزبانی وب‌سایت استاتیک و اتصال دامنه](https://docs.arvancloud.ir/fa/object-storage/buckets/static-website/)
- [تعریف مسیر پردازش لبه](https://docs.arvancloud.ir/fa/edge-computing/trigger/path/)
- [متغیرهای محیطی پردازش لبه](https://docs.arvancloud.ir/fa/edge-computing/env-variables/)
