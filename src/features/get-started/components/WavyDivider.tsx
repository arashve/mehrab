export function WavyDivider() {
  return (
    <div className="my-12 flex justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 120 14"
        className="w-28 h-3.5 text-[var(--md-sys-color-primary)] opacity-55"
      >
        <path
          d="M2 7 Q 9 1, 16 7 T 30 7 T 44 7 T 58 7 T 72 7 T 86 7 T 100 7 T 114 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
