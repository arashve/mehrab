import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';
import {
  GET_STARTED_SECTIONS_CONTENT,
  type GetStartedRoleId,
} from '../getStarted.content';

export function RoleGuideBlock() {
  const [selectedRole, setSelectedRole] = useState<GetStartedRoleId>('sales');
  const { salesAfterSales } = GET_STARTED_SECTIONS_CONTENT;
  const currentRole = salesAfterSales.roles[selectedRole];

  return (
    <>
      <h2 className="text-3xl sm:text-4xl font-bold text-[var(--md-sys-color-on-surface)]">
        {salesAfterSales.title}
      </h2>
      <p className="mt-4 text-sm sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-8">
        {salesAfterSales.lead}
      </p>

      <div
        role="tablist"
        aria-label={salesAfterSales.tabListAriaLabel}
        className="mt-5 inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[var(--md-sys-color-surface-container-low)]"
      >
        {(Object.keys(salesAfterSales.roles) as GetStartedRoleId[]).map((roleKey) => {
          const role = salesAfterSales.roles[roleKey];
          const active = selectedRole === roleKey;
          return (
            <button
              key={roleKey}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedRole(roleKey)}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={M3_EXPRESSIVE_SPRINGS.spatial}
          className="mt-5 space-y-2.5"
        >
          {currentRole.steps.map((step) => (
            <div
              key={step.num}
              className="group rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-5 flex items-start gap-3.5"
            >
              <span className="tabular-nums grid h-9 w-9 shrink-0 place-items-center rounded-[14px] bg-[var(--md-sys-color-primary-container)] text-xs font-extrabold text-[var(--md-sys-color-on-primary-container)] transition-[border-radius,transform,background-color] duration-400 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:rounded-[22px]">
                {step.num}
              </span>
              <div>
                <div className="text-sm font-bold text-[var(--md-sys-color-on-surface)]">
                  {step.title}
                </div>
                <p className="text-xs sm:text-sm text-[var(--md-sys-color-on-surface-variant)] mt-1 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
