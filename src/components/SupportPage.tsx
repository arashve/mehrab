import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MACRO_GOALS,
  MONITORING_SERVICES,
  SAMPLE_LOGS,
} from '../data/mehrabData';
import { M3_EASING, M3RevealSection } from './M3Motion';
import { SiteFooter } from './SiteFooter';

type LogCategory = 'همه' | 'وصول' | 'کارتابل' | 'سیستمی';

export function SupportPage({
  onContactClick,
  onNotify,
  onNavigateTab,
}: {
  onContactClick: () => void;
  onNotify: (message: string) => void;
  onNavigateTab: (tab: 'home' | 'get-started' | 'support') => void;
}) {
  const [selectedServiceId, setSelectedServiceId] = useState(MONITORING_SERVICES[0].id);
  const [logFilter, setLogFilter] = useState<LogCategory>('همه');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const filteredLogs = SAMPLE_LOGS.filter(
    (entry) => logFilter === 'همه' || entry.category === logFilter
  );

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedPhone = phone
      .trim()
      .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/[\s-]/g, '');

    if (!name.trim()) {
      setFormError('لطفاً نام خود یا سازمان را وارد کنید.');
      return;
    }
    if (!/^(\+98|0)?9\d{9}$|^0\d{2,3}\d{7,8}$/.test(normalizedPhone)) {
      setFormError('لطفاً یک شماره تماس معتبر (مثلاً 09123456789) وارد کنید.');
      return;
    }

    setFormError('');
    setName('');
    setPhone('');
    setProvince('');
    setNote('');
    onNotify('درخواست پشتیبانی شما ثبت شد؛ کارشناسان مهرآب به‌زودی با شما تماس می‌گیرند.');
  };

  return (
    <>
      <main className="m3-page-shell flex-1">
        {/* 1. Support & Service Center Hero Banner */}
        <div className="m3-hero-shell">
          <section className="hero-split-grid" aria-label="پشتیبانی و پایش سرویس‌های مهرآب">
            <motion.div
              className="hero-statement-card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: M3_EASING.emphasizedDecelerate }}
          >
            <span className="text-xs font-bold text-[var(--md-sys-color-tertiary)] mb-2">
              مرکز ارتباط و پایش استانی
            </span>
            <h1 className="hero-statement-title">
              پشتیبانی و ارتباط
            </h1>
            <p className="hero-statement-subtitle">
              بررسی وضعیت سرویس‌های استانی، رصد گزارش‌های نمونه و ثبت مستقیم درخواست پشتیبانی یا دموی اختصاصی برای سازمان شما.
            </p>
            <div className="hero-statement-actions">
              <md-filled-button
                className="hero-primary-btn"
                onClick={() =>
                  document
                    .getElementById('support-form-section')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              >
                <md-icon slot="icon">support_agent</md-icon>
                ثبت درخواست تماس
              </md-filled-button>
              <md-filled-tonal-button
                className="hero-tonal-btn"
                onClick={() => onNavigateTab('get-started')}
              >
                <md-icon slot="icon">menu_book</md-icon>
                راهنمای شروع کار
              </md-filled-tonal-button>
            </div>
          </motion.div>

          {/* Right/End Visual Summary Card in Tertiary Berry Container */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: M3_EASING.emphasizedDecelerate }}
            className="rounded-[28px] lg:rounded-[32px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-8 sm:p-10 flex flex-col justify-between min-h-[320px] lg:h-[500px]"
          >
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-tertiary)] grid place-items-center">
                <md-icon className="text-[26px]">health_and_safety</md-icon>
              </span>
              <span className="tabular-nums text-xs sm:text-sm font-bold bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] px-4 py-2 rounded-full">
                پاسخ‌گویی مستند و شفاف
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-6">
              {MACRO_GOALS.slice(0, 4).map((goal) => (
                <div
                  key={goal.id}
                  className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] p-4 text-right"
                >
                  <div className="tabular-nums text-xl sm:text-2xl font-extrabold text-[var(--md-sys-color-on-surface)]">
                    {goal.kpiValue}
                  </div>
                  <div className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mt-1">
                    {goal.kpiLabel}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
              <span>شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب</span>
              <md-icon>verified_user</md-icon>
            </div>
          </motion.div>
          </section>
        </div>

        <div className="m3-content-shell">
          <div className="m3-section-stack">
            {/* 2. Monitoring Services Overview */}
          <M3RevealSection aria-label="وضعیت سرویس‌ها و درگاه‌های استانی">
            <div className="mb-5">
              <h2 className="m3-section-heading">سرویس‌های کلیدی و پایداری شبکه</h2>
              <p className="m3-section-lead">
                پایش مداوم سرویس وصول، کارتابل ادمین و اتصال درگاه‌های استانی برای حفظ تداوم خدمت‌رسانی.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
              {MONITORING_SERVICES.map((service, idx) => {
                const isSelected = selectedServiceId === service.id;
                const pathD = service.points
                  .map((pt, i) => {
                    const x = (i / (service.points.length - 1)) * 220;
                    const y = 64 - (pt / 100) * 52;
                    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  })
                  .join(' ');

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`m3-editorial-card group text-right ${
                      isSelected ? 'ring-2 ring-[var(--md-sys-color-primary)]' : ''
                    }`}
                  >
                    <md-ripple />
                    <div
                      className={`m3-editorial-media h-[170px] p-5 flex flex-col justify-between ${
                        idx === 0
                          ? 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]'
                          : idx === 1
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="tabular-nums text-xs font-bold">
                          {service.activeNodes}
                        </span>
                        <span className="tabular-nums text-sm font-extrabold">
                          {service.uptime}
                        </span>
                      </div>

                      <svg viewBox="0 0 220 72" className="w-full h-16" aria-hidden="true">
                        <path
                          d={pathD}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div className="m3-editorial-body">
                      <span className="m3-editorial-meta tabular-nums">
                        {service.responseMs} · {service.throughput}
                      </span>
                      <h3 className="m3-editorial-title">{service.name}</h3>
                      <p className="m3-editorial-desc">{service.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </M3RevealSection>

          {/* 3. Filterable Event Log Sample */}
          <M3RevealSection aria-label="نمونه گزارش رخدادهای سامانه">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
              <div>
                <h2 className="m3-section-heading">گزارش و ممیزی رخدادها</h2>
                <p className="m3-section-lead">
                  ثبت تمامی ارجاعات و همگام‌سازی‌های استانی با مهر زمانی دقیق و قابلیت فیلتر بر اساس بخش.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="فیلتر نوع رخداد"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] self-start"
              >
                {(['همه', 'وصول', 'کارتابل', 'سیستمی'] as LogCategory[]).map((cat) => {
                  const active = logFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLogFilter(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-2xl bg-[var(--md-sys-color-surface-container-low)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 text-right">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)] tabular-nums">
                      <span className="font-bold text-[var(--md-sys-color-on-surface)]">
                        استان {log.province}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{log.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{log.time}</span>
                    </div>
                    <p className="text-sm font-medium text-[var(--md-sys-color-on-surface)]">
                      {log.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold ${
                        log.status === 'موفق'
                          ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                          : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
                      }`}
                    >
                      <md-icon className="text-[16px]">
                        {log.status === 'موفق' ? 'check_circle' : 'warning'}
                      </md-icon>
                      {log.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </M3RevealSection>

          {/* 4. Direct Support Form + Quick Actions */}
          <M3RevealSection id="support-form-section" aria-label="فرم ارتباط با پشتیبانی" className="scroll-mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] p-7 sm:p-9">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)]">
                  ارسال مستقیم درخواست پشتیبانی یا دمو
                </h2>
                <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] mt-2 mb-6 leading-relaxed">
                  مشخصات تماس خود را ثبت کنید تا تیم فنی شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب در کوتاه‌ترین زمان با شما ارتباط بگیرد.
                </p>

                <form onSubmit={handleSupportSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="نام و نام خانوادگی / نام سازمان"
                      className="w-full rounded-2xl px-4 py-3.5 text-sm bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                    />
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="09123456789"
                      className="w-full rounded-2xl px-4 py-3.5 text-sm text-right tabular-nums bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                    />
                  </div>

                  <input
                    type="text"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    placeholder="استان یا واحد سازمانی (اختیاری)"
                    className="w-full rounded-2xl px-4 py-3.5 text-sm bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                  />

                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="شرح کوتاه درخواست یا موضوع پشتیبانی"
                    className="w-full rounded-2xl px-4 py-3.5 text-sm resize-none bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                  />

                  {formError && (
                    <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1 flex items-center gap-3">
                    <md-filled-button
                      type="submit"
                      className="hero-primary-btn"
                    >
                      <md-icon slot="icon">send</md-icon>
                      ثبت درخواست پشتیبانی
                    </md-filled-button>
                  </div>
                </form>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-2.5">
                {MACRO_GOALS.slice(2, 4).map((goal, idx) => (
                  <div
                    key={goal.id}
                    className={`rounded-[28px] p-7 flex-1 flex flex-col justify-between ${
                      idx === 0
                        ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                        : 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] grid place-items-center">
                        <md-icon className="text-[20px]">{goal.icon}</md-icon>
                      </span>
                      <span className="tabular-nums text-2xl font-extrabold">
                        {goal.kpiValue}
                      </span>
                    </div>
                    <div className="mt-4 text-right">
                      <h3 className="text-base font-bold">{goal.title}</h3>
                      <p className="text-xs sm:text-sm opacity-85 mt-1 leading-relaxed">
                        {goal.shortDesc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </M3RevealSection>
          </div>
        </div>
      </main>

      <SiteFooter onContactClick={onContactClick} />
    </>
  );
}
