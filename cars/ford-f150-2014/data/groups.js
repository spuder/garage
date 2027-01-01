// Parts that belong together in the view.
// the hood and what swings up with it
export const hood = { file: 'body', parts: ['hood'], pose: { pivot: [0, 12.5, -3.3], axis: [1, 0, 0], deg: -52 }, part: 'hoodHinge' };
// ---- doors and the tailgate, see js/opens.js
const door = (w, name, z, more = []) => ({ id: w + 'Door', name, sides: true, nodes: ['door_' + w, `door_${w}_trim`, `door_${w}_card`, 'glass_door_' + w, 'handle_' + w, ...more], pose: { pivot: [9.5, 0, z], axis: [0, 1, 0], deg: -62 }, faces: [1, 0, 0], time: 1 });
export const opens = [
  door('front', 'Front door', -6.2, ['mirror', 'mirror_glass']),
  door('rear', 'Rear door', -17.15),
  { id: 'tailgate', name: 'Tailgate', nodes: ['tailgate', 'tailgate_handle', 'badge_tail'], pose: { pivot: [0, 8.0, -47.75], axis: [1, 0, 0], deg: -90 }, faces: [0, 0, -1], time: 1.1 },
];
// if one of these is in the way of a job on something else, all of them go see-through
export const together = [['battery', 'batteryTray', 'batteryClamp', 'batteryCableNegative', 'batteryCablePositive', 'fuseBox']];
export { isWiring } from '../../shared/wiring.js';
