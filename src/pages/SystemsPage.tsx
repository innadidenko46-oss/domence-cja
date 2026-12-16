import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { CapabilitiesShowcase } from '../components/CapabilitiesShowcase.tsx';
import { DayRhythmSection } from '../components/DayRhythmSection.tsx';
import { ChecklistSection } from '../components/ChecklistSection.tsx';
import { CheckCircle2, ArrowRight, ArrowDown, WifiOff } from 'lucide-react';
import { CTA } from '../config/site.ts';
import { Photo } from '../components/Photo.tsx';

const OPTIONS = [
  {
    label: 'Dom w\u00A0budowie albo nowa rozdzielnica',
    title: 'Moduły w\u00A0rozdzielnicy',
    text: 'Gdy budujesz dom od zera, moduły montujemy w\u00A0rozdzielnicy. Łączą się kablem i\u00A0mierzą zużycie prądu.',
    points: ['Pewne połączenie po kablu', 'Moduły same się wyłączają przy przegrzaniu i\u00A0przeciążeniu'],
    query: 'chce=dom&etap=budowa',
    image: '/images/foto/rozdzielnica-shelly',
    imageAlt: 'Rozdzielnica elektryczna z\u00A0modułami automatyki domowej na szynie DIN i\u00A0uporządkowanym okablowaniem',
    more: null,
  },
  {
    label: 'Gotowe mieszkanie, bez kucia',
    title: 'Małe moduły za włącznikami',
    text: 'Masz już pomalowane ściany. Małe moduły chowamy w\u00A0puszkach za włącznikami, a\u00A0czujniki działają na baterie.',
    points: ['Montaż bez kucia, z\u00A0odsysaniem pyłu', 'Zwykłe włączniki działają jak dawniej'],
    query: 'chce=dom&etap=gotowy',
    image: '/images/foto/wlacznik-bez-kucia',
    imageAlt: 'Czarny minimalistyczny włącznik na wykończonej kamiennej ścianie w\u00A0gotowym mieszkaniu bez kucia',
    more: { to: '/automatyka-bez-kucia', label: 'Mieszkanie bez kucia: co da się zrobić' },
  },
];

export const SystemsPage: React.FC = () => (
  <div className="bg-[#F7F6F2] text-graphite-950">
    <PageHeader
      badge="Inteligentny dom"
      title={'Światło, rolety i\u00A0ogrzewanie z\u00A0włączników i\u00A0telefonu'}
      description={'Automatyka domowa bez żargonu: co pasuje do nowego domu, a\u00A0co do gotowego mieszkania. Bez kucia, jeśli nie trzeba.'}
      image="/images/foto/salon-wieczor"
      imageAlt={'Salon wieczorem z\u00A0ciepłym światłem, żaluzjami i\u00A0włącznikiem na kamiennej ścianie'}
      highlights={['Nowy dom i\u00A0gotowe mieszkanie', 'Działa lokalnie bez internetu', 'Bez abonamentu']}
    >
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to="/zapytanie?chce=dom"
          className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <span>{CTA.short}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href="#co-potrafi-dom"
          className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <span>Co potrafi Twój dom</span>
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </PageHeader>

    {/* The first decision: modules in the switchboard or behind switches */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-graphite-950 max-w-3xl">Nowy dom czy gotowe mieszkanie?</h2>
        <p className="mt-2 text-base leading-relaxed max-w-prose text-gray-700">Od tego zależy, jak montujemy. W{'\u00A0'}obu przypadkach działa tak samo dobrze.</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPTIONS.map((opt) => (
            <div key={opt.title} className="group lux-card p-6 rounded-md border flex flex-col justify-between overflow-hidden bg-white border-black/15">
              <div>
                <div className="-mx-6 -mt-6 mb-6 aspect-[16/10] bg-gray-200 border-b border-black/10 overflow-hidden">
                  <Photo
                    id={opt.image}
                    alt={opt.imageAlt}
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="lux-photo w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-semibold text-amber-800">{opt.label}</p>
                <h3 className="mt-1 font-display text-xl font-bold text-graphite-950">{opt.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-gray-700">{opt.text}</p>
                <ul className="mt-4 space-y-2">
                  {opt.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-base text-gray-800">
                      <CheckCircle2 className="w-4 h-4 text-graphite-950 shrink-0 mt-1" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {opt.more && (
                  <Link
                    to={opt.more.to}
                    className="mt-4 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 hover:text-amber-800 focus-visible:ring-2 focus-visible:ring-graphite-950"
                  >
                    {opt.more.label}
                  </Link>
                )}
              </div>
              <Link
                to={`/zapytanie?${opt.query}`}
                className="mt-6 btn-engineering-primary self-start focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
              >
                <span>{CTA.short}</span>
                <span className="sr-only"> — {opt.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-md border border-black/15 bg-white flex items-start gap-4">
          <span className="w-10 h-10 rounded-[4px] bg-graphite-950 text-lime-400 flex items-center justify-center shrink-0 mt-0.5">
            <WifiOff className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-graphite-950">Dlaczego dom działa też bez internetu?</h3>
            <p className="text-base mt-1 leading-relaxed text-gray-700">
              Wiele gadżetów potrzebuje stałego łącza z{'\u00A0'}serwerami producenta: gdy padnie internet, nie zapalą światła. U{'\u00A0'}nas sterowanie działa w{'\u00A0'}domowej sieci, więc światło, rolety i{'\u00A0'}ogrzewanie słuchają Cię dalej. Internet jest potrzebny tylko do podglądu i{'\u00A0'}powiadomień poza domem.
            </p>
          </div>
        </div>
      </div>
    </section>

    <CapabilitiesShowcase />
    <DayRhythmSection />
    <ChecklistSection />

    {/* The page ends on the enquiry; cameras are the second, quieter way on */}
    <section className="py-14 lg:py-16 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-50">Opowiedz o{'\u00A0'}swoim domu</h2>
          <p className="mt-2 text-base text-warm-200 max-w-xl leading-relaxed">
            W{'\u00A0'}nowym domu i{'\u00A0'}w{'\u00A0'}gotowym mieszkaniu inżynier podpowie, od czego zacząć. Kamery i{'\u00A0'}wideodomofon dodasz w{'\u00A0'}tym samym zapytaniu.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/zapytanie?chce=dom"
            className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
          >
            {CTA.label}
          </Link>
          <Link to="/teletechnika" className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400">
            <span>Kamery i{'\u00A0'}wideodomofon</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);
