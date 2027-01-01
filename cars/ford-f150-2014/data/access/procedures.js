// What most jobs start and end with: battery, lifting and covers.
import { banks, V, pull, fit, on, up, down } from '../views.js';

const batteryView = V([-1.5, 17, 4.5], [-6, 11.2, -2]), topView = V([6, 19, 9], [.3, 10.5, -.6]), railView = V([17, 4, -9], [4.4, 5, -5.5]), rearWheel = V([22, 7, -28], [9.2, 4.1, -36.7]);
const frontWheel = V([23, 7, 8], [9.2, 4.1, 0]), underView = V([7, -5.5, 9], [0, 4.2, 1.5]);
const outward = [[.5, 0, 0], [4, 0, 0]];
const star = ['Order', 'In a star, crossing over each time'];

const perBank = banks.map(b => {
  const wheel = ['lugNutsFront', 'wheelFront', 'tireFront', 'wheelCapFront'], view = V([21, 8.5, 2.5], [7.6, 6.6, 0]);
  return {
    ['wheelWellOpen' + b.S]: {
      name: `Take the ${b.word} front wheel and splash shield off`, safety: ['stands'],
      steps: [
        { part: 'lugNutsFront', with: ['wheelFront', 'tireFront', 'wheelCapFront'], side: b.side, do: `Remove the lug nuts and take the ${b.word} front wheel off.`, tools: ['lugSocket', 'ratchet'], view: frontWheel, motion: pull(outward), removes: wheel, was: { lugNutsFront: [9.18, 4.07, 0] } },
        { part: 'fenderLinerFasteners', side: b.side, do: 'Remove the push pins and screws of the splash shield.', tools: ['trimTool', 'sockets', 'ratchet'], specs: [['Count', '3 push pins and 5 screws']], stuck: ['If a pin turns without coming out, lift its head with a trim tool while you pull.'], view, motion: pull(down), removes: ['fenderLinerFasteners'], was: { fenderLinerFasteners: [7.95, 7.27, 0.03] } },
        { part: 'fenderLiner', side: b.side, do: b.left ? 'Free the harness pins and the two air deflector pins. Bend the shield and take it out.' : 'Free the four harness pins. Bend the shield and take it out.', tools: ['trimTool'], view, motion: pull([[0, -.2, 0], [1.5, -3, 0]]), removes: ['fenderLiner'], was: { fenderLiner: [7.75, 6.99, 0.01] } },
      ],
    },
    ['wheelWellClose' + b.S]: {
      name: `Fit the ${b.word} splash shield and front wheel`, safety: ['stands'],
      steps: [
        { part: 'fenderLiner', side: b.side, do: 'Put the splash shield back in the fender and press the harness pins in.', tools: [], view, motion: fit([[0, -.2, 0], [1.5, -3, 0]]), fits: ['fenderLiner'], was: { fenderLiner: [7.75, 6.99, 0.01] } },
        { part: 'fenderLinerFasteners', side: b.side, do: 'Fit the push pins and the screws.', tools: ['sockets', 'ratchet'], specs: [['Count', '3 push pins and 5 screws'], ['Torque', 'No value given. Snug, by hand']], view, motion: fit(down), fits: ['fenderLinerFasteners'], was: { fenderLinerFasteners: [7.95, 7.27, 0.03] } },
        { part: 'wheelFront', with: ['tireFront', 'wheelCapFront'], side: b.side, do: 'Brush the face of the hub clean and put the wheel on.', tools: ['wireBrush'], view: frontWheel, motion: fit(outward), fits: ['wheelFront', 'tireFront', 'wheelCapFront'], was: { wheelFront: [8.52, 4.07, 0] } },
        { part: 'lugNutsFront', side: b.side, do: 'Screw all six lug nuts on by hand, then snug them in a star.', tools: ['lugSocket', 'ratchet'], specs: [star, ['Threads', 'Clean and dry, no oil']], view: frontWheel, motion: fit(outward), fits: ['lugNutsFront'], was: { lugNutsFront: [9.18, 4.07, 0] } },
      ],
    },
  };
});

