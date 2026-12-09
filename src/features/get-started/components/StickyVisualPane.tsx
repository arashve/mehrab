import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  M3_EASING,
  M3_EXPRESSIVE_SPRINGS,
} from '../../../shared/motion/M3Motion';
import { MaterialShape } from '../../../shared/shapes/MaterialShape';
import {
  STICKY_VISUAL_PANE_CONTENT,
  type GetStartedSectionId,
} from '../getStarted.content';

interface StickyVisualPaneProps {
  activeSection: GetStartedSectionId;
  onJumpToSection: (id: GetStartedSectionId) => void;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}

const SECTION_SURFACE_CLASS: Record<GetStartedSectionId, string> = {
  'overview-tech':
    'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]',
  'web-reporting':
    'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]',
  'android-field':
    'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]',
  'gis-customization':
    'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]',
  'security-monitoring':
    'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]',
};

export function StickyVisualPane({
  activeSection,
  onJumpToSection,
  onOpenAppPreview,
  onOpenWebPreview,
}: StickyVisualPaneProps) {
  const reducedMotion = useReducedMotion();
  const {
    stationOrder,
    overviewTech,
    webReporting,
    androidField,
    gisCustomization,
    securityMonitoring,
  } = STICKY_VISUAL_PANE_CONTENT;

  const activeMeta =
    activeSection === 'overview-tech'
      ? overviewTech
      : activeSection === 'web-reporting'
        ? webReporting
        : activeSection === 'android-field'
          ? androidField
          : activeSection === 'gis-customization'
            ? gisCustomization
            : securityMonitoring;

  return (
    <div
      className={`w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden relative flex flex-col justify-between p-6 sm:p-9 transition-colors duration-500 ${SECTION_SURFACE_CLASS[activeSection]}`}
    >
      {/* نوار بالای پنل چسبان: عنوان ماژول، نقاط پرش سریع و شمارنده پیشرفت */}
      <div className="relative z-20 flex items-center justify-between gap-3">
        <span className="text-xs font-bold opacity-85 truncate">{activeMeta.tag}</span>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5" role="group" aria-label="انتخاب ایستگاه بصری">
            {stationOrder.map((station) => {
              const isCurrent = station.id === activeSection;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => onJumpToSection(station.id)}
                  aria-label={`رفتن به بخش ${station.label}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-full"
                >
                  <motion.span
                    layout
                    transition={M3_EXPRESSIVE_SPRINGS.snappy}
                    className={`block h-2 rounded-full transition-opacity ${
                      isCurrent
                        ? 'w-6 bg-current opacity-95'
                        : 'w-2 bg-current opacity-30 hover:opacity-65'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-xs font-extrabold tabular-nums opacity-80">
            {activeMeta.counter}
          </span>
        </div>
      </div>

      {/* صحنه بصری مرکزی همگام با ایستگاه فعال */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <AnimatePresence mode="wait">
          {activeSection === 'overview-tech' && (
            <motion.div
              key="vis-overview"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: -10 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="relative w-full h-full flex items-center justify-center"
            >
              <div className="w-56 h-56 sm:w-72 sm:h-72 relative grid place-items-center text-[var(--md-sys-color-primary)]">
                <MaterialShape active />
                <img
                  src={overviewTech.logo}
                  alt="لوگوی مهرآب"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-24 sm:w-28 h-auto object-contain"
                />
              </div>

              {/* نشانگرهای پیرامونی ۴ ماژول اصلی */}
              <div className="hidden sm:grid grid-cols-2 gap-x-48 gap-y-32 absolute inset-0 place-items-center pointer-events-none">
                {overviewTech.satellites.map((sat, idx) => (
                  <motion.div
                    key={sat.label}
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      ...M3_EXPRESSIVE_SPRINGS.spatial,
                      delay: 0.08 + idx * 0.05,
                    }}
                    className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] px-3.5 py-2 flex items-center gap-2 shadow-sm"
                  >
                    <md-icon className="text-[18px] text-[var(--md-sys-color-primary)]">
                      {sat.icon}
                    </md-icon>
                    <span className="text-xs font-bold">{sat.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'web-reporting' && (
            <motion.div
              key="vis-web"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: -10 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="w-full max-w-sm flex flex-col items-center justify-center gap-3.5"
            >
              <div className="grid grid-cols-3 gap-3 w-full">
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 16, rotate: -4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ ...M3_EXPRESSIVE_SPRINGS.spatial, delay: 0.04 }}
                  className="h-24 rounded-3xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] p-4 flex flex-col justify-between"
                >
                  <md-icon>{webReporting.tiles[0].icon}</md-icon>
                  <span className="text-xs font-bold">{webReporting.tiles[0].label}</span>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.86 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...M3_EXPRESSIVE_SPRINGS.spatial, delay: 0.1 }}
                  className="h-24 rounded-full bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)] p-4 flex flex-col items-center justify-center gap-1"
                >
                  <md-icon>{webReporting.tiles[1].icon}</md-icon>
                  <span className="text-xs font-bold">{webReporting.tiles[1].label}</span>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 16, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ ...M3_EXPRESSIVE_SPRINGS.spatial, delay: 0.16 }}
                  className="h-24 rounded-3xl bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] p-4 flex flex-col justify-between"
                >
                  <md-icon>{webReporting.tiles[2].icon}</md-icon>
                  <span className="text-xs font-bold">{webReporting.tiles[2].label}</span>
                </motion.div>
              </div>

              <motion.button
                type="button"
                whileHover={reducedMotion ? undefined : { y: -3 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={M3_EXPRESSIVE_SPRINGS.snappy}
                onClick={onOpenWebPreview}
                className="group relative overflow-hidden w-full rounded-[24px] bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-5 flex items-center justify-between gap-3 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
              >
                <md-ripple />
                <div>
                  <div className="text-sm font-bold">{webReporting.cardTitle}</div>
                  <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-1">
                    {webReporting.cardSubtitle}
                  </div>
                </div>
                <span className="w-10 h-10 rounded-2xl group-hover:rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] grid place-items-center shrink-0 transition-[border-radius] duration-300">
                  <md-icon>insights</md-icon>
                </span>
              </motion.button>
            </motion.div>
          )}

          {activeSection === 'android-field' && (
            <motion.div
              key="vis-android"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: -10 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="w-full max-w-sm flex flex-col justify-center gap-2.5"
            >
              {androidField.steps.map((step, idx) => (
                <motion.button
                  key={step.step}
                  type="button"
                  onClick={onOpenAppPreview}
                  initial={reducedMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...M3_EXPRESSIVE_SPRINGS.spatial, delay: idx * 0.06 }}
                  className="group rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] hover:bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] px-4 py-3 flex items-center gap-3 text-right cursor-pointer transition-colors"
                >
                  <span className="tabular-nums w-8 h-8 rounded-xl group-hover:rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] grid place-items-center text-xs font-extrabold shrink-0 transition-[border-radius] duration-300">
                    {step.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold truncate">{step.title}</div>
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {step.outcome}
                    </div>
                  </div>
                  <md-icon className="text-[18px] text-[var(--md-sys-color-tertiary)] opacity-70 shrink-0">
                    android
                  </md-icon>
                </motion.button>
              ))}
            </motion.div>
          )}

          {activeSection === 'gis-customization' && (
            <motion.div
              key="vis-gis"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: -10 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="w-full max-w-md"
            >
              <button
                type="button"
                onClick={onOpenWebPreview}
                className="group w-full rounded-[22px] overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
              >
                <div className="h-8 bg-[var(--md-sys-color-surface-container)] flex items-center justify-between px-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                    <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                    <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                  </div>
                  <span className="text-[11px] font-bold text-[var(--md-sys-color-primary)] flex items-center gap-1">
                    <md-icon className="text-[15px]">location_on</md-icon>
                    {gisCustomization.pinLabel}
                  </span>
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src={gisCustomization.image}
                    alt={gisCustomization.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 sm:h-64 object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.05,0.7,0.1,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </button>
            </motion.div>
          )}

          {activeSection === 'security-monitoring' && (
            <motion.div
              key="vis-security"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95, y: -10 }}
              transition={M3_EXPRESSIVE_SPRINGS.spatial}
              className="w-full flex items-center justify-center gap-4 sm:gap-6"
            >
              <button
                type="button"
                onClick={onOpenAppPreview}
                className="group w-[170px] sm:w-[195px] rounded-[26px] overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
              >
                <img
                  src={securityMonitoring.image}
                  alt={securityMonitoring.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block transition-transform duration-500 ease-[cubic-bezier(0.05,0.7,0.1,1)] group-hover:scale-[1.04]"
                />
              </button>

              <div className="hidden sm:flex flex-col gap-3 w-44">
                {securityMonitoring.metrics.map((metric, idx) => (
                  <motion.div
                    key={metric.title}
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.08 + idx * 0.08,
                      ease: M3_EASING.emphasizedDecelerate,
                    }}
                    className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-4 text-right"
                  >
                    <md-icon className="text-[20px] text-[var(--md-sys-color-primary)]">
                      {metric.icon}
                    </md-icon>
                    <div className="text-xs font-bold mt-2">{metric.title}</div>
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                      {metric.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* عنوان و توضیح کوتاه ایستگاه فعال */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`caption-${activeSection}`}
          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: M3_EASING.standard }}
          className="relative z-20 text-right space-y-1"
        >
          <div className="text-base sm:text-lg font-bold">{activeMeta.title}</div>
          <p className="text-xs opacity-85 leading-relaxed">{activeMeta.description}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
