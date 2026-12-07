// ─────────────────────────────────────────────────────────────
//  הכרטיסים המסתובבים בצדי אזור "עבודות" (מחשב בלבד, לא בטלפון).
//  The spinning stat cards on both sides of the Works heading (desktop only).
//
//  ⚠ Replace every value marked CHECK with your real number before publishing.
//  A number on the site is a promise to the client.
//
//  title: two lines, split with \n · value: the big number · unit: small text after it
//  footer: the line at the bottom · labels: small captions of the graphic
// ─────────────────────────────────────────────────────────────

import { WARP_CAROUSEL_CARDS } from '@/components/ui/warp-carousel';
import { WORKS } from './works';

// The four colour looks that come with the component: blue, purple, orange, red.
const [BLUE, PURPLE, ORANGE, RED] = WARP_CAROUSEL_CARDS;
const look = ({ mesh, numeral, accent, glow }) => ({ mesh, numeral, accent, glow });

// Right side of the heading
export const STATS_START = [
  {
    ...look(RED),
    title: 'עבודות\nבתיק',
    value: String(WORKS.length), // counted from works.js automatically
    footer: 'ועוד בדרך',
    detail: 'wave',
  },
  {
    ...look(PURPLE),
    title: 'פורמט\nאנכי',
    value: '9:16',
    footer: 'רילס, טיקטוק, שורטס',
    detail: 'cross',
    labels: ['Reels', 'in', 'out'],
  },
];

// Left side of the heading
export const STATS_END = [
  {
    ...look(BLUE),
    title: 'זמן\nאספקה',
    value: '72', // CHECK: your usual turnaround, in hours
    unit: 'ש׳',
    footer: 'מהחומר הגולמי לסרטון',
    detail: 'slider',
    labels: ['מהיר', 'מוקפד'],
  },
  {
    ...look(ORANGE),
    title: 'סבבי\nתיקונים',
    value: '2', // CHECK: how many revision rounds are included
    footer: 'כלולים במחיר',
    detail: 'ring',
  },
];
