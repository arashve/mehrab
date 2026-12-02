import React, { useState } from 'react';
import { MEHRAB_LOGO_PATH } from '../data/mehrabData';

export const M3_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.85,
};

export const M3_EXPRESSIVE_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 20,
  mass: 0.8,
};

/**
 * Material You Expressive 12-Scallop "Soft Burst" Badge
 * Gently rotates & scales with spring bounce on parent group hover.
 */
export function M3ScallopedBadge({
  children,
  className = 'w-16 h-16',
  tone = 'primary',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'primary' | 'tertiary';
}) {
  const fillClass =
    tone === 'primary'
      ? 'text-[var(--md-sys-color-primary)] dark:text-[var(--md-sys-color-primary-container)]'
      : 'text-[var(--md-sys-color-tertiary)] dark:text-[var(--md-sys-color-tertiary-container)]';

  const iconColorClass =
    tone === 'primary'
      ? 'text-[var(--md-sys-color-on-primary)] dark:text-[var(--md-sys-color-on-primary-container)]'
      : 'text-[var(--md-sys-color-on-tertiary)] dark:text-[var(--md-sys-color-on-tertiary-container)]';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full ${fillClass} transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[30deg] group-hover:scale-110`}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M50 3.5C54.2 3.5 57.5 7.4 61.5 8.5C65.5 9.6 70.3 7.7 73.7 10.2C77.1 12.7 77.7 17.8 80.5 20.9C83.3 24 88.4 24.9 90.6 28.5C92.8 32.1 90.6 36.8 91.5 40.9C92.4 45 96.5 48.1 96.5 52.3C96.5 56.5 92.4 59.6 91.5 63.7C90.6 67.8 92.8 72.5 90.6 76.1C88.4 79.7 83.3 80.6 80.5 83.7C77.7 86.8 77.1 91.9 73.7 94.4C70.3 96.9 65.5 95 61.5 96.1C57.5 97.2 54.2 99.5 50 99.5C45.8 99.5 42.5 97.2 38.5 96.1C34.5 95 29.7 96.9 26.3 94.4C22.9 91.9 22.3 86.8 19.5 83.7C16.7 80.6 11.6 79.7 9.4 76.1C7.2 72.5 9.4 67.8 8.5 63.7C7.6 59.6 3.5 56.5 3.5 52.3C3.5 48.1 7.6 45 8.5 40.9C9.4 36.8 7.2 32.1 9.4 28.5C11.6 24.9 16.7 24 19.5 20.9C22.3 17.8 22.9 12.7 26.3 10.2C29.7 7.7 34.5 9.6 38.5 8.5C42.5 7.4 45.8 3.5 50 3.5Z"
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center ${iconColorClass}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Material You Expressive 4-Leaf Clover Badge
 */
export function M3CloverBadge({
  children,
  className = 'w-16 h-16',
  tone = 'tertiary',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'primary' | 'tertiary';
}) {
  const fillClass =
    tone === 'tertiary'
      ? 'text-[var(--md-sys-color-tertiary)] dark:text-[var(--md-sys-color-tertiary-container)]'
      : 'text-[var(--md-sys-color-primary)] dark:text-[var(--md-sys-color-primary-container)]';

  const iconColorClass =
    tone === 'tertiary'
      ? 'text-[var(--md-sys-color-on-tertiary)] dark:text-[var(--md-sys-color-on-tertiary-container)]'
      : 'text-[var(--md-sys-color-on-primary)] dark:text-[var(--md-sys-color-on-primary-container)]';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full ${fillClass} transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[24deg] group-hover:scale-110`}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M50 4C66 4 74 16 74 26C84 26 96 34 96 50C96 66 84 74 74 74C74 84 66 96 50 96C34 96 26 84 26 74C16 74 4 66 4 50C4 34 16 26 26 26C26 16 34 4 50 4Z"
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center ${iconColorClass}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Material You Expressive Squircle Badge
 */
export function M3SquircleBadge({
  children,
  className = 'w-16 h-16',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-[var(--md-sys-color-primary)] dark:text-[var(--md-sys-color-primary-container)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-12 group-hover:scale-110"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M50 4C82 4 96 18 96 50C96 82 82 96 50 96C18 96 4 82 4 50C4 18 18 4 50 4Z"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[var(--md-sys-color-on-primary)] dark:text-[var(--md-sys-color-on-primary-container)]">
        {children}
      </div>
    </div>
  );
}

/**
 * Company Logo component with resilient SVG fallback.
 */
export function MehrabLogo({ className = 'w-9 h-9' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={className}
        aria-label="لوگوی مهرآب"
      >
        <path
          d="M6 17C14 17 20 10 27 12C23 18 16 21 8 20L6 17Z"
          fill="currentColor"
        />
        <path
          d="M10 24C18 24 24 18 31 20C27 26 20 29 12 28L10 24Z"
          fill="currentColor"
        />
        <path
          d="M14 31C22 31 28 26 35 28C32 34 25 36 16 35L14 31Z"
          fill="currentColor"
        />
        <path
          d="M39 18C43 22 44 29 38 35C35 31 35 23 39 18Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <img
      src={MEHRAB_LOGO_PATH}
      alt="لوگوی شرکت توسعه سازه‌های اطلاعاتی نوین مهرآب"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
}
