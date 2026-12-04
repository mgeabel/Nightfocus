import { createStar } from "./starTypes";

export const BASE_GAP_MS = 17000;  // about one star every 17 seconds
export const GAP_JITTER_MS = 7000; // give or take up to 7 seconds

function nextGap() {
  // Math.random() * 2 - 1 is a random number from -1 to 1
  return BASE_GAP_MS + (Math.random() * 2 - 1) * GAP_JITTER_MS;
}

// Made once when a session starts. Each entry is a star plus "at":
// the amount of focused time (ms) after which it appears.
// First the times are picked, then the galaxy places that many stars.
export function createStarSchedule(limitMs, galaxy) {
  const times = [];
  let at = nextGap();
  while (at <= limitMs) {
    times.push(at);
    at += nextGap();
  }

  const positions = galaxy.stars(times.length);
  return times.map((time, i) => ({ ...createStar(positions[i]), at: time }));
}

// How many stars have been reached after this much focused time.
// The schedule is in time order, so we can stop at the first one not reached.
export function countReached(schedule, elapsedMs) {
  let count = 0;
  while (count < schedule.length && schedule[count].at <= elapsedMs) {
    count++;
  }
  return count;
}
