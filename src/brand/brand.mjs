// domence.pl logo geometry: the single source for the site logo and files in public/brand.
// Regenerate the files with `node scripts/build-brand.mjs` after changing anything here.
//
// Lowercase bold geometric wordmark ("domence.pl") with a warm amber status light set into
// the upper-right shoulder of the "o" ring, with a clean circular gap cut around it.
// The standalone mark is that "o" alone, for the favicon and avatars.
// Letters are drawn as pure vector paths (nonzero fill rule), so no webfont is needed.

export const COLORS = {
  ink: '#161514', // graphite-950: letters and ring on light backgrounds, favicon tile
  petrol: '#161514', // kept as alias for compatibility
  amber: '#F29A1F', // warm amber status light
  white: '#F7F1E7', // warm-50: letters and ring on dark graphite backgrounds
  taglineOnLight: '#44403C',
  taglineOnDark: '#E6DDD0',
};

export const TAGLINE = 'Inteligentny dom · kamery · wideodomofony';

const ASC = 0; // ascender top of "d"
const XTOP = 11.5; // compact x-height top (o, m, e, n, c)
const BASE = 48; // baseline
const XH = BASE - XTOP; // 36.5
const S = 7.4; // bold geometric stroke weight for "domence"
const R = 18.8; // outer radius of round letters (slight optical overshoot)
const RI = R - S; // 11.4 inner radius
const CY = XTOP + XH / 2; // 29.75 vertical centre of round bowls

// Suffix ".pl" is proportionally scaled down (~80% height & weight) so "domence" stays primary.
const SP = 5.6; // stroke weight for ".pl"
const RP = 13.8; // outer radius of "p" bowl
const RPI = RP - SP; // 8.2
const CYP = BASE - RP + 0.4; // 34.6
const DESC = 56.5; // descender bottom of "p"

const n = (v) => Math.round(v * 100) / 100;

function cwCircle(cx, cy, r) {
  return `M${n(cx - r)} ${n(cy)}A${r} ${r} 0 1 1 ${n(cx + r)} ${n(cy)}A${r} ${r} 0 1 1 ${n(cx - r)} ${n(cy)}Z`;
}

function ccwCircle(cx, cy, r) {
  return `M${n(cx - r)} ${n(cy)}A${r} ${r} 0 1 0 ${n(cx + r)} ${n(cy)}A${r} ${r} 0 1 0 ${n(cx - r)} ${n(cy)}Z`;
}

function ring(cx, cy, r, ri) {
  return cwCircle(cx, cy, r) + ccwCircle(cx, cy, ri);
}

function rectCW(x, y, w, h) {
  return `M${n(x)} ${n(y)}H${n(x + w)}V${n(y + h)}H${n(x)}Z`;
}

// Amber status light nestled on the upper-right shoulder of the "o" ring (~1:00 position),
// slightly fuller than the ring stroke with a crisp dark halo cut into the ring around it.
function statusLight(cx, cy, r, ri) {
  const mid = (r + ri) / 2;
  const a = (58 * Math.PI) / 180;
  const stroke = r - ri;
  const dot = stroke * 0.78;
  return {
    cx: n(cx + mid * Math.cos(a)),
    cy: n(cy - mid * Math.sin(a)),
    r: n(dot),
    gap: n(dot + stroke * 0.28),
  };
}

// Clean symmetric arch unit for "m" and "n": semicircular top arch + vertical legs (clockwise).
function archUnit(x, r, s) {
  const ri = r - s;
  const cy = XTOP + r;
  return (
    `M${n(x)} ${BASE}V${n(cy)}` +
    `A${n(r)} ${n(r)} 0 0 1 ${n(x + 2 * r)} ${n(cy)}` +
    `V${BASE}H${n(x + 2 * r - s)}V${n(cy)}` +
    `A${n(ri)} ${n(ri)} 0 0 0 ${n(x + s)} ${n(cy)}` +
    `V${BASE}Z`
  );
}

