import React from 'react';
import { Check } from 'lucide-react';
import { Photo } from './Photo.tsx';

// How light and blinds follow the day, in plain words and only with what we install
const SCENES = [
  {
    id: 'day',
    time: 'W\u00A0ciągu dnia',
    title: 'Jasno, ale bez przegrzewania',
    description: 'W\u00A0upalne popołudnie rolety od strony słońca opuszczają się same do połowy. Pokój zostaje jasny, a\u00A0słońce mniej go nagrzewa.',
    image: '/images/foto/sypialnia-poranek',
    alt: 'Sypialnia rano z\u00A0częściowo podniesionymi żaluzjami zewnętrznymi i\u00A0naturalnym światłem dziennym',
    features: ['Rolety według pory dnia', 'Neutralne światło do pracy i\u00A0czytania', 'Chłodniejsze pokoje latem'],
  },
  {
    id: 'dusk',
    time: 'O\u00A0zmierzchu',
    title: 'Spokojne przejście w\u00A0wieczór',
    description: 'Gdy słońce zachodzi, rolety same się zamykają, a\u00A0światło robi się cieplejsze i\u00A0łagodniejsze. Lampy przy wejściu zapalają się same.',
    image: '/images/foto/dom-zmierzch',
    alt: 'Nowoczesny dom o\u00A0zmierzchu z\u00A0ciepłym światłem w\u00A0oknach i\u00A0przy wejściu',
    features: ['Rolety zamykają się o\u00A0zmierzchu', 'Ciepła barwa światła, która mniej męczy wzrok', 'Światło przy wejściu i\u00A0w\u00A0korytarzu'],
  },
  {
    id: 'night',
    time: 'W\u00A0nocy',
    title: 'Droga do łazienki bez oślepiania',
    description: 'Wstajesz w\u00A0nocy? Czujnik ruchu włącza tylko słabe światło przy podłodze, które po chwili samo gaśnie.',
    image: '/images/foto/lazienka-woda',
    alt: 'Kamienna łazienka z\u00A0delikatnym ciepłym podświetleniem lustra w\u00A0nocy',
    features: ['Słabe światło przy podłodze', 'Gaśnie samo po chwili', 'Działa tylko w\u00A0godzinach, które ustawisz'],
  },
];

export const DayRhythmSection: React.FC = () => (
  <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2] border-t border-black/10">
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="max-w-3xl mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-graphite-950">Światło, które dopasowuje się do pory dnia</h2>
        <p className="mt-3 text-base leading-relaxed text-gray-700">Bez klikania w{'\u00A0'}telefon: dom sam wie, która jest godzina.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SCENES.map((scene) => (
          <article key={scene.id} className="rounded-md border border-black/15 bg-white overflow-hidden flex flex-col">
            <div className="h-44 bg-graphite-900">
              <Photo id={scene.image} alt={scene.alt} widths={[640, 1280]} sizes="(min-width: 768px) 33vw, 100vw" className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-sm text-amber-800 font-semibold">{scene.time}</p>
              <h3 className="mt-1 font-display text-lg font-bold text-graphite-950 leading-snug">{scene.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-gray-700">{scene.description}</p>
              <ul className="mt-4 space-y-2">
                {scene.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-base text-gray-800">
                    <Check className="w-4 h-4 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
