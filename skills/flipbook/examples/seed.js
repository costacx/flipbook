import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { line, hatch, behind, word, at, disc, pad, GRAPHITE, GREEN, PINK, YELLOW, BLUE } from './flip.js';

// 1. the drawings, round (0, 0)
const LEAF = 'M0 0Q-40 -50 -96 -34Q-60 12 0 0Z', PETAL = 'M0 -26Q-34 -66 0 -104Q34 -66 0 -26Z', DROP = 'M0 -30Q26 6 0 22Q-26 6 0 -30Z';
const flower = (k) => { for (let i = 0; i < 7; i++) at(0, 0, () => { hatch(PETAL, PINK, { a: 0.7, gap: 6, w: 5 }); line(PETAL, GRAPHITE, 5); }, { r: i / 7 * Math.PI * 2, s: k }); behind(disc(0, 0, 30)); hatch(disc(0, 0, 28), YELLOW, { a: 0.95, gap: 5, w: 5 }); line(disc(0, 0, 28), GRAPHITE, 5); };
const bee = (t) => { const up = Math.floor(t * 12) % 2 ? 1 : 0.4; for (const s of [-0.3, 0.5]) at(-4, -16, () => line('M0 0Q-26 -46 0 -56Q26 -46 0 0', GRAPHITE, 4), { r: s, sy: up }); behind(disc(0, 0, 32, 22)); hatch(disc(0, 0, 32, 22), YELLOW, { a: 0.95, gap: 5, w: 5 }); line(disc(0, 0, 32, 22), GRAPHITE, 5); line('M-8 -20V20M6 -21V21', GRAPHITE, 7); hatch(disc(20, -5, 4), GRAPHITE, { a: 1, gap: 2 }); };

// 2. the story: a drop falls, the seed grows, the flower opens and a bee comes
function draw(t) {
  if (t < 0.7) pad({ cover: ease(ramp(t, 0.35, 0.35)), calm: true, art: () => { word('the seed', 300, 380, 150, GREEN, { fat: 0.05 }); word('a very small story', 300, 480, 58); } });
  line('M-10 700Q150 694 300 702T620 698', GRAPHITE, 6);
  if (t < 1.25) { const y = mix(-40, 690, ramp(t, 0.75, 0.45) ** 2); at(300, y, () => { hatch(DROP, BLUE, { a: 0.8, gap: 5, w: 4 }); line(DROP, GRAPHITE, 4); }); }
  else if (t < 1.6) for (const s of [-1, 1]) line(`M${300 + s * 24} 690q${s * 20} -40 ${s * 50} -20M${300 + s * 14} 680q${s * 6} -40 ${s * 26} -60`, BLUE, 5);
  hatch(disc(300, 728, 17, 12), GRAPHITE, { a: 0.9, gap: 3 });
  const grow = ease(ramp(t, 1.45, 1.1)), lean = 0.05 * sway(t, 1.4);
  at(300, 700, () => {
    line('M0 0Q-22 -120 6 -220T0 -400', GREEN, 9, { k: grow });
    [[-8, -120, 1, 0.35], [0, -190, -1, 0.55], [2, -270, 0.8, 0.75]].forEach(([x, y, s, when]) => { const k = pop(grow, when, 0.22); at(x, y, () => { hatch(LEAF, GREEN, { a: 0.7, gap: 6, w: 4 }); line(LEAF, GRAPHITE, 5); }, { sx: k * s, sy: k }); });
    const open = pop(t, 2.6, 0.5); if (open > 0) at(0, -410, () => flower(open));
  }, { r: lean });
  const f = ramp(t, 3, 0.9); if (f > 0) at(mix(-60, 226, ease(f)), 180 + 60 * Math.sin(f * 9) * (1 - f) + 6 * Math.sin(t * 14), () => { bee(t); }, { r: 0.1 });
  if (t > 3.9) word('hello!', 440, 160, 84);
}
run({ draw, dur: 5, book: { cover: '#e9d9b4', desk: '#b7785a' }, sounds: [[0.35, 'page', 0.9], [0.7, 'flutter', 0.5, 3.9], [0.75, 'fall', 0.4, 0.45], [1.22, 'pop', 0.8], ...[60, 64, 67, 72, 76, 79].map((n, i) => [1.45 + i * 0.18, 'pluck', 0.6, n]), [2.6, 'bell', 0.6], ...[79, 76, 79, 84].map((n, i) => [3.1 + i * 0.22, 'pluck', 0.6, n]), [3.9, 'blip', 0.3]] });
