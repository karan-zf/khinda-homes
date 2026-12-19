interface IconProps {
  size?: number;
  className?: string;
}

export const ArrowRight = ({ size = 14, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M2.5 8h10.5M9 4l4 4-4 4" />
  </svg>
);

export const ArrowUpRight = ({ size = 14, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
  </svg>
);

export const ArrowDown = ({ size = 16, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 2.5v10.5M4 9l4 4 4-4" />
  </svg>
);

export const ChevronLeft = ({ size = 20, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const ChevronRight = ({ size = 20, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const CloseIcon = ({ size = 20, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const CheckIcon = ({ size = 14, className }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 8.5l3.2 3.2L13 4.8" />
  </svg>
);
