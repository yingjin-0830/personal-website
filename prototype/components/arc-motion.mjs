import { ARC, PHONE_ARC, tileGeometry } from './arc-model.mjs?v=22.0-portfolio';

const clamp = (v, low = 0, high = 1) => Math.min(high, Math.max(low, v));
const smooth = value => { const x = clamp(value); return x * x * (3 - 2 * x); };
const softMax = (a, b, band) => Math.max(a, b) + Math.max(0, band - Math.abs(a - b)) ** 2 / (4 * band);
function fit(value, low, high) {
  const band = Math.min(6, (high - low) / 2);
  if (band < .001) return clamp(value, low, high);
  return -softMax(-high, -softMax(low, value, band), band);
}

// Both layouts use the same angular coordinate system. Only the phone ring
// turns a quarter turn, never the source portraits.
export const neutral = () => Array(4 + ARC.count).fill(0);
export function arcTarget(point, portrait, lock, keyboard = false) {
  const target = neutral();
  if (lock) target[1] = lock === 'pro' ? -1 : 1;
  if (!point) return target;
  const arc = portrait ? PHONE_ARC : ARC;
  const dx = portrait ? point.y - arc.cy : point.x - arc.cx;
  const dy = portrait ? arc.cx - point.x : point.y - arc.cy;
  const depth = Math.hypot(dx, dy) - (arc.inner + arc.outer) / 2;
  const near = smooth((305 - Math.abs(depth)) / 186) * smooth((dy + 195) / 145);
  const turn = keyboard ? 0 : 6 * Math.sin(Math.PI / 2 * clamp(dx / 540, -1, 1));
  target[0] = turn * (.45 + .55 * near);
  if (!lock) target[1] = keyboard ? Math.sign(dx) : Math.tanh(dx / 315) * (.5 + .5 * near);
  target[2] = keyboard ? 0 : clamp(dx / 510, -1, 1) * near;
  target[3] = keyboard ? 0 : clamp(depth / 110, -1, 1) * near;
  // Resting coordinates keep moving seams from retriggering magnification.
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const cursor = angle < -90 ? angle + 360 : angle;
  for (let i = 0; i < arc.count; i++) {
    if (lock && (i < 4 ? 'pro' : 'per') !== lock) continue;
    const offset = (cursor - (174 - 24 * i) - target[0] * .65) / 22.8;
    target[4 + i] = (keyboard ? 1 : near) * Math.exp(-.5 * offset * offset);
  }
  return target;
}

// Exact critically damped spring step. The whole ring trails the local zoom.
export function advance(state, velocity, target, dt) {
  let moving = false;
  for (let i = 0; i < state.length; i++) {
    const d = state[i] - target[i];
    const k = i === 0 ? 13 : i === 1 ? 17 : i < 4 ? 19 : 19.5 - 2.5 * Math.tanh(6 * d);
    const a = velocity[i] + k * d, decay = Math.exp(-k * dt);
    state[i] = target[i] + (d + a * dt) * decay;
    velocity[i] = (velocity[i] - k * a * dt) * decay;
    if (Math.abs(state[i] - target[i]) < .00035 && Math.abs(velocity[i]) < .009) {
      state[i] = target[i];
      velocity[i] = 0;
    } else moving = true;
  }
  return moving;
}

const feet = [.886, .928, .885, .929, .952, .892, .934, .89];
export function arcFrames(state, portrait, originals, pressedIndex = -1, press = 0) {
  const arc = portrait ? PHONE_ARC : ARC;
  const [tilt, , pan, depth, ...weights] = state;
  const widths = weights.map((v, i) => 1 + (i === 3 || i === 4 ? .147 : .261) * v
    + (i === 4 ? .063 : i === 3 ? .15 : .205) * v * v);
  // Ease the rising rim away from the stationary headings.
  const rim = t => t <= 0 ? t : 2 * Math.tanh(t / 2);
  let start = arc.start + rim(tilt);
  const step = (start - arc.end + rim(-tilt)) / widths.reduce((sum, x) => sum + x, 0);
  return originals.map((original, i) => {
    const end = start - step * widths[i];
    const tile = tileGeometry(0, { ...arc, count: 1, start, end });
    start = end;
    const b = tile.box, orig = original.image, v = weights[i];
    const tap = i === pressedIndex ? press : 0;
    const zoom = 1 + (i === 4 ? .098 : i === 3 ? .144 : .195) * v
      + (i === 4 ? .031 : i === 3 ? .055 : .108) * v * v - .02 * tap;
    const cover = Math.max(b.width / orig.width, b.height / orig.height);
    const base = Math.max(cover, zoom);
    const scale = base + (softMax(cover, zoom, .035) - base) * smooth(v / .12);
    const width = orig.width * scale, height = orig.height * scale;
    const dx = portrait ? -depth * 4 : pan * 5;
    const x = fit(b.x + b.width / 2 - width / 2 + dx * v, b.x + b.width - width, b.x);
    const offset = portrait ? pan * 5 : 4 * depth - (i === 3 || i === 4 ? 12 : 6);
    const preferred = b.y + b.height / 2 - height * (arc.anchors?.[i] ?? .46) + offset * v + tap * 4;
    const bottom = (portrait ? 1360 : 854) - height * feet[i];
    const y = fit(preferred, b.y + b.height - height, Math.min(b.y, bottom));
    return { d: tile.d, image: { x, y, width, height } };
  });
}
