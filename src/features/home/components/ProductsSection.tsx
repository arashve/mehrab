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
} from '../../../shared/styles/tailwind';
import { SmartImage } from '../../../shared/ui/SmartMedia';
import type { HomeActionTarget } from '../home.content';

interface ProductsSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function ProductsSection({ onAction }: ProductsSectionProps) {
  const { home } = useSiteContent();
  const { featured, cards } = home.products;

  return (
    <M3RevealSection
      id={home.products.sectionId}
      aria-label={home.products.ariaLabel}
      className="scroll-mt-15"
    >
      <div className="mb-5 sm:mb-7 mt-3 sm:mt-10">
        <h2 className={SECTION_HEADING}>{home.products.heading}</h2>
      </div>

      <M3ScrollSequence className="flex flex-col gap-2.5">
        <M3ScrollCard>
          <button
            type="button"
            onClick={() => onAction(featured.action)}
            className="relative grid w-full grid-cols-1 cursor-pointer overflow-hidden rounded-[24px] sm:rounded-[30px] border-0 bg-[var(--md-sys-color-surface-container-low)] p-0 text-left text-[var(--md-sys-color-on-surface)] focus-visible:[outline:3px_solid_var(--md-sys-color-primary)] focus-visible:outline-offset-2 md:min-h-[300px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-2.5"
          >
            <SmartImage
              src={featured.image}
              alt={featured.imageAlt}
              priority
              wrapperClassName="relative flex h-[205px] sm:h-[260px] md:min-h-[300px] md:h-auto w-full items-center justify-center overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[var(--md-sys-color-primary-container)] md:col-[1] md:row-[1]"
              className="block h-full w-full object-cover object-center"
            />
            <div className="flex flex-col justify-center gap-2 p-5 text-right sm:gap-2.5 sm:p-8 md:col-[2] md:row-[1] md:p-10">
              <span className={`${EDITORIAL_META} text-[var(--md-sys-color-primary)]`}>
                {featured.meta}
              </span>
              <h3 className="text-lg sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                {featured.title}
              </h3>
              <p className={`${EDITORIAL_DESC} max-w-lg`}>{featured.description}</p>
            </div>
          </button>
        </M3ScrollCard>

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {cards.map((card) => (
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
                  wrapperClassName={`${EDITORIAL_MEDIA} h-[195px] bg-[var(--md-sys-color-surface-container-high)] sm:h-[240px] md:h-[260px]`}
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
      </M3ScrollSequence>
    </M3RevealSection>
  );
}
