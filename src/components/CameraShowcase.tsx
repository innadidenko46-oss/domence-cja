import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Lightbulb, Video, BellRing, ScanFace, Tablet, CheckCircle2, ArrowRight } from 'lucide-react';
import { CAMERA_PRODUCTS } from '../data/content.ts';
import { CameraProduct } from '../types.ts';
import { CTA } from '../config/site.ts';
import { DeviceArt, DeviceKind } from './DeviceArt.tsx';

const ICONS: Record<CameraProduct['category'], typeof Eye> = {
  cctv_color: Eye,
  cctv_deter: Lightbulb,
  cctv_wide: Video,
  intercom_panel: BellRing,
  intercom_face: ScanFace,
  intercom_screen: Tablet,
};

const ART: Record<CameraProduct['category'], DeviceKind> = {
  cctv_color: 'camera',
  cctv_deter: 'camera-light',
  cctv_wide: 'camera-wide',
  intercom_panel: 'gate-panel',
  intercom_face: 'face-reader',
  intercom_screen: 'screen',
};

// Cameras, gate panel, face access and the screen at home, one at a time (tabs)
export const CameraShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState(CAMERA_PRODUCTS[0].id);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    // Arrows move between tabs, Home and End jump to the first and the last one
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? CAMERA_PRODUCTS.length - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + CAMERA_PRODUCTS.length) % CAMERA_PRODUCTS.length;
    setActiveId(CAMERA_PRODUCTS[next].id);
    document.getElementById(`cam-tab-${CAMERA_PRODUCTS[next].id}`)?.focus();
  };

  return (
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-[#F7F6F2] border-black/10 text-graphite-950">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Co montujemy przy wejściu i{'\u00A0'}wokół domu</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">
            Podgląd domu w{'\u00A0'}telefonie i{'\u00A0'}nagrania u{'\u00A0'}siebie. Kamery dają kolorowy obraz w{'\u00A0'}nocy i{'\u00A0'}odróżniają ludzi oraz auta od zwierząt, więc telefon nie dzwoni bez powodu.
          </p>
        </div>

        <div role="tablist" aria-label={'Kamery i\u00A0wideodomofon'} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
          {CAMERA_PRODUCTS.map((prod, i) => {
            const Icon = ICONS[prod.category];
            const selected = prod.id === activeId;
            return (
              <button
                key={prod.id}
                id={`cam-tab-${prod.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`cam-panel-${prod.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(prod.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`p-3.5 min-h-[88px] text-left flex flex-col justify-between gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2 ${
                  selected ? 'choice-card-active' : 'choice-card'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-[4px] flex items-center justify-center ${
                    selected ? 'bg-graphite-950 text-lime-400' : 'bg-[#F7F6F2] text-graphite-950 border border-black/10'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className={`text-sm leading-snug text-graphite-950 ${selected ? 'font-bold' : 'font-semibold'}`}>{prod.name}</span>
              </button>
            );
          })}
        </div>

        {CAMERA_PRODUCTS.map((active) => (
          <div
            key={active.id}
            id={`cam-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`cam-tab-${active.id}`}
            hidden={active.id !== activeId}
            className="animate-fade-up rounded-md border p-6 sm:p-8 lg:p-10 bg-white border-black/15 grid lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5">
              <div className="mb-6 h-40 sm:h-48 rounded-md bg-[#F7F6F2] border border-black/10 flex items-center justify-center">
                <DeviceArt kind={ART[active.category]} className="h-32 sm:h-40 w-auto" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-graphite-950">{active.name}</h3>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-800">{active.tagline}</p>
              <p className="mt-5 text-base text-gray-700">
                <span className="font-semibold text-graphite-950">Gdzie się sprawdza: </span>
                {active.bestUse}
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <ul className="space-y-3">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base text-gray-800">
                    <CheckCircle2 className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-gray-700">Nagrania na dysku w{'\u00A0'}domu, bez abonamentu</p>
                <Link
                  to="/zapytanie?chce=kamery"
                  className="btn-engineering-primary self-start sm:self-auto focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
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
