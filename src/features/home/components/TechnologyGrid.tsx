import { motion, useReducedMotion } from 'motion/react';
import { M3_EXPRESSIVE_SPRINGS } from '../../../shared/motion/M3Motion';
import { SmartImage } from '../../../shared/ui/SmartMedia';

interface TechnologyItem {
  id: string;
  title: string;
  description: string;
}

interface TechnologyGridProps {
  items: TechnologyItem[];
  active: boolean;
}

/** Visual preview of the smart, secure and extensible platform card. */
export function TechnologyGrid({ items, active }: TechnologyGridProps) {
  const reducedMotion = useReducedMotion();
  const spring = reducedMotion ? { duration: 0 } : M3_EXPRESSIVE_SPRINGS.spatial;

  return (
    <motion.div
      aria-label="قابلیت‌های فناوری مهرآب"
      animate={active && !reducedMotion ? { scale: 1.012 } : { scale: 1 }}
      transition={spring}
      className="relative h-65 w-full shrink-0 overflow-hidden rounded-[28px] bg-[#dbe3ff]"
    >
      <SmartImage
        src="/assets/aistudio/mehrab-blue-sculptures.jpeg"
        alt="اشکال انتزاعی آبی؛ نماد پلتفرم هوشمند، امن و توسعه‌پذیر مهرآب"
        wrapperClassName="h-full w-full overflow-hidden"
        className="h-full w-full object-cover"
        priority
      />

      <div className="sr-only">
        {items.map((item) => (
          <span key={item.id}>
            {item.title}: {item.description}
          </span>
        ))}
      </div>
    </motion.div>
  );
}