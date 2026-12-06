import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS, M3RevealSection } from '../../../shared/motion/M3Motion';
import { SECTION_HEADING, SECTION_LEAD } from '../../../shared/styles/tailwind';
import { SUPPORT_LOGS_CONTENT, type LogCategory } from '../support.content';

export function AuditLogsSection() {
  const [logFilter, setLogFilter] = useState<LogCategory>('همه');

  const filteredLogs = SUPPORT_LOGS_CONTENT.logs.filter(
    (entry) => logFilter === 'همه' || entry.category === logFilter
  );

  return (
    <M3RevealSection aria-label={SUPPORT_LOGS_CONTENT.ariaLabel}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <h2 className={SECTION_HEADING}>{SUPPORT_LOGS_CONTENT.heading}</h2>
          <p className={SECTION_LEAD}>{SUPPORT_LOGS_CONTENT.lead}</p>
        </div>

        <div
          role="tablist"
          aria-label={SUPPORT_LOGS_CONTENT.tabListAriaLabel}
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[var(--md-sys-color-surface-container-low)] self-start"
        >
          {SUPPORT_LOGS_CONTENT.categories.map((cat) => {
            const active = logFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLogFilter(cat)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[var(--md-sys-color-on-secondary-container)]'
                    : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="support-log-pill"
                    transition={M3_EXPRESSIVE_SPRINGS.snappy}
                    className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {filteredLogs.map((log) => (
            <motion.div
              layout
              key={log.id}
              initial={{ opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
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
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </M3RevealSection>
  );
}
