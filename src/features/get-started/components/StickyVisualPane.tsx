import { AnimatePresence, motion } from 'motion/react';
import { M3_EASING } from '../../../shared/motion/M3Motion';
import { MaterialShape } from '../../../shared/shapes/MaterialShape';
import {
  STICKY_VISUAL_PANE_CONTENT,
  type GetStartedSectionId,
} from '../getStarted.content';

interface StickyVisualPaneProps {
  activeSection: GetStartedSectionId;
  onOpenAppPreview: () => void;
  onOpenWebPreview: () => void;
}

export function StickyVisualPane({
  activeSection,
  onOpenAppPreview,
  onOpenWebPreview,
}: StickyVisualPaneProps) {
  const {
    overviewTech,
    intelligenceReporting,
    salesAfterSales,
    gisCustomization,
    securityMonitoring,
  } = STICKY_VISUAL_PANE_CONTENT;

  return (
    <div className="w-full h-full rounded-[28px] overflow-hidden relative transition-colors duration-500">
      <AnimatePresence mode="wait">
        {activeSection === 'overview-tech' && (
          <motion.div
            key="vis-overview"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>{overviewTech.tag}</span>
              <span className="tabular-nums">{overviewTech.counter}</span>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4">
              <div className="w-64 h-64 sm:w-72 sm:h-72 relative grid place-items-center text-[var(--md-sys-color-primary)]">
                <MaterialShape active />
                <img
                  src={overviewTech.logo}
                  alt="لوگوی مهرآب"
                  referrerPolicy="no-referrer"
                  className="relative z-10 w-28 h-auto object-contain"
                />
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">{overviewTech.title}</div>
              <p className="text-xs opacity-80 leading-relaxed">{overviewTech.description}</p>
            </div>
          </motion.div>
        )}

        {activeSection === 'intelligence-reporting' && (
          <motion.div
            key="vis-intel"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>{intelligenceReporting.tag}</span>
              <span className="tabular-nums">{intelligenceReporting.counter}</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-4 my-4">
              <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
                <div className="h-24 rounded-3xl bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] p-4 flex flex-col justify-between">
                  <md-icon>{intelligenceReporting.tiles[0].icon}</md-icon>
                  <span className="text-xs font-bold">{intelligenceReporting.tiles[0].label}</span>
                </div>
                <div className="h-24 rounded-full bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)] p-4 flex flex-col items-center justify-center gap-1">
                  <md-icon>{intelligenceReporting.tiles[1].icon}</md-icon>
                  <span className="text-xs font-bold">{intelligenceReporting.tiles[1].label}</span>
                </div>
                <div className="h-24 rounded-3xl bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] p-4 flex flex-col justify-between">
                  <md-icon>{intelligenceReporting.tiles[2].icon}</md-icon>
                  <span className="text-xs font-bold">{intelligenceReporting.tiles[2].label}</span>
                </div>
              </div>
              <div className="w-full max-w-sm rounded-3xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] p-5 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold">{intelligenceReporting.cardTitle}</div>
                  <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                    {intelligenceReporting.cardSubtitle}
                  </div>
                </div>
                <md-icon className="text-[var(--md-sys-color-secondary)]">insights</md-icon>
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">{intelligenceReporting.title}</div>
              <p className="text-xs opacity-85 leading-relaxed">
                {intelligenceReporting.description}
              </p>
            </div>
          </motion.div>
        )}

        {activeSection === 'sales-after-sales' && (
          <motion.div
            key="vis-sales"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>{salesAfterSales.tag}</span>
              <span className="tabular-nums">{salesAfterSales.counter}</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-2.5 my-4 max-w-sm mx-auto w-full">
              {salesAfterSales.steps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="tabular-nums w-8 h-8 rounded-xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] grid place-items-center text-xs font-extrabold shrink-0">
                    {step.step}
                  </span>
                  <div className="min-w-0 text-right">
                    <div className="text-xs font-bold truncate">{step.title}</div>
                    <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {step.outcome}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">{salesAfterSales.title}</div>
              <p className="text-xs opacity-85 leading-relaxed">{salesAfterSales.description}</p>
            </div>
          </motion.div>
        )}

        {activeSection === 'gis-customization' && (
          <motion.div
            key="vis-gis"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>{gisCustomization.tag}</span>
              <span className="tabular-nums">{gisCustomization.counter}</span>
            </div>

            <button
              type="button"
              onClick={onOpenWebPreview}
              className="group my-4 rounded-2xl overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] text-right cursor-pointer"
            >
              <div className="h-7 bg-[var(--md-sys-color-surface-container)] flex items-center gap-1.5 px-3">
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--md-sys-color-outline-variant)]" />
              </div>
              <img
                src={gisCustomization.image}
                alt={gisCustomization.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-64 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">{gisCustomization.title}</div>
              <p className="text-xs opacity-85 leading-relaxed">{gisCustomization.description}</p>
            </div>
          </motion.div>
        )}

        {activeSection === 'security-monitoring' && (
          <motion.div
            key="vis-security"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.36, ease: M3_EASING.emphasizedDecelerate }}
            className="w-full h-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] p-10 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>{securityMonitoring.tag}</span>
              <span className="tabular-nums">{securityMonitoring.counter}</span>
            </div>

            <div className="flex-1 flex items-center justify-center my-4">
              <button
                type="button"
                onClick={onOpenAppPreview}
                className="group w-[200px] rounded-[26px] overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] cursor-pointer"
              >
                <img
                  src={securityMonitoring.image}
                  alt={securityMonitoring.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="text-right space-y-1">
              <div className="text-lg font-bold">{securityMonitoring.title}</div>
              <p className="text-xs opacity-85 leading-relaxed">{securityMonitoring.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