// Each letter returns { d, width } drawn from x.
const letters = {
  d: (x) => {
    const cx = x + R;
    const stemX = x + 2 * R - S;
    return {
      d: ring(cx, CY, R, RI) + rectCW(stemX, ASC, S, BASE - ASC),
      width: n(2 * R),
    };
  },
  o: (x) => {
    const cx = x + R;
    return {
      d: ring(cx, CY, R, RI),
      width: n(2 * R),
      light: statusLight(cx, CY, R, RI),
    };
  },
  m: (x) => {
    const ra = 13.8;
    const step = 2 * ra - S; // second arch shares the middle stem
    const d =
      rectCW(x, XTOP + 0.8, S, BASE - (XTOP + 0.8)) +
      archUnit(x, ra, S) +
      archUnit(x + step, ra, S);
    return { d, width: n(step + 2 * ra) };
  },
  e: (x) => {
    const cx = x + R;
    const openAngle = (34 * Math.PI) / 180;
    const ox = n(cx + R * Math.cos(openAngle));
    const oy = n(CY + R * Math.sin(openAngle));
    const ix = n(cx + RI * Math.cos(openAngle));
    const iy = n(CY + RI * Math.sin(openAngle));

    const barTop = n(CY - 2.6);
    const barBot = n(CY + 3.6);

    const startAngle = Math.asin((barBot - CY) / R);
    const ex = n(cx + R * Math.cos(startAngle));
    const ey = barBot;
    const eix = n(cx + RI * Math.cos(Math.asin(Math.min(0.95, (barBot - CY) / RI))));
    const eiy = barBot;

    const openRing =
      `M${ox} ${oy}` +
      `A${R} ${R} 0 1 1 ${ex} ${ey}` +
      `L${eix} ${eiy}` +
      `A${RI} ${RI} 0 1 0 ${ix} ${iy}Z`;

    const bar = rectCW(cx - RI - 1.5, barTop, RI * 2 + S + 1.2, barBot - barTop);

    return {
      d: openRing + bar,
      width: n(2 * R),
    };
  },
  n: (x) => {
    const rn = 15.0;
    const d = rectCW(x, XTOP + 0.8, S, BASE - (XTOP + 0.8)) + archUnit(x, rn, S);
    return { d, width: n(2 * rn) };
  },
  c: (x) => {
    const cx = x + R;
    const a = (40 * Math.PI) / 180;
    const ox = n(cx + R * Math.cos(a));
    const oy = R * Math.sin(a);
    const ix = n(cx + RI * Math.cos(a));
    const iy = RI * Math.sin(a);
    return {
      d:
        `M${ox} ${n(CY + oy)}` +
        `A${R} ${R} 0 1 1 ${ox} ${n(CY - oy)}` +
        `L${ix} ${n(CY - iy)}` +
        `A${RI} ${RI} 0 1 0 ${ix} ${n(CY + iy)}Z`,
      width: n(ox - x),
    };
  },
  '.': (x) => {
    const rDot = 3.2;
    const cx = x + rDot;
    const cy = BASE - rDot;
    return {
      d: cwCircle(cx, cy, rDot),
      width: n(rDot * 2),
    };
  },
  p: (x) => {
    const cx = x + RP;
    const topY = n(CYP - RP + 0.6);
    return {
      d: ring(cx, CYP, RP, RPI) + rectCW(x, topY, SP, DESC - topY),
      width: n(2 * RP),
    };
  },
  l: (x) => {
    const topL = 8.5; // matches the compact ".pl" suffix height in the reference
    return {
      d: rectCW(x, topL, SP, BASE - topL),
      width: SP,
    };
  },
};

// Tight optical letter spacing matching the reference wordmark.
const SPELLING = [
  ['d', 0],
  ['o', 2.4],
  ['m', 3.0],
  ['e', 2.6],
  ['n', 3.2],
  ['c', 2.8],
  ['e', 2.2],
  ['.', 2.2],
  ['p', 2.8],
  ['l', 3.0],
];

function buildWordmark() {
  let x = 0;
  const paths = [];
  let light = null;
  for (const [ch, gap] of SPELLING) {
    x += gap;
    const l = letters[ch](x);
    paths.push(l.d);
    if (l.light) light = l.light;
    x += l.width;
  }
  return { d: paths.join(''), light, width: n(x) };
}

export const WORDMARK = buildWordmark();
export const WORDMARK_BOX = { x: 0, y: ASC, w: WORDMARK.width, h: DESC };

// Standalone mark on a 64 grid: the "o" ring with its amber status light, centered with room for the dot.
export const MARK = (() => {
  const r = 21.5;
  const ri = n(r * (RI / R));
  return { ring: ring(32, 34, r, ri), light: statusLight(32, 34, r, ri) };
})();
