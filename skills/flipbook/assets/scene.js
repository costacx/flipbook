// scene.js: the example. A dot becomes a robot, runs from page to page, falls off the end of the line and turns the last page itself.
import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { line, hatch, behind, word, block, at, disc, box, limb, pad, GRAPHITE, RED, BLUE, YELLOW, GREEN, ORANGE, PINK } from './flip.js';
const { sin, cos, PI, max, min, floor, abs } = Math, OPEN = 0.75, BORN = 1.2, RUN = 2.6, EDGE = 5.35, FALL = 6.1, BALLOON = 6.75, POP = 8.35, LAND = 8.85, PULL = 9.65, SIGN = 10.35, DUR = 13, LAND_Y = 640;

// ---- the robot. (0, 0) is the ground between its feet ----
const HEAD = box(-76, -268, 152, 124, 26), FACE = box(-54, -248, 108, 84, 16), BODY = box(-44, -144, 88, 80, 16);
function robot({ feet = [[-22, 0], [22, 0]], hands = [[-78, -84], [78, -84]], look = [0, 0], eyes = 1, mouth = 'smile', lean = 0, up = 0, side = 0 } = {}) {
  at(0, -up, () => {
    const leg = (i) => { const [x, y] = feet[i]; line(limb(i ? 18 : -18, -66, x, y - 8, 38, side ? -side : i ? -1 : 1), GRAPHITE, 8); line(`M${x - 14 + side * 5} ${y - 2}Q${x - 12 + side * 5} ${y - 20} ${x + 4 + side * 5} ${y - 18}Q${x + 20 + side * 5} ${y - 14} ${x + 20 + side * 5} ${y - 2}Z`, GRAPHITE, 5); };
    leg(0); leg(1);
    at(0, -70, () => at(0, 70, () => {
      const arm = (i) => { const [x, y] = hands[i], s = i ? 1 : -1; line(limb(s * 44, -122, x, y, 36, side ? -side : s), GRAPHITE, 7); behind(disc(x, y, 10)); line(disc(x, y, 10), GRAPHITE, 5); };
      if (side) arm(0); behind(BODY); hatch(BODY, GRAPHITE, { a: 0.4, gap: 8 }); line(BODY, GRAPHITE, 6); line(disc(side * 10, -104, 11), GRAPHITE, 5); if (!side) arm(0); arm(1);
      behind(HEAD); hatch(HEAD, GRAPHITE, { a: 0.42, gap: 9, angle: 0.8 }); const fx = side * 14; at(fx, 0, () => { behind(FACE); line(FACE, GRAPHITE, 5); }); line(HEAD, GRAPHITE, 7); line('M0 -268V-292', GRAPHITE, 5); line(disc(0, -303, 10), GRAPHITE, 5);
      for (const s of [-1, 1]) { const x = fx + s * 25 + look[0] * 8, y = -214 + look[1] * 8; if (eyes < 0.3) line(`M${x - 11} ${y}Q${x} ${y + 6} ${x + 11} ${y}`, GRAPHITE, 6); else { hatch(disc(x, y, 9.5 * eyes, 12 * eyes), GRAPHITE, { a: 1, gap: 2.5, w: 4 }); } }
      const X = fx + look[0] * 6; if (mouth === 'oh') line(disc(X, -182, 7, 9), GRAPHITE, 5); else if (mouth === 'flat') line(`M${X - 12} -182Q${X} -188 ${X + 12} -181`, GRAPHITE, 5); else line(`M${X - 16} -188Q${X} ${mouth === 'big' ? -164 : -174} ${X + 16} -188`, GRAPHITE, 5);
    }), { r: lean });
  });
}
/** one step of a run. p: 0 to 1 */
const stride = (p, big = 1) => { const f = (q) => { q = ((q % 1) + 1) % 1; return q < 0.5 ? [mix(46, -46, q * 2) * big, 0] : [mix(-46, 46, q * 2 - 1) * big, -34 * sin((q - 0.5) * 2 * PI) * big]; }; const a = sin(p * PI * 2); return { feet: [f(p), f(p + 0.5)], hands: [[-10 + 52 * a, -92 - 14 * abs(a)], [10 - 52 * a, -92 - 14 * abs(a)]], up: 9 * abs(cos(p * PI * 2)) }; };

