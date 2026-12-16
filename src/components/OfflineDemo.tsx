import React, { useState } from 'react';
import { Lightbulb, Thermometer, Video, DoorOpen, Droplets, Smartphone, Check, Clock } from 'lucide-react';

// Lets the visitor switch the internet off and see what keeps working.
// Only remote access depends on the internet; everything else runs locally.
const ROWS = [
  { icon: Lightbulb, label: 'Światło i rolety', local: true },
  { icon: Thermometer, label: 'Ogrzewanie', local: true },
  { icon: Video, label: 'Kamery nagrywają na dysk w domu', local: true },
  { icon: DoorOpen, label: 'Furtka z panelu w domu', local: true },
  { icon: Droplets, label: 'Czujniki zalania i gazu z zaworem', local: true },
  { icon: Smartphone, label: 'Podgląd i powiadomienia poza domem', local: false },
];

export const OfflineDemo: React.FC = () => {
  const [online, setOnline] = useState(true);

  return (
    <div className="rounded-md bg-graphite-950 border border-white/12 text-warm-50 p-6 sm:p-8 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-display text-lg font-bold text-warm-50">Internet w domu</div>
          <p className="text-base text-warm-200 mt-0.5">Sprawdź, co się stanie, gdy zniknie.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={online}
          aria-label="Internet w domu"
          onClick={() => setOnline((v) => !v)}
          className="inline-flex items-center gap-3 min-h-11 px-3 rounded-md bg-graphite-900 border border-white/15 hover:border-lime-400/60 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
        >
          <span className={`relative w-11 h-6 rounded-full transition-colors ${online ? 'bg-lime-400' : 'bg-white/25'}`}>
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow transition-transform duration-200 ${
                online ? 'translate-x-5 bg-graphite-950' : 'bg-warm-50'
              }`}
            />
          </span>
          <span className="text-sm font-semibold min-w-20 text-left text-warm-50">{online ? 'Włączony' : 'Wyłączony'}</span>
        </button>
      </div>

      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {ROWS.map(({ icon: Icon, label, local }) => {
          const works = local || online;
          return (
            <li key={label} className={`flex items-center gap-3 py-3 transition-opacity duration-300 ${works ? 'opacity-100' : 'opacity-65'}`}>
              <Icon className={`w-5 h-5 shrink-0 transition-colors duration-300 ${works ? 'text-lime-400' : 'text-warm-300'}`} aria-hidden="true" />
              <span className="flex-1 text-base text-warm-50">{label}</span>
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-300 ${works ? 'text-lime-400' : 'text-warm-300'}`}>
                {works ? <Check className="w-4 h-4" aria-hidden="true" /> : <Clock className="w-4 h-4" aria-hidden="true" />}
                {works ? 'Działa' : 'Wróci z\u00A0internetem'}
              </span>
            </li>
          );
        })}
      </ul>

      <p key={online ? 'on' : 'off'} className="animate-fade-up mt-5 text-base text-warm-200" aria-live="polite">
        {online ? 'Kliknij przełącznik i\u00A0wyłącz internet.' : 'Dom działa dalej. Bez internetu tracisz tylko podgląd i\u00A0sterowanie z\u00A0daleka.'}
      </p>
    </div>
  );
};
