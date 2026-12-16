import React from 'react';
import { TAGLINE } from '../brand/brand.mjs';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  // 'dark' = dark ink for light backgrounds, 'light' = warm white for dark bands
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
}

const LOGO_WIDTH = 1318;
const LOGO_HEIGHT = 198;

// Rendered heights in px; width follows the 1318x198 artwork aspect ratio.
const HEIGHT_CLASSES = {
  sm: 'h-8 sm:h-9 lg:h-[38px]',
  md: 'h-9 sm:h-10',
  lg: 'h-11 sm:h-12',
};

const SUBTITLE_CLASSES = {
  sm: 'text-[11px]',
  md: 'text-xs',
  lg: 'text-sm',
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'light',
  showSubtitle = true,
}) => {
  const isLight = variant === 'light';
  const src = isLight ? '/brand/domence-logo-light.svg' : '/brand/domence-logo-dark.svg';

  return (
    <div className={`inline-flex flex-col items-start gap-1.5 select-none ${className}`}>
      <img
        src={src}
        alt="domence.pl by add"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        decoding="async"
        className={`block shrink-0 w-auto max-w-full ${HEIGHT_CLASSES[size]}`}
      />

      {showSubtitle && (
        <span
          className={`font-sans font-semibold leading-none whitespace-nowrap ${
            isLight ? 'text-warm-300' : 'text-graphite-800'
          } ${SUBTITLE_CLASSES[size]}`}
        >
          {TAGLINE}
        </span>
      )}
    </div>
  );
};
