import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Check } from 'lucide-react';
import { Photo } from './Photo.tsx';

interface PageHeaderProps {
  /** Short name of the page in the breadcrumb */
  badge: string;
  title: string;
  description: React.ReactNode;
  /** Local image base path ('/images/foto/<name>'), shown on wide screens */
  image?: string;
  /** Also show the photo on phones, under the text (pages where the photo is the subject) */
  imageOnPhones?: boolean;
  imageAlt?: string;
  /** Smaller header without photo, for task pages like the enquiry */
  compact?: boolean;
  /** Concise grounded facts shown along a clean bottom architectural hairline */
  highlights?: string[];
  children?: React.ReactNode;
}

// The page title is set from src/data/pages.json (RouteMeta and the build), not here.
export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  image,
  imageOnPhones = false,
  imageAlt = '',
  compact = false,
  highlights,
  children,
}) => {
  const hasPhoto = Boolean(image && !compact);

  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-graphite-950 text-warm-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 85% at 78% 25%, rgba(235, 193, 102, 0.065), transparent 72%)',
        }}
      />

      <div
        className={`relative max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 ${
          hasPhoto
            ? 'grid lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center py-9 sm:py-12 lg:py-14'
            : compact
              ? 'py-7 sm:py-9'
              : 'py-9 sm:py-11 lg:py-13'
        }`}
      >
        <div className={`${hasPhoto ? 'lg:col-span-6' : 'max-w-4xl'} hero-stagger`}>
          <nav aria-label="Jesteś tutaj" className={compact ? 'mb-2.5' : 'mb-4'}>
            <ol role="list" className="flex flex-wrap items-center gap-2 text-sm text-warm-300">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 min-h-10 hover:text-warm-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-[4px]"
                >
                  <Home className="w-4 h-4 text-warm-300" aria-hidden="true" />
                  <span>Strona główna</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-4 h-4 text-white/35" />
              </li>
              <li aria-current="page" className="font-semibold text-lime-400">
                {badge}
              </li>
            </ol>
          </nav>

          <h1
            className={`font-display ${
              compact
                ? 'text-2xl sm:text-3xl lg:text-4xl'
                : 'text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-5xl'
            } font-extrabold tracking-[-0.02em] leading-[1.09] text-warm-50 ${hasPhoto ? 'max-w-2xl' : 'max-w-3xl'}`}
          >
            {title}
          </h1>

          <p className="mt-4 text-base sm:text-lg max-w-[56ch] leading-relaxed text-warm-200">{description}</p>

          {children}

          {highlights && highlights.length > 0 && (
            <ul
              role="list"
              className="mt-7 pt-5 border-t border-white/12 flex flex-wrap gap-x-7 gap-y-2.5 text-sm sm:text-[15px] text-warm-200"
            >
              {highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0 text-lime-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hasPhoto && image && (
          <div className={`${imageOnPhones ? '' : 'hidden '}lg:block lg:col-span-6 hero-media`}>
            <div className="rounded-md overflow-hidden border border-white/15 bg-graphite-900 shadow-lg aspect-[16/10] lg:max-h-[380px] w-full">
              {/* Usually wide screens only: phones don't download it. On the first screen, so not lazy */}
              <Photo
                id={image}
                alt={imageAlt}
                sizes="(min-width: 1024px) 48vw, 100vw"
                desktopOnly={!imageOnPhones}
                eager
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
