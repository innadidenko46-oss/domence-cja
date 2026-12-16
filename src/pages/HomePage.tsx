import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ArrowRight, CheckCircle2, Lock, Cpu, Phone } from 'lucide-react';
import { HomeHero } from '../components/HomeHero.tsx';
import { ProcessSection } from '../components/ProcessSection.tsx';
import { ProofSection } from '../components/ProofSection.tsx';
import { EverydaySection } from '../components/EverydaySection.tsx';
import { FAQ_ITEMS } from '../data/content.ts';
import { INTEREST_OPTIONS } from '../data/interests.ts';
import { OfflineDemo } from '../components/OfflineDemo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { Photo } from '../components/Photo.tsx';
import { TrustList } from '../components/TrustList.tsx';
import { SITE, CTA, RESPONSE_LINE, telHref } from '../config/site.ts';

const PILLARS = [
  {
    icon: Lock,
    title: 'Prywatność i działanie bez internetu',
    text: 'Nagrania z kamer zapisują się na dysku w Twoim domu, a światło i rolety działają także bez internetu. Nie płacisz miesięcznego abonamentu.',
  },
  {
    icon: Cpu,
    title: 'Porządek w rozdzielnicy',
    text: 'Moduły montujemy starannie, a każdy obwód ma czytelny opis. Po latach każdy elektryk od razu wie, co jest czym.',
  },
  {
    icon: Wrench,
    title: 'Czysty montaż, także w umeblowanym domu',
    text: 'Wiercimy z odsysaniem pyłu, zabezpieczamy podłogi i sprzątamy po sobie.',
  },
];

const FOR_WHOM = [
  'Budujesz dom, remontujesz albo masz już gotowe mieszkanie w Warszawie i okolicach.',
  'Chcesz, żeby światło, ogrzewanie albo kamery i furtka działały same, także bez internetu.',
  'Planujesz montaż w najbliższych miesiącach.',
  'Wolisz, żeby wszystkim zajęła się jedna firma, a nie kilku wykonawców.',
];

const YOU_GET = [
  ['Bezpłatna rozmowa i sprawdzenie domu', 'Przyjeżdżamy, oglądamy instalację i słuchamy, czego potrzebujesz.'],
  ['Plan i cena na piśmie', 'Wiesz, co i za ile montujemy, zanim zaczniemy.'],
  ['Jeden kontakt od początku do końca', `${SITE.engineer.name}, ${SITE.engineer.role.toLowerCase()}, jest Twoim kontaktem od pierwszej rozmowy do nauki obsługi.`],
  ['Nauka obsługi i bezpłatna konfiguracja', 'Bez dopłat ustawiamy sceny, harmonogramy i aplikacje pod Twój dom. Uczymy każdego domownika, jak zapalić światło, otworzyć furtkę i podejrzeć obraz z kamer.'],
];

