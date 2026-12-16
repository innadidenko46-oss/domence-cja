import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader.tsx';
import { ProcessSection } from '../components/ProcessSection.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { Interest } from '../types.ts';
import { INTEREST_OPTIONS } from '../data/interests.ts';
import { CTA } from '../config/site.ts';

// What the visitor wants, the same three answers as the first step of the enquiry.
// Each one opens the enquiry with that answer already chosen. No quantities, dates or prices.
const DETAILS: Record<Interest, { usually: string[]; tip: string }> = {
  dom: {
    usually: ['Światło i\u00A0rolety z\u00A0włączników i\u00A0telefonu', 'Osobna temperatura w\u00A0każdym pokoju', 'Czujniki zalania i\u00A0zawór, który sam zakręca wodę'],
    tip: 'W\u00A0budowie prowadzimy kable, w\u00A0gotowym domu montujemy bez kucia.',
  },
  kamery: {
    usually: ['Wideodomofon: rozmowa z\u00A0furtki w\u00A0telefonie', 'Kamery z\u00A0kolorowym obrazem w\u00A0nocy', 'Nagrania na dysku w\u00A0domu, bez abonamentu'],
    tip: 'Później dołożysz światło czy rolety, bez wymiany tego, co już masz.',
  },
  oba: {
    usually: [
      'Dzwonek po zmroku zapala światło przed furtką',
      'Podczas wyjazdu światła zapalają się wieczorem, a\u00A0obraz z\u00A0kamer masz w\u00A0telefonie',
      'Jedna szafka na sprzęt dla kamer i\u00A0automatyki',
    ],
    tip: 'Planujemy instalację z\u00A0myślą o\u00A0późniejszej rozbudowie, zostawiając zapas miejsca w\u00A0rozdzielnicy i\u00A0szafce na sprzęt.',
  },
};

const PRICE_FACTORS = [
  ['Wielkość domu', 'Liczba pomieszczeń i\u00A0pięter, w\u00A0których czymś sterujemy.'],
  ['Iloma rzeczami sterujemy', 'Lampy, rolety, grzejniki, kamery: każdy punkt to osobny moduł albo urządzenie.'],
  ['Nowy dom czy gotowe wnętrze', 'W\u00A0budowie prowadzimy kable, w\u00A0gotowym mieszkaniu montujemy moduły bez kucia.'],
  ['Co już masz', 'Rolety z\u00A0silnikami czy działające lampy często wykorzystujemy bez wymiany.'],
];

export const StartPage: React.FC = () => (
  <div className="bg-[#F7F6F2] text-graphite-950">
    <PageHeader
      badge="Jak zacząć"
      title={'Od czego zacząć w\u00A0Twoim domu'}
      description={'Inteligentny dom, kamery z\u00A0wideodomofonem albo jedno i\u00A0drugie. Wybierz, co Cię interesuje, a\u00A0zapytanie otworzy się z\u00A0tą odpowiedzią.'}
      image="/images/foto/brama-podjazd"
      imageAlt={'Nowoczesny dom i\u00A0podjazd z\u00A0otwieraną bramą'}
      highlights={['Bezpłatne sprawdzenie domu', 'Plan i\u00A0cena na piśmie', 'Jeden prowadzący inżynier']}
    />

    {/* Three interests as ruled rows: what it is, what we usually do, the next step */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-white border-b border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950 max-w-3xl">Co Cię interesuje?</h2>

        <ol className="mt-10 border-t border-black/15">
          {INTEREST_OPTIONS.map(({ value, icon: Icon, title, sub, path, more }) => (
            <li key={value} className="border-b border-black/15">
              <Reveal className="grid md:grid-cols-12 gap-6 md:gap-10 py-8 lg:py-10">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6 text-graphite-950 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold text-graphite-950">{title}</h3>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-gray-700 max-w-[34ch]">{sub}</p>
                  <Link
                    to={path}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 hover:text-amber-800 focus-visible:ring-2 focus-visible:ring-graphite-950"
                  >
                    <span>{more}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm font-semibold text-graphite-950">Co zwykle wchodzi w{'\u00A0'}zakres:</p>
                  <ul className="mt-3 space-y-2.5">
                    {DETAILS[value].usually.map((u) => (
                      <li key={u} className="flex items-start gap-2.5 text-base leading-relaxed text-gray-800">
                        <CheckCircle2 className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-3 flex flex-col justify-between gap-5">
                  <p className="text-base leading-relaxed text-gray-800 rounded-md bg-[#F7F6F2] border border-black/10 p-4">{DETAILS[value].tip}</p>
                  <Link
                    to={`/zapytanie?chce=${value}`}
                    className="btn-engineering-primary self-start focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                  >
                    <span>{CTA.short}</span>
                    <span className="sr-only"> — {title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Honest answer to "how much": what the price depends on, without numbers */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2] border-b border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Od czego zależy cena</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700 max-w-prose">
            Cenę dostajesz na piśmie po bezpłatnej rozmowie i{'\u00A0'}sprawdzeniu domu. Wiesz, co i{'\u00A0'}za ile montujemy, zanim zaczniemy.
          </p>
        </div>
        <Reveal className="lg:col-span-8">
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {PRICE_FACTORS.map(([term, desc], i) => (
              <div key={term} className="border-t-2 border-graphite-950 pt-4">
                <dt className="flex items-baseline gap-3 font-display text-lg font-bold text-graphite-950">
                  <span className="text-sm tabular-nums text-amber-800">0{i + 1}</span>
                  {term}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-gray-700">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>

    <ProcessSection />

    <section className="py-14 lg:py-16 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-50">Nie wiesz, co wybrać?</h2>
          <p className="mt-2 text-base text-warm-200 max-w-xl">W{'\u00A0'}zapytaniu zaznaczymy „Jedno i{'\u00A0'}drugie”, a{'\u00A0'}inżynier podpowie, od czego zacząć w{'\u00A0'}Twoim domu.</p>
        </div>
        <Link
          to="/zapytanie?chce=oba"
          className="btn-lime self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          {CTA.label}
        </Link>
      </div>
    </section>
  </div>
);
