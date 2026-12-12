# مدیریت محتوای مهرآب با تلگرام و بله

هر دو بات روی یک Cloudflare Worker اجرا می‌شوند. متن‌ها در D1 و عکس‌ها در R2 می‌مانند. فایل‌های خود سایت به‌صورت asset ایستا تحویل داده می‌شوند. بعد از هر تغییر محتوا، صفحه را تازه‌سازی کن.

## اجرا در سیستم خودت

1. از نمونه، فایل محلی بساز و رازها را داخلش بگذار:

   ```sh
   cp .dev.vars.example .dev.vars
   ```

2. برای ربات تلگرام و بازوی بله توکن بگیر. `TELEGRAM_WEBHOOK_SECRET` و `BALE_WEBHOOK_SECRET` را با رشته‌های تصادفی بلند و فقط شامل حروف انگلیسی، عدد، `_` و `-` پر کن.
3. برای راه‌اندازی محلی، شناسه‌ها را در `.dev.vars` و `wrangler.jsonc` بنویس:

   ```jsonc
   "vars": {
     "TELEGRAM_ADMIN_IDS": "شناسه تلگرام",
     "BALE_ADMIN_IDS": "شناسه بله"
   }
   ```

4. دیتابیس محلی را بساز و اجرا کن:

   ```sh
   npx wrangler d1 migrations apply novinmehrab-content --local
   npm run dev
   ```

بات‌های واقعی تا زمان انتشار عمومی، webhook دریافت نمی‌کنند.

## انتشار کم‌هزینه

هزینهٔ Workers/D1/R2 در مصرف پایین می‌تواند صفر بماند؛ سقف‌های رایگان و محدودیت‌ها در Cloudflare اعمال می‌شوند. برای نگه‌داری داده‌های محتوا و عکس، سرویس پولی جدا لازم نیست.

1. ورود به حساب Cloudflare:

   ```sh
   npx wrangler login
   ```

2. منابع را بساز. شناسهٔ دیتابیس خروجی دستور اول را جای شناسهٔ صفر در `wrangler.jsonc` بگذار:

   ```sh
   npx wrangler d1 create novinmehrab-content
   npx wrangler r2 bucket create novinmehrab-media
   npx wrangler d1 migrations apply novinmehrab-content --remote
   ```

3. اول نسخهٔ پایه را منتشر کن تا Worker ساخته شود:

   ```sh
   npm run deploy
   ```

4. رازها را با prompt امن ثبت کن؛ توکن‌ها را در Git نگذار:

   ```sh
   npx wrangler secret put TELEGRAM_BOT_TOKEN
   npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
   npx wrangler secret put BALE_BOT_TOKEN
   npx wrangler secret put BALE_WEBHOOK_SECRET
   ```

5. اگر فعلاً از نشانی `workers.dev` استفاده می‌کنی، همان نشانی را بده؛ بعداً با دامنه هم قابل تنظیم است. رازهای محلی `.dev.vars` باید با رازهای منتشرشده یکی باشند:

   ```sh
   node --env-file=.dev.vars scripts/set-bot-webhooks.mjs https://YOUR-WORKER.workers.dev
   ```

6. به هر دو بات `/id` بفرست، شناسه‌ها را در `wrangler.jsonc` ثبت کن و `npm run deploy` را دوباره اجرا کن. دامنهٔ `novinmehrab.ir` بعد از اتصال zone به Cloudflare به‌عنوان Custom Domain اضافه می‌شود؛ بعد از اتصال، همین دستور webhook را با دامنه اجرا کن.

## دستورهای بات

- `/start` یا `/help` راهنما
- `/id` شناسهٔ همان پیام‌رسان
- `/fields` مسیرهای نمونه برای متن‌های صفحه‌ها
- `/get home.hero.title` دیدن تغییر ذخیره‌شده
- `/set home.hero.title متن جدید` ویرایش متن
- `/set gallery.posts[feat-web-portal-v4].title عنوان تازه` ویرایش پست موجود
- `/post add web | عنوان | خلاصه | متن جایگزین عکس | ۳ دقیقه مطالعه | نویسنده` افزودن پست؛ پس از آن عکس را بفرست
- `/post delete شناسه` حذف پست
- `/photo gallery.posts[feat-web-portal-v4].image` جایگزینی عکس و بعد فرستادن عکس JPG، PNG یا WebP تا ۱۰ مگابایت
- `/reset home.hero.title` برگشت به مقدار داخل کد
- `/list` مسیرهای ویرایش‌شده
- `/cancel` لغو انتظار عکس
- `/link` لینک بات

فیلدهای جدید پست با `|` جدا می‌شوند. دسته باید `android`، `web` یا `abfa` باشد. بعد از ساخت پست، شناسه‌اش در پاسخ بات می‌آید و عکس ارسالی همان‌جا به آن وصل می‌شود. بات فقط به شناسه‌های مجاز در گفت‌وگوی خصوصی دسترسی ویرایش می‌دهد.
