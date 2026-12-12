import { useSiteContent } from '../../../shared/content/SiteContentProvider';
import type { GalleryCategoryId } from '../gallery.content';

interface GalleryCategoryFiltersProps {
  activeCategory: GalleryCategoryId;
  counts: Record<GalleryCategoryId, number>;
  onSelectCategory: (category: GalleryCategoryId) => void;
}

export function GalleryCategoryFilters({
  activeCategory,
  counts,
  onSelectCategory,
}: GalleryCategoryFiltersProps) {
  const { gallery } = useSiteContent();
  const categories = gallery.categories;
  return (
    <md-chip-set
      aria-label={gallery.copy.sidebarAriaLabel}
      className="flex flex-nowrap overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0 gap-2 [--md-filter-chip-label-text-font:var(--md-ref-typeface-plain)]"
    >
      {categories.map((category) => (
        <md-filter-chip
          key={category.id}
          label={`${category.label} · ${counts[category.id].toLocaleString('fa-IR')}`}
          selected={activeCategory === category.id}
          onClick={() => onSelectCategory(category.id)}
          className="shrink-0 [--md-filter-chip-container-shape:16px]"
        >
          <md-icon slot="icon">{category.icon}</md-icon>
        </md-filter-chip>
      ))}
    </md-chip-set>
  );
}
