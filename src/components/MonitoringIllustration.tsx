import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MONITORING_SERVICES } from '../data/mehrabData';
import { M3_EASING } from './M3Motion';
import { M3_EXPRESSIVE_SPRING } from './M3Shapes';

export function MonitoringIllustration() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const service = MONITORING_SERVICES[selectedIndex] ?? MONITORING_SERVICES[0];

  const chartWidth = 320;
  const chartHeight = 96;
  const stepX = chartWidth / (service.points.length - 1);
  const pathPoints = service.points.map((val, idx) => {
    const x = idx * stepX;
    const y = chartHeight - (val / 100) * chartHeight;
    return { x, y };
  });

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    return d;
  };

  const linePath = buildSmoothPath(pathPoints);
  const areaPath = `${linePath} L ${chartWidth} ${chartHeight + 10} L 0 ${chartHeight + 10} Z`;
  const lastPoint = pathPoints[pathPoints.length - 1];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Interactive Official M3 Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <md-chip-set aria-label="انتخاب سرویس برای نمایش سلامت زیرساخت">
          {MONITORING_SERVICES.map((item, idx) => (
            <md-filter-chip
              key={item.id}
              label={item.name}
              elevated
              selected={selectedIndex === idx}
              onClick={() => setSelectedIndex(idx)}
            />
          ))}
        </md-chip-set>
      </div>

      {/* Interactive Live Infrastructure Canvas — Dynamically Re-Themed via Material You Seed */}
      <div className="relative w-full rounded-[26px] bg-[var(--md-sys-color-surface-container)] p-5 sm:p-6 overflow-hidden transition-colors duration-300">
        {/* Expressive Rotating Organic Clover Backdrop Shape */}
        <motion.svg
          viewBox="0 0 100 100"
          animate={{ rotate: selectedIndex * 45 }}
          transition={M3_EXPRESSIVE_SPRING}
          className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 text-[var(--md-sys-color-tertiary-container)]/80 dark:text-[var(--md-sys-color-tertiary-container)]/40 transition-colors duration-300"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M50 4C66 4 74 16 74 26C84 26 96 34 96 50C96 66 84 74 74 74C74 84 66 96 50 96C34 96 26 84 26 74C16 74 4 66 4 50C4 34 16 26 26 26C26 16 34 4 50 4Z"
          />
        </motion.svg>

        {/* Top Bar: Service Identity + Animated Uptime KPI */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 rounded-[16px] bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] flex items-center justify-center shrink-0 transition-colors duration-300">
              <md-icon className="filled text-[22px]">monitoring</md-icon>
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  aria-label="سرویس فعال"
                  className="w-2.5 h-2.5 rounded-full bg-[var(--md-sys-color-tertiary)] shrink-0"
                />
                <span className="text-sm font-extrabold text-[var(--md-sys-color-on-surface)] truncate">
                  {service.name}
                </span>
              </div>
              <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate mt-0.5">
                {service.subtitle}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: M3_EASING.emphasizedDecelerate }}
              className="text-left shrink-0 tabular-nums"
            >
              <div className="text-xl sm:text-2xl font-black text-[var(--md-sys-color-tertiary)] leading-none">
                {service.uptime}
              </div>
              <div className="text-[11px] font-semibold text-[var(--md-sys-color-on-surface-variant)] mt-1">
                پایداری برخط
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Expressive Spring-Animated Dynamic Wavy Chart */}
        <div className="relative z-10 w-full py-2">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight + 14}`}
            className="w-full h-28 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="m3DynamicWaveFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--md-sys-color-tertiary)"
                  stopOpacity="0.30"
                />
                <stop
                  offset="100%"
                  stopColor="var(--md-sys-color-tertiary)"
                  stopOpacity="0.0"
                />
              </linearGradient>
            </defs>
            <motion.path
              animate={{ d: areaPath }}
              transition={M3_EXPRESSIVE_SPRING}
              fill="url(#m3DynamicWaveFill)"
            />
            <motion.path
              animate={{ d: linePath }}
              transition={M3_EXPRESSIVE_SPRING}
              fill="none"
              stroke="var(--md-sys-color-tertiary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {lastPoint && (
              <>
                <motion.circle
                  animate={{ cx: lastPoint.x, cy: lastPoint.y }}
                  transition={M3_EXPRESSIVE_SPRING}
                  r="11"
                  fill="var(--md-sys-color-tertiary)"
                  fillOpacity="0.22"
                />
                <motion.circle
                  animate={{ cx: lastPoint.x, cy: lastPoint.y }}
                  transition={M3_EXPRESSIVE_SPRING}
                  r="5.5"
                  fill="var(--md-sys-color-tertiary)"
                />
              </>
            )}
          </svg>
        </div>

        {/* Live Reactive Telemetry Strip — Pure Tonal Pills */}
        <AnimatePresence mode="wait">
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: M3_EASING.emphasizedDecelerate }}
            className="relative z-10 mt-3 grid grid-cols-3 gap-2.5 text-right tabular-nums"
          >
            <div className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] px-3.5 py-2.5 transition-colors duration-300">
              <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                تاخیر پاسخ
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[var(--md-sys-color-on-surface)] mt-0.5">
                {service.responseMs}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] px-3.5 py-2.5 transition-colors duration-300">
              <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                گره‌های فعال
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[var(--md-sys-color-on-surface)] mt-0.5">
                {service.activeNodes}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] px-3.5 py-2.5 transition-colors duration-300">
              <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)]">
                ظرفیت پردازش
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[var(--md-sys-color-on-surface)] mt-0.5 truncate">
                {service.throughput}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
