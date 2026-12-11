import {
  M3RevealSection,
  M3ScrollCard,
  M3ScrollSequence,
} from '../../../shared/motion/M3Motion';
import {
  EDITORIAL_BODY,
  EDITORIAL_CARD,
  EDITORIAL_DESC,
  EDITORIAL_IMAGE,
  EDITORIAL_MEDIA,
  EDITORIAL_META,
  EDITORIAL_TITLE,
  SECTION_HEADING,
  SECTION_LEAD,
} from '../../../shared/styles/tailwind';
import {
  HOME_CAPABILITIES_CONTENT,
  type HomeActionTarget,
  type HomeCapabilityWidgetCardContent,
} from '../home.content';

interface CapabilitiesSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

function renderWidgetPreview(card: HomeCapabilityWidgetCardContent) {
  return (
    <div className={`${EDITORIAL_MEDIA} h-[176px] bg-[var(--md-sys-color-surface-container-high)]`}>
      <img
        src={card.image}
        alt={card.imageAlt}
        referrerPolicy="no-referrer"
        className={EDITORIAL_IMAGE}
      />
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
        <h2 className={SECTION_HEADING}>{HOME_CAPABILITIES_CONTENT.heading}</h2>
        <p className={SECTION_LEAD}>{HOME_CAPABILITIES_CONTENT.lead}</p>
      </div>

      <M3ScrollSequence className="flex flex-col gap-2.5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {visualCards.map((card) => (
            <M3ScrollCard key={card.id}>
              <button
                type="button"
                onClick={() => onAction(card.action)}
                className={EDITORIAL_CARD}
              >
                <md-ripple />
                <div className={`${EDITORIAL_MEDIA} h-[220px] bg-[var(--md-sys-color-surface-container-high)] sm:h-[250px]`}>
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className={EDITORIAL_IMAGE}
                  />
                </div>
                <div className={EDITORIAL_BODY}>
                  <span
                    className={`${EDITORIAL_META} ${
                      card.metaTone === 'primary'
                        ? 'text-[var(--md-sys-color-primary)]'
                        : 'text-[var(--md-sys-color-secondary)]'
                    }`}
                  >
                    {card.meta}
                  </span>
                  <h3 className={EDITORIAL_TITLE}>{card.title}</h3>
                  <p className={EDITORIAL_DESC}>{card.description}</p>
                </div>
              </button>
            </M3ScrollCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
          {widgetCards.map((card) => (
            <M3ScrollCard key={card.id}>
              <button
                type="button"
                onClick={() => onAction(card.action)}
                className={EDITORIAL_CARD}
              >
                <md-ripple />
                {renderWidgetPreview(card)}
                <div className={EDITORIAL_BODY}>
                  <h3 className={EDITORIAL_TITLE}>{card.title}</h3>
                  <p className={EDITORIAL_DESC}>{card.description}</p>
                </div>
              </button>
            </M3ScrollCard>
          ))}
        </div>
      </M3ScrollSequence>
    </M3RevealSection>
  );
}
