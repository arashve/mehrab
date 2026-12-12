import { type ReactNode, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  M3_EXPRESSIVE_SPRINGS,
  M3ScrollCard,
  M3ScrollSequence,
} from '../../../shared/motion/M3Motion';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import type { GetStartedRoleId } from '../getStarted.content';

interface RoleGuideBlockProps {
  onOpenAppPreview: () => void;
  mobileStage?: ReactNode;
}

export function RoleGuideBlock({ onOpenAppPreview, mobileStage }: RoleGuideBlockProps) {
  const [selectedRole, setSelectedRole] = useState<GetStartedRoleId>('field');
  const reducedMotion = useReducedMotion();
  const { about } = useSiteContent();
  const { androidField } = about.sections;
  const currentRole = androidField.roles[selectedRole];

  return (
    <>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
        {androidField.title}
      </h2>
      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-7 sm:leading-8">
        {androidField.lead}
      </p>

      {mobileStage}

      <div
        role="tablist"
        aria-label={androidField.tabListAriaLabel}
        className="mt-5 flex max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex items-center gap-1 p-1.5 rounded-full bg-[var(--md-sys-color-surface-container-low)]"
      >
        {(Object.keys(androidField.roles) as GetStartedRoleId[]).map((roleKey) => {
          const role = androidField.roles[roleKey];
          const active = selectedRole === roleKey;
          return (
            <button
              key={roleKey}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedRole(roleKey)}
              className={`relative shrink-0 flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)] ${
                active
                  ? 'text-[var(--md-sys-color-on-secondary-container)]'
                  : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="get-started-role-pill"
                  transition={M3_EXPRESSIVE_SPRINGS.snappy}
                  className="absolute inset-0 rounded-full bg-[var(--md-sys-color-secondary-container)]"
                />
              )}
              <md-icon className="relative z-10 text-[17px]">{role.icon}</md-icon>
              <span className="relative z-10">{role.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedRole}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={M3_EXPRESSIVE_SPRINGS.spatial}
          className="mt-4 sm:mt-5"
        >
          <M3ScrollSequence className="flex flex-col gap-2.5">
            {currentRole.steps.map((step) => (
              <M3ScrollCard key={step.num}>
                <div className="group rounded-[20px] sm:rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-4 sm:p-5 flex items-start gap-3 sm:gap-3.5">
                  <span className="tabular-nums grid h-9 w-9 shrink-0 place-items-center rounded-[14px] bg-[var(--md-sys-color-primary-container)] text-xs font-extrabold text-[var(--md-sys-color-on-primary-container)] transition-[border-radius,transform,background-color] duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:rounded-full">
                    {step.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                      {step.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </M3ScrollCard>
            ))}
          </M3ScrollSequence>
        </motion.div>
      </AnimatePresence>

      <div className="mt-5">
        <button
          type="button"
          onClick={onOpenAppPreview}
          className="group relative overflow-hidden inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] px-5 py-2.5 text-xs sm:text-sm font-bold cursor-pointer min-h-[44px] transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <md-ripple />
          <md-icon className="text-[18px]">android</md-icon>
          <span>{androidField.previewButtonLabel}</span>
          <md-icon className="text-[17px] transition-transform duration-300 group-hover:-translate-x-1">
            arrow_back
          </md-icon>
        </button>
      </div>
    </>
  );
}
