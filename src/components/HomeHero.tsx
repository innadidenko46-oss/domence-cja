import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Blinds, Sun, Thermometer } from 'lucide-react';
import { CTA } from '../config/site.ts';
import {
  DEFAULT_HOME_SCENE,
  HOME_SCENES,
  HOUSE_IMAGE_DIMENSIONS,
  HOUSE_MARKERS,
  type HomeSceneId,
  type HouseFeatureId,
  getHomeScene,
} from '../data/homeScenes.ts';

const FEATURE_ICONS: Record<HouseFeatureId, typeof Sun> = {
  swiatlo: Sun,
  rolety: Blinds,
  temperatura: Thermometer,
};

const IMAGE_SIZES = '(min-width: 1520px) 1560px, (min-width: 1024px) 100vw, 100vw';

export const HomeHero: React.FC = () => {
  const [activeSceneId, setActiveSceneId] = useState<HomeSceneId>(DEFAULT_HOME_SCENE);
  const [displayedSceneId, setDisplayedSceneId] = useState<HomeSceneId>(DEFAULT_HOME_SCENE);
  const [selectedFeature, setSelectedFeature] = useState<HouseFeatureId | null>(null);
  const [mountExtraScenes, setMountExtraScenes] = useState(false);
  const [loadedScenes, setLoadedScenes] = useState<Record<HomeSceneId, boolean>>({
    poranek: false,
    wieczor: true,
    film: false,
  });

  // Load the non-default scenes in the background after initial paint so they never delay LCP,
  // while staying decoded in memory before the visitor switches scenes.
  useEffect(() => {
    const startPreload = () => setMountExtraScenes(true);
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(startPreload, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(startPreload, 450);
    return () => window.clearTimeout(timer);
  }, []);

  const activeScene = getHomeScene(activeSceneId);

  const handleSelectScene = (id: HomeSceneId) => {
    setActiveSceneId(id);
    setMountExtraScenes(true);
    if (loadedScenes[id]) {
      setDisplayedSceneId(id);
    }
  };

  const handleSceneLoaded = (id: HomeSceneId) => {
    setLoadedScenes((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setDisplayedSceneId((current) => (activeSceneId === id ? id : current));
  };

  const handleToggleFeature = (id: HouseFeatureId) => {
    setSelectedFeature((prev) => (prev === id ? null : id));
  };

  const selectedMarker = selectedFeature ? HOUSE_MARKERS.find((m) => m.id === selectedFeature) ?? null : null;
  const selectedFeatureState = selectedFeature ? activeScene.features[selectedFeature] : null;

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative bg-graphite-950 text-warm-50 overflow-x-clip border-b border-white/10"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 pt-7 pb-10 sm:pt-9 sm:pb-12 lg:pt-5 lg:pb-12">
        {/* Unified architectural composition: left-top copy on quiet graphite, two-story cutaway filling right & bottom */}
        <div className="relative">
          {/* Editorial copy block: stacked above on phones/tablets, nested in the quiet upper-left sky on desktop */}
          <div className="relative z-20 lg:absolute lg:top-2 xl:top-4 lg:left-0 lg:max-w-[24rem] xl:max-w-[34rem] hero-stagger">
            {/* Soft radial backing ensures crisp readability at every intermediate desktop width */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -inset-x-6 -inset-y-4 -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,#161514_62%,transparent_100%)]"
            />
            <h1
              id="home-hero-heading"
              className="font-display font-extrabold text-warm-50 tracking-[-0.02em] leading-[0.98] text-[2.625rem] sm:text-5xl lg:text-[3.25rem] xl:text-[4.25rem]"
            >
              Dom działa
              <br />
              po Twojemu.
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-[1.0625rem] tracking-[0.005em] leading-relaxed text-warm-200 max-w-[26rem]">
              Inteligentny dom, kamery i{'\u00A0'}wideodomofon. Montaż w{'\u00A0'}Warszawie i{'\u00A0'}okolicach.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center gap-3 sm:gap-5 lg:gap-2.5 xl:gap-5">
              <Link
                to="/zapytanie"
                data-hero-cta="true"
                className="btn-lime sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
              >
                <span>{CTA.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href="#sceny-domu"
                className="link-glide inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-11 px-1 text-sm sm:text-[0.9375rem] tracking-[0.005em] font-medium text-warm-200 hover:text-lime-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950 rounded-[2px]"
              >
                <span>Zobacz, jak działa</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-3 text-sm tracking-[0.005em] leading-relaxed text-warm-300 max-w-[26rem] xl:max-w-none">
              Działa także bez internetu{' '}
              <span aria-hidden="true" className="mx-1 text-white/30">
                ·
              </span>{' '}
              Również w{'\u00A0'}gotowych mieszkaniach{' '}
              <Link
                to="/automatyka-bez-kucia"
                className="text-warm-50 underline underline-offset-4 decoration-white/35 hover:text-lime-400 hover:decoration-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-[2px]"
              >
                bez kucia ścian
              </Link>
            </p>
          </div>

          {/* Two-story house cutaway filling the right and bottom of the wide frame */}
          <div className="hero-media mt-6 sm:mt-7 -mx-4 sm:-mx-6 lg:mx-0 lg:mt-0 lg:pt-16 xl:pt-0 lg:w-[102%] xl:w-[104%] 2xl:w-[108%] lg:-mr-[2%] xl:-mr-[2.5%] 2xl:-mr-[6%] lg:ml-auto relative">
            <figure className="relative w-full aspect-[1376/768] bg-graphite-950 overflow-hidden">
              {/* Subtle CSS fallback gradient so no broken empty box ever appears */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_68%_55%,rgba(242,154,31,0.12),rgba(22,21,20,1)_72%)]"
              />

              {/* Default scene ("Wieczór") is rendered eagerly as the LCP candidate */}
              {HOME_SCENES.map((scene) => {
                const isDefault = scene.id === DEFAULT_HOME_SCENE;
                const shouldRender = isDefault || mountExtraScenes || activeSceneId === scene.id;
                if (!shouldRender) return null;

                const isVisible = displayedSceneId === scene.id;
                const isTarget = activeSceneId === scene.id;
                // Keep the currently visible image opaque underneath while a newly chosen image decodes
                const opacityClass = isVisible
                  ? 'opacity-100 z-[2]'
                  : isTarget && loadedScenes[scene.id]
                    ? 'opacity-100 z-[3]'
                    : isDefault
                      ? 'opacity-100 z-[1]'
                      : 'opacity-0 z-[1]';

                return (
                  <img
                    key={scene.id}
                    src={scene.imageDesktop}
                    srcSet={`${scene.imageMobile} 800w, ${scene.imageDesktop} 1376w`}
                    sizes={IMAGE_SIZES}
                    alt={isTarget ? scene.imageAlt : ''}
                    aria-hidden={!isTarget || undefined}
                    width={HOUSE_IMAGE_DIMENSIONS.width}
                    height={HOUSE_IMAGE_DIMENSIONS.height}
                    fetchPriority={isDefault ? 'high' : 'low'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onLoad={() => handleSceneLoaded(scene.id)}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${opacityClass}`}
                  />
                );
              })}

              {/* Seamless graphite perimeter blend so image edges dissolve into #161514 */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] hero-cutaway-fade" />

              {/* Subtle anchor points on phones (full interactive labels sit in the legend below) */}
              <div aria-hidden="true" className="md:hidden absolute inset-0 z-[6] pointer-events-none">
                {HOUSE_MARKERS.map((marker) => {
                  const isFocused = selectedFeature === marker.id;
                  return (
                    <span
                      key={marker.id}
                      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-graphite-950 transition-transform duration-200 ${
                        isFocused ? 'w-3.5 h-3.5 bg-lime-400 scale-125' : 'w-2.5 h-2.5 bg-lime-400/90'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Interactive architectural callouts on tablet & desktop (md+) */}
              <div className="hidden md:block absolute inset-0 z-[10] pointer-events-none">
                {HOUSE_MARKERS.map((marker) => {
                  const isSelected = selectedFeature === marker.id;
                  const featureState = activeScene.features[marker.id];
                  const isLeft = marker.arm === 'up-left';

                  return (
                    <div
                      key={marker.id}
                      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                      className="absolute pointer-events-auto"
                    >
                      {/* Quiet ambient status halo + crisp anchor dot */}
                      <span
                        aria-hidden="true"
                        style={{ animationDelay: `${marker.id === 'rolety' ? '1.1s' : marker.id === 'temperatura' ? '2.2s' : '0s'}` }}
                        className="marker-halo pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 rounded-full bg-lime-400/50"
                      />
                      <span
                        aria-hidden="true"
                        className={`relative block w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400 border-2 border-graphite-950 shadow-[0_0_0_3px_rgba(212,250,57,0.22)] transition-transform duration-300 ${
                          isSelected ? 'scale-125' : ''
                        }`}
                      />

                      {/* Short architectural leader line */}
                      <svg
                        aria-hidden="true"
                        width="44"
                        height="26"
                        viewBox="0 0 44 26"
                        className={`pointer-events-none absolute overflow-visible ${
                          isLeft ? '-top-[26px] -left-[44px]' : '-top-[26px] left-0'
                        }`}
                      >
                        <line
                          x1={isLeft ? 44 : 0}
                          y1={26}
                          x2={isLeft ? 8 : 36}
                          y2={4}
                          stroke="#D4FA39"
                          strokeWidth="1.5"
                          strokeOpacity={isSelected ? '1' : '0.85'}
                        />
                      </svg>

                      {/* Real interactive callout button */}
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleToggleFeature(marker.id)}
                        className={`absolute -top-[42px] min-h-11 px-3.5 py-2 rounded-[6px] border backdrop-blur-md text-left transition-colors duration-150 cursor-pointer flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950 ${
                          isLeft ? 'right-[32px]' : 'left-[32px]'
                        } ${
                          isSelected
                            ? 'bg-graphite-900 border-lime-400 text-warm-50 shadow-lg'
                            : 'bg-graphite-900/90 border-white/15 text-warm-50 hover:border-lime-400/70'
                        }`}
                      >
                        <span className="text-sm font-semibold leading-none">{marker.label}</span>
                        {marker.id === 'temperatura' ? (
                          <span className="text-sm font-bold tabular-nums text-lime-400 leading-none">
                            {activeScene.temperature}
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-warm-200 leading-none">
                            {featureState.status}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </figure>

            {/* Compact interactive feature legend on phones (< md) so nothing crowds the cutaway or truncates */}
            <div className="md:hidden mt-3 px-4 sm:px-6 flex flex-col gap-1.5">
              {HOUSE_MARKERS.map((marker) => {
                const Icon = FEATURE_ICONS[marker.id];
                const isSelected = selectedFeature === marker.id;
                const state = activeScene.features[marker.id];
                return (
                  <button
                    key={marker.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleFeature(marker.id)}
                    className={`min-h-11 px-3.5 py-2.5 rounded-md border text-left transition-colors cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                      isSelected
                        ? 'bg-graphite-900 border-lime-400 text-warm-50'
                        : 'bg-graphite-900/80 border-white/12 text-warm-50 hover:border-white/25'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-warm-50">
                      <Icon className="w-4 h-4 text-lime-400 shrink-0" aria-hidden="true" />
                      <span>{marker.label}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums text-warm-200 whitespace-nowrap">
                      {marker.id === 'temperatura' ? activeScene.temperature : state.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scene switcher panel with stable anchor (#sceny-domu) */}
        <div
          id="sceny-domu"
          className="scroll-mt-24 mt-6 lg:-mt-4 xl:-mt-8 relative z-20 flex flex-col items-center text-center"
        >
          <p id="sceny-domu-label" className="text-sm sm:text-base font-medium text-warm-200 mb-3">
            Wybierz scenę i{'\u00A0'}zobacz, co zmienia się w{'\u00A0'}domu
          </p>
          <div
            role="group"
            aria-labelledby="sceny-domu-label"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-graphite-900 border border-white/15 max-w-full"
          >
            {HOME_SCENES.map((scene) => {
              const isActive = activeSceneId === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectScene(scene.id)}
                  onMouseEnter={() => setMountExtraScenes(true)}
                  onFocus={() => setMountExtraScenes(true)}
                  className={`min-h-11 px-5 sm:px-8 rounded-full text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900 ${
                    isActive
                      ? 'bg-lime-400 text-graphite-950'
                      : 'text-warm-50 hover:text-lime-400 hover:bg-white/[0.05]'
                  }`}
                >
                  {scene.label}
                </button>
              );
            })}
          </div>

          {/* Live textual description of what changed in the active scene or selected marker */}
          <div className="mt-4 max-w-2xl min-h-[3rem] px-2" aria-live="polite">
            {selectedMarker && selectedFeatureState ? (
              <p key={`${activeSceneId}-${selectedMarker.id}`} className="animate-fade-up text-sm sm:text-base leading-relaxed text-warm-200">
                <span className="font-semibold text-lime-400">
                  {selectedMarker.label} ({selectedFeatureState.status}):
                </span>{' '}
                {selectedFeatureState.detail}{' '}
                <button
                  type="button"
                  onClick={() => setSelectedFeature(null)}
                  className="ml-1.5 text-sm font-medium text-warm-300 underline underline-offset-4 hover:text-warm-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-[2px]"
                >
                  Cała scena
                </button>
              </p>
            ) : (
              <p key={activeSceneId} className="animate-fade-up text-sm sm:text-base leading-relaxed text-warm-200">
                <span className="font-semibold text-warm-50">Scena {activeScene.label}:</span>{' '}
                {activeScene.summary}
              </p>
            )}
          </div>

          <p className="mt-2 text-xs text-warm-300">
            Ilustracja poglądowa działania scen{' '}
            <span aria-hidden="true" className="mx-1 text-white/25">
              ·
            </span>{' '}
            Kliknij scenę albo punkt na przekroju, żeby zobaczyć zmianę
          </p>
        </div>
      </div>
    </section>
  );
};
