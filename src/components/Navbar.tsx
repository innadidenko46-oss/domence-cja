import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ClipboardList } from 'lucide-react';
import { Logo } from './Logo.tsx';
import { CTA } from '../config/site.ts';

// All sections on one level: no dropdowns or hidden submenus
export const NAV_LINKS = [
  { label: 'Inteligentny dom', path: '/systemy' },
  { label: 'Kamery i\u00A0wideodomofon', path: '/teletechnika' },
  { label: 'Scenariusze', path: '/scenariusze' },
  { label: 'Jak zacząć', path: '/jak-zaczac' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Kontakt', path: '/kontakt' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Focus goes back to the toggle only when the visitor closed the menu; after picking a
  // page it moves to the new content instead (see AppShell)
  const restoreFocus = useRef(false);

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isHome = normalizedPath === '/';
  const isEnquiry = normalizedPath === '/zapytanie';

  const closeMenu = () => {
    restoreFocus.current = true;
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the drawer is open: page doesn't scroll, focus stays inside (the toggle, which
  // closes it, included), Esc closes it, and focus goes back to the toggle on close
  useEffect(() => {
    if (!mobileMenuOpen) return;
    restoreFocus.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const items = [toggleRef.current, ...drawerRef.current.querySelectorAll<HTMLElement>('a, button')].filter(
        (el): el is HTMLElement => !!el,
      );
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    // Widening the window past the menu's breakpoint hides it: don't leave the page locked
    const wide = window.matchMedia('(min-width: 1280px)');
    const onWide = (e: MediaQueryListEvent) => e.matches && setMobileMenuOpen(false);
    wide.addEventListener('change', onWide);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      if (restoreFocus.current) toggle?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileMenuOpen]);

  // Close the mobile menu on every navigation, also a link to the page already open
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.key]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[68px] flex items-center border-b transition-colors duration-200 ${
          isScrolled
            ? 'bg-graphite-950/96 border-white/15 backdrop-blur-md shadow-lg'
            : 'bg-graphite-950/94 border-white/10 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 w-full">
          <Link
            to="/"
            aria-current={isHome ? 'page' : undefined}
            className="flex items-center shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
            aria-label="DOMENCE, strona główna"
          >
            {/* brand.md: the tagline only on large formats; in the header it is too small to read */}
            <Logo size="sm" variant="light" showSubtitle={false} />
          </Link>

          <nav aria-label="Główne menu" className="hidden xl:flex items-center gap-1 text-sm font-medium text-warm-200">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-3 py-3 rounded-[4px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                    isActive
                      ? 'text-lime-400 bg-white/[0.09] font-semibold after:content-[""] after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:bg-lime-400 after:rounded-full'
                      : 'hover:text-warm-50 hover:bg-white/[0.06]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {!isEnquiry && (
              <Link
                to="/zapytanie"
                className="hidden sm:inline-flex min-h-11 px-4 py-2 rounded-[6px] bg-graphite-900 hover:bg-graphite-800 border border-white/25 hover:border-lime-400/80 text-warm-50 font-semibold text-sm items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
              >
                <ClipboardList className="w-4 h-4 text-lime-400" aria-hidden="true" />
                <span>{CTA.short}</span>
              </Link>
            )}

            <button
              ref={toggleRef}
              type="button"
              onClick={() => (mobileMenuOpen ? closeMenu() : setMobileMenuOpen(true))}
              className="xl:hidden w-11 h-11 flex items-center justify-center rounded-[6px] border bg-graphite-900 border-white/25 text-warm-50 hover:border-lime-400/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
              aria-label={mobileMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? 'mobile-menu' : undefined}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <div onClick={closeMenu} aria-hidden="true" className="fixed inset-0 top-[68px] z-[45] xl:hidden animate-fade-in bg-black/65" />
          <div
            ref={drawerRef}
            id="mobile-menu"
            className="fixed inset-x-0 top-[68px] z-50 border-b p-5 xl:hidden shadow-lg max-h-[calc(100dvh-68px)] overflow-y-auto animate-fade-up bg-graphite-950 border-white/15 text-warm-50"
          >
            <nav aria-label="Menu mobilne" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium min-h-11 py-3 px-3 rounded-[6px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                      isActive
                        ? 'bg-graphite-900 text-lime-400 font-semibold border-l-4 border-lime-400'
                        : 'text-warm-50 hover:bg-graphite-900'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-warm-300" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>
            {!isEnquiry && (
              <div className="pt-4 mt-3 border-t border-white/15">
                <Link
                  to="/zapytanie"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-lime w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
                >
                  {CTA.label}
                </Link>
                <p className="mt-2 text-center text-sm text-warm-300">{CTA.note}</p>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};
