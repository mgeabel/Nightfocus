// Random number with a bell-curve spread (most results near 0, a few far out).
// Plain Math.random() is spread evenly, which looks flat and fake for stars.
// This is the Box-Muller method: it turns two even random numbers into one bell-curve one.
export function gaussian() {
  let u = 0;
  while (u === 0) u = Math.random(); // log(0) would break
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
