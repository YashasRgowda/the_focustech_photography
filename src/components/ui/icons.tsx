import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Solid play triangle (fill follows the className / currentColor) */
export const PlayIcon = (props: IconProps) => (
  <svg viewBox="0 0 12 14" aria-hidden="true" {...props}>
    <path d="M0 0l12 7-12 7z" />
  </svg>
);

/** Outline icons: style with fill-none stroke-current */
export const ArrowRightIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

/** Map pin teardrop */
export const PinIcon = (props: IconProps) => (
  <svg viewBox="0 0 14 19" aria-hidden="true" {...props}>
    <path d="M7 0C3.13 0 0 3.13 0 7c0 5.25 7 12 7 12s7-6.75 7-12c0-3.87-3.13-7-7-7z" fill="currentColor" />
    <circle cx="7" cy="7" r="2.6" fill="#f6f1ea" />
  </svg>
);
