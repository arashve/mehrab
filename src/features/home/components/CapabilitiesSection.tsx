import {
  M3RevealSection,
  M3ScrollCard,
  M3ScrollSequence,
} from '../../../shared/motion/M3Motion';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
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
import { SmartImage } from '../../../shared/ui/SmartMedia';
import {
  type HomeActionTarget,
  type HomeCapabilityWidgetCardContent,
} from '../home.content';

interface CapabilitiesSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

function renderWidgetPreview(card: HomeCapabilityWidgetCardContent) {
  return (
    <SmartImage
      src={card.image}
      alt={card.imageAlt}
      wrapperClassName={`${EDITORIAL_MEDIA} h-[176px] bg-[var(--md-sys-color-surface-container-high)]`}
      className={EDITORIAL_IMAGE}
    />
  );
}

export function CapabilitiesSection({ onAction }: CapabilitiesSectionProps) {
  const { home } = useSiteContent();
  const { visualCards, widgetCards } = home.capabilities;

  return (
    <M3RevealSection
      id={home.capabilities.sectionId}
      aria-label={home.capabilities.ariaLabel}
      className="scroll-mt-6"
    >
      <div className="mb-5">
        <h2 className={SECTION_HEADING}>{home.capabilities.heading}</h2>
        <p className={SECTION_LEAD}>{home.capabilities.lead}</p>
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
                <SmartImage
                  src={card.image}
                  alt={card.imageAlt}
                  wrapperClassName={`${EDITORIAL_MEDIA} h-[195px] bg-[var(--md-sys-color-surface-container-high)] sm:h-[230px] md:h-[250px]`}
                  className={EDITORIAL_IMAGE}
                />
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
