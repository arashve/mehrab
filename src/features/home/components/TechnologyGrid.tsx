import { motion, useReducedMotion } from 'motion/react';
import { BrainCircuit, Cpu, MapPinned, ShieldCheck } from 'lucide-react';
import { M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';

const icons = { security: ShieldCheck, ai: BrainCircuit, gis: MapPinned, 'modern-tech': Cpu };
const restingSlots = [0, 1, 2, 3];
const activeSlots = [3, 0, 1, 2];

interface TechnologyGridProps {
  items: { id: string; title: string; description: string }[];
  active: boolean;
}

/** All four tiles rearrange together when the containing card is active. */
export function TechnologyGrid({ items, active }: TechnologyGridProps) {
  const reducedMotion = useReducedMotion();
  const slots = active ? activeSlots : restingSlots;
  const transition = reducedMotion ? { duration: 0 } : M3_EXPRESSIVE_SPRINGS.spatial;

  return (
    <div
      aria-label="قابلیت‌های فناوری مهرآب"
      className="grid h-[260px] w-full shrink-0 gap-2 rounded-[28px] bg-[var(--md-sys-color-primary)]/8 p-3 sm:p-4"
      style={{ gridTemplateColumns: active ? '0.95fr 1.05fr' : '1.05fr 0.95fr', gridTemplateRows: '1fr 1fr' }}
    >
      {items.map((item, index) => {
        const Icon = icons[item.id as keyof typeof icons] ?? Cpu;
        const slot = slots[index] ?? index;
        return (
          <motion.div
            key={item.id}
            layout={!reducedMotion}
            transition={transition}
            style={{ gridColumn: slot % 2 + 1, gridRow: Math.floor(slot / 2) + 1 }}
            className={`flex min-h-0 min-w-0 flex-col justify-center gap-2 rounded-[18px] p-3 text-right ${index === 0 ? 'bg-[var(--md-sys-color-primary)] text-white' : index === 1 ? 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]' : 'border border-[var(--md-sys-color-primary)]/15 bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-primary)]'}`}
          >
            <motion.div layout={!reducedMotion ? 'position' : false} transition={transition} className="flex items-center gap-2">
              <Icon size={20} className="shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span className="text-xs font-bold leading-5">{item.title}</span>
            </motion.div>
            <motion.span layout={!reducedMotion ? 'position' : false} transition={transition} className={`text-[11px] leading-[1.65] ${index === 0 ? 'text-white/85' : 'text-[var(--md-sys-color-on-surface-variant)]'}`}>
              {item.description}
            </motion.span>
          </motion.div>
        );
      })}
    </div>
  );
}
