import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo.tsx';
import { SITE, CTA, RESPONSE_LINE, telHref } from '../config/site.ts';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: 'Co montujemy',
    links: [
      ['/systemy', 'Inteligentny dom'],
      ['/teletechnika', 'Kamery i\u00A0wideodomofon'],
      ['/scenariusze', 'Scenariusze'],
    ],
  },
  {
    title: 'W\u00A0Warszawie',
    links: [
      ['/inteligentny-dom-warszawa', 'Inteligentny dom'],
      ['/wideodomofon-i-kamery-warszawa', 'Wideodomofon i\u00A0kamery'],
      ['/ochrona-przed-zalaniem', 'Ochrona przed zalaniem'],
      ['/automatyka-bez-kucia', 'Mieszkanie bez kucia'],
    ],
  },
  {
    title: 'Informacje',
    links: [
      ['/jak-zaczac', 'Jak zacząć'],
      ['/faq', 'Pytania i\u00A0odpowiedzi'],
      ['/kontakt', 'Kontakt'],
    ],
  },
];

const linkClass =
  'inline-flex items-center min-h-11 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-[4px]';

export const Footer: React.FC = () => {
  const { legal } = SITE;
  const addressLines = legal.address ? legal.address.split(/,\s*(?=\d{2}-\d{3}\b)/) : [];
  const legalLines = [
    legal.companyName,
    ...addressLines,
    legal.nip && `NIP ${legal.nip}`,
    legal.regon && `REGON ${legal.regon}`,
    legal.krs && `KRS ${legal.krs}`,
  ].filter(Boolean);
  // The prerendered page shows the build year; the browser then shows the current one
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-white/10 pt-16 pb-24 sm:pb-16 text-sm bg-graphite-950 text-warm-200">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link
              to="/"
              aria-label="DOMENCE, strona główna"
              className="inline-block rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <Logo size="md" variant="light" showSubtitle={true} />
            </Link>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-warm-200">
              Inteligentny dom, kamery i{'\u00A0'}wideodomofon w{'\u00A0'}Warszawie i{'\u00A0'}okolicach. Jesteśmy częścią firmy add, działającej na rynku od ponad 20 lat. Wszystko działa u{'\u00A0'}Ciebie w{'\u00A0'}domu, bez abonamentu, a{'\u00A0'}po montażu uczymy domowników obsługi.
            </p>
            <Link
              to="/zapytanie"
              className="btn-on-graphite mt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
            >
              {CTA.label}
            </Link>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h2 className="font-display text-sm font-semibold mb-3 text-warm-50">{col.title}</h2>
              <ul role="list">
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3 flex flex-col items-start gap-2.5">
            <h2 className="font-display text-sm font-semibold mb-0.5 text-warm-50">Kontakt</h2>
            {SITE.phone && (
              <a href={telHref(SITE.phone)} className={`${linkClass} gap-2.5 text-warm-50`}>
                <Phone className="w-4 h-4 shrink-0 text-lime-400" aria-hidden="true" />
                <span>{SITE.phone}</span>
              </a>
            )}
            <a href={`mailto:${SITE.email}`} className={`${linkClass} gap-2.5 text-warm-50`}>
              <Mail className="w-4 h-4 shrink-0 text-lime-400" aria-hidden="true" />
              <span>{SITE.email}</span>
            </a>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-lime-400" aria-hidden="true" />
              <span>{SITE.region}</span>
            </div>
            <p className="text-warm-300">Odpowiadamy {RESPONSE_LINE}.</p>
            {legalLines.length > 0 && (
              <address className="not-italic pt-2 leading-relaxed text-warm-300">
                <span className="block text-xs uppercase tracking-wider text-warm-300/80 mb-0.5">Siedziba</span>
                {legalLines.map((line) => (
                  <span key={line as string} className="block text-warm-200">
                    {line}
                  </span>
                ))}
              </address>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-warm-300">
          <div>
            © {year} {legal.companyName || SITE.name}
          </div>
          <Link to="/polityka-prywatnosci" className={`${linkClass} underline underline-offset-4`}>
            Polityka prywatności
          </Link>
        </div>
      </div>
    </footer>
  );
};