// ---- things that go by. x is measured on the ground ----
const lamp = () => { line('M0 0V-330Q0 -372 42 -372', GRAPHITE, 6); hatch('M22 -372H72L60 -344H34Z', GRAPHITE, { a: 0.9, gap: 4 }); line('M22 -372H72L60 -344H34Z', GRAPHITE, 4); line('M-16 0H16', GRAPHITE, 8); };
const cactus = () => { const c = 'M-20 0V-120Q-20 -146 0 -146Q20 -146 20 -120V0M-20 -56H-44Q-52 -56 -52 -66V-92M20 -44H42Q50 -44 50 -54V-86'; line(c, GRAPHITE, 6); line('M0 -130V-8M-9 -100V-20M10 -112V-26', GRAPHITE, 3, { a: 0.6 }); };
const cloud = (s = 1) => at(0, 0, () => line('M-70 20Q-108 14 -92 -18Q-76 -40 -52 -26Q-36 -66 4 -52Q30 -72 52 -36Q92 -40 88 -4Q86 20 56 20Z', GRAPHITE, 4), { s });
const tree = () => { line('M-10 0Q-4 -50 -8 -96M10 0Q8 -44 12 -96', GRAPHITE, 5); const d = 'M-60 -110Q-92 -160 -50 -186Q-40 -240 8 -226Q62 -232 66 -184Q96 -146 58 -112Q0 -86 -60 -110Z'; hatch(d, GRAPHITE, { a: 0.35, gap: 10 }); line(d, GRAPHITE, 5); };
const WORLD = [[340, lamp, 1], [620, cactus, 1], [820, tree, 1], [1010, lamp, 1], [1220, cactus, 1]], END = 1640, SPEED = 560;
const where = (t) => 170 + (t < RUN ? 0 : t < EDGE ? SPEED * (t - RUN) : SPEED * (EDGE - RUN) + 120 * (1 - (1 - ramp(t, EDGE, 0.4)) ** 2));
const jump = (t) => { for (const x of [620, 1220]) { const p = (where(t) - (x - 150)) / 300; if (p > 0 && p < 1) return 190 * sin(p * PI); } return 0; };
const HOLE = [1384, 1484], bird = (x, y, f, s = 1) => at(x, y, () => line(`M-34 ${-14 * f}Q-16 ${-20 * f} 0 0Q16 ${-20 * f} 34 ${-14 * f}`, GRAPHITE, 5), { s });

// ---- the last page ----
function signature(t) {
  const u = t - SIGN, hello = 0.5 + 0.5 * sin(t * 15), COLORS = [RED, ORANGE, YELLOW, GREEN, BLUE, PINK, RED], w = [74, 74, 62, 62, 70, 74, 68]; let x = 300 - w.reduce((a, b) => a + b, 0) / 2;
  word('made by', 300, 150, 84); [...'COSTACX'].forEach((c, i) => { const h = u > 0.3 ? 16 * max(0, sin((u - 0.3) * 7 - i * 0.7)) * max(0, 1 - (u - 0.3) / 2.2) : 0; block(c, x + w[i] / 2, 300 - h, 150, COLORS[i]); x += w[i]; });
  line('M70 336Q190 322 300 334T530 328', GRAPHITE, 6); word('costacx.com', 300, 410, 80, BLUE);
  line('M40 764Q300 752 560 766', GRAPHITE, 6); at(300, 760, () => robot({ hands: [[-86, -84], [112 + 12 * hello, -176 - 40 * hello]], mouth: 'big', eyes: (t % 1.9) < 0.1 ? 0.1 : 1, lean: 0.04 * sway(t, 1.2) }), { s: 0.98 });
  for (const [X, Y, s, r] of [[110, 540, 1, 0], [500, 500, 0.8, 1], [86, 690, 0.7, 2]]) at(X, Y, () => { hatch('M0 -26L7 -8L26 -7L11 5L17 24L0 13L-17 24L-11 5L-26 -7L-7 -8Z', YELLOW, { a: 0.9, gap: 5, w: 5 }); line('M0 -26L7 -8L26 -7L11 5L17 24L0 13L-17 24L-11 5L-26 -7L-7 -8Z', GRAPHITE, 4); }, { s, r: 0.2 * sin(t * 5 + r) });
}
const cover = () => { word('the', 300, 230, 84); block('RUNNER', 300, 370, 132, '#f7ecd2'); line('M110 420Q300 404 490 422', GRAPHITE, 6); at(290, 690, () => robot({ ...stride(0.12), side: 1, lean: 0.12, mouth: 'big' }), { s: 0.86 }); line('M80 560H150M60 604H140M90 650H150', GRAPHITE, 5); };

