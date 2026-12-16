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
  ChevronRight,
  ChevronLeft,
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

const renderIcon = (name: string, className = 'w-4 h-4') => {
  const Icon = ICONS[name] ?? Check;
  return <Icon className={className} aria-hidden="true" />;
};

export const ScenariosSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SCENARIOS[0].id);
  const activeIndex = Math.max(0, SCENARIOS.findIndex((s) => s.id === activeId));

  const selectByIndex = (nextIndex: number) => {
    const normalized = (nextIndex + SCENARIOS.length) % SCENARIOS.length;
    setActiveId(SCENARIOS[normalized].id);
    return SCENARIOS[normalized].id;
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const targetIdx =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? SCENARIOS.length - 1
          : index + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1);
    const nextId = selectByIndex(targetIdx);
    document.getElementById(`sc-tab-${nextId}`)?.focus();
  };

  return (
    <section id="osiem-sytuacji" className="scroll-mt-20 pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2] text-graphite-950">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-800">Codzienne działanie domu</p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">
              Osiem sytuacji z{'\u00A0'}życia
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-700">
              Wybierz scenariusz z{'\u00A0'}listy i{'\u00A0'}zobacz, co dom robi automatycznie. Każdą scenę dopasowujemy do Waszego rytmu dnia przy uruchomieniu.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <span className="font-mono text-sm text-gray-600 tabular-nums mr-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SCENARIOS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => selectByIndex(activeIndex - 1)}
              aria-label="Poprzedni scenariusz"
              className="w-10 h-10 rounded-md border border-black/15 bg-white text-graphite-950 inline-flex items-center justify-center hover:border-graphite-950 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectByIndex(activeIndex + 1)}
              aria-label="Następny scenariusz"
              className="w-10 h-10 rounded-md border border-black/15 bg-white text-graphite-950 inline-flex items-center justify-center hover:border-graphite-950 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Architectural 12-column split: clean vertical index on left, full-bleed landscape editorial stage on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Scenario selector index */}
          <div
            role="tablist"
            aria-label="Scenariusze"
            className="lg:col-span-4 rounded-md border border-black/12 bg-white overflow-hidden divide-y divide-black/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 sm:divide-y-0 lg:divide-y"
          >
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
                  className={`group w-full px-5 py-4 text-left flex items-center gap-3.5 transition-colors duration-200 cursor-pointer border-b sm:border-b border-black/10 lg:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-graphite-950 ${
                    selected
                      ? 'bg-graphite-950 text-warm-50'
                      : 'bg-white text-graphite-950 hover:bg-[#F5F2EB]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums shrink-0 w-6 ${
                      selected ? 'text-lime-400' : 'text-amber-800'
                    }`}
                  >
                    {sc.number}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className={`block text-xs ${selected ? 'text-warm-300' : 'text-gray-600'}`}>
                      {sc.tag}
                    </span>
                    <span className={`block text-sm sm:text-[15px] leading-snug mt-0.5 ${selected ? 'font-bold text-warm-50' : 'font-semibold text-graphite-950'}`}>
                      {sc.title}
                    </span>
                  </span>

                  <span
                    className={`w-7 h-7 rounded-[4px] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      selected
                        ? 'bg-white/10 text-lime-400 translate-x-0.5'
                        : 'text-gray-400 group-hover:text-graphite-950 group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active scenario editorial stage */}
          <div className="lg:col-span-8">
            {SCENARIOS.map((active) => {
              const isCurrent = active.id === activeId;
              return (
                <article
                  key={active.id}
                  id={`sc-panel-${active.id}`}
                  role="tabpanel"
                  aria-labelledby={`sc-tab-${active.id}`}
                  hidden={!isCurrent}
                  className="animate-fade-up rounded-md border border-black/12 bg-white shadow-md overflow-hidden"
                >
                  {/* Full-bleed landscape architectural photograph — never awkwardly sliced into a narrow strip */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-graphite-950 overflow-hidden">
                    <Photo
                      id={active.image}
                      alt={active.title}
                      sizes="(min-width: 1024px) 62vw, 100vw"
                      eager={active.id === SCENARIOS[0].id}
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-graphite-950/90 via-graphite-950/45 to-transparent"
                    />
                    {active.trigger && (
                      <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex items-center gap-3 text-sm text-warm-50">
                        <span className="w-7 h-7 rounded-[4px] bg-graphite-950/85 border border-white/15 text-lime-400 inline-flex items-center justify-center shrink-0">
                          <Hand className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <p className="leading-snug drop-shadow-sm">
                          <span className="font-semibold text-lime-400">Jak włączasz: </span>
                          <span>{active.trigger}</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Clean editorial copy & hairline-separated actions (zero cards-within-cards clutter) */}
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                      <span className="font-mono tabular-nums">{active.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{active.tag}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-graphite-950">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-gray-700 max-w-2xl">
                      {active.description}
                    </p>

                    {active.actionSteps && (
                      <div className="mt-8 pt-6 border-t border-black/10">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
                          Co robi dom automatycznie
                        </p>
                        <ul
                          className={`grid grid-cols-1 sm:grid-cols-2 ${
                            active.actionSteps.length === 3 ? 'xl:grid-cols-3' : ''
                          } gap-x-8 gap-y-5`}
                          aria-label="Co robi dom"
                        >
                          {active.actionSteps.map((step) => (
                            <li key={step.label} className="flex items-start gap-3">
                              <span className="w-8 h-8 rounded-[4px] bg-graphite-950 text-lime-400 flex items-center justify-center shrink-0 mt-0.5">
                                {renderIcon(step.icon)}
                              </span>
                              <div>
                                <span className="block text-sm font-bold text-graphite-950">{step.label}</span>
                                <span className="block text-sm text-gray-700 mt-0.5 leading-snug">{step.detail}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Calm editorial takeaway on warm stone surface */}
                    <div className="mt-8 rounded-md bg-[#F7F6F2] p-5 sm:p-6">
                      <p className="text-base leading-relaxed text-graphite-950 font-medium">{active.humanNote}</p>
                      <ul className="mt-4 pt-4 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {active.detailPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm text-gray-700">
                            <Check className="w-4 h-4 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="text-sm text-gray-600">
                        Sceny w{'\u00A0'}domu działają bez internetu; podgląd i{'\u00A0'}powiadomienia poza domem wymagają łącza.
                      </span>
                      <Link
                        to="/zapytanie"
                        className="btn-engineering-primary self-start sm:self-auto shrink-0 focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                      >
                        <span>{CTA.short}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
