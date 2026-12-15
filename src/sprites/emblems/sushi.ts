import { PAL, type Pix, type SpriteDef } from '../painter';
import { EMBLEM_SIZE, groundShadow, heart } from './common';

const RICE = '#fbf7ef';
const RICE_SHADE = '#e3dccb';
const SALMON = '#f6875a';
const SALMON_LIGHT = '#ffc7a6';
const TUNA = '#e0485a';
const NORI = '#1f3328';

/** Salmon (or tuna) nigiri: a rice pillow with a striped slice on top. */
function nigiri(p: Pix, x: number, y: number, fish = SALMON, stripe = SALMON_LIGHT) {
  p.ellipse(x, y + 2, 5, 2.4, RICE).hline(x - 4, y + 4, 8, RICE_SHADE);
  p.ellipse(x, y, 5.5, 2.2, fish);
  for (let i = -3; i <= 3; i += 2) p.px(x + i, y - 1, stripe).px(x + i + 1, y, stripe);
}

/** Maki roll seen from the top: nori ring, rice, a coloured filling. */
function maki(p: Pix, x: number, y: number, fill: string, fill2: string) {
  p.circle(x, y, 4, NORI).circle(x, y, 3, RICE).circle(x, y, 1.6, fill).px(Math.round(x), Math.round(y) - 1, fill2);
}

/** Our Sushi Collection: a wooden sushi board of nigiri and maki, red chopsticks lifting a piece, soy sauce. */
export const SUSHI: SpriteDef = {
  key: 'emblem-sushi',
  w: EMBLEM_SIZE,
  h: EMBLEM_SIZE,
  draw(p) {
    groundShadow(p, 24, 44, 22, 4);
    // wooden geta board on two little feet
    p.rect(6, 41, 3, 3, '#8a5a32').rect(37, 41, 3, 3, '#8a5a32');
    p.rect(3, 33, 40, 8, '#d9a868').rect(3, 39, 40, 2, '#a8743e').hline(3, 33, 40, '#ecc48a');
    for (const x of [10, 19, 29, 37]) p.px(x, 36, '#c48f52').px(x + 1, 36, '#c48f52');
    // a row of nigiri across the back of the board
    nigiri(p, 10, 29);
    nigiri(p, 22, 29, TUNA, '#ff8a96');
    nigiri(p, 34, 29);
    // maki rolls in front
    maki(p, 9, 37, '#7cc35a', '#b5e58e');
    maki(p, 18, 37, SALMON, SALMON_LIGHT);
    maki(p, 27, 37, '#f2c94c', '#fff0a8');
    // wasabi + pickled ginger
    p.ellipse(35, 37, 2.2, 1.6, '#8fc45a').px(34, 36, '#c3e88f');
    p.ellipse(40, 36.5, 2.2, 1.6, '#f5b5c0').px(40, 36, '#ffe0e6');
    // soy sauce dish
    p.ellipse(42, 42.5, 3.6, 1.8, PAL.white).ellipse(42, 42.5, 2.4, 1, '#4a2a1a').px(41, 42, '#8a5a3a');
    // red chopsticks lifting a little salmon nigiri
    const stick = (x0: number, y0: number, x1: number, y1: number) => {
      p.line(x0, y0, x1, y1, '#c9373f').line(x0 + 1, y0, x1 + 1, y1, '#e5566f');
      p.line(x1, y1, x1 + 2, y1 - 1, '#f3d9b0');
    };
    stick(44, 4, 27, 17);
    stick(45, 8, 28, 20);
    p.ellipse(24, 20, 4.2, 1.8, RICE).ellipse(24, 18.6, 4.5, 1.7, SALMON).px(22, 18, SALMON_LIGHT).px(25, 18, SALMON_LIGHT);
    p.rect(40, 6, 3, 2, '#b8b0a2'); // chopstick band
    // floating hearts
    heart(p, 6, 13);
    heart(p, 13, 6, PAL.pink);
    p.px(36, 23, PAL.white).px(10, 21, PAL.yellow);
  },
};