function draw(t) {
  if (t < OPEN + 0.42) pad({ cover: ease(ramp(t, OPEN, 0.4)), art: cover, calm: true });
  if (t >= SIGN) return signature(t);
  if (t >= PULL + 0.12) { pad({ lift: ease(ramp(t, PULL + 0.12, SIGN - PULL - 0.12)), under: () => signature(t) }); }
  // 1. a dot that bounces, and grows something each time
  if (t < RUN) {
    line('M-10 640Q200 634 400 642T620 638', GRAPHITE, 6, { k: ramp(t, BORN - 0.35, 0.4) }); const T = [BORN, BORN + 0.42, BORN + 0.8, BORN + 1.1], n = T.filter((x) => t >= x).length;
    if (t < T[3]) { const a = n ? T[n - 1] : BORN - 0.3, b = T[n], p = ramp(t, a, b - a), h = n ? [300, 210, 120][n - 1] * 4 * p * (1 - p) : 420 * (1 - p * p), y = 640 - h, q = n ? min(p, 1 - p) < 0.12 ? 0.72 : 1.06 : 1.1; if (n < 1) hatch(disc(170, y - 16, 16), GRAPHITE, { a: 1, gap: 3, w: 4 }); else at(170, y, () => { const r = n === 1 ? 34 : 52; behind(disc(0, -r, r)); hatch(disc(0, -r, r), GRAPHITE, { a: 0.4, gap: 8 }); line(disc(0, -r, r), GRAPHITE, 6); if (n > 1) for (const s of [-1, 1]) hatch(disc(s * 17, -r - 4, 7, 10), GRAPHITE, { a: 1, gap: 2.5, w: 4 }); if (n > 2) line('M-16 -36Q0 -24 16 -36', GRAPHITE, 5); }, { sx: 2 - q, sy: q }); if (n && p < 0.3) for (const s of [-1, 1]) line(`M${170 + s * 50} 630l${s * 24} -16M${170 + s * 56} 640h${s * 26}`, GRAPHITE, 4); }
    else { const k = pop(t, T[3], 0.3), w = ramp(t, T[3] + 0.2, 0.5); at(170, 640, () => robot({ mouth: 'big', hands: [[-78 - 34 * w, -84 - 110 * w], [78 + 34 * w, -84 - 110 * w]], eyes: 1 }), { sx: 2 - k, sy: max(0.2, k) }); for (let i = 0; i < 8; i++) if (t < T[3] + 0.35) { const a = -i / 7 * PI, r = 170 + 120 * ramp(t, T[3], 0.35); line(`M${170 + r * cos(a)} ${500 + r * sin(a)}L${170 + (r + 30) * cos(a)} ${500 + (r + 30) * sin(a)}`, GRAPHITE, 5); } }
    return;
  }
  // 2. the run. The world goes by, and the robot stays near the middle
  const X = where(t), cam = t < BALLOON ? max(0, X - 170 - 110 * ease(ramp(t, RUN, 0.8))) : 0;
  if (t < FALL + 0.12) {
    at(-cam, 0, () => { for (const [x, y, s] of [[240, 170, 1], [700, 110, 0.7], [1000, 190, 1.1], [1500, 120, 0.8]]) at(x + cam * 0.55, y, () => cloud(s)); for (const [x, f] of WORLD) if (abs(x - cam - 300) < 480) at(x, LAND_Y, f); for (let x = floor((cam - 20) / 160) * 160; x < min(END - 40, cam + 640); x += 160) line(`M${max(x, 0)} 640Q${x + 80} ${636 + 6 * (x / 160 % 2)} ${min(x + 160, END)} 640`, GRAPHITE, 6);
      if (cam > 800) { line(`M${END} 640Q${END - 12} 700 ${END - 4} 760T${END - 14} 880`, GRAPHITE, 6); for (let i = 0; i < 6; i++) line(`M${END - 30} ${670 + i * 34}l-60 26`, GRAPHITE, 4, { a: 0.6 }); at(END - 96, 640, () => { line('M0 0V-92', GRAPHITE, 6); const d = 'M-62 -150H52L74 -124L52 -98H-62Z'; behind(d); line(d, GRAPHITE, 5); word('the end', -6, -112, 36); }); } });
    const x = X - cam, u = jump(t); if (t < EDGE) { const s = stride(t * 3.0), air = u > 8; at(x, 640 - u, () => robot({ ...(air ? { feet: [[-50, -16], [52, -34]], hands: [[-60, -140], [70, -150]], up: 0 } : s), side: 1, lean: 0.1, mouth: air ? 'big' : 'smile', eyes: 1 })); if (!air) line(`M${x - 120} 600h-50M${x - 130} 560h-34M${x - 116} 630h-30`, GRAPHITE, 4, { a: 0.7 }); if (u > 0 && u < 60) line(`M${x - 40} 636q-20 -26 -44 -6M${x + 20} 636q16 -22 38 -4`, GRAPHITE, 4); }
    else { const s = t < EDGE + 0.4 ? stride(t * 3.6) : { feet: [[-20, 0], [20, 0]], hands: [[-70, -70], [70, -70]] }, down = t > EDGE + 0.42; at(x, 640, () => robot({ ...s, side: down ? 0 : 1, look: down ? (t < EDGE + 0.62 ? [0, 1] : [0, 0]) : [0, 0], mouth: down ? 'flat' : 'smile', eyes: t > EDGE + 0.62 ? 1.25 : 1 })); if (t > EDGE + 0.55) word('?', x + 110, 380, 110); }
    return;
  }
  // 3. the fall, the balloon, and the bird
  const sky = (v) => { for (const [x, y, s] of [[110, 120, 0.9], [500, 330, 0.7], [90, 560, 0.7], [520, 760, 1], [300, 980, 0.8]]) at(x, ((y + v) % 1100 + 1100) % 1100 - 100, () => cloud(s)); };
  if (t < BALLOON) { const f = t - FALL; sky(-1500 * f); for (let i = 0; i < 9; i++) line(`M${60 + i * 60} ${(i * 317 + 900 - t * 2400 % 900) % 900}v-110`, GRAPHITE, 4, { a: 0.7 }); at(300, 560, () => robot({ feet: [[-46, -30 + 20 * sin(t * 40)], [46, -30 - 20 * sin(t * 40)]], hands: [[-116, -200 + 20 * sin(t * 44)], [116, -200 - 20 * sin(t * 44)]], mouth: 'oh', eyes: 1.25 }), { r: 0.16 * sin(t * 22), s: 0.96 }); if (t > BALLOON - 0.4) at(384, mix(1000, 180, ramp(t, BALLOON - 0.4, 0.4)), () => { hatch(disc(0, 0, 66, 78), RED, { a: 0.85, gap: 7, w: 6 }); line(disc(0, 0, 66, 78), GRAPHITE, 5); line('M0 78Q10 130 0 178', GRAPHITE, 4); }); return; }
  if (t < POP) { const f = t - BALLOON, y = mix(560, 610, ramp(t, BALLOON, 0.4)) + 14 * sin(f * 4); sky(560 * f); const s = 0.13 * sin(f * 3.4); at(384, y - 540, () => { at(0, 0, () => { hatch(disc(0, 80, 66, 78), RED, { a: 0.85, gap: 7, w: 6 }); line(disc(0, 80, 66, 78), GRAPHITE, 5); line('M-36 50Q-30 22 -8 16', '#fff4e4', 7); line('M-8 164H8L0 156Z', GRAPHITE, 4); line('M0 162Q12 230 -2 326', GRAPHITE, 4); at(-102, 526, () => robot({ feet: [[-20 - 10 * s, 6], [22, 2]], hands: [[-66, -60], [100, -196]], look: [0.4, f < 0.8 ? -0.7 : t > POP - 0.5 ? 0 : 0.6], mouth: t > POP - 0.45 ? 'oh' : 'big' }), { s: 0.98 }); }, { r: s * 0.5 }); }); const b = ramp(t, POP - 0.75, 0.75), B = [mix(-60, 312, b), mix(300, y - 470, b)]; if (b > 0) at(B[0], B[1], () => { const w = floor(t * 12) % 2 ? 1 : -1; behind(disc(0, 0, 30, 20)); line(disc(0, 0, 30, 20), GRAPHITE, 5); line('M28 -4L56 2L28 8', GRAPHITE, 5); line(`M-6 -6Q-24 ${-44 * w} -44 ${-34 * w}`, GRAPHITE, 6); hatch(disc(14, -6, 4), GRAPHITE, { a: 1, gap: 2 }); line('M-28 0L-52 -10M-28 4L-52 12', GRAPHITE, 5); }); return; }
  if (t < LAND) { const f = t - POP; sky(400 - 1300 * f); if (f < 0.26) { block('POP!', 380, 190, 150, RED); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; line(`M${380 + 190 * cos(a)} ${140 + 120 * sin(a)}L${380 + (230 + 200 * f) * cos(a)} ${140 + (150 + 160 * f) * sin(a)}`, RED, 6); } } at(300, mix(610, 720, f * 2), () => robot({ feet: [[-46, -26], [46, -30]], hands: [[-114, -210], [114, -206]], mouth: 'oh', eyes: 1.25 }), { r: 0.1 * sin(t * 30), s: 0.96 }); return; }
  // 4. the bottom of the page is hard. The robot looks at us, and takes the paper by its edge
  const f = t - LAND, q = f < 0.12 ? 0.55 : f < 0.24 ? 1.12 : 1, grab = ease(ramp(t, PULL - 0.32, 0.2)); for (const [x, y, s] of [[130, 190, 0.9], [470, 330, 0.8]]) at(x, y, () => cloud(s)); at(300, 846, () => robot({ hands: [[mix(-78, -100, grab), mix(-84, 0, grab)], [mix(78, 100, grab), mix(-84, 0, grab)]], look: grab > 0.5 ? [0, 1] : f < 0.45 ? [0, 0] : [0.6 * sin(f * 14), 0.5], eyes: f < 0.24 ? 0.1 : 1.05, mouth: f < 0.45 ? 'flat' : 'smile', up: grab ? -8 : 0 }), { sx: 2 - q, sy: q }); if (f < 0.3) for (const s of [-1, 1]) line(`M${300 + s * 100} 836l${s * 60} -46M${300 + s * 120} 846h${s * 80}M${300 + s * 80} 806l${s * 30} -60`, GRAPHITE, 5); if (f > 0.42 && grab < 0.3) word('!', 420, 560, 120);
}
// ---- the music: a small guitar that runs too. [second, type, volume, note or seconds] ----
const step = 0.17, TUNE = [67, 72, 76, 72, 79, 76, 72, 76, 65, 69, 72, 69, 77, 72, 69, 72, 67, 71, 74, 71, 79, 74], steps = Array.from({ length: 16 }, (_, i) => RUN + i * step).filter((t) => t < EDGE);
const sounds = [[0.1, 'thud', 0.4], [OPEN, 'page', 0.9], [OPEN + 0.42, 'flutter', 0.5, PULL - OPEN - 0.4], [SIGN, 'flutter', 0.35, DUR - SIGN - 0.6], ...[BORN, BORN + 0.42, BORN + 0.8].map((t, i) => [t, 'pop', 0.7 + i * 0.1]), [BORN + 1.1, 'bell', 0.5], ...steps.map((t, i) => [t, 'pluck', 0.55, TUNE[i % TUNE.length]]), ...steps.filter((_, i) => i % 4 === 0).map((t, i) => [t, 'pluck', 0.8, [48, 48, 53, 55][i % 4]]), ...steps.filter((t) => jump(t) < 8).map((t) => [t, 'tick', 0.35]), [EDGE + 0.42, 'pluck', 0.8, 59], [EDGE + 0.62, 'pluck', 0.8, 58], [FALL, 'fall', 0.6, 0.65], [BALLOON - 0.05, 'pop', 0.6], ...[72, 76, 79, 83, 84, 79, 76, 79].map((n, i) => [BALLOON + 0.1 + i * 0.17, 'pluck', 0.55, n]), [POP, 'thud', 1], [POP, 'tap', 1], [POP + 0.05, 'fall', 0.5, 0.42], [LAND, 'drum', 1], [LAND + 0.45, 'blip', 0.4], [PULL + 0.12, 'page', 1], ...[60, 64, 67, 72, 76, 79, 84].map((n, i) => [SIGN + i * 0.09, 'pluck', 0.6, n]), ...[72, 76, 79, 84, 79, 84].map((n, i) => [SIGN + 0.95 + i * 0.17, 'pluck', 0.55, n]), [SIGN + 2, 'bell', 0.5], ...[48, 55, 64, 72].map((n) => [SIGN + 2, 'pluck', 0.6, n])];
run({ draw, dur: DUR, sounds });
