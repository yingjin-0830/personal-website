export const ARC = Object.freeze({ cx: 600, cy: 210, outer: 588, inner: 382, start: 186, end: -6, count: 8, imageRatio: 2 / 3, figureOrder: Object.freeze([0, 7, 1, 6, 2, 5, 3, 4]) });
// Recompute the masks on phones so the artwork itself stays upright.
export const PHONE_ARC = Object.freeze({
  ...ARC, cx: 610, cy: 680, inner: 404, start: 276, end: 84,
  // Adjust vertical framing for each upright portrait within its wedge.
  anchors: Object.freeze([.46, .5, .653, .5, .42, .43, .46, .46]),
  // Hit areas for the portions of the figures that extend outside their masks.
  // [x, y, width, height] in the 700 × 1360 phone viewBox, in chapter order.
  portraits: Object.freeze([
    [500, 78, 96, 276], [250, 88, 100, 334], [124, 178, 92, 280], [78, 462, 108, 244],
    [68, 708, 96, 272], [166, 860, 92, 306], [286, 979, 134, 321], [490, 1040, 108, 290]
  ]),
  figureOrder: Object.freeze([0, 1, 2, 3, 4, 5, 6, 7])
});
export const point = (angle, radius, arc = ARC) => [arc.cx + radius * Math.cos(angle * Math.PI / 180), arc.cy + radius * Math.sin(angle * Math.PI / 180)];
export function tileGeometry(index, arc = ARC) {
  if (!Number.isInteger(index) || index < 0 || index >= arc.count) throw new RangeError('Tile index must be 0–7');
  const step = (arc.start - arc.end) / arc.count;
  const start = arc.start - index * step, end = start - step;
  const at = (angle, radius) => point(angle, radius, arc);
  const p = [at(start, arc.outer), at(end, arc.outer), at(end, arc.inner), at(start, arc.inner)];
  const d = `M${p[0]} A${arc.outer} ${arc.outer} 0 0 0 ${p[1]} L${p[2]} A${arc.inner} ${arc.inner} 0 0 1 ${p[3]}Z`;
  const extrema = [...p];
  for (const angle of [-90, 0, 90, 180, 270]) if (angle > end && angle < start) extrema.push(at(angle, arc.outer), at(angle, arc.inner));
  const xs = extrema.map(p => p[0]), ys = extrema.map(p => p[1]);
  const box = { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
  // The approved scene/cut pairs share a portrait 2:3 canvas.
  const height = Math.max(box.height, box.width / arc.imageRatio), width = height * arc.imageRatio;
  const image = { x: box.x + box.width / 2 - width / 2, y: box.y + box.height / 2 - height * (arc.anchors?.[index] ?? .46), width, height };
  return { start, end, d, box, image, center: at((start + end) / 2, (arc.outer + arc.inner) / 2), side: index < 4 ? 'pro' : 'per' };
}
export function magnification(distance, active = true) { return active ? 1.04 + .24 * Math.max(0, 1 - Math.max(0, distance) / 300) : 1; }
