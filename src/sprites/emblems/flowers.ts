import { PAL, type Pix, type SpriteDef } from '../painter';
import { EMBLEM_SIZE, groundShadow, heart } from './common';

/** A five-petal flower centred on (x, y). */
function bloom(p: Pix, x: number, y: number, petal: string, r = 2) {
  p.circle(x - r, y, r * 0.75, petal).circle(x + r, y, r * 0.75, petal);
  p.circle(x, y - r, r * 0.75, petal).circle(x - r * 0.6, y + r, r * 0.7, petal).circle(x + r * 0.6, y + r, r * 0.7, petal);
  p.circle(x, y, r * 0.55, PAL.yellow);
}

/** A zinc bucket stuffed with a bunch of flowers. */
function bucket(p: Pix, x: number, colors: string[]) {
  for (const [i, c] of colors.entries()) {
    const fx = x - 3 + i * 3;
    const fy = 33 - (i % 2) * 2;
    p.vline(fx, fy, 37 - fy, PAL.leafDark).px(fx - 1, fy + 2, PAL.leaf);
    p.rect(fx - 1, fy - 1, 3, 2, c).px(fx, fy - 2, c);
  }
  p.poly([[x - 5, 36], [x + 5, 36], [x + 4, 43], [x - 4, 43]], '#a9bcc8');
  p.hline(x - 5, 36, 11, '#d5e2ea').vline(x + 3, 37, 6, '#8197a5');
}

/** My Favourite Hobby: a little flower shop with a pink awning, a flower sign and buckets of blooms out front. */
export const FLOWERS: SpriteDef = {
  key: 'emblem-flowers',
  w: EMBLEM_SIZE,
  h: EMBLEM_SIZE,
  draw(p) {
    groundShadow(p, 24, 44, 23, 4);
    const wall = '#fdf0dc';
    const wallShade = '#ead2b0';
    const mint = '#7fcbb4';
    // shop body
    p.rect(7, 13, 34, 30, wall).rect(37, 13, 4, 30, wallShade);
    p.rect(6, 11, 36, 3, mint).hline(6, 11, 36, '#a9e2cf');
    // round sign with a big flower on it
    p.circle(24, 6, 6, '#b0703f').circle(24, 6, 5, '#fff6e6');
    bloom(p, 24, 6, PAL.pink, 2.4);
    p.vline(24, 12, 1, '#b0703f');
    // scalloped pink-and-white awning
    for (let i = 0; i < 9; i++) {
      const x = 6 + i * 4;
      const c = i % 2 ? PAL.white : PAL.pink;
      p.rect(x, 15, 4, 4, c).ellipse(x + 2, 19, 2, 1.5, c);
    }
    p.hline(6, 15, 36, PAL.pinkDark);
    // shop window full of flowers
    p.rect(9, 23, 15, 13, '#bfe6ef').rect(9, 23, 15, 1, PAL.white);
    bloom(p, 13, 29, PAL.red, 1.8);
    bloom(p, 19, 27, PAL.lilac, 1.8);
    bloom(p, 20, 32, PAL.yellow, 1.6);
    p.rect(9, 35, 15, 2, '#b0703f');
    // mint door with a heart window
    p.rect(27, 23, 9, 20, mint).rect(28, 24, 7, 7, '#bfe6ef').px(34, 33, PAL.gold);
    heart(p, 29, 26, PAL.pink, PAL.white);
    // climbing roses up the left wall
    for (let y = 16; y < 40; y += 4) p.px(7, y, PAL.leafDark).px(8, y + 1, PAL.leaf).px(6, y + 2, PAL.red);
    // buckets of flowers out front
    bucket(p, 5, [PAL.red, PAL.yellow, PAL.white]);
    bucket(p, 43, [PAL.pink, PAL.lilac, PAL.yellow]);
    // a potted sunflower by the door
    p.rect(22, 39, 4, 4, PAL.terracotta).hline(22, 39, 4, PAL.terraLight);
    p.vline(24, 34, 5, PAL.leafDark).px(25, 36, PAL.leaf);
    bloom(p, 24, 33, '#f2b544', 1.6);
  },
};
