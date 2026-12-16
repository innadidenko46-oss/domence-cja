import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { CTA } from '../config/site.ts';

// Questions worth asking any installer, with how we answer them.
// Facts about our own work only: no claims about other companies.
const QUESTIONS: [question: string, answer: string][] = [
  ['Czy światło i\u00A0rolety zadziałają, gdy zniknie internet?', 'Tak. Sterowanie działa w\u00A0domowej sieci, a\u00A0zwykłe włączniki działają normalnie, gdy w\u00A0domu jest prąd. Internet jest potrzebny tylko poza domem.'],
  ['Czy za podgląd i\u00A0nagrania trzeba płacić co miesiąc?', 'Nie. Nagrania zostają na dysku w\u00A0domu, a\u00A0aplikacje są bezpłatne.'],
  ['Czy dostanę cenę na piśmie przed rozpoczęciem prac?', 'Tak. Najpierw bezpłatne sprawdzenie domu, potem plan, cena i\u00A0termin na piśmie.'],
  ['Czy w\u00A0gotowym mieszkaniu trzeba będzie kuć?', 'Zwykle nie. Moduły chowamy za włącznikami, a\u00A0wiercimy z\u00A0odsysaniem pyłu.'],
  ['Kto nauczy domowników obsługi?', 'My. Po montażu uczymy domowników i\u00A0bezpłatnie konfigurujemy system.'],
  ['Z\u00A0kim będę rozmawiać?', 'Z\u00A0inżynierem prowadzącym, od pierwszej rozmowy do nauki obsługi.'],
];

export const ChecklistSection: React.FC = () => (
  <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-black/10">
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-4">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">O{'\u00A0'}co zapytać, zanim wybierzesz wykonawcę</h2>
        <p className="mt-3 text-base leading-relaxed text-gray-700">Sześć pytań, które warto zadać każdej firmie. Obok nasze odpowiedzi.</p>
        <Link
          to="/zapytanie?chce=dom"
          className="btn-engineering-primary mt-8 focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
        >
          <span>{CTA.label}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <dl className="lg:col-span-8 border-y border-black/15 divide-y divide-black/15">
        {QUESTIONS.map(([q, a]) => (
          <div key={q} className="py-5 grid sm:grid-cols-2 gap-x-8 gap-y-2">
            <dt className="font-display text-base font-bold text-graphite-950">{q}</dt>
            <dd className="flex items-start gap-2.5 text-base leading-relaxed text-gray-800">
              <Check className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{a}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
