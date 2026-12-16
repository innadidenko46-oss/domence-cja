import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { TeletechnicsSection } from '../components/TeletechnicsSection.tsx';
import { CameraShowcase } from '../components/CameraShowcase.tsx';
import { FlowDiagram, FlowStep } from '../components/FlowDiagram.tsx';
import { Photo } from '../components/Photo.tsx';
import { ShieldCheck, ArrowRight, ArrowDown, HardDrive, Cloud, Wifi } from 'lucide-react';
import { CTA } from '../config/site.ts';

const AT_HOME = [
  ['Bez abonamentu', 'nie płacisz co miesiąc za przechowywanie nagrań.'],
  ['Prywatność i\u00A0praca bez internetu', 'nagrania zapisują się na dysku w\u00A0Twojej szafce na sprzęt także wtedy, gdy nie ma internetu.'],
  ['Jeden przewód do kamery', 'zasilanie i\u00A0obraz idą jednym kablem prosto do rejestratora, bez obciążania domowego Wi-Fi.'],
  ['Dyski do pracy ciągłej', 'zapisują całą dobę. Ile dni wstecz zobaczysz, zależy od liczby kamer i\u00A0pojemności dysku.'],
];

// How the parts work together, in the order the picture travels
const FLOW: FlowStep[] = [
  { kind: 'camera', title: 'Kamery i\u00A0panel przy furtce', text: 'Widzą posesję w\u00A0dzień i\u00A0w\u00A0nocy, a\u00A0panel łączy gościa z\u00A0domem.' },
  { kind: 'cabinet', title: 'Jeden kabel do szafki', text: 'Każde urządzenie dostaje prąd i\u00A0obraz jednym kablem. Rejestrator w\u00A0szafce zapisuje nagrania na dysku.' },
  { kind: 'screen', title: 'Ekran w\u00A0domu', text: 'Dzwonek odbierasz na ekranie przy drzwiach i\u00A0otwierasz furtkę jednym przyciskiem, także bez internetu.' },
  { kind: 'phone', title: 'Telefon poza domem', text: 'Podgląd kamer i\u00A0rozmowa z\u00A0gościem w\u00A0aplikacji, gdy masz dostęp do internetu.' },
];

const IN_CLOUD = [
  'Historia nagrań często wymaga płatnego abonamentu.',
  'Kamera na Wi-Fi potrafi tracić zasięg, zwłaszcza za grubymi ścianami.',
  'Bez internetu nie zapisuje nagrań w\u00A0chmurze.',
];

export const TeletechnicsPage: React.FC = () => (
  <div className="bg-[#F7F6F2] text-graphite-950">
    <PageHeader
      badge={'Kamery i\u00A0wideodomofon'}
      title={'Kamery i\u00A0wideodomofon z\u00A0nagraniami w\u00A0domu'}
      description={'Kamery z\u00A0kolorowym obrazem w\u00A0nocy i\u00A0wideodomofon, dzięki któremu porozmawiasz z\u00A0kurierem przez telefon. Nagrania zapisuje rejestrator w\u00A0szafce na sprzęt, u\u00A0Ciebie w\u00A0domu, bez abonamentu.'}
      image="/images/foto/wideodomofon-furtka"
      imageAlt={'Wideodomofon podtynkowy w\u00A0grafitowym słupku przy furtce, w\u00A0tle nowoczesny dom'}
      imageOnPhones
      highlights={['Zapis na dysku w\u00A0domu', 'Bez miesięcznego abonamentu', 'Stabilne połączenie po kablu']}
    >
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to="/zapytanie?chce=kamery"
          className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <span>{CTA.short}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href="#jak-to-dziala-razem"
          className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <span>Jak to działa razem</span>
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </PageHeader>

    <TeletechnicsSection />
    <FlowDiagram
      id="jak-to-dziala-razem"
      title="Jak to działa razem"
      intro={'Od kamery przy furtce do telefonu w\u00A0Twojej kieszeni. Nagrania zapisują się lokalnie na dysku w\u00A0domu, a\u00A0podgląd zdalny w\u00A0telefonie działa, gdy masz internet.'}
      steps={FLOW}
    />
    <CameraShowcase />

    {/* Recordings at home vs. in a cloud */}
    <section id="nagrania-w-domu" className="scroll-mt-20 pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Nagrania u{'\u00A0'}Ciebie w{'\u00A0'}domu, nie w{'\u00A0'}obcej chmurze</h2>
            <p className="mt-3 text-base leading-relaxed max-w-prose text-gray-700">
              Wiele kamer na Wi-Fi wysyła obraz na serwery producenta. Montujemy kamery na kablu z{'\u00A0'}rejestratorem w{'\u00A0'}domu, a{'\u00A0'}obraz z{'\u00A0'}furtki widzisz na ekranie przy drzwiach.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-md overflow-hidden border border-graphite-950/15 shadow-lg aspect-[16/10]">
            <Photo
              id="/images/foto/ekran-w-domu"
              alt={'Ekran wideodomofonu na ścianie w\u00A0przedpokoju, na nim obraz z\u00A0kamery przy furtce'}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-md border-2 border-graphite-950 bg-[#F7F6F2]">
            <h3 className="flex items-center gap-3 text-lg font-bold text-graphite-950">
              <HardDrive className="w-5 h-5 text-graphite-950" aria-hidden="true" />
              Rejestrator nagrań w{'\u00A0'}domu
            </h3>
            <ul className="mt-5 space-y-3 text-base text-gray-800">
              {AT_HOME.map(([title, text]) => (
                <li key={title} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-graphite-950">{title}:</strong> {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-md border bg-white border-black/15">
            <h3 className="flex items-center gap-3 text-lg font-bold text-graphite-950">
              <Cloud className="w-5 h-5 text-gray-600" aria-hidden="true" />
              Kamery na Wi-Fi z{'\u00A0'}nagraniami w{'\u00A0'}chmurze
            </h3>
            <ul className="mt-5 space-y-3 text-base text-gray-700">
              {IN_CLOUD.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-md border border-black/15 bg-[#F7F6F2] p-5 flex items-start gap-3.5">
          <Wifi className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base leading-relaxed text-gray-800">
            <strong className="font-semibold text-graphite-950">Zapis lokalny a{'\u00A0'}podgląd zdalny:</strong> nagrywanie na dysk w{'\u00A0'}rejestratorze oraz ekran wideodomofonu w{'\u00A0'}domu działają lokalnie, bez internetu i{'\u00A0'}bez abonamentu. Podgląd na żywo, odbieranie dzwonka z{'\u00A0'}furtki i{'\u00A0'}powiadomienia w{'\u00A0'}telefonie poza domem wymagają sprawnego łącza z{'\u00A0'}internetem.
          </p>
        </div>
      </div>
    </section>

    <section className="py-14 lg:py-16 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-50">Zacznij od wejścia i{'\u00A0'}kamer</h2>
          <p className="mt-2 text-base text-warm-200">Światło czy rolety dołożysz później, bez wymiany tego, co już masz.</p>
          <Link
            to="/wideodomofon-i-kamery-warszawa"
            className="mt-3 inline-flex items-center min-h-11 text-sm font-semibold text-lime-400 underline underline-offset-4 hover:text-lime-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-[4px]"
          >
            Montaż wideodomofonu i{'\u00A0'}kamer w{'\u00A0'}Warszawie i{'\u00A0'}okolicach
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/zapytanie?chce=kamery"
            className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
          >
            {CTA.label}
          </Link>
          <Link to="/scenariusze" className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400">
            <span>Scenariusze</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);
