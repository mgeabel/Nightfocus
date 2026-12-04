import { gaussian } from "../random";

const ARMS = 2;
const TWIST = 4.2;        // how far the arms wind around (radians from core to edge)
const TILT = 0.42;        // 1 = seen from straight above, smaller = more tilted
const ANGLE = -0.45;      // rotation of the whole galaxy on screen (radians)
const SIZE = 0.68;        // galaxy radius in screen units
const CENTER = { x: 0.2, y: -0.12 }; // where the core sits (0,0 = screen middle)

const DUST_COUNT = 1800;
const BULGE_EVERY = 5;    // every 5th star goes in the bright center

// The galaxy is built flat (a disk of radius 1, seen from above),
// then tilted, rotated, scaled and moved into place on the screen.
function toScreen(lx, ly) {
  const tiltedY = ly * TILT;
  const cos = Math.cos(ANGLE);
  const sin = Math.sin(ANGLE);
  return {
    x: CENTER.x + (lx * cos - tiltedY * sin) * SIZE,
    y: CENTER.y + (lx * sin + tiltedY * cos) * SIZE,
  };
}

// A point on an arm. r goes from 0 (core) to 1 (edge). The farther out,
// the more the arm has wound around, which makes the spiral.
// spread is how far points can wander off the arm's center line.
function armPoint(arm, r, spread) {
  const theta = arm * ((2 * Math.PI) / ARMS) + r * TWIST;
  return toScreen(
    r * Math.cos(theta) + gaussian() * spread,
    r * Math.sin(theta) + gaussian() * spread,
  );
}

function bulgePoint(spread) {
  return toScreen(gaussian() * spread, gaussian() * spread);
}

// Gives 1/2, 1/4, 3/4, 1/8, 5/8, 3/8, 7/8, ...
// Each new value lands in the biggest gap left so far, so ANY number of
// them is spread evenly from 0 to 1. (Called a van der Corput sequence.)
function evenFraction(k) {
  let result = 0;
  let part = 0.5;
  while (k > 0) {
    if (k & 1) result += part;
    k >>= 1;
    part /= 2;
  }
  return result;
}

export const milkyWay = {
  id: "milky-way",
  name: "Milky Way",

  // Soft glow behind the center, drawn on the dust layer.
  core: { ...CENTER, radius: 0.18 * SIZE, tilt: TILT, angle: ANGLE },

  // Faint dots that show the galaxy's shape before any stars are earned.
  dust() {
    const points = [];
    for (let i = 0; i < DUST_COUNT; i++) {
      const r = 0.05 + Math.pow(Math.random(), 0.8) * 0.95;
      const point =
        Math.random() < 0.15 ? bulgePoint(0.1) : armPoint(i % ARMS, r, 0.03 + 0.09 * r);
      points.push({
        ...point,
        radius: 0.3 + Math.random() * 0.5,
        alpha: 0.05 + Math.random() * 0.2,
      });
    }
    return points;
  },

  // Positions for the earned stars, most important first:
  // they alternate between the arms, and evenFraction spreads them along
  // each arm, so even the first few stars already hint at the spiral.
  stars(count) {
    const points = [];
    let armStars = 0;

    for (let i = 0; i < count; i++) {
      if (i % BULGE_EVERY === BULGE_EVERY - 1) {
        points.push(bulgePoint(0.08));
      } else {
        const arm = armStars % ARMS;
        const step = Math.floor(armStars / ARMS) + 1;
        const r = 0.1 + 0.85 * evenFraction(step);
        points.push(armPoint(arm, r, 0.02 + 0.06 * r));
        armStars++;
      }
    }
    return points;
  },
};
