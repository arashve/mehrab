import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SAMPLE_LOGS } from '../data/mehrabData';
import {
  M3RevealSection,
  M3_EASING,
  m3HeadingVariants,
  m3TileVariants,
} from './M3Motion';
import {
  M3CloverBadge,
  M3ScallopedBadge,
  M3SquircleBadge,
} from './M3Shapes';
import { MonitoringIllustration } from './MonitoringIllustration';

interface WhyMehrabSectionProps {
  onOpenCartableGuide: () => void;
}

export function WhyMehrabSection({
  onOpenCartableGuide,
}: WhyMehrabSectionProps) {
  const [logsExpanded, setLogsExpanded] = useState(false);
  const [logCategory, setLogCategory] = useState<
    'همه' | 'وصول' | 'کارتابل' | 'سیستمی'
  >('همه');

  const filteredLogs =
    logCategory === 'همه'
      ? SAMPLE_LOGS
      : SAMPLE_LOGS.filter((entry) => entry.category === logCategory);

  return (
    <M3RevealSection
      id="why-mehrab"
      aria-labelledby="why-mehrab-heading"
      className="scroll-mt-8 space-y-6"
    >
      {/* Stacked, Right-Aligned RTL Section Header — Oversized Bold Display */}
      <motion.div
        variants={m3HeadingVariants}
        className="flex flex-col items-start text-right gap-1.5 px-1"
      >
        <h2
          id="why-mehrab-heading"
          className="text-3xl sm:text-[42px] font-black text-[var(--md-sys-color-on-surface)] tracking-tight leading-[1.15]"
        >
          چرا مهرآب
        </h2>
        <p className="text-sm sm:text-[15.5px] text-[var(--md-sys-color-on-surface-variant)] max-w-2xl leading-relaxed">
          زیرساخت یکپارچه برای پایداری عملیات، پاسخگویی سریع و شفافیت سازمانی
        </p>
      </motion.div>

      {/* Material You Organic Tonal Bento Grid (Zero Borders · Zero Heavy Shadows) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Right Column (6 cols): Marquee Infrastructure Monitoring Card */}
        <motion.article
          variants={m3TileVariants}
          className="lg:col-span-6 m3-card-elevated-tone p-7 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="space-y-2 text-right">
            <h3 className="text-xl sm:text-2xl font-black text-[var(--md-sys-color-on-surface)] leading-snug">
              مانیتورینگ یکپارچه و سلامت زیرساخت
            </h3>
            <p className="text-[14.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)]">
              پایش برخط وضعیت سرویس‌ها به تفکیک؛ بررسی سلامت زیرساخت به‌منظور
              اقدام پیش‌دستانه و پایداری عملیاتی.
            </p>
          </div>

          <MonitoringIllustration />
        </motion.article>

        {/* Left Column (6 cols): Stacked Top Morphing Card + Bottom 2 Expressive Organic Badge Cards */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Top Full-Card Interactive Tile: خدمات پیشرفته و کارتابل اختصاصی ادمین */}
          <motion.button
            type="button"
            onClick={onOpenCartableGuide}
            variants={m3TileVariants}
            className="group m3-card-elevated-tone m3-card-morph overflow-hidden p-7 sm:p-8 text-right flex flex-col justify-between gap-6 flex-1 cursor-pointer"
          >
            <md-ripple />
            <md-focus-ring inward />

            <div className="relative z-10 space-y-4 w-full">
              <div className="flex items-center justify-between gap-4">
                <M3SquircleBadge className="w-16 h-16">
                  <md-icon className="filled text-[26px]">assignment</md-icon>
                </M3SquircleBadge>

                <span className="m3-pill-btn inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--md-sys-color-secondary-container)] group-hover:bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-secondary-container)] group-hover:text-[var(--md-sys-color-on-primary)] text-xs sm:text-sm font-bold transition-colors">
                  <span>راهنمای کارتابل</span>
                  <md-icon className="text-[18px] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-1">
                    arrow_back
                  </md-icon>
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-on-primary-container)] transition-colors">
                  خدمات پیشرفته و کارتابل اختصاصی ادمین
                </h3>
                <p className="text-[14.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-primary-container)]/85 transition-colors">
                  دسته‌بندی مبتنی بر وضعیت، ارجاع بهینه درخواست‌ها با توزیع
                  متوازن بار کاری و کارتابل اختصاصی ادمین برای ارتقای کارایی.
                </p>
              </div>
            </div>
          </motion.button>

          {/* Bottom Pair: 2 Expressive Organic SVG Badge Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* ماژول جامع کاربران */}
            <motion.article
              variants={m3TileVariants}
              className="group m3-card-elevated-tone m3-card-morph p-7 flex flex-col justify-between gap-6 min-h-[234px]"
            >
              <M3ScallopedBadge className="w-[70px] h-[70px]" tone="primary">
                <md-icon className="filled text-[28px]">groups</md-icon>
              </M3ScallopedBadge>

              <div className="space-y-2 text-right">
                <h3 className="text-lg sm:text-xl font-black text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-on-primary-container)] transition-colors">
                  ماژول جامع کاربران
                </h3>
                <p className="text-[14px] leading-[1.8] text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-primary-container)]/85 transition-colors">
                  تعریف حساب‌های جدید، کنترل وضعیت و مدیریت دقیق سطوح دسترسی
                  سازمانی.
                </p>
              </div>
            </motion.article>

            {/* مدیریت نهادها و اطلاعات پایه */}
            <motion.article
              variants={m3TileVariants}
              className="group m3-card-elevated-tone m3-card-morph p-7 flex flex-col justify-between gap-6 min-h-[234px]"
            >
              <M3CloverBadge className="w-[70px] h-[70px]" tone="tertiary">
                <md-icon className="filled text-[26px]">account_tree</md-icon>
              </M3CloverBadge>

              <div className="space-y-2 text-right">
                <h3 className="text-lg sm:text-xl font-black text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-on-primary-container)] transition-colors">
                  مدیریت نهادها و اطلاعات پایه
                </h3>
                <p className="text-[14px] leading-[1.8] text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-primary-container)]/85 transition-colors">
                  تعریف شرکت‌های تحت پوشش، تنظیم آیتم‌های اختصاصی هر استان و
                  انطباق با ساختارهای سازمانی.
                </p>
              </div>
            </motion.article>
          </div>
        </div>

        {/* Full-Width Bottom Feature Strip: گزارش‌گیری و لاگ رخدادها */}
        <motion.article
          variants={m3TileVariants}
          className="group lg:col-span-12 m3-card-tonal p-7 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <M3ScallopedBadge className="w-16 h-16 sm:w-[70px] sm:h-[70px]" tone="tertiary">
                <md-icon className="filled text-[28px]">receipt_long</md-icon>
              </M3ScallopedBadge>

              <div className="space-y-1.5 text-right">
                <h3 className="text-xl sm:text-2xl font-black text-[var(--md-sys-color-on-surface)]">
                  گزارش‌گیری و لاگ رخدادها
                </h3>
                <p className="text-[14.5px] leading-[1.85] text-[var(--md-sys-color-on-surface-variant)] max-w-3xl">
                  ثبت و نمایش کلیه فعالیت‌های نشانه‌های نهایی، خطاهای سامانه و
                  اعمال فیلترهای چندبعدی جهت تحلیل دقیق در کوتاه‌ترین زمان.
                </p>
              </div>
            </div>

            <div className="self-end sm:self-center shrink-0">
              <button
                type="button"
                onClick={() => setLogsExpanded((prev) => !prev)}
                className="m3-pill-btn relative overflow-hidden inline-flex items-center gap-2 h-11 px-5 bg-[var(--md-sys-color-secondary-container)] hover:bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-secondary-container)] font-bold text-sm cursor-pointer"
              >
                <md-ripple />
                <span>
                  {logsExpanded ? 'بستن پیش‌نمایش لاگ' : 'مشاهده نمونه لاگ'}
                </span>
                <md-icon className="text-[20px]">
                  {logsExpanded ? 'expand_less' : 'expand_more'}
                </md-icon>
              </button>
            </div>
          </div>

          {/* Smooth Spring Expandable Log Preview */}
          <AnimatePresence initial={false}>
            {logsExpanded && (
              <motion.div
                key="logs-panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{
                  duration: 0.4,
                  ease: M3_EASING.emphasizedDecelerate,
                }}
                className="overflow-hidden"
              >
                <div className="mt-6 rounded-[24px] bg-[var(--md-sys-color-surface-container-lowest)] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <md-chip-set aria-label="فیلتر نوع رخداد">
                      {(['همه', 'وصول', 'کارتابل', 'سیستمی'] as const).map(
                        (cat) => (
                          <md-filter-chip
                            key={cat}
                            label={cat}
                            elevated
                            selected={logCategory === cat}
                            onClick={() => setLogCategory(cat)}
                          />
                        )
                      )}
                    </md-chip-set>

                    <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)] tabular-nums">
                      نمایش {filteredLogs.length} رخداد ثبت‌شده
                    </span>
                  </div>

                  <div className="space-y-2">
                    {filteredLogs.map((row) => (
                      <div
                        key={row.id}
                        className="rounded-2xl bg-[var(--md-sys-color-surface-container-low)] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors hover:bg-[var(--md-sys-color-primary-container)]/50"
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                          <span className="text-xs font-extrabold text-[var(--md-sys-color-tertiary)] tabular-nums">
                            {row.time}
                          </span>
                          <span className="text-xs font-bold text-[var(--md-sys-color-on-surface)]">
                            {row.province}
                          </span>
                          <span className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                            · {row.category}
                          </span>
                          <span className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface)]">
                            {row.message}
                          </span>
                        </div>

                        <span
                          className={`text-xs font-bold shrink-0 px-3 py-1 rounded-full ${
                            row.status === 'موفق'
                              ? 'bg-[var(--md-custom-success-container)] text-[var(--md-custom-success)]'
                              : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>
      </div>
    </M3RevealSection>
  );
}
