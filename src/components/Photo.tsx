import React from 'react';

// Illustrative architectural photos served locally from our own server (never presented as client projects):
// public/images/foto/<name> (640 & 1280 jpg) and public/images/dom-przekroj-<scene> (800 & 1376 webp).
// One helper so every photo gets responsive sizes for phones and wide screens.
const LOCAL_JPG_WIDTHS = [640, 1280];
const LOCAL_CUTAWAY_WIDTHS = [800, 1376];

const isCutaway = (id: string) => id.startsWith('/images/dom-przekroj-');

const photoUrl = (id: string, width: number) => {
  if (isCutaway(id)) return `${id}-${width}.webp`;
  return `${id}-${width}.jpg`;
};

const TRANSPARENT = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

interface PhotoProps {
  /** Local image base path: '/images/foto/<name>' or '/images/dom-przekroj-<scene>' */
  id: string;
  alt: string;
  className?: string;
  /** Widths offered to the browser (overridden automatically for local responsive pairs) */
  widths?: number[];
  /** How wide the photo shows, e.g. '(min-width: 768px) 50vw, 100vw' */
  sizes?: string;
  /** Load right away (photo visible on the first screen) */
  eager?: boolean;
  /** Only on screens 1024px and wider; phones load nothing */
  desktopOnly?: boolean;
}

export const Photo: React.FC<PhotoProps> = ({
  id,
  alt,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  eager = false,
  desktopOnly = false,
}) => {
  const widths = isCutaway(id) ? LOCAL_CUTAWAY_WIDTHS : LOCAL_JPG_WIDTHS;
  const srcSet = widths.map((w) => `${photoUrl(id, w)} ${w}w`).join(', ');
  const img = (
    <img
      src={desktopOnly ? TRANSPARENT : photoUrl(id, widths[widths.length - 1])}
      srcSet={desktopOnly ? undefined : srcSet}
      sizes={desktopOnly ? undefined : sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
  if (!desktopOnly) return img;
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={srcSet} sizes={sizes} />
      {img}
    </picture>
  );
};
