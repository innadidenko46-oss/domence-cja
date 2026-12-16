import React from 'react';
import { WORKFLOW_STEPS } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

export const ProcessSection: React.FC<{ variant?: 'default' | 'graphite' }> = () => (
  <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-black/10 text-graphite-950">
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="max-w-3xl mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.2] text-graphite-950">
          Od pierwszej rozmowy do gotowego domu
        </h2>
        <p className="mt-3 text-base leading-relaxed max-w-prose text-gray-700">
          Wiesz, co dzieje się na każdym etapie. Masz jedną osobę do kontaktu i{'\u00A0'}termin na piśmie.
        </p>
      </div>

      {/* Hairline progress rule draws left-to-right on scroll across all browsers */}
      <div className="relative h-0.5 mb-8 bg-black/10 overflow-hidden" aria-hidden="true">
        <Reveal variant="line" className="absolute inset-0 bg-graphite-950" />
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-8">
        {WORKFLOW_STEPS.map((step, idx) => (
          <li key={step.number}>
            <Reveal delay={idx * 70}>
              <span className="font-display text-3xl font-extrabold tabular-nums text-graphite-950" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="mt-2 text-base font-bold leading-snug text-graphite-950">
                <span className="sr-only">Krok {idx + 1}: </span>
                {step.title}
              </h3>
              <p className="text-base mt-2 leading-relaxed text-gray-700">{step.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
