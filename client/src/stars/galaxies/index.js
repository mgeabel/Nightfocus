import { milkyWay } from "./milkyWay";

// Every galaxy has the same shape:
//   id, name
//   core:    { x, y, radius, tilt, angle } for the center glow
//   dust():  faint points that outline the shape
//   stars(count): positions for earned stars, most important first
// The galaxy picker will be built from this list, so adding a galaxy
// means writing one file and adding it here.
export const GALAXIES = [milkyWay];
