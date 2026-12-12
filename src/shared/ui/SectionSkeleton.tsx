import { HERO_SHELL } from '../styles/tailwind';

export function VideoStageSkeleton({
  className = '',
  darkSurface = false,
}: {
  className?: string;
  darkSurface?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`m3-shimmer pointer-events-none flex flex-col justify-between p-4 sm:p-6 ${
        darkSurface ? 'bg-[#1D2D6E]' : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-3 opacity-35">
        <span className="h-3 w-24 rounded-full bg-white/30" />
        <span className="h-3 w-12 rounded-full bg-white/25" />
      </div>
      <div className="mx-auto flex items-center justify-center gap-3 opacity-35">
        <span className="h-14 w-14 sm:h-20 sm:w-20 rounded-full bg-white/25" />
        <span className="h-16 w-20 sm:h-24 sm:w-28 rounded-[22px] bg-white/20" />
      </div>
      <div className="flex items-center justify-between opacity-30">
        <span className="h-10 w-10 rounded-full bg-white/30" />
        <span className="h-3 w-32 rounded-full bg-white/20" />
      </div>
    </div>
  );
}

export function PageSkeleton({ variant }: { variant: 'home' | 'get-started' | 'gallery' }) {
  if (variant === 'get-started') {
    return (
      <div className="w-full px-2 pt-2 pb-10" aria-busy="true" aria-label="در حال بارگذاری محتوا">
        <div className="m3-shimmer h-[360px] sm:h-[460px] w-full rounded-[24px] sm:rounded-[34px] p-6 sm:p-12 flex flex-col items-center justify-center gap-4">
          <div className="h-10 w-36 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)]/45" />
          <div className="h-10 w-56 sm:w-72 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)]/55" />
          <div className="h-4 w-72 sm:w-96 rounded-full bg-[var(--md-sys-color-surface-container-lowest)]/35" />
          <div className="mt-4 grid w-full max-w-4xl grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="h-20 rounded-[20px] bg-[var(--md-sys-color-surface-container-lowest)]/50" />
            <div className="h-20 rounded-[20px] bg-[var(--md-sys-color-surface-container-lowest)]/50" />
          </div>
        </div>

        <div className="mt-10 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <div className="m3-shimmer h-9 w-64 rounded-2xl" />
            <div className="m3-shimmer h-4 w-full rounded-full" />
            <div className="m3-shimmer h-4 w-5/6 rounded-full" />
            <div className="m3-shimmer h-56 lg:hidden w-full rounded-[22px]" />
            <div className="m3-shimmer h-20 w-full rounded-[20px]" />
            <div className="m3-shimmer h-20 w-full rounded-[20px]" />
          </div>
          <div className="hidden lg:block lg:col-span-6">
            <div className="m3-shimmer h-[500px] w-full rounded-[32px]" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'gallery') {
    return (
      <div className="w-full min-h-screen px-3 py-4 sm:px-6 sm:py-8 lg:px-10" aria-busy="true" aria-label="در حال بارگذاری گالری">
        <div className="mx-auto max-w-[1340px] flex flex-col gap-5">
          <div className="m3-shimmer h-24 w-full rounded-[22px] lg:hidden" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] p-0"
              >
                <div className="m3-shimmer aspect-[16/10] w-full rounded-[20px]" />
                <div className="p-4 space-y-2.5">
                  <div className="m3-shimmer h-3.5 w-24 rounded-full" />
                  <div className="m3-shimmer h-5 w-11/12 rounded-xl" />
                  <div className="m3-shimmer h-3.5 w-3/4 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={HERO_SHELL} aria-busy="true" aria-label="در حال بارگذاری صفحه">
      <div className="grid grid-cols-1 gap-2 lg:h-[516px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="m3-shimmer h-[280px] lg:h-full rounded-[24px] sm:rounded-[32px]" />
        <div className="m3-shimmer aspect-[160/137] sm:h-[360px] lg:h-full rounded-[24px] sm:rounded-[32px]" />
      </div>
    </div>
  );
}
