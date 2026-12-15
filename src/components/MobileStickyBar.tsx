import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ClipboardList, Phone, Send } from 'lucide-react';
import { SITE, CTA, telHref } from '../config/site.ts';

// Pages that already are the form the bar points to
const FORM_PAGES = ['/zapytanie'];

export const MobileStickyBar: React.FC = () => {
  const { pathname } = useLocation();
  // "/zapytanie/" is the same page as "/zapytanie"
  const path = pathname.replace(/\/+$/, '') || '/';
  const isHome = path === '/';

  // On the home page the hero already has the same button: show the bar once it scrolls away
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }

    const heroCta = document.querySelector<HTMLElement>('[data-hero-cta="true"]');
    if (heroCta && typeof IntersectionObserver !== 'undefined') {
      const updateFromRect = () => {
        const rect = heroCta.getBoundingClientRect();
        setPastHero(rect.bottom <= 68);
      };
      updateFromRect();
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 68);
        },
        { rootMargin: '-68px 0px 0px 0px', threshold: 0 },
      );
      observer.observe(heroCta);
      return () => observer.disconnect();
    }

    const onScroll = () => setPastHero(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  if (FORM_PAGES.includes(path)) return null;
  if (isHome && !pastHero) return null;

  // From sm up the header shows the same button, so the bar is for phones only
  return (
    <aside
      aria-label="Szybki kontakt"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden border-t p-3 backdrop-blur-xl shadow-2xl bg-graphite-950/95 border-white/15"
    >
      <div className="flex items-center gap-2">
        {SITE.phone && (
          <a
            href={telHref(SITE.phone)}
            className="min-h-11 px-4 rounded-[6px] border text-sm font-semibold flex items-center justify-center gap-1.5 bg-graphite-900 border-white/20 text-warm-50 active:bg-graphite-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <Phone className="w-4 h-4 text-lime-400" aria-hidden="true" />
            <span>Zadzwoń</span>
          </a>
        )}
        {SITE.telegram && (
          <a
            href={SITE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 px-4 rounded-[6px] border text-sm font-semibold flex items-center justify-center gap-1.5 bg-graphite-900 border-white/20 text-warm-50 active:bg-graphite-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <Send className="w-4 h-4 text-lime-400" aria-hidden="true" />
            <span>Telegram</span>
            <span className="sr-only"> (otwiera się w{'\u00A0'}nowej karcie)</span>
          </a>
        )}
        <Link
          to="/zapytanie"
          className="flex-1 min-w-0 min-h-11 px-3 rounded-[6px] bg-lime-400 hover:bg-lime-300 text-graphite-950 font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-center leading-tight">{CTA.short}</span>
        </Link>
      </div>
    </aside>
  );
};
