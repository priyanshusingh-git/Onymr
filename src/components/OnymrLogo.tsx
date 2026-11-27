import { cn } from '@/lib/utils';

interface OnymrLogoProps {
  className?: string;
  size?: number;
}

export function OnymrLogo({ className, size = 20 }: OnymrLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-label="Onymr Logo"
    >
      {/* Upper-left arc */}
      <path
        d="M 7.34 21 A 10 10 0 0 1 21 7.34"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Lower-right arc */}
      <path
        d="M 24.66 11 A 10 10 0 0 1 11 24.66"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Precision diagonal cipher slash */}
      <line
        x1="8.5"
        y1="23.5"
        x2="23.5"
        y2="8.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
