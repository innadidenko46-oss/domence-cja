import React from 'react';
import { CheckCircle2, FileText, Home, MapPin } from 'lucide-react';

// The four facts that lower the risk of writing to a new company. Shown under the main
// button on the home page and on the search landing pages.
const TRUST = [
  { icon: Home, text: 'Bezpłatne sprawdzenie domu' },
  { icon: FileText, text: 'Plan i\u00A0cena na piśmie' },
  { icon: CheckCircle2, text: 'Bez abonamentu' },
  { icon: MapPin, text: 'Warszawa i\u00A0okolice' },
];

export const TrustList: React.FC<{ className?: string; variant?: 'default' | 'graphite' | 'dark' }> = ({
  className = '',
  variant = 'default',
}) => {
  const isWide = variant === 'graphite';
  const isDark = variant === 'dark';
  return (
    <ul
      role="list"
      className={`grid grid-cols-1 sm:grid-cols-2 ${
        isWide ? 'lg:grid-cols-4 gap-x-6 gap-y-3 text-sm sm:text-base font-medium' : 'gap-x-6 gap-y-2.5 text-sm sm:text-[15px]'
      } ${isDark ? 'text-warm-200' : 'text-graphite-950'} ${className}`}
    >
      {TRUST.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2.5">
          <Icon className={`w-4 h-4 shrink-0 ${isDark ? 'text-lime-400' : 'text-graphite-950'}`} aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
};
