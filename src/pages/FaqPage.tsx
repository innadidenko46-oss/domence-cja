import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { ArrowRight } from 'lucide-react';
import { CTA } from '../config/site.ts';

export const FaqPage: React.FC = () => (
  <div className="bg-[#F7F6F2] text-graphite-950">
    <PageHeader
      badge={'Pytania i\u00A0odpowiedzi'}
      title={'Pytania i\u00A0odpowiedzi'}
      description={'Czy dom działa bez internetu, ile to kosztuje, czy trzeba kuć ściany i\u00A0czy nagrania z\u00A0kamer zostają w\u00A0domu. Zwykłymi słowami.'}
    />

    <FaqSection />

    <section className="py-14 lg:py-16 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-50">Nie ma tu Twojego pytania?</h2>
          <p className="mt-2 text-base leading-relaxed text-warm-200">
            Zadaj je w{'\u00A0'}zapytaniu. Odpisuje inżynier, który montuje takie instalacje, a{'\u00A0'}nie infolinia.
          </p>
        </div>
        <Link
          to="/zapytanie"
          className="btn-lime self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <span>{CTA.label}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  </div>
);
