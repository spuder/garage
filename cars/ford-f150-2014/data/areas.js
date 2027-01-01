// The places on the car: where the camera stands when a step has no view of its own, and the light. App units: 1 = 10 cm, [to the car's left, up, forward], from the middle of the front axle, on the ground.
export const areas = {
  car: { name: 'Car', view: { from: [47.1, 35.3, 42.3], at: [0, 7.8, -19.5], wide: true }, light: { at: [0, 7.8, -19.5], turn: 0, reach: 29.4 } },
  bay: { name: 'Engine bay', view: { from: [0, 27.5, 14], at: [0, 8.8, 0], wide: true }, light: { at: [0, 8.8, 0], turn: 0, reach: 9 } },
  cabin: { name: 'Interior', view: { from: [1.2, 18.5, -31.2], at: [0, 9.7, -15.5], wide: true }, light: { at: [0, 9.7, -15.5], turn: 180, reach: 9 } },
  trunk: { name: 'Box', view: { from: [0, 25.5, -54.9], at: [0, 8.8, -42.9], wide: true }, light: { at: [0, 8.8, -42.9], turn: 180, reach: 9 } },
};
// key: { name, area, model }. `base` has to be there: parts without a `file` are in it. `shell: true` marks the body around the car, which Hide body takes off.
export const files = {
  base: { name: 'wheels', area: 'bay', model: 'model/base.glb.txt' },
  frame: { name: 'frame', area: 'bay', model: 'model/frame.glb.txt' },
  mounts: { name: 'cab mounts', area: 'bay', model: 'model/mounts.glb.txt' },
  front_corner: { name: 'front suspension, brakes and steering gear', area: 'bay', model: 'model/front_corner.glb.txt' },
  rear_corner: { name: 'rear axle, springs and brakes', area: 'trunk', model: 'model/rear_corner.glb.txt' },
  driveline: { name: 'transmission, driveline and skid plates', area: 'bay', model: 'model/driveline.glb.txt' },
  exhaust: { name: 'exhaust', area: 'bay', model: 'model/exhaust.glb.txt' },
  rear_body: { name: 'fuel tank and spare tire', area: 'trunk', model: 'model/rear_body.glb.txt' },
  engine: { name: 'engine', area: 'bay', model: 'model/engine.glb.txt' },
  front: { name: 'belts, water pump and thermostat', area: 'bay', model: 'model/front.glb.txt' },
  engine_mounts: { name: 'engine mounts', area: 'bay', model: 'model/engine_mounts.glb.txt' },
  turbos: { name: 'turbochargers and starter', area: 'bay', model: 'model/turbos.glb.txt' },
  manifolds: { name: 'exhaust manifolds', area: 'bay', model: 'model/manifolds.glb.txt' },
  manifolds_bd: { name: 'BD Diesel exhaust manifolds', area: 'bay', model: 'model/manifolds_bd.glb.txt' },
  vacuum: { name: 'brake vacuum pump', area: 'bay', model: 'model/vacuum.glb.txt' },
  cooling: { name: 'radiator, fans and charge air cooler', area: 'bay', model: 'model/cooling.glb.txt' },
  hoses: { name: 'coolant hoses', area: 'bay', model: 'model/hoses.glb.txt' },
  air: { name: 'air box, degas bottle and air pipes', area: 'bay', model: 'model/air.glb.txt' },
  electrics: { name: 'battery, fuse box and cables', area: 'bay', model: 'model/electrics.glb.txt' },
  hydraulics: { name: 'brake booster, master cylinder and ABS', area: 'bay', model: 'model/hydraulics.glb.txt' },
  links: { name: 'steering shaft, A/C and cooler lines', area: 'bay', model: 'model/links.glb.txt' },
  cabin: { name: 'interior', area: 'cabin', model: 'model/cabin.glb.txt' },
  gear: { name: 'lift arms and testers', area: 'bay', model: 'model/gear.glb.txt' },
  aprons: { name: 'inner fenders', area: 'bay', model: 'model/aprons.glb.txt', shell: true },
  bumpers: { name: 'bumpers', area: 'bay', model: 'model/bumpers.glb.txt', shell: true },
  body: { name: 'outer body', area: 'bay', model: 'model/body.glb.txt', shell: true },
};
// what loads first
export const first = ['base', 'body', 'bumpers'];
