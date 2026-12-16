import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, X } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content.ts';

const CATEGORIES = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'dzialanie', label: 'Jak to działa' },
  { id: 'koszty', label: 'Koszty' },
  { id: 'bezpieczenstwo', label: 'Bezpieczeństwo' },
  { id: 'remont', label: 'Montaż i\u00A0remont' },
];

/** Normalizes Polish diacritics (ą, ć, ę, ł, ń, ó, ś, ź, ż) and non-breaking spaces for forgiving search */
const normalizePl = (s: string) =>
  s
    .replace(/\u00A0/g, ' ')
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const FaqSection: React.FC = () => {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  // Buttons that clear the search disappear when clicked: focus goes back to the search box
  const searchRef = useRef<HTMLInputElement>(null);
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].question]);

  const needle = normalizePl(query);
  const items = FAQ_ITEMS.filter(
    (item) =>
      (category === 'all' || item.category === category) &&
      (!needle || normalizePl(`${item.question} ${item.simpleAnswer} ${item.technicalDetails}`).includes(needle)),
  );

  const toggle = (id: string) => setOpenIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    searchRef.current?.focus();
  };

  return (
    <section className="pt-12 pb-20 lg:pt-16 lg:pb-24 bg-[#F7F6F2] text-graphite-950">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Search and filters stay in view while reading */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <label htmlFor="faq-search" className="block mb-2 text-sm font-semibold text-graphite-950">
            Szukaj w{'\u00A0'}pytaniach
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="faq-search"
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="np. internet, abonament, kucie"
              className="input-field min-h-11 pl-10 pr-12 bg-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  searchRef.current?.focus();
                }}
                aria-label="Wyczyść wyszukiwanie"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-md text-gray-600 hover:text-graphite-950 hover:bg-gray-100 cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Kategorie pytań">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`min-h-11 px-4 rounded-md text-sm font-semibold transition-colors cursor-pointer border focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-graphite-950 text-lime-400 border-graphite-950 font-bold'
                      : 'bg-white text-graphite-950 border-black/20 hover:border-graphite-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {(query.trim() !== '' || category !== 'all') && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex items-center min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 hover:text-amber-800 cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950"
            >
              Wyczyść filtry
            </button>
          )}
        </div>

        <div className="lg:col-span-8">
          <p className="text-sm text-gray-700 mb-3 tabular-nums" aria-live="polite">
            {items.length === 1 ? '1 pytanie' : `Pytań: ${items.length}`}
          </p>

          {items.length === 0 ? (
            <div className="rounded-md border border-black/15 bg-white p-8 sm:p-10">
              <h2 className="font-display text-lg font-bold text-graphite-950">Nie mamy jeszcze takiego pytania</h2>
              <p className="mt-2 text-base leading-relaxed text-gray-700 max-w-prose">
                Spróbuj innego słowa, wyczyść filtry albo zadaj pytanie w{'\u00A0'}
                <Link to="/zapytanie" className="font-semibold text-graphite-950 underline underline-offset-2 hover:text-amber-800">
                  zapytaniu
                </Link>
                : odpowie inżynier.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 btn-secondary cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
              >
                Pokaż wszystkie pytania
              </button>
            </div>
          ) : (
            <ul className="border-y border-black/15 divide-y divide-black/15 bg-white rounded-md border px-4 sm:px-6">
              {items.map((item, index) => {
                const open = openIds.includes(item.question);
                return (
                  <li key={item.question}>
                    <h2>
                      <button
                        type="button"
                        onClick={() => toggle(item.question)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        className="group w-full text-left py-5 flex items-start justify-between gap-6 cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 rounded-[4px]"
                      >
                        <span className={`font-display text-base sm:text-lg font-bold ${open ? 'text-graphite-950' : 'text-graphite-950 group-hover:text-amber-800'}`}>
                          {item.question}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-[4px] flex items-center justify-center shrink-0 transition-colors ${
                            open ? 'bg-graphite-950 text-lime-400' : 'bg-[#F7F6F2] text-graphite-950 border border-black/10'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'rotate-180' : ''}`} />
                        </span>
                      </button>
                    </h2>
                    <div id={`faq-panel-${index}`} data-open={open} aria-hidden={!open} className="accordion-panel">
                      <div className="max-w-[38rem]">
                        <div className="pb-7 grid gap-4">
                          <p className="text-base leading-relaxed text-gray-800">{item.simpleAnswer}</p>
                          <div className="p-4 rounded-md bg-[#F7F6F2] border border-black/10">
                            <p className="text-sm font-semibold text-graphite-950 mb-1">Więcej szczegółów</p>
                            <p className="text-sm leading-relaxed text-gray-700">{item.technicalDetails}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
