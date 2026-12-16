import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { ScenariosSection } from '../components/ScenariosSection.tsx';
import { ArrowRight } from 'lucide-react';
import { CTA } from '../config/site.ts';

const IF_SOMETHING_STOPS = [
  ['Włączniki działają, gdy jest prąd', 'Światło i\u00A0rolety obsłużysz zwykłym włącznikiem, gdy w\u00A0domu jest prąd — także wtedy, gdy telefon się rozładuje albo zniknie internet.'],
  ['Funkcje w\u00A0domu bez internetu', 'Harmonogramy, sceny i\u00A0czujniki działają lokalnie w\u00A0domu. Internet jest potrzebny tylko do podglądu, sterowania i\u00A0powiadomień poza domem.'],
  ['Po przerwie w\u00A0prądzie', 'Gdy prąd wraca, system sam uruchamia się w\u00A0kilka sekund, a\u00A0światła nie zapalają się w\u00A0środku nocy.'],
];

export const ScenariosPage: React.FC = () => (
  <div className="bg-[#F7F6F2] text-graphite-950">
    <PageHeader
      badge="Scenariusze"
      title="Dom, który robi część rzeczy za Ciebie"
      description={'Światło, rolety i\u00A0ogrzewanie działają same. Sterujesz zwykłym włącznikiem albo telefonem. Gdy pęknie wężyk, zawór sam zakręca wodę.'}
      image="/images/foto/dach-fotowoltaika"
      imageAlt={'Nowoczesny dom jednorodzinny z\u00A0czarnymi panelami fotowoltaicznymi na dachu i\u00A0dużymi przeszkleniami'}
      highlights={['8 codziennych scen', 'Działają lokalnie bez internetu', 'Konfigurujemy pod Twój dom']}
    >
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to="/zapytanie"
          className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <span>{CTA.short}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </PageHeader>

    <ScenariosSection />

    {/* What happens when something stops working */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-[#F7F6F2] border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <h2 className="lg:col-span-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Co, jeśli coś przestanie działać?</h2>
        <dl className="lg:col-span-8 grid sm:grid-cols-3 gap-x-8 gap-y-8">
          {IF_SOMETHING_STOPS.map(([title, text]) => (
            <div key={title} className="border-t-2 border-graphite-950 pt-4">
              <dt className="font-display text-lg font-bold text-graphite-950">{title}</dt>
              <dd className="mt-2 text-base leading-relaxed text-gray-700">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="py-14 lg:py-16 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-50">Które z{'\u00A0'}tych rzeczy chcesz u{'\u00A0'}siebie?</h2>
          <p className="mt-2 text-base text-warm-200 max-w-xl">
            Napisz w{'\u00A0'}zapytaniu albo zobacz najpierw, od czego zwykle zaczynamy w{'\u00A0'}nowym domu i{'\u00A0'}w{'\u00A0'}gotowym mieszkaniu.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/zapytanie"
            className="btn-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
          >
            {CTA.label}
          </Link>
          <Link
            to="/jak-zaczac"
            className="btn-on-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <span>Jak zacząć</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);
