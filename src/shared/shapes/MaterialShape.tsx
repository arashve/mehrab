import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'motion/react';
import { materialShapeMorphs, materialShapeScale } from '../../data/material-shapes.generated';

// تنظیمات استاندارد چرخش و دگرگونی شکل متریال ۳ (LoadingIndicator)
const MORPH_INTERVAL = 650;
const ROTATION_DURATION = 4666;
const omega = Math.sqrt(200);
const dampedOmega = omega * Math.sqrt(1 - 0.6 ** 2);

const springResponse = (seconds: number) =>
  1 -
  Math.exp(-0.6 * omega * seconds) *
    (Math.cos(dampedOmega * seconds) + 0.75 * Math.sin(dampedOmega * seconds));

const endResponse = springResponse(MORPH_INTERVAL / 1000);

function shapePath(index: number, progress: number) {
  const { start, end } = materialShapeMorphs[index];
  const points = start.map((point, i) => point + (end[i] - point) * progress);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (let i = 0; i < points.length; i += 2) {
    minX = Math.min(minX, points[i]);
    maxX = Math.max(maxX, points[i]);
    minY = Math.min(minY, points[i + 1]);
    maxY = Math.max(maxY, points[i + 1]);
  }

  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  const scale = materialShapeScale * 94;
  const point = (i: number) =>
    `${((points[i] - centerX) * scale + 50).toFixed(3)} ${((points[i + 1] - centerY) * scale + 50).toFixed(3)}`;

  let path = `M ${point(0)}`;
  for (let i = 0; i < points.length; i += 8) {
    path += ` C ${point(i + 2)} ${point(i + 4)} ${point(i + 6)}`;
  }
  return `${path} Z`;
}

const initialPath = shapePath(0, 0);

const materialShapePaths = {
  Sunny: shapePath(0, 0),
  Cookie4Sided: shapePath(0, 1),
  Oval: shapePath(1, 1),
  SoftBurst: shapePath(2, 1),
  Cookie9Sided: shapePath(3, 1),
  Pentagon: shapePath(4, 1),
  Pill: shapePath(5, 1),
} as const;

export type MaterialShapeName = keyof typeof materialShapePaths;

export function MaterialShapeGlyph({
  shape,
  className,
}: {
  shape: MaterialShapeName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path d={materialShapePaths[shape]} fill="currentColor" />
    </svg>
  );
}

export function MaterialShape({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();
  const path = useMotionValue(initialPath);
  const rotation = useMotionValue(0);

  useEffect(() => {
    if (!active || reducedMotion) {
      path.set(initialPath);
      rotation.set(0);
      return;
    }

    let frame = 0;
    let elapsed = 0;
    let previousTime: number | undefined;

    const tick = (time: number) => {
      if (previousTime !== undefined) elapsed += Math.min(time - previousTime, 64);
      previousTime = time;
      const step = Math.floor(elapsed / MORPH_INTERVAL);
      const localTime = elapsed % MORPH_INTERVAL;
      const progress = springResponse(localTime / 1000) / endResponse;
      path.set(shapePath(step % materialShapeMorphs.length, progress));
      rotation.set((step + progress) * 90 + (elapsed * 360) / ROTATION_DURATION);
      frame = requestAnimationFrame(tick);
    };

    const updateVisibility = () => {
      cancelAnimationFrame(frame);
      previousTime = undefined;
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, [active, reducedMotion, path, rotation]);

  return (
    <motion.svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox="0 0 100 100"
      style={{ rotate: rotation }}
      aria-hidden="true"
      focusable="false"
    >
      <motion.path d={path} fill="currentColor" />
    </motion.svg>
  );
}
