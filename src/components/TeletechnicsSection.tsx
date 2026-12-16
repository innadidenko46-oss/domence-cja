import React, { useState } from 'react';
import { Network, Video, KeyRound, CheckCircle2, Check } from 'lucide-react';
import { TELETECHNIC_SERVICES } from '../data/content.ts';
import { Photo } from './Photo.tsx';

const ICONS: Record<string, typeof Video> = { Camera: Video, KeyRound, Network };

// Illustrative photos of what each card is about (public/images/foto, not our installations)
const PHOTOS: Record<string, [src: string, alt: string]> = {
  cctv: ['/images/foto/kamera-elewacja', 'Grafitowa kamera na elewacji domu z\u00A0widokiem na podjazd'],
  access: ['/images/foto/czytnik-przy-drzwiach', 'Terminal rozpoznawania twarzy, karty i\u00A0kodu przy drzwiach wejściowych'],
  network: ['/images/foto/szafka-rejestrator', 'Szafa rack 19″ na ścianie z\u00A0panelem krosowym, switchem, rejestratorem nagrań i\u00A0uporządkowanym okablowaniem'],
};

// Three equal-height selector cards + one shared detail panel below so opening details never stretches the grid unevenly
export const TeletechnicsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(TELETECHNIC_SERVICES[0].id);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? TELETECHNIC_SERVICES.length - 1
          : (index + (e.key === 'ArrowRight' ? 1 : -1) + TELETECHNIC_SERVICES.length) % TELETECHNIC_SERVICES.length;
    setActiveId(TELETECHNIC_SERVICES[next].id);
    document.getElementById(`tele-tab-${TELETECHNIC_SERVICES[next].id}`)?.focus();
  };

  return (
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-black/10 text-graphite-950">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.2] text-graphite-950">
            Kamery, wideodomofon i{'\u00A0'}kable do nich. Wszystko działa u{'\u00A0'}Ciebie w{'\u00A0'}domu.
          </h2>
          <p className="mt-3 text-base leading-relaxed max-w-prose text-gray-700">
            Zaczynamy od podstaw: dobre kable, szafa rack 19″ na sprzęt i{'\u00A0'}wideodomofon. Nagrania zostają u{'\u00A0'}Ciebie, bez abonamentu.
          </p>
        </div>

        <div role="tablist" aria-label="Zakres teletechniki" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TELETECHNIC_SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? KeyRound;
            const selected = activeId === service.id;
            return (
              <button
                key={service.id}
                id={`tele-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`tele-panel-${service.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(service.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`group lux-card p-6 text-left flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 ${
                  selected ? 'choice-card-active' : 'choice-card'
                }`}
              >
                <div>
                  {PHOTOS[service.id] && (
                    <div className="-mx-6 -mt-6 mb-6 aspect-[16/10] overflow-hidden bg-gray-200 border-b border-black/10">
                      <Photo
                        id={PHOTOS[service.id][0]}
                        alt={PHOTOS[service.id][1]}
                        sizes="(min-width: 1024px) 30vw, 100vw"
                        className="lux-photo w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-[4px] flex items-center justify-center shrink-0 border ${
                        selected ? 'bg-graphite-950 border-graphite-950 text-lime-400' : 'bg-[#F7F6F2] border-black/10 text-graphite-950'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-display text-lg font-bold leading-snug text-graphite-950">{service.title}</span>
                      <span className="block text-sm mt-1 font-medium text-amber-800">{service.subtitle}</span>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-gray-800">{service.humanExplanation}</p>
                </div>

                <span className="mt-5 pt-4 border-t border-black/10 inline-flex items-center gap-2 text-sm font-semibold text-graphite-950">
                  {selected ? (
                    <>
                      <span className="w-5 h-5 rounded-full bg-graphite-950 text-lime-400 inline-flex items-center justify-center" aria-hidden="true">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>Wybrane — szczegóły poniżej</span>
                    </>
                  ) : (
                    <span>Zobacz, co dokładnie montujemy</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {TELETECHNIC_SERVICES.map((service) => {
          const selected = activeId === service.id;
          return (
            <div
              key={service.id}
              id={`tele-panel-${service.id}`}
              role="tabpanel"
              aria-labelledby={`tele-tab-${service.id}`}
              hidden={!selected}
              className="mt-6 animate-fade-up rounded-md border border-black/15 bg-[#F7F6F2] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-5">
                  <p className="text-sm font-semibold text-amber-800">Co dokładnie montujemy</p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-graphite-950">{service.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-gray-800">{service.description}</p>
                </div>
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.equipment.map((item) => (
                    <li key={item} className="rounded-md bg-white border border-black/10 p-4 text-base flex items-start gap-2.5 text-gray-800">
                      <CheckCircle2 className="w-5 h-5 text-graphite-950 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
