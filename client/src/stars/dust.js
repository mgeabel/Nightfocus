import { project } from "./project";

const BACKGROUND_DUST = 250;

// Faint dots spread over the whole screen, outside the galaxy too.
// The range is wider than the screen so tall and wide screens are both covered.
export function createBackgroundDust() {
  return Array.from({ length: BACKGROUND_DUST }, () => ({
    x: (Math.random() * 2 - 1) * 1.2,
    y: (Math.random() * 2 - 1) * 1.2,
    radius: 0.3 + Math.random() * 0.6,
    alpha: 0.1 + Math.random() * 0.3,
  }));
}

// The dust layer never moves, so this only runs at start and on resize.
export function drawDust(ctx, dust, core, width, height) {
  ctx.clearRect(0, 0, width, height);
  drawCoreGlow(ctx, core, width, height);

  ctx.fillStyle = "#fff";
  for (const d of dust) {
    const p = project(d, width, height);
    ctx.globalAlpha = d.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, d.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// A soft oval of light behind the galaxy's center.
// save/restore lets us tilt and rotate just this drawing, then go back to normal.
function drawCoreGlow(ctx, core, width, height) {
  const p = project(core, width, height);
  const radius = core.radius * p.unit;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(core.angle);
  ctx.scale(1, core.tilt);

  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, "rgba(255, 255, 255, 0.3)");
  gradient.addColorStop(0.35, "rgba(255, 255, 255, 0.1)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
