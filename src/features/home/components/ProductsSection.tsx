import { M3RevealSection } from '../../../shared/motion/M3Motion';
import { HOME_PRODUCTS_CONTENT, type HomeActionTarget } from '../home.content';

interface ProductsSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

export function ProductsSection({ onAction }: ProductsSectionProps) {
  const { featured, cards } = HOME_PRODUCTS_CONTENT;

  return (
    <M3RevealSection
      id={HOME_PRODUCTS_CONTENT.sectionId}
      aria-label={HOME_PRODUCTS_CONTENT.ariaLabel}
      className="scroll-mt-6"
    >
      <div className="mb-5">
        <h2 className="m3-section-heading">{HOME_PRODUCTS_CONTENT.heading}</h2>
        <p className="m3-section-lead">{HOME_PRODUCTS_CONTENT.lead}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onAction(featured.action)}
          className="m3-split-feature-card group"
        >
          <div className="m3-editorial-media min-h-[240px] md:min-h-[320px] bg-[var(--md-sys-color-primary-container)] overflow-hidden">
            <img
              src={featured.image}
              alt={featured.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 gap-2.5 text-right">
            <span className="m3-editorial-meta text-[var(--md-sys-color-primary)]">
              {featured.meta}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
              {featured.title}
            </h3>
            <p className="m3-editorial-desc max-w-lg">{featured.description}</p>
          </div>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onAction(card.action)}
              className="m3-editorial-card group"
            >
              <md-ripple />
              <div className="m3-editorial-media h-[230px] sm:h-[260px] bg-[var(--md-sys-color-surface-container-high)]">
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
      </div>
    </M3RevealSection>
  );
}
