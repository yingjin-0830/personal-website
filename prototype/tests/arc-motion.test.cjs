const test = require('node:test');
const assert = require('node:assert/strict');

for (const portrait of [false, true]) {
  const layout = portrait ? 'Phone' : 'Desktop';
  test(layout + ' arc enlarges each scene, shares both seams and returns to rest', async () => {
    const { ARC, PHONE_ARC, tileGeometry } = await import('../components/arc-model.mjs');
    const { neutral, advance, arcTarget, arcFrames } = await import('../components/arc-motion.mjs');
    const arc = portrait ? PHONE_ARC : ARC;
    const originals = Array.from({ length: arc.count }, (_, i) => tileGeometry(i, arc));
    const state = neutral(), velocity = neutral();
    const render = () => arcFrames(state, portrait, originals);
    const rest = render();
    assert.deepEqual(rest.map(t => t.d), originals.map(t => t.d));
    for (const i of [0, 7, 1, 6, 2, 5, 3, 4]) {
      const [x, y] = originals[i].center;
      const target = arcTarget({ x, y }, portrait);
      assert.equal(Math.sign(target[0]), i < 4 ? -1 : 1);
      for (let step = 0; step < 36; step++) {
        advance(state, velocity, target, 1 / 60);
        const frames = render();
        let previous;
        for (const { d, image } of frames) {
          const p = d.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/g).map(Number);
          if (previous) assert.deepEqual([p[0], p[1], p[16], p[17]], previous);
          previous = [p[7], p[8], p[9], p[10]];
          assert.ok(Math.abs(image.width / image.height - 2 / 3) < 1e-8);
          for (const j of [0, 7, 9, 16]) {
            assert.ok(p[j] >= image.x - 1e-8 && p[j] <= image.x + image.width + 1e-8);
            assert.ok(p[j+1] >= image.y - 1e-8 && p[j+1] <= image.y + image.height + 1e-8);
          }
        }
      }
      assert.ok(render()[i].image.width > rest[i].image.width * 1.1);
    }
    for (let i = 0; i < 150; i++) advance(state, velocity, neutral(), 1 / 120);
    assert.deepEqual(render(), rest);
  });
}
