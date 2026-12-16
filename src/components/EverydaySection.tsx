import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, Droplets, Zap, Car, ArrowRight } from 'lucide-react';
import { EVERYDAY_SCENARIOS } from '../data/content.ts';
import { Photo } from './Photo.tsx';
import { Reveal } from './Reveal.tsx';

const ICONS = { Wind, Droplets, Zap, Car } as const;

// Four everyday examples on the home page; the full list is on /scenariusze
export const EverydaySection: React.FC = () => (
  <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2] border-t border-graphite-950/15">
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="max-w-3xl mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">
          Cztery rzeczy, które dom robi za Ciebie
        </h2>
        <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-700">
          Tak to wygląda na co dzień. Wszystko działa w{'\u00A0'}domu, także bez internetu.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EVERYDAY_SCENARIOS.map((sc, idx) => {
          const Icon = ICONS[sc.icon as keyof typeof ICONS];
          return (
            <Reveal key={sc.id} delay={idx * 75} className="flex">
              <article className="group lux-card w-full rounded-md bg-white border border-graphite-950/15 hover:border-graphite-950/35 overflow-hidden flex flex-col sm:flex-row md:flex-col lg:flex-row">
                <div className="hidden sm:block sm:w-2/5 md:w-auto md:h-40 lg:h-auto lg:w-2/5 shrink-0 bg-graphite-900 overflow-hidden">
                  <Photo
                    id={sc.image}
                    alt=""
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
                    className="lux-photo w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col">
                  <h3 className="flex items-start gap-2.5 font-display text-lg font-bold text-graphite-950">
                    <Icon className="w-5 h-5 text-graphite-950 mt-0.5 shrink-0" aria-hidden="true" />
                    {sc.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-amber-800">{sc.subtitle}</p>
                  <p className="mt-3 text-base leading-relaxed text-gray-700">{sc.humanNote}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Link
        to="/scenariusze"
        className="link-glide mt-8 inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 decoration-graphite-950/35 hover:decoration-graphite-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite-950 rounded-[2px]"
      >
        <span>Zobacz wszystkie scenariusze</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  </section>
);
