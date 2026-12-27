# Mini manual

## 1. Make your first flipbook

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/seed.js`:

```js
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
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.4 1.0 2.2 3.3 4.4`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is 720 wide and 1280 tall, but you draw on **the page: 600 wide and 860 tall**, with (0, 0) at its top left. Lines are SVG paths, such as `'M10 10H200V90'`. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `line(d, color, width, {k, shake, a})` | a pencil line. `k`: how much is drawn. `shake`: how nervous the hand is |
| `hatch(d, color, {a, gap, w, angle, cross})` | shading inside a closed shape |
| `behind(d)` | rubs out what is behind a shape. Use it before you draw something in front |
| `word(text, x, y, size, color, {align})` | handwriting |
| `block(text, x, y, size, color)` | fat letters with an outline |
| `disc(x, y, r, r2)` `box(x, y, w, h, corner)` | paths of an oval and of a box |
| `limb(x, y, X, Y, l, side)` | the path of an arm or a leg that bends. `side`: 1 or -1, where the knee goes |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |
| `pad({cover, art, lift, under, calm, hold})` | what the pad does, see below |

**Colours:** `GRAPHITE` `RED` `BLUE` `YELLOW` `GREEN` `ORANGE` `PINK`

**The pad:** `run({ draw, dur, sounds, book: { paper: '#f6efdd', cover: '#c98f4e', desk: '#6f8f86', thumb: true, numbers: true } })`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. The cover and the last page

```js
if (t < 1) pad({ cover: ease(ramp(t, 0.5, 0.4)), art: drawTheCover, calm: true });
if (t > 8 && t < 8.7) pad({ lift: ease(ramp(t, 8, 0.7)), under: () => drawTheLastPage(t) });
if (t >= 8.7) return drawTheLastPage(t);
```

`cover` goes from 0, closed, to 1, open. `lift` turns the page of now, slowly, and `under` draws the one that is below. `calm` stops the pages that fly. `hold: 0` takes the thumb away.

## 4. A run

```js
const p = t * 3, a = Math.sin(p * Math.PI * 2);              // three steps per second
const foot = (q) => { q %= 1; return q < 0.5 ? [46 - 184 * q, 0] : [-46 + 184 * (q - 0.5), -34 * Math.sin((q - 0.5) * 2 * Math.PI)]; };
for (const [x, y] of [foot(p), foot(p + 0.5)]) line(limb(0, -66, x, y, 38, -1), GRAPHITE, 8);
line(limb(0, -120, 50 * a, -90, 36, -1), GRAPHITE, 7);       // the arm goes against the leg
```

For half of the step the foot is on the ground and goes back. For the other half it goes forward through the air. Move the ground at the same speed.

## 5. The sounds

Each sound is `[second, type, volume, more]`: `flutter` with its seconds is the paper under the thumb, `page` one slow page, `fall` a whistle that goes down, with its seconds, `pluck` a string with its note, and `pop`, `tick`, `tap`, `drum`, `thud`, `bell`, `blip`, `whoosh`. Note 72 is a C.

## Prompts to copy

**A product**
> Use the flipbook skill. Vertical 10-second flipbook for a coffee shop: a pencil bean falls, rolls, is ground, becomes a cup, and the steam writes the name of the shop. Only the cup has colour. No prices.

**A wedding**
> Use the flipbook skill. Two people walk from the two sides of the pad, meet in the middle and dance. The last page has their names and the date, which I will give you.

**A teacher**
> Use the flipbook skill. A flipbook where a caterpillar eats, sleeps in its cocoon and comes out as a butterfly. Ten seconds, without words, with the page numbers.

**A joke**
> Use the flipbook skill. A pencil ball rolls to the edge of the page and falls into the next one, five times. The last time it looks at us and sits down.

**A still**
> Use the flipbook skill. One open pad on a pink desk, with a pencil drawing of a bicycle on page 1 and the words "to be continued".

To correct a result, name the piece and the change: "jump higher", "wait more before the fall", "only the balloon in colour", "a blue cover".

## If it does not look right

| You see | Do this |
|---|---|
| The drawing is hard to read|Fewer things, thicker lines, and `behind` for what is in front |
| You see lines through the hero|Call `behind` with its outline before you draw it |
| The lines tremble too much|`shake: 0.4` |
| A drawing is cut by the edge of the page|It is outside 600 x 860. Sometimes that is good |
| The feet slide|Move the ground at the speed of the foot, and in the other direction |
| The movement looks slow|Take drawings away. Between two clear poses you need one or two |
