import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ShieldCheck,
  LogOut,
  Droplets,
  Video,
  Moon,
  Sparkles,
  Sun,
  SunMedium,
  SlidersHorizontal,
  Power,
  Flame,
  Tv,
  Hand,
  KeyRound,
  Phone,
  Lightbulb,
  LightbulbOff,
  Thermometer,
  HardDrive,
  Plane,
  ArrowRight,
} from 'lucide-react';
import { SCENARIOS } from '../data/content.ts';
import { Photo } from './Photo.tsx';
import { CTA } from '../config/site.ts';

const ICONS: Record<string, typeof Sun> = {
  LogOut,
  Droplets,
  Video,
  Moon,
  Sun,
  SunMedium,
  SlidersHorizontal,
  Power,
  Flame,
  Tv,
  Sparkles,
  KeyRound,
  Phone,
  ShieldCheck,
  Lightbulb,
  LightbulbOff,
  Thermometer,
  HardDrive,
  Plane,
};
const icon = (name: string, className = 'w-4 h-4') => {
  const Icon = ICONS[name] ?? Check;
  return <Icon className={className} aria-hidden="true" />;
};

export const ScenariosSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    // Arrows move between tabs, Home and End jump to the first and the last one
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? SCENARIOS.length - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + SCENARIOS.length) % SCENARIOS.length;
    setActiveId(SCENARIOS[next].id);
    document.getElementById(`sc-tab-${SCENARIOS[next].id}`)?.focus();
  };

  return (
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-white text-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Osiem sytuacji z{'\u00A0'}życia</h2>
          <p className="mt-3 text-base max-w-prose leading-relaxed text-gray-700">
            Wybierz sytuację i{'\u00A0'}zobacz, co dom robi sam. Każdą scenę ustawiamy pod Twój dom przy montażu.
          </p>
        </div>

        <div role="tablist" aria-label="Scenariusze" className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {SCENARIOS.map((sc, i) => {
            const selected = sc.id === activeId;
            return (
              <button
                key={sc.id}
                id={`sc-tab-${sc.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`sc-panel-${sc.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(sc.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`p-3.5 text-left flex flex-col gap-2 min-h-[96px] cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 ${
                  selected ? 'choice-card-active' : 'choice-card'
                }`}
              >
                <span className="flex items-center justify-between w-full">
                  <span className={`text-sm font-semibold ${selected ? 'text-graphite-950' : 'text-gray-600'}`}>{sc.tag}</span>
                  <span
                    className={`w-7 h-7 rounded-[4px] flex items-center justify-center ${
                      selected ? 'bg-graphite-950 text-lime-400' : 'bg-[#F7F6F2] text-graphite-950 border border-black/10'
                    }`}
                  >
                    {icon(sc.icon)}
                  </span>
                </span>
                <span className={`text-sm leading-snug text-graphite-950 ${selected ? 'font-bold' : 'font-semibold'}`}>{sc.title}</span>
              </button>
            );
          })}
        </div>

        {SCENARIOS.map((active) => (
          <div
            key={active.id}
            id={`sc-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`sc-tab-${active.id}`}
            hidden={active.id !== activeId}
            className="animate-fade-up rounded-md border overflow-hidden bg-white border-black/15 shadow-xl grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-auto lg:min-h-[480px] bg-graphite-950">
              <Photo id={active.image} alt="" widths={[600, 900]} sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0 w-full h-full object-cover brightness-90" />
              {active.trigger && (
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-md bg-graphite-950/92 border border-white/15 text-sm text-warm-50 flex items-start gap-2.5">
                  <Hand className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <span className="font-semibold text-lime-400">Jak włączasz: </span>
                    {active.trigger}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-graphite-950">{active.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-gray-800">{active.description}</p>

                {active.actionSteps && (
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5" aria-label="Co robi dom">
                    {active.actionSteps.map((step) => (
                      <li key={step.label} className="p-3 rounded-md border flex items-start gap-2.5 text-sm bg-[#F7F6F2] border-black/10 text-gray-800">
                        <span className="w-7 h-7 rounded-[4px] bg-graphite-950 text-lime-400 flex items-center justify-center shrink-0">{icon(step.icon)}</span>
                        <span>
                          <span className="block font-bold text-graphite-950">{step.label}</span>
                          <span className="block text-gray-700 mt-0.5 leading-snug">{step.detail}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-6 p-4 rounded-md bg-[#F7F6F2] border border-black/10 text-base leading-relaxed text-graphite-950">{active.humanNote}</p>

                <ul className="mt-6 space-y-2">
                  {active.detailPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-base text-gray-800">
                      <Check className="w-4 h-4 text-graphite-950 shrink-0 mt-1" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-black/10">
                <span className="text-sm text-gray-700">Sceny w{'\u00A0'}domu działają bez internetu; podgląd i{'\u00A0'}powiadomienia poza domem wymagają łącza</span>
                <Link
                  to="/zapytanie"
                  className="btn-engineering-primary self-start sm:self-auto shrink-0 focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                >
                  <span>{CTA.short}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
