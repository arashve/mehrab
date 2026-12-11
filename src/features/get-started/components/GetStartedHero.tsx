import { HERO_SHELL } from '../../../shared/styles/tailwind';
import { MaterialShapeGlyph } from '../../../shared/shapes/MaterialShape';
import { GET_STARTED_HERO_CONTENT, type GetStartedSectionId } from '../getStarted.content';

interface GetStartedHeroProps {
  onJumpToSection: (id: GetStartedSectionId) => void;
}

export function GetStartedHero({ onJumpToSection }: GetStartedHeroProps) {
  return (
    <div className={HERO_SHELL}>
      <section
        aria-label={GET_STARTED_HERO_CONTENT.ariaLabel}
        className="relative isolate flex min-h-[calc(100svh-16px)] items-center justify-center overflow-hidden rounded-[28px] bg-[var(--md-sys-color-primary-container)] px-4 py-10 sm:rounded-[34px] sm:px-8 sm:py-12 lg:px-10 lg:py-14"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={GET_STARTED_HERO_CONTENT.bannerImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#101A4C]/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <div className="mb-5 flex items-center justify-center gap-2" aria-hidden="true">
            <MaterialShapeGlyph shape="Sunny" className="h-12 w-12 shrink-0 text-white/90" />
            <MaterialShapeGlyph shape="Oval" className="h-12 w-12 shrink-0 text-white/90" />
            <MaterialShapeGlyph
              shape="Cookie9Sided"
              className="h-12 w-12 shrink-0 text-white/90"
            />
          </div>

          <h1
            className="m-0 text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl"
          >
            {GET_STARTED_HERO_CONTENT.title}
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-relaxed text-white/90 sm:text-base"
          >
            {GET_STARTED_HERO_CONTENT.subtitle}
          </p>

          <div
            className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-2.5 text-right sm:grid-cols-2"
          >
            {GET_STARTED_HERO_CONTENT.jumpCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onJumpToSection(card.id)}
                className="group relative flex min-h-[108px] cursor-pointer flex-col justify-center overflow-hidden rounded-[24px] bg-[var(--md-sys-color-surface-container-lowest)] px-6 py-5 text-right text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="relative z-10 text-base font-bold leading-snug sm:text-lg">
                  {card.title}
                </span>
                <span className="relative z-10 mt-1 text-xs leading-relaxed text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-on-secondary-container)] sm:text-sm">
                  {card.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
