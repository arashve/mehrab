import { M3RevealSection } from '../../../shared/motion/M3Motion';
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
        <h2 className={SECTION_HEADING}>{HOME_PRODUCTS_CONTENT.heading}</h2>
        <p className={SECTION_LEAD}>{HOME_PRODUCTS_CONTENT.lead}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onAction(featured.action)}
          className="group relative grid w-full grid-cols-1 cursor-pointer overflow-hidden rounded-[30px] border-0 bg-[var(--md-sys-color-surface-container-low)] p-0 text-left text-[var(--md-sys-color-on-surface)] [transform-origin:center] [transition:background-color_240ms_cubic-bezier(0.2,0,0,1),border-radius_440ms_cubic-bezier(0.34,1.4,0.64,1),transform_380ms_cubic-bezier(0.34,1.4,0.64,1)] hover:rounded-[38px] hover:bg-[var(--md-sys-color-surface-container)] active:rounded-3xl focus-visible:[outline:3px_solid_var(--md-sys-color-primary)] focus-visible:outline-offset-2 md:min-h-[300px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-2.5"
        >


          <div className="flex min-h-[300px] w-full items-end justify-center gap-6 overflow-hidden rounded-[30px] bg-[var(--md-sys-color-primary-container)] px-7 py-5 md:col-[1] md:row-[1]">
            <img
              src="/assets/aistudio/Detailed_view-Web_1_34c104cc.png"
              alt="نمای دسکتاپ سامانه تحت وب مهرآب"
              referrerPolicy="no-referrer"
              className="block h-auto w-[min(68%,382px)] max-h-none object-contain object-bottom [transition:transform_500ms_cubic-bezier(0.34,1.4,0.64,1)] hover:scale-[1.02]"
            />
            <img
              src="/assets/aistudio/Device_frame_1__1_692cd81f.png"
              alt="نمای اپلیکیشن اندرویدی مهرآب"
              referrerPolicy="no-referrer"
              className="block h-auto w-[min(24%,136px)] max-h-none object-contain object-bottom [transition:transform_500ms_cubic-bezier(0.34,1.4,0.64,1)] hover:scale-[1.02]"
            />
          </div>
                 <div className="flex flex-col justify-center gap-2.5 p-7 text-right sm:p-10 md:col-[2] md:row-[1]">
            <span className={`${EDITORIAL_META} text-[var(--md-sys-color-primary)]`}>
              {featured.meta}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
              {featured.title}
            </h3>
            <p className={`${EDITORIAL_DESC} max-w-lg`}>{featured.description}</p>
          </div>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onAction(card.action)}
              className={EDITORIAL_CARD}
            >
              <md-ripple />
              <div className={`${EDITORIAL_MEDIA} h-[230px] bg-[var(--md-sys-color-surface-container-high)] sm:h-[260px]`}>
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
          ))}
        </div>
      </div>
    </M3RevealSection>
  );
}
