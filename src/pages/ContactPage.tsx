import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { SITE, CTA, RESPONSE_LINE, telHref } from '../config/site.ts';
import { Phone, Mail, MapPin, CheckCircle2, ClipboardList, ArrowRight, Building2, Copy, Check } from 'lucide-react';

const HOW_WE_WORK = [
  'Odezwiemy się telefonicznie albo tylko e-mailem, zgodnie z\u00A0Twoim wyborem',
  'Za darmo sprawdzamy dom na miejscu przed przygotowaniem wyceny',
  'Zakres, cenę i\u00A0termin potwierdzamy na piśmie przed rozpoczęciem prac',
  'Po montażu uczymy domowników obsługi i\u00A0bezpłatnie konfigurujemy system',
];

const cardClass = 'flex items-start gap-4 p-5 rounded-md border bg-white border-black/15';
const iconClass = 'w-10 h-10 rounded-[4px] bg-graphite-950 text-lime-400 flex items-center justify-center shrink-0';

export const ContactPage: React.FC = () => {
  const { legal } = SITE;
  const addressLines = legal.address ? legal.address.split(/,\s*(?=\d{2}-\d{3}\b)/) : [];
  const legalLines = [legal.companyName, ...addressLines, legal.nip && `NIP ${legal.nip}`, legal.regon && `REGON ${legal.regon}`, legal.krs && `KRS ${legal.krs}`].filter(Boolean);
  const [copiedEmail, setCopiedEmail] = useState<boolean | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="bg-[#F7F6F2] text-graphite-950">
      <PageHeader
        badge="Kontakt"
        title={'Porozmawiaj z\u00A0inżynierem o\u00A0swoim domu'}
        description={`Budujesz dom, remontujesz albo masz już gotowe mieszkanie w\u00A0Warszawie i\u00A0okolicach? ${SITE.phone ? 'Wybierz krótki formularz zapytania, zadzwoń albo napisz do nas.' : 'Wybierz krótki formularz zapytania albo napisz do nas.'} Odpowiadamy ${RESPONSE_LINE}.`}
        image="/images/foto/wejscie-wieczor"
        imageAlt={'Wejście do nowoczesnego domu z\u00A0dębowym portalem, dyskretną kamerą pod zadaszeniem i\u00A0ciepłym światłem kinkietów'}
        highlights={['Bezpłatne sprawdzenie domu', 'Warszawa i\u00A0okolice', 'Kontakt prosto z\u00A0inżynierem']}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/zapytanie"
            className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
          >
            <span>{CTA.short}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          {SITE.phone && (
            <a
              href={telHref(SITE.phone)}
              className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <Phone className="w-4 h-4 text-lime-400" aria-hidden="true" />
              <span>{SITE.phone}</span>
            </a>
          )}
        </div>
      </PageHeader>

      <section className="pt-14 pb-20 lg:pt-20 lg:pb-24 bg-[#F7F6F2]">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Path 1: Guided enquiry form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-md border shadow-md bg-white border-black/15">
              <span className={iconClass}>
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-sm font-semibold text-amber-800">Ścieżka 1 — formularz zapytania</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-graphite-950">Najszybciej: krótkie zapytanie</h2>
              <p className="mt-3 text-base leading-relaxed text-gray-700">
                Trzy krótkie kroki, około 2 minut: co Cię interesuje, jaki to dom i{'\u00A0'}jak się z{'\u00A0'}Tobą skontaktować. Możesz wybrać kontakt wyłącznie e-mailem — wtedy nie zadzwonimy.
              </p>
              <Link
                to="/zapytanie"
                className="btn-engineering-primary mt-7 w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
              >
                <span>{CTA.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <h3 className="mt-10 text-base font-bold text-graphite-950">Co dzieje się po kontakcie</h3>
              <ul className="mt-3 space-y-2.5">
                {HOW_WE_WORK.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-base text-gray-800">
                    <CheckCircle2 className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Path 2: Direct e-mail & engineer/region details */}
          <div className="lg:col-span-5 space-y-3.5">
            <div>
              <p className="text-sm font-semibold text-amber-800">Ścieżka 2 — kontakt bezpośredni</p>
              <h2 className="mt-1 font-display text-xl font-bold text-graphite-950">
                {SITE.phone ? 'Zadzwoń albo napisz' : 'Napisz wiadomość'}
              </h2>
            </div>

            {SITE.phone && (
              <a href={telHref(SITE.phone)} className={`${cardClass} lux-card hover:border-graphite-950 focus-visible:ring-2 focus-visible:ring-graphite-950`}>
                <span className={iconClass}>
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-gray-600">Telefon</span>
                  <span className="block text-base font-bold text-graphite-950">{SITE.phone}</span>
                  <span className="block text-base text-gray-700 mt-0.5">{SITE.hours}</span>
                </span>
              </a>
            )}

            <div className="p-5 rounded-md border bg-white border-black/15">
              <div className="flex items-start gap-4">
                <span className={iconClass}>
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-sm text-gray-600">E-mail bezpośredni</span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="block text-base font-bold text-graphite-950 underline underline-offset-4 hover:text-amber-800 break-all focus-visible:ring-2 focus-visible:ring-graphite-950"
                  >
                    {SITE.email}
                  </a>
                  <span className="block text-sm text-gray-700 mt-1">Odpowiadamy {RESPONSE_LINE}.</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${SITE.email}`}
                  className="btn-secondary text-sm focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Napisz wiadomość</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-secondary text-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                >
                  {copiedEmail ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                  <span>{copiedEmail ? 'Skopiowano adres' : 'Kopiuj adres'}</span>
                </button>
              </div>
              <p role="status" className="mt-2 text-sm text-gray-700 empty:mt-0">
                {copiedEmail === true ? `Adres ${SITE.email} skopiowany.` : copiedEmail === false ? `Skopiuj ręcznie: ${SITE.email}.` : ''}
              </p>
            </div>

            {SITE.engineer.name && (
              <div className={cardClass}>
                <span className={iconClass}>
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-gray-600">{SITE.engineer.role}</span>
                  <span className="block text-base font-bold text-graphite-950">{SITE.engineer.name}</span>
                  <span className="block text-sm text-gray-700 mt-0.5">Twój jeden kontakt od pierwszej rozmowy do nauki obsługi.</span>
                </span>
              </div>
            )}

            <div className={cardClass}>
              <span className={iconClass}>
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-gray-600">Obszar działania</span>
                <span className="block text-base font-bold text-graphite-950">{SITE.region}</span>
                <span className="block text-sm text-gray-700 mt-0.5">Przyjeżdżamy na miejsce i{'\u00A0'}bezpłatnie sprawdzamy dom.</span>
              </span>
            </div>

            {legalLines.length > 0 && (
              <div className={cardClass}>
                <span className={iconClass}>
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <address className="not-italic leading-relaxed">
                  <span className="block text-sm text-gray-600">Siedziba</span>
                  {legalLines.map((line, idx) => (
                    <span
                      key={line as string}
                      className={idx === 0 ? 'block text-base font-bold text-graphite-950' : 'block text-sm text-gray-700 mt-0.5'}
                    >
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
