import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpLeft } from 'lucide-react';
import { M3_EASING, M3RevealSection, M3ScrollCard, M3ScrollSequence } from '../../../shared/motion/M3Motion';
import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import { SECTION_HEADING } from '../../../shared/styles/tailwind';
import { SmartImage } from '../../../shared/ui/SmartMedia';
import type { HomeActionTarget } from '../home.content';
import { TechnologyGrid } from './TechnologyGrid';

interface ProductsSectionProps {
  onAction: (target: HomeActionTarget) => void;
}

const cardClass = 'group relative w-full overflow-hidden rounded-[28px] border-0 p-0 text-right text-[var(--md-sys-color-on-surface)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]';
const descriptionClass = 'm-0 text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]';

export function ProductsSection({ onAction }: ProductsSectionProps) {
  const { home } = useSiteContent();
  const { featured, showcase } = home.products;
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [technologyHovered, setTechnologyHovered] = useState(false);
  const [technologyFocused, setTechnologyFocused] = useState(false);
  const animateNumber = (hovered || focused) && !reducedMotion;

  return (
    <M3RevealSection id={home.products.sectionId} aria-label={home.products.ariaLabel} className="scroll-mt-15">
      <div className="mb-5 mt-3 sm:mb-7 sm:mt-10">
        <h2 className={SECTION_HEADING}>{home.products.heading}</h2>
      </div>
      <M3ScrollSequence className="flex flex-col gap-2.5">
        <M3ScrollCard>
          <button
            type="button"
            onClick={() => onAction(featured.action)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`${cardClass} grid bg-[var(--md-sys-color-surface-container-low)] md:grid-cols-2`}
          >
            <div
              className="flex min-h-[230px] items-center justify-center gap-5 rounded-[28px] bg-[#ece8f5] px-6 py-8 dark:bg-[var(--md-sys-color-secondary-container)]/50 sm:gap-7 md:min-h-[280px]"
              aria-hidden="true"
            >
              <div className="flex w-[190px] shrink-0 flex-col gap-1.5 sm:w-[224px]">
                {showcase.provinceTags.map((tag, index) => {
                  if (index === 0) {
                    return (
                      <span
                        key={tag}
                        className="flex items-center rounded-full bg-[#625489] px-4 py-2 text-right text-xs font-medium leading-tight text-white dark:bg-[var(--md-sys-color-primary)] dark:text-[var(--md-sys-color-on-primary)] sm:px-5 sm:text-[13px]"
                      >
                        {tag}
                      </span>
                    );
                  }

                  if (index === 1) {
                    return (
                      <div
                        key={tag}
                        className="flex flex-col justify-center rounded-[14px] border border-[#6e6978] bg-transparent px-4 py-2.5 text-right dark:border-[var(--md-sys-color-outline)] sm:px-5 sm:py-3"
                      >
                        <span className="text-xs font-medium leading-snug text-[#1d1b20] dark:text-[var(--md-sys-color-on-surface)] sm:text-[13px]">
                          {tag}
                        </span>
                        <span className="mt-0.5 text-[11px] font-normal leading-snug text-[#49454f] dark:text-[var(--md-sys-color-on-surface-variant)]">
                          {showcase.provinceHighlightSubtitle}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <span
                      key={tag}
                      className="flex items-center rounded-[14px] bg-[#e5d8ff] px-4 py-3 text-right text-xs font-medium leading-tight text-[#211a31] dark:bg-[var(--md-sys-color-tertiary-container)] dark:text-[var(--md-sys-color-on-tertiary-container)] sm:px-5 sm:text-[13px]"
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
              <div className="flex shrink-0 flex-col items-center gap-1">
                <span className="text-xs font-normal tracking-wide text-[#49454f] dark:text-[var(--md-sys-color-on-secondary-container)] sm:text-sm">
                  {showcase.provinceLabel}
                </span>
                <span
                  className="block h-[1em] overflow-hidden text-[76px] font-normal leading-none text-[#49454f] dark:text-[var(--md-sys-color-on-secondary-container)] sm:text-[88px]"
                  dir="ltr"
                >
                  {animateNumber ? (
                    <motion.span
                      className="block"
                      initial={{ y: 0 }}
                      animate={{ y: '-88.8888889%' }}
                      transition={{ duration: 0.9, ease: M3_EASING.emphasizedDecelerate }}
                    >
                      {Array.from({ length: 9 }, (_, number) => (
                        <span className="block h-[1em]" key={number}>
                          {number.toLocaleString('fa-IR')}
                        </span>
                      ))}
                    </motion.span>
                  ) : (
                    '۸'
                  )}
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
              <span className="text-xs font-semibold text-[var(--md-sys-color-primary)]">{featured.meta}</span>
              <h3 className="m-0 text-2xl font-bold leading-relaxed">{featured.title}</h3>
              <p className={descriptionClass}>{featured.description}</p>
              <ArrowUpLeft className="mt-1 self-end text-[var(--md-sys-color-primary)]" size={22} aria-hidden="true" />
            </div>
          </button>
        </M3ScrollCard>

        <div className="grid grid-cols-1 items-stretch gap-2.5 md:grid-cols-2">
          <M3ScrollCard className="h-full">
            <button
              type="button"
              onClick={() => onAction('get-started')}
              onMouseEnter={() => setTechnologyHovered(true)}
              onMouseLeave={() => setTechnologyHovered(false)}
              onFocus={() => setTechnologyFocused(true)}
              onBlur={() => setTechnologyFocused(false)}
              className={`${cardClass} flex h-full flex-col bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-secondary-container)]/60 focus-visible:bg-[var(--md-sys-color-secondary-container)]/60 motion-safe:transition-colors motion-safe:duration-300`}
            >
              <TechnologyGrid items={showcase.technologies} active={technologyHovered || technologyFocused} />
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="m-0 text-xl font-bold leading-relaxed">{showcase.technologyTitle}</h3>
                <p className={descriptionClass}>{showcase.technologyDescription}</p>
                <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs font-semibold text-[var(--md-sys-color-primary)]">{showcase.technologyAction}<ArrowUpLeft size={20} aria-hidden="true" /></span>
              </div>
            </button>
          </M3ScrollCard>
          <M3ScrollCard className="h-full">
            <button type="button" onClick={() => onAction('contact')} className={`${cardClass} flex h-full flex-col bg-[var(--md-sys-color-surface-container-low)] hover:bg-[var(--md-sys-color-secondary-container)]/60 focus-visible:bg-[var(--md-sys-color-secondary-container)]/60 motion-safe:transition-colors motion-safe:duration-300`}>
              <SmartImage src="/assets/home/services-brand-banner.png" alt="نشان مهرآب در میان اشکال برجسته آبی و یاسی" wrapperClassName="h-[240px] w-full shrink-0 overflow-hidden rounded-[28px] sm:h-[288px]" className="h-full w-full object-cover" />
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="m-0 text-xl font-bold leading-relaxed">{showcase.servicesTitle}</h3>
                <p className={descriptionClass}>{showcase.servicesDescription}</p>
                <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs font-semibold text-[var(--md-sys-color-primary)]">{showcase.servicesAction}<ArrowUpLeft size={20} aria-hidden="true" /></span>
              </div>
            </button>
          </M3ScrollCard>
        </div>
      </M3ScrollSequence>
    </M3RevealSection>
  );
}
