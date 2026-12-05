import { M3RevealSection } from '../../../shared/motion/M3Motion';
import {
  HOME_CAPABILITIES_CONTENT,
  type HomeActionTarget,
  type HomeCapabilityWidgetCardContent,
} from '../home.content';

interface CapabilitiesSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

function renderWidgetPreview(card: HomeCapabilityWidgetCardContent) {
  if (card.kind === 'workflow') {
    return (
      <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-primary-container)] flex items-center justify-center p-5">
        <div className="flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
          <span className="px-4 py-2.5 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-xs font-bold flex items-center gap-1.5">
            <md-icon className="text-[17px]">check</md-icon>
            {card.badgeText}
          </span>
          <span className="w-10 h-10 rounded-full bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] grid place-items-center">
            <md-icon className="text-[18px]">expand_more</md-icon>
          </span>
        </div>
      </div>
    );
  }

  if (card.kind === 'offline') {
    return (
      <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-secondary-container)] flex items-center justify-center p-5">
        <div className="flex items-center gap-4 text-[var(--md-sys-color-on-secondary-container)] transition-transform duration-300 group-hover:scale-105">
          <svg viewBox="0 0 120 32" className="w-28 h-8" aria-hidden="true">
            <path
              d="M4 16 Q 18 4, 32 16 T 60 16 T 88 16 L 116 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="w-10 h-10 rounded-full border-4 border-[var(--md-sys-color-secondary)] border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="m3-editorial-media h-[176px] bg-[var(--md-sys-color-tertiary-container)] flex items-center justify-center p-5">
      <div className="flex items-center gap-1.5 bg-[var(--md-sys-color-surface-container-lowest)] p-1.5 rounded-full transition-transform duration-300 group-hover:scale-105">
        {(card.tags ?? []).map((tag, index) => (
          <span
            key={tag}
            className={
              index === 0
                ? 'px-3.5 py-1.5 rounded-full bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] text-xs font-bold'
                : 'px-3 py-1.5 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]'
            }
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CapabilitiesSection({ onAction }: CapabilitiesSectionProps) {
  const { visualCards, widgetCards } = HOME_CAPABILITIES_CONTENT;

  return (
    <M3RevealSection
      id={HOME_CAPABILITIES_CONTENT.sectionId}
      aria-label={HOME_CAPABILITIES_CONTENT.ariaLabel}
      className="scroll-mt-6"
    >
      <div className="mb-5">
        <h2 className="m3-section-heading">{HOME_CAPABILITIES_CONTENT.heading}</h2>
        <p className="m3-section-lead">{HOME_CAPABILITIES_CONTENT.lead}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {visualCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onAction(card.action)}
              className="m3-editorial-card group"
            >
              <md-ripple />
              <div className="m3-editorial-media h-[220px] sm:h-[250px] bg-[var(--md-sys-color-surface-container-high)]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="m3-editorial-body">
                <span
                  className={`m3-editorial-meta ${
                    card.metaTone === 'primary'
                      ? 'text-[var(--md-sys-color-primary)]'
                      : 'text-[var(--md-sys-color-secondary)]'
                  }`}
                >
                  {card.meta}
                </span>
                <h3 className="m3-editorial-title">{card.title}</h3>
                <p className="m3-editorial-desc">{card.description}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
          {widgetCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onAction(card.action)}
              className="m3-editorial-card group"
            >
              <md-ripple />
              {renderWidgetPreview(card)}
              <div className="m3-editorial-body">
                <h3 className="m3-editorial-title">{card.title}</h3>
                <p className="m3-editorial-desc">{card.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </M3RevealSection>
  );
}
