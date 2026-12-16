import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children?: React.ReactNode;
  className?: string;
  /** Optional stagger delay in milliseconds (e.g. 80, 160) */
  delay?: number;
  /** 'rise' fades and rises smoothly; 'line' draws a horizontal architectural rule */
  variant?: 'rise' | 'line';
}

// Always renders visible in SSR/prerendered HTML and under prefers-reduced-motion.
// After hydration, blocks currently below the viewport gently settle into place on scroll.
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'rise',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const rect = el.getBoundingClientRect();
    // Elements already in view stay immediately visible without a flicker
    if (rect.top < window.innerHeight * 0.94) return;

    setState('hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('visible');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === 'line' ? 'lux-line' : 'lux-reveal';
  const style = delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      data-reveal={state === 'idle' ? undefined : state}
      style={style}
      className={`${baseClass} ${className}`}
    >
      {children}
    </div>
  );
};
