import { Home, Video, Layers } from 'lucide-react';
import { Interest } from '../types.ts';

// First question everywhere: what the visitor wants. The house stage comes next, on step 2.
export const INTEREST_OPTIONS: {
  value: Interest;
  title: string;
  sub: string;
  icon: typeof Home;
  /** Page that explains it */
  path: string;
  /** Link text to that page: says where it goes, not just "więcej" */
  more: string;
  /** Photo for the home page card: local '/images/foto/<name>' */
  image: string;
  imageAlt: string;
}[] = [
  {
    value: 'dom',
    title: 'Inteligentny dom',
    sub: 'Światło, rolety, ogrzewanie i\u00A0ochrona przed zalaniem.',
    icon: Home,
    path: '/systemy',
    more: 'Więcej o\u00A0inteligentnym domu',
    image: '/images/foto/salon-wieczor',
    imageAlt: 'Salon wieczorem z\u00A0ciepłym światłem, opuszczonymi żaluzjami i\u00A0włącznikiem na kamiennej ścianie',
  },
  {
    value: 'kamery',
    title: 'Kamery i wideodomofon',
    sub: 'Obraz z kamer w telefonie, rozmowa z furtki i wejście bez kluczy.',
    icon: Video,
    path: '/teletechnika',
    more: 'Więcej o kamerach i wideodomofonie',
    image: '/images/foto/kamera-elewacja',
    imageAlt: 'Grafitowa kamera na elewacji nowoczesnego domu nad podjazdem',
  },
  {
    value: 'oba',
    title: 'Jedno i drugie',
    sub: 'Wszystko w jednym planie, od jednej firmy.',
    icon: Layers,
    path: '/scenariusze',
    more: 'Zobacz przykłady z życia',
    image: '/images/foto/wideodomofon-furtka',
    imageAlt: 'Wideodomofon podtynkowy w\u00A0słupku przy furtce, w\u00A0tle nowoczesny dom',
  },
];
