import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, SlidersHorizontal, Flame, Activity, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react';
import { CAPABILITIES } from '../data/content.ts';

const ICONS: Record<string, typeof Sun> = {
  'cap-lighting': Sun,
  'cap-blinds': SlidersHorizontal,
  'cap-climate': Flame,
  'cap-sensors': Activity,
  'cap-interface': Smartphone,
};

// Light, blinds, heating, sensors and control, one at a time (tabs)
export const CapabilitiesShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    // Arrows move between tabs, Home and End jump to the first and the last one
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? CAPABILITIES.length - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + CAPABILITIES.length) % CAPABILITIES.length;
    setActiveId(CAPABILITIES[next].id);
    document.getElementById(`cap-tab-${CAPABILITIES[next].id}`)?.focus();
  };

  return (
    <section id="co-potrafi-dom" className="scroll-mt-20 pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Co potrafi Twój dom</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">
            Światło, rolety i{'\u00A0'}ogrzewanie sterowane z{'\u00A0'}telefonu i{'\u00A0'}zwykłych włączników. Do nowego domu moduły trafiają do rozdzielnicy, do gotowego mieszkania za włączniki.
          </p>
        </div>

        <div role="tablist" aria-label="Co potrafi Twój dom" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-6">
          {CAPABILITIES.map((cap, i) => {
            const Icon = ICONS[cap.id] ?? Sun;
            const selected = cap.id === activeId;
            return (
              <button
                key={cap.id}
                id={`cap-tab-${cap.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`cap-panel-${cap.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(cap.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`p-3.5 min-h-11 text-left flex items-center gap-2.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 ${
                  selected ? 'choice-card-active' : 'choice-card'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-[4px] flex items-center justify-center shrink-0 ${
                    selected ? 'bg-graphite-950 text-lime-400' : 'bg-[#F7F6F2] text-graphite-950 border border-black/10'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className={`text-sm text-graphite-950 ${selected ? 'font-bold' : 'font-semibold'}`}>{cap.badge}</span>
              </button>
            );
          })}
        </div>

        {CAPABILITIES.map((active) => (
          <div
            key={active.id}
            id={`cap-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`cap-tab-${active.id}`}
            hidden={active.id !== activeId}
            className="animate-fade-up rounded-md border p-6 sm:p-8 lg:p-10 bg-white border-black/15"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-graphite-950">{active.title}</h3>
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6">
                <p className="text-base leading-relaxed text-gray-800">{active.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {active.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-base text-gray-800">
                      <CheckCircle2 className="w-4 h-4 text-graphite-950 shrink-0 mt-1" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6 rounded-md bg-[#F7F6F2] border border-black/10 p-5">
                <p className="text-sm font-semibold text-amber-800">Tak to wygląda u{'\u00A0'}Ciebie</p>
                <p className="mt-2 text-base leading-relaxed text-graphite-950">{active.example}</p>
                <Link
                  to="/scenariusze"
                  className="link-glide mt-4 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 hover:text-amber-800 focus-visible:ring-2 focus-visible:ring-graphite-950"
                >
                  <span>Wszystkie scenariusze</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="mt-8 pt-6 border-t border-black/10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <dt className="text-sm font-bold text-graphite-950">W{'\u00A0'}nowym domu: moduły w{'\u00A0'}rozdzielnicy</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-gray-700">{active.inSwitchboard}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-graphite-950">W{'\u00A0'}gotowym mieszkaniu: za włącznikami, bez kucia</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-gray-700">{active.behindSwitches}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
};