export const HomePage: React.FC = () => (
  <div className="bg-white text-gray-800">
    {/* Architectural cutaway hero with live scene demonstration */}
    <HomeHero />

    {/* Four key assurances immediately anchoring the transition to light informational bands */}
    <div className="bg-white border-b border-graphite-950/15 py-5 sm:py-6">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <TrustList variant="graphite" />
      </div>
    </div>

    {/* What we install = the first question of the enquiry */}
    <section id="co-montujemy" className="scroll-mt-20 pt-16 pb-20 lg:pt-24 lg:pb-24 bg-[#F7F6F2]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Od czego zaczynasz?</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">
            Wybierz, co Cię interesuje. Zapytanie otworzy się z tą odpowiedzią, a urządzenia dobierzemy po sprawdzeniu domu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INTEREST_OPTIONS.map(({ value, title, sub, icon: Icon, path, more, image, imageAlt }, idx) => (
            <Reveal key={value} delay={idx * 85} className="flex">
              <article className="group lux-card flex flex-col w-full rounded-md border border-graphite-950/15 hover:border-graphite-950/45 bg-white overflow-hidden">
                <div className="h-36 sm:h-44 lg:h-52 bg-graphite-900 overflow-hidden">
                  <Photo
                    id={image}
                    alt={imageAlt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="lux-photo w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-graphite-950">
                    <Icon className="w-5 h-5 text-graphite-950 shrink-0" aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-700 flex-1">{sub}</p>
                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      to={`/zapytanie?chce=${value}`}
                      className="btn-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite-950 focus-visible:ring-offset-2"
                    >
                      {CTA.short}
                    </Link>
                    <Link
                      to={path}
                      className="link-glide inline-flex items-center justify-center gap-1.5 min-h-11 text-sm font-semibold text-graphite-950 hover:text-amber-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite-950 rounded-[2px]"
                    >
                      <span>{more}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* The main promise, shown instead of told: switch the internet off */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-graphite-950/15">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <OfflineDemo />
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2 lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">
            Czym to się różni od zestawów ze sklepu?
          </h2>
          <ol role="list" className="mt-8 divide-y divide-graphite-950/15 border-y border-graphite-950/15">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="py-6 grid grid-cols-[auto_1fr] gap-x-5">
                <span className="font-display text-sm font-bold tabular-nums text-amber-800 pt-1">0{i + 1}</span>
                <div>
                  <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-graphite-950">
                    <Icon className="w-5 h-5 text-graphite-950 shrink-0" aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-700 max-w-prose">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>

    <EverydaySection />

    <ProcessSection variant="graphite" />

    {/* Finished homes and client words: hidden until real ones are added in site.ts */}
    <ProofSection />

    {/* What we agree before installation: free home check, written plan & price, single lead engineer contact */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-[#F7F6F2] border-black/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">
            Co ustalimy przed montażem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">
            Jesteśmy częścią firmy add, działającej na rynku od ponad 20 lat. Zanim podejmiesz decyzję, przyjeżdżamy na miejsce i{'\u00A0'}przygotowujemy jasny plan prac z{'\u00A0'}ceną na piśmie.
          </p>
        </div>

        <Reveal className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="font-display text-lg font-bold text-graphite-950">Dla kogo pracujemy:</h3>
            <ul className="mt-5 space-y-4">
              {FOR_WHOM.map((t) => (
                <li key={t} className="flex items-start gap-3 text-base leading-relaxed text-gray-800">
                  <CheckCircle2 className="w-5 h-5 text-graphite-950 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base leading-relaxed text-gray-700">
              Dopiero zbierasz informacje? Zajrzyj na stronę{' '}
              <Link to="/jak-zaczac" className="font-semibold text-graphite-950 underline underline-offset-4 decoration-graphite-950/35 hover:decoration-graphite-950">
                Jak zacząć
              </Link>{' '}
              albo do{' '}
              <Link to="/faq" className="font-semibold text-graphite-950 underline underline-offset-4 decoration-graphite-950/35 hover:decoration-graphite-950">
                pytań i{'\u00A0'}odpowiedzi
              </Link>
              .
            </p>
          </div>

          <div className="lg:border-l lg:border-black/15 lg:pl-16">
            <h3 className="font-display text-lg font-bold text-graphite-950">Co dostajesz przed decyzją i{'\u00A0'}po montażu:</h3>
            <ol role="list" className="mt-5 space-y-5">
              {YOU_GET.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[auto_1fr] gap-x-4">
                  <span className="font-display text-sm font-bold tabular-nums text-amber-800 pt-0.5">0{i + 1}</span>
                  <div>
                    <div className="text-base font-bold text-graphite-950">{title}</div>
                    <p className="mt-1 text-base leading-relaxed text-gray-700">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>

    {/* FAQ teaser: the questions people ask first (onHome in content.ts) */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 border-t bg-white border-graphite-950/15">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-graphite-950">Zanim napiszesz</h2>
          <Link
            to="/faq"
            className="link-glide mt-5 inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-graphite-950 underline underline-offset-4 decoration-graphite-950/35 hover:decoration-graphite-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite-950 rounded-[2px]"
          >
            <span>Wszystkie pytania i odpowiedzi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <dl className="lg:col-span-8 border-y border-graphite-950/20 divide-y divide-graphite-950/15">
          {FAQ_ITEMS.filter((item) => item.onHome).map((item) => (
            <div key={item.question} className="py-6">
              <dt className="font-display text-lg font-bold text-graphite-950">{item.question}</dt>
              <dd className="mt-2 text-base leading-relaxed text-gray-700 max-w-[38rem]">{item.simpleAnswer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    {/* Closing graphite call to action with lime primary button */}
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-24 bg-graphite-950 text-warm-50 border-t border-white/10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="rounded-md bg-graphite-900 border border-white/12 p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-start gap-5">
            {SITE.engineer.name && SITE.engineer.photo && (
              <img
                src={`/${SITE.engineer.photo}`}
                alt={SITE.engineer.name}
                className="w-20 h-20 rounded-[4px] object-cover shrink-0 border border-white/20"
                loading="lazy"
              />
            )}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold tracking-tight text-warm-50">
                Chcesz inteligentny dom albo kamery u siebie?
              </h2>
              <p className="text-base text-warm-200 mt-2.5 max-w-xl leading-relaxed">
                Napisz, co chcesz mieć w domu. Odezwiemy się telefonicznie albo tylko e-mailem, {RESPONSE_LINE}.
              </p>
              {SITE.engineer.name && (
                <p className="mt-3 text-sm text-warm-300">
                  Twój kontakt: <span className="font-semibold text-warm-50">{SITE.engineer.name}</span>, {SITE.engineer.role.toLowerCase()}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-3 shrink-0">
            <Link
              to="/zapytanie"
              className="btn-lime sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900"
            >
              <span>{CTA.label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            {/* Only a real phone number competes with the enquiry here: an e-mail would skip its questions */}
            {SITE.phone ? (
              <a
                href={telHref(SITE.phone)}
                className="btn-on-graphite sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900"
              >
                <Phone className="w-4 h-4 text-lime-400" aria-hidden="true" />
                {SITE.phone}
              </a>
            ) : (
              <Link
                to="/kontakt"
                className="btn-on-graphite sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900"
              >
                Kontakt
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  </div>
);
