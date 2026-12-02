import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  M3RevealSection,
  M3_VIEWPORT,
  m3HeadingVariants,
  m3TileVariants,
} from './M3Motion';
import { MehrabLogo } from './M3Shapes';

export const REQUEST_TOPICS = [
  'درخواست معرفی و دمو',
  'استقرار در شرکت استانی',
  'اپلیکیشن وصول مطالبات',
  'سامانه تحت وب مهرآب',
] as const;

interface ContactSectionProps {
  onNotify: (message: string) => void;
  onNavigate: (id: string) => void;
  onOpenCartableGuide: () => void;
  preferredTopic?: string;
}

export function ContactSection({
  onNotify,
  onNavigate,
  onOpenCartableGuide,
  preferredTopic,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(
    preferredTopic || REQUEST_TOPICS[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preferredTopic) {
      setTopic(preferredTopic);
      setSubmitted(false);
    }
  }, [preferredTopic]);

  const handleCopy = (value: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    onNotify(`${label} در حافظه کپی شد`);
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 3) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
    }
    if (!organization.trim()) {
      nextErrors.organization =
        'لطفاً نام سازمان یا شرکت استانی را مشخص کنید.';
    }
    const normalizedPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^(\+98|0|۰)?[0-9۰-۹]{9,11}$/.test(normalizedPhone)) {
      nextErrors.phone = 'لطفاً یک شماره تماس معتبر وارد کنید.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    onNotify(
      'درخواست شما با موفقیت ثبت شد؛ کارشناسان مهرآب با شما تماس می‌گیرند.'
    );
  };

  const handleResetForm = () => {
    setFullName('');
    setOrganization('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  /**
   * Soft, Filled Material You Input Container:
   * - Softly tinted `surface-container-highest` fill, generous padding, `rounded-2xl`,
   *   zero generic gray borders, smooth focus indicator ring + tonal lift.
   */
  const filledInputClass =
    'w-full rounded-2xl px-4 py-3.5 text-sm bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/65 transition-[background-color,box-shadow] duration-200 focus:outline-none focus:bg-[var(--md-sys-color-surface-container-low)] focus:ring-2 focus:ring-[var(--md-sys-color-primary)]';

  const errorInputClass =
    'ring-2 ring-[var(--md-sys-color-error)] bg-[var(--md-sys-color-error-container)]/35 focus:ring-[var(--md-sys-color-error)]';

  return (
    <>
      <M3RevealSection
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-8 space-y-6"
      >
        {/* Stacked, Right-Aligned RTL Section Header — Oversized Bold Display */}
        <motion.div
          variants={m3HeadingVariants}
          className="flex flex-col items-start text-right gap-1.5 px-1"
        >
          <h2
            id="contact-heading"
            className="text-3xl sm:text-[42px] font-black text-[var(--md-sys-color-on-surface)] tracking-tight leading-[1.15]"
          >
            ارتباط با ما
          </h2>
          <p className="text-sm sm:text-[15.5px] text-[var(--md-sys-color-on-surface-variant)] max-w-2xl leading-relaxed">
            هماهنگی جلسه معرفی، مشاوره استقرار استانی و پشتیبانی سازمانی
          </p>
        </motion.div>

        {/* Two-Block Material You Tonal Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Right Block: Warm Tonal Company Channels Card */}
          <motion.div
            variants={m3TileVariants}
            className="lg:col-span-5 rounded-[32px] bg-[var(--md-sys-color-surface-container)] p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden transition-colors duration-300"
          >
            {/* Subtle Organic Corner Shape */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[var(--md-sys-color-tertiary-container)]/55 dark:bg-[var(--md-sys-color-tertiary-container)]/25"
            />

            <div className="relative z-10 space-y-4 text-right">
              <div className="flex items-center gap-3.5">
                <span className="w-14 h-14 rounded-[20px] bg-[var(--md-sys-color-primary-container)] flex items-center justify-center shrink-0">
                  <MehrabLogo className="w-8 h-8" />
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[var(--md-sys-color-on-surface)] leading-snug">
                    توسعه سازه‌های اطلاعاتی نوین مهرآب
                  </h3>
                  <p className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                    طراح و مجری سامانه‌های مدیریت خدمات مشترکین
                  </p>
                </div>
              </div>

              <p className="text-[14.5px] leading-[1.9] text-[var(--md-sys-color-on-surface-variant)]">
                تیم فنی و پشتیبانی مهرآب آماده ارائه دموی تخصصی سامانه تحت وب،
                بررسی نیازمندی‌های اختصاصی هر استان و راه‌اندازی اپلیکیشن وصول
                مطالبات برای سازمان شماست.
              </p>
            </div>

            {/* Interactive Click-to-Copy Channels (Pure Tonal Pills) */}
            <div className="relative z-10 space-y-2.5">
              <button
                type="button"
                onClick={() => handleCopy('021-88004520', 'شماره تماس')}
                className="group relative overflow-hidden w-full rounded-[24px] hover:rounded-[18px] bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-primary-container)] px-4 py-3.5 flex items-center justify-between gap-3 text-right transition-[background-color,border-radius] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer"
              >
                <md-ripple />
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[var(--md-sys-color-primary-container)] group-hover:bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary-container)] group-hover:text-[var(--md-sys-color-on-primary)] flex items-center justify-center shrink-0 transition-colors">
                    <md-icon className="filled text-[19px]">call</md-icon>
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                      پشتیبانی و مشاوره
                    </div>
                    <div
                      dir="ltr"
                      className="text-sm font-extrabold text-[var(--md-sys-color-on-surface)] text-right tabular-nums"
                    >
                      021-88004520
                    </div>
                  </div>
                </div>
                <md-icon className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]">
                  content_copy
                </md-icon>
              </button>

              <button
                type="button"
                onClick={() => handleCopy('info@novinmehrab.ir', 'نشانی ایمیل')}
                className="group relative overflow-hidden w-full rounded-[24px] hover:rounded-[18px] bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-primary-container)] px-4 py-3.5 flex items-center justify-between gap-3 text-right transition-[background-color,border-radius] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer"
              >
                <md-ripple />
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[var(--md-sys-color-tertiary-container)] group-hover:bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary-container)] group-hover:text-[var(--md-sys-color-on-tertiary)] flex items-center justify-center shrink-0 transition-colors">
                    <md-icon className="filled text-[19px]">mail</md-icon>
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                      پست الکترونیک سازمانی
                    </div>
                    <div
                      dir="ltr"
                      className="text-sm font-extrabold text-[var(--md-sys-color-on-surface)] text-right truncate"
                    >
                      info@novinmehrab.ir
                    </div>
                  </div>
                </div>
                <md-icon className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]">
                  content_copy
                </md-icon>
              </button>

              <div className="rounded-[24px] bg-[var(--md-sys-color-surface-container-lowest)]/75 px-4 py-3 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] flex items-center justify-center shrink-0">
                  <md-icon className="text-[18px]">schedule</md-icon>
                </span>
                <div className="text-xs sm:text-sm font-semibold text-[var(--md-sys-color-on-surface)] tabular-nums">
                  شنبه تا چهارشنبه · ۸:۰۰ تا ۱۶:۳۰
                </div>
              </div>
            </div>
          </motion.div>

          {/* Left Block: Soft Filled Material You Form (Zero Generic Gray Borders) */}
          <motion.div
            variants={m3TileVariants}
            className="lg:col-span-7 m3-card-elevated-tone p-7 sm:p-9"
          >
            {submitted ? (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center gap-4 py-8">
                <span className="w-16 h-16 rounded-full bg-[var(--md-custom-success-container)] text-[var(--md-custom-success)] flex items-center justify-center">
                  <md-icon className="filled text-[34px]">check_circle</md-icon>
                </span>
                <div className="space-y-2 max-w-md">
                  <h3 className="text-xl font-black text-[var(--md-sys-color-on-surface)]">
                    درخواست شما ثبت شد
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                    سپاسگزاریم {fullName}. پیام شما با موضوع «{topic}» برای تیم
                    مهرآب ارسال شد و در اسرع وقت با شماره{' '}
                    <span dir="ltr" className="font-bold tabular-nums">
                      {phone}
                    </span>{' '}
                    تماس خواهیم گرفت.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="m3-pill-btn relative overflow-hidden h-11 px-6 bg-[var(--md-sys-color-secondary-container)] hover:bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-secondary-container)] font-bold text-sm cursor-pointer"
                >
                  <md-ripple />
                  ثبت درخواست جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Topic Filter Chips */}
                <div className="space-y-2.5 text-right">
                  <span className="block text-xs font-bold text-[var(--md-sys-color-on-surface-variant)]">
                    موضوع درخواست
                  </span>
                  <md-chip-set aria-label="انتخاب موضوع درخواست">
                    {REQUEST_TOPICS.map((item) => (
                      <md-filter-chip
                        key={item}
                        label={item}
                        elevated
                        selected={topic === item}
                        onClick={() => setTopic(item)}
                      />
                    ))}
                  </md-chip-set>
                </div>

                {/* Soft Filled Material You Inputs (`surface-container-highest`, `rounded-2xl`) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-right">
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-bold text-[var(--md-sys-color-on-surface-variant)]"
                    >
                      نام و نام خانوادگی *
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((p) => ({ ...p, fullName: '' }));
                      }}
                      placeholder="مثلاً: مهندس علی رضایی"
                      className={`${filledInputClass} ${
                        errors.fullName ? errorInputClass : ''
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-right">
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-bold text-[var(--md-sys-color-on-surface-variant)]"
                    >
                      سازمان / شرکت استانی *
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        if (errors.organization)
                          setErrors((p) => ({ ...p, organization: '' }));
                      }}
                      placeholder="مثلاً: شرکت آب و فاضلاب استان"
                      className={`${filledInputClass} ${
                        errors.organization ? errorInputClass : ''
                      }`}
                    />
                    {errors.organization && (
                      <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
                        {errors.organization}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 text-right">
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold text-[var(--md-sys-color-on-surface-variant)]"
                  >
                    شماره تماس (همراه یا ثابت) *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder="09123456789"
                    className={`${filledInputClass} text-right tabular-nums ${
                      errors.phone ? errorInputClass : ''
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 text-right">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-[var(--md-sys-color-on-surface-variant)]"
                  >
                    توضیحات تکمیلی (اختیاری)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="شرح کوتاه نیاز سازمانی یا زمان پیشنهادی برای برگزاری جلسه دمو..."
                    className={`${filledInputClass} resize-none`}
                  />
                </div>

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="submit"
                    className="m3-pill-btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 h-12 px-8 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] font-bold text-[15px] cursor-pointer"
                  >
                    <md-ripple />
                    <md-focus-ring />
                    <span>ارسال درخواست</span>
                    <md-icon className="text-[20px]">arrow_back</md-icon>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </M3RevealSection>

      {/* Editorial Tonal Footer */}
      <motion.footer
        variants={m3HeadingVariants}
        initial="hidden"
        whileInView="visible"
        viewport={M3_VIEWPORT}
        className="pt-8 pb-24 md:pb-12 px-1"
      >
        <div className="rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition-colors duration-300">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-[var(--md-sys-color-primary-container)] flex items-center justify-center shrink-0">
              <MehrabLogo className="w-7 h-7" />
            </span>
            <div>
              <div className="text-sm font-extrabold text-[var(--md-sys-color-on-surface)]">
                سامانه مهرآب · مدیریت خدمات مشترکین
              </div>
              <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                © ۱۴۰۵ شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب — تمامی حقوق
                محفوظ است.
              </div>
            </div>
          </div>

          <nav
            aria-label="لینک‌های فوتر"
            className="flex flex-wrap items-center gap-1"
          >
            <md-text-button onClick={() => onNavigate('hero')}>
              معرفی سامانه
            </md-text-button>
            <md-text-button onClick={() => onNavigate('why-mehrab')}>
              چرا مهرآب
            </md-text-button>
            <md-text-button onClick={onOpenCartableGuide}>
              راهنمای کارتابل
            </md-text-button>
            <md-text-button onClick={() => onNavigate('goals')}>
              اهداف کلان
            </md-text-button>
          </nav>
        </div>
      </motion.footer>
    </>
  );
}