export default {
  ...perBank[0], ...perBank[1],
  parkTruck: {
    name: 'Park the truck', safety: ['cold'],
    steps: [
      { part: 'tireRear', do: 'Park on hard, level ground, shift to Park and set the parking brake. Let the engine cool for a few hours.', view: rearWheel, was: { tireRear: [8.51, 4.07, -36.7] } },
      { part: 'hood', do: 'Open the hood.', view: V([16, 20, 22], [0, 12, 2]), was: { hood: [0, 11.96, 2.7] } },
    ],
  },
  disconnectBattery: {
    name: 'Disconnect the battery', safety: ['batteryGas'],
    steps: [{ part: 'batteryCableNegative', with: ['battery'], do: 'Loosen the negative clamp, lift it off the post and tuck it away from the battery.', tools: ['sockets', 'ratchet', 'glasses', 'gloves'], stuck: ['Always the negative side first, marked with a minus.'], view: batteryView, motion: pull([[0, .3, 0], [1.5, 1.5, 0]]), was: { batteryCableNegative: [-4.86, 8.8, -3.46] } }],
  },
  connectBattery: {
    name: 'Connect the battery', safety: ['batteryGas'],
    steps: [
      { part: 'batteryCableNegative', with: ['battery'], do: 'Put the negative clamp on its post and tighten it.', tools: ['sockets', 'torqueIn', 'glasses'], specs: [['Torque', '44 in-lb (5 N·m)']], stuck: ['Set the clock and the one-touch windows again. The idle can be rough for a few miles while the computer learns.'], view: batteryView, motion: fit([[0, .3, 0], [1.5, 1.5, 0]]), was: { batteryCableNegative: [-4.86, 8.8, -3.46] } },
    ],
  },
  engineCoverOff: {
    name: 'Take the engine cover off', safety: ['openEngine'],
    steps: [
      { part: 'engineCover', with: ['oilFillerCap'], do: 'Unscrew the oil filler cap and lift the engine cover off its studs.', tools: [], view: topView, motion: pull(up), removes: ['engineCover'], was: { engineCover: [0, 10.93, -1.25] } },
      { part: 'oilFillerCap', do: 'Screw the oil filler cap back on, so that nothing falls into the engine.', tools: [], view: V([7, 15, 4], [1.8, 10.2, -.4]), was: { oilFillerCap: [1.8, 10.27, -0.33] } },
    ],
  },
  engineCoverOn: {
    name: 'Fit the engine cover',
    steps: [{ part: 'engineCover', with: ['oilFillerCap'], do: 'Unscrew the oil filler cap, press the engine cover onto its studs and screw the cap back on.', tools: [], view: topView, motion: fit(up), fits: ['engineCover'], was: { engineCover: [0, 10.93, -1.25] } }],
  },
  raiseFront: {
    name: 'Raise the front of the truck', safety: ['stands', 'wheelsBlocked', 'runningBoards'],
    steps: [
      { part: 'tireRear', do: 'Block both rear wheels in front and behind.', tools: ['chocks2'], view: rearWheel, was: { tireRear: [8.51, 4.07, -36.7] } },
      { part: 'lugNutsFront', do: 'Loosen the lug nuts of both front wheels half a turn. Leave them on.', tools: ['lugSocket', 'breakerBar'], view: frontWheel, motion: { kind: 'turn', deg: 180 }, was: { lugNutsFront: [9.18, 4.07, 0] } },
      { part: 'frame', do: 'Set the jack under the flat part of the frame rail just behind the front tire and lift.', tools: ['truckJack'], stuck: ['Never lift at a suspension arm, the steering, the engine or the transmission.', 'A vehicle lift makes this work much easier.'], view: railView, was: { frame: [0, 6.23, -19.6] } },
      { part: 'frame', do: 'Put a stand under each frame rail and lower the truck onto them. Push against the truck: it must not move.', tools: ['truckStands', 'truckJack'], view: railView, was: { frame: [0, 6.23, -19.6] } },
    ],
  },
  lowerFront: {
    name: 'Lower the truck', safety: ['stands'],
    steps: [
      { part: 'frame', do: 'Lift the truck off the stands, take them away and lower it to the ground.', tools: ['truckJack'], view: railView, was: { frame: [0, 6.23, -19.6] } },
      { part: 'lugNutsFront', do: 'Tighten the lug nuts of both front wheels.', tools: ['lugSocket', 'torqueFt'], specs: [['Torque', '150 ft-lb (204 N·m)'], star], stuck: ['Check them again within 100 miles.'], view: frontWheel, motion: on, was: { lugNutsFront: [9.18, 4.07, 0] } },
    ],
  },
  shieldsOff: {
    name: 'Take the shields below the engine off', safety: ['stands'],
    steps: [
      { part: 'splashShield', do: 'Undo the fasteners and take the splash shield down.', tools: ['sockets', 'ratchet', 'trimTool'], view: underView, motion: pull(down), removes: ['splashShield'], was: { splashShield: [0, 4.35, 4.85] } },
      { part: 'skidPlateBolts', with: ['skidPlate'], do: 'Hold the skid plate up, remove its four bolts and take it down.', tools: ['sockets', 'ratchet', 'helper'], view: underView, motion: pull(down), removes: ['skidPlateBolts', 'skidPlate'], was: { skidPlateBolts: [0, 3.83, -0.35] } },
    ],
  },
  shieldsOn: {
    name: 'Fit the shields below the engine', safety: ['stands'],
    steps: [
      { part: 'skidPlateBolts', with: ['skidPlate'], do: 'Hold the skid plate up, start its four bolts by hand, then tighten them.', tools: ['sockets', 'torqueFt', 'helper'], specs: [['Torque', '30 ft-lb (40 N·m)', 'check']], view: underView, motion: fit(down), fits: ['skidPlate', 'skidPlateBolts'], was: { skidPlateBolts: [0, 3.83, -0.35] } },
      { part: 'splashShield', do: 'Fit the splash shield and all its fasteners.', tools: ['sockets', 'ratchet'], specs: [['Torque', 'No value given. Snug, by hand']], view: underView, motion: fit(down), fits: ['splashShield'], was: { splashShield: [0, 4.35, 4.85] } },
    ],
  },
};
