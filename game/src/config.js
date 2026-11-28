// Toppleworks Yard — shared tuning constants.
//
// Everything the rest of the game needs to agree on lives here: the size of
// the yard, how hard gravity pulls, how the fixed-step clock slices time,
// and the palette the renderer paints the sky and ground with. Keeping the
// numbers in one file means the physics, the scenes and the screenshot
// staging all read the same world.

/** The yard is a fixed logical field; the camera scales it to the window. */
export const FIELD = {
  width: 1600,
  height: 900,
  groundHeight: 84,
};

/** Gravity in pixels per second squared, pointing down the screen. */
export const GRAVITY = 1500;

/** The simulation always advances in slices of this length, never more. */
export const STEP = 1 / 60;

/** Each step is split into this many physics substeps for stack stability. */
export const SUBSTEPS = 3;

/** Sequential-impulse rounds per substep: more rounds, stiffer stacks. */
export const SOLVER_ROUNDS = 9;

/** Bodies slower than this for a while are allowed to fall asleep. */
export const SLEEP_SPEED = 14;
export const SLEEP_SPIN = 0.25;
export const SLEEP_DELAY = 0.55;

/** Palette: a late-afternoon yard, warm sky over packed dirt. */
export const SKY = {
  top: '#2e4a6b',
  mid: '#7fa8c9',
  low: '#f2c98a',
  sunX: 1310,
  sunY: 130,
};

export const GROUND = {
  dirt: '#8a6a48',
  dirtDark: '#6f543a',
  strip: '#5d4630',
  grass: '#7da95c',
  grassDark: '#67914c',
};

/** The golden idol every Toppleworks challenge seems to revolve around. */
export const IDOL = {
  radius: 21,
  color: '#f5b921',
  trim: '#c78d0e',
};
