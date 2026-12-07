import { M3RevealSection } from '../../../shared/motion/M3Motion';
import {
  EDITORIAL_BODY,
  EDITORIAL_CARD,
  EDITORIAL_DESC,
  EDITORIAL_MEDIA,
  EDITORIAL_TITLE,
  SECTION_HEADING,
  SECTION_LEAD,
} from '../../../shared/styles/tailwind';
import { HOME_GOALS_CYCLE_CONTENT, type HomeActionTarget } from '../home.content';

interface GoalsCycleSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function GoalsCycleSection({ onAction }: GoalsCycleSectionProps) {
  const { goals, steps } = HOME_GOALS_CYCLE_CONTENT;

  return (
    <M3RevealSection aria-label={HOME_GOALS_CYCLE_CONTENT.ariaLabel}>
      <div className="mb-5">
        <h2 className={SECTION_HEADING}>{HOME_GOALS_CYCLE_CONTENT.heading}</h2>
        <p className={SECTION_LEAD}>{HOME_GOALS_CYCLE_CONTENT.lead}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-12">
        {goals.map((goal) => (
          <button
            key={goal.id}
            type="button"
            onClick={() => onAction('get-started')}
            className={EDITORIAL_CARD}
          >
            <md-ripple />
            <div
              className={`${EDITORIAL_MEDIA} h-[200px] p-7 flex flex-col justify-between ${
                goal.tone === 'secondary'
                  ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                  : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`w-11 h-11 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] grid place-items-center ${
                    goal.tone === 'secondary'
                      ? 'text-[var(--md-sys-color-secondary)]'
                      : 'text-[var(--md-sys-color-tertiary)]'
                  }`}
                >
                  <md-icon className="text-[22px]">{goal.icon}</md-icon>
                </span>
                <span className="tabular-nums text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {goal.kpiValue}
                </span>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold opacity-80">{goal.kpiLabel}</div>
                <div className="text-sm font-bold mt-1">{goal.metric}</div>
              </div>
            </div>
            <div className={EDITORIAL_BODY}>
              <h3 className={EDITORIAL_TITLE}>{goal.title}</h3>
              <p className={EDITORIAL_DESC}>{goal.shortDesc}</p>
            </div>
          </button>
        ))}
      </div>

     
    </M3RevealSection>
  );
}
