// A tiny seeded random source.
//
// The yard uses randomness for texture jitter, particle scatter and the
// demo scenes, but a screenshot has to come out identical every time it is
// taken, so nothing in the game may call Math.random directly. Every
// consumer takes one of these generators, seeded by the scene it belongs
// to, and the same seed always replays the same world.

/** mulberry32: a fast 32-bit generator with a decent spread for toys. */
export function makeRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A float in [min, max) drawn from the given generator. */
export function range(next, min, max) {
  return min + next() * (max - min);
}

/** An integer in [min, max] drawn from the given generator. */
export function rangeInt(next, min, max) {
  return Math.floor(range(next, min, max + 1));
}

/** One of the array's entries, chosen by the generator. */
export function pick(next, list) {
  return list[Math.floor(next() * list.length) % list.length];
}
