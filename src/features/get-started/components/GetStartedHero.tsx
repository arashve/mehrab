import { HERO_SHELL } from '../../../shared/styles/tailwind';
import { MaterialShapeGlyph } from '../../../shared/shapes/MaterialShape';
import { SmartImage } from '../../../shared/ui/SmartMedia';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import type { GetStartedSectionId } from '../getStarted.content';

interface GetStartedHeroProps {
  onJumpToSection: (id: GetStartedSectionId) => void;
}

export function GetStartedHero({ onJumpToSection }: GetStartedHeroProps) {
  const { about } = useSiteContent();
  const hero = about.hero;
  return (
    <div className={HERO_SHELL}>
      <section
        aria-label={hero.ariaLabel}
        className="relative isolate flex min-h-[calc(100svh-84px)] items-center justify-center overflow-hidden rounded-[24px] bg-[var(--md-sys-color-primary-container)] px-4 py-7 sm:min-h-[calc(100svh-24px)] sm:rounded-[34px] sm:px-8 sm:py-12 lg:px-10 lg:py-14"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <SmartImage
            src={hero.bannerImage}
            alt=""
            priority
            wrapperClassName="relative h-full w-full overflow-hidden"
            className="block h-full w-full object-cover"
          />
          <div className="absolute inset-0 z-10 bg-[#101A4C]/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2 sm:mb-5" aria-hidden="true">
            <MaterialShapeGlyph shape="Sunny" className="h-9 w-9 shrink-0 text-white/90 sm:h-12 sm:w-12" />
            <MaterialShapeGlyph shape="Oval" className="h-9 w-9 shrink-0 text-white/90 sm:h-12 sm:w-12" />
            <MaterialShapeGlyph
              shape="Cookie9Sided"
              className="h-9 w-9 shrink-0 text-white/90 sm:h-12 sm:w-12"
            />
          </div>

          <h1
            className="m-0 text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-7xl"
          >
            {hero.title}
          </h1>

          <p
            className="mx-auto mt-3 max-w-2xl text-xs font-medium leading-relaxed text-white/90 sm:mt-4 sm:text-base"
          >
            {hero.subtitle}
          </p>

          <div
            className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-2 text-right sm:mt-8 sm:grid-cols-2 sm:gap-2.5"
          >
            {hero.jumpCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onJumpToSection(card.id)}
                className="group relative flex min-h-[78px] cursor-pointer flex-col justify-center overflow-hidden rounded-[20px] bg-[var(--md-sys-color-surface-container-lowest)] px-4 py-3.5 text-right text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[108px] sm:rounded-[24px] sm:px-6 sm:py-5"
              >
                <span className="relative z-10 text-sm font-bold leading-snug sm:text-lg">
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
