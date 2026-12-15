export type HomeSceneId = 'poranek' | 'wieczor' | 'film';

export type HouseFeatureId = 'swiatlo' | 'rolety' | 'temperatura';

export interface HouseFeatureState {
  status: string;
  detail: string;
}

export interface HomeScene {
  id: HomeSceneId;
  label: string;
  temperature: string;
  summary: string;
  imageDesktop: string;
  imageMobile: string;
  imageAlt: string;
  features: Record<HouseFeatureId, HouseFeatureState>;
}

export interface HouseMarker {
  id: HouseFeatureId;
  label: string;
  /** Dot anchor coordinates (%) relative to the 1376x768 architectural cutaway */
  x: number;
  y: number;
  /** Direction of the short connector arm from the dot to the label box */
  arm: 'up-left' | 'up-right';
}

export const DEFAULT_HOME_SCENE: HomeSceneId = 'wieczor';

export const HOUSE_IMAGE_DIMENSIONS = {
  width: 1376,
  height: 768,
} as const;

export const HOUSE_MARKERS: HouseMarker[] = [
  {
    id: 'swiatlo',
    label: 'Światło',
    x: 78.2,
    y: 35.0,
    arm: 'up-left',
  },
  {
    id: 'rolety',
    label: 'Rolety',
    x: 33.8,
    y: 71.2,
    arm: 'up-right',
  },
  {
    id: 'temperatura',
    label: 'Temperatura',
    x: 63.0,
    y: 75.2,
    arm: 'up-right',
  },
];

export const HOME_SCENES: HomeScene[] = [
  {
    id: 'poranek',
    label: 'Poranek',
    temperature: '21°C',
    summary: 'Rolety podnoszą się same, a\u00A0światło dzienne wypełnia salon i\u00A0sypialnię. Ogrzewanie utrzymuje 21°C.',
    imageDesktop: '/images/dom-przekroj-poranek-1376.webp',
    imageMobile: '/images/dom-przekroj-poranek-800.webp',
    imageAlt:
      'Przekrój poglądowy dwukondygnacyjnego domu w\u00A0scenie Poranek: podniesione rolety w\u00A0salonie, naturalne światło dzienne we wnętrzach i\u00A0wyłączone lampy',
    features: {
      swiatlo: {
        status: 'Wyłączone',
        detail: 'Lampy gasną po wschodzie słońca, a\u00A0wnętrza doświetla światło dzienne.',
      },
      rolety: {
        status: 'Podniesione',
        detail: 'Rolety w\u00A0salonie i\u00A0jadalni otwierają się rano o\u00A0ustawionej porze.',
      },
      temperatura: {
        status: '21°C',
        detail: 'Termostat trzyma równe 21°C w\u00A0strefie dziennej, bez przegrzewania sypialni.',
      },
    },
  },
  {
    id: 'wieczor',
    label: 'Wieczór',
    temperature: '22°C',
    summary: 'Rolety opuszczają się po zmroku, w\u00A0domu zapala się ciepłe światło, a\u00A0ogrzewanie trzyma 22°C.',
    imageDesktop: '/images/dom-przekroj-wieczor-1376.webp',
    imageMobile: '/images/dom-przekroj-wieczor-800.webp',
    imageAlt:
      'Przekrój poglądowy dwukondygnacyjnego domu w\u00A0scenie Wieczór: opuszczone rolety w\u00A0salonie, ciepłe światło pośrednie w\u00A0sypialni i\u00A0salonie oraz termostat na ścianie',
    features: {
      swiatlo: {
        status: 'Ciepłe, 70%',
        detail: 'Oświetlenie pośrednie w\u00A0sypialni i\u00A0ciepłe lampy w\u00A0salonie zapalają się po zmroku.',
      },
      rolety: {
        status: 'Opuszczone',
        detail: 'Rolety zasłaniają przeszklenia wieczorem i\u00A0dają prywatność domownikom.',
      },
      temperatura: {
        status: '22°C',
        detail: 'Termostat na ścianie utrzymuje komfortowe 22°C w\u00A0części dziennej.',
      },
    },
  },
  {
    id: 'film',
    label: 'Film',
    temperature: '21°C',
    summary: 'Rolety zamykają się do końca, a\u00A0światło przygasa, żeby nic nie odbijało się w\u00A0ekranie. Ogrzewanie utrzymuje 21°C.',
    imageDesktop: '/images/dom-przekroj-film-1376.webp',
    imageMobile: '/images/dom-przekroj-film-800.webp',
    imageAlt:
      'Przekrój poglądowy dwukondygnacyjnego domu w\u00A0scenie Film: całkowicie zamknięte rolety, mocno przygaszone oświetlenie i\u00A0spokojny półmrok w\u00A0salonie',
    features: {
      swiatlo: {
        status: 'Przygaszone, 15%',
        detail: 'Główne lampy gasną, zostaje tylko łagodna, ciepła poświata bez odblasków.',
      },
      rolety: {
        status: 'Zamknięte',
        detail: 'Rolety zjeżdżają do samego dołu jednym kliknięciem z\u00A0włącznika albo telefonu.',
      },
      temperatura: {
        status: '21°C',
        detail: 'Stałe 21°C na spokojny wieczór w\u00A0salonie.',
      },
    },
  },
];

export function getHomeScene(id: HomeSceneId): HomeScene {
  return HOME_SCENES.find((scene) => scene.id === id) ?? HOME_SCENES[1];
}
