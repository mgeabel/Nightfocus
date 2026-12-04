// Every star and dust point uses "screen units": 0,0 is the middle of the
// screen and 1 unit is the length of the shorter side. Using the shorter
// side for both x and y keeps circles round on wide and tall screens.
export function project(point, width, height) {
  const unit = Math.min(width, height);
  return {
    x: width / 2 + point.x * unit,
    y: height / 2 + point.y * unit,
    unit,
  };
}
