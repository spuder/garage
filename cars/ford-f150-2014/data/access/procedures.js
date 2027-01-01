// What most jobs start and end with: battery, lifting, covers, air pipes and coolant.
import { banks, V, pull, fit, on, up, down } from '../views.js';

const batteryView = V([-1.5, 17, 4.5], [-6, 11.2, -2]), topView = V([6, 19, 9], [.3, 10.5, -.6]), railView = V([17, 4, -9], [4.4, 5, -5.5]), rearWheel = V([22, 7, -28], [9.2, 4.1, -36.7]);
const frontWheel = V([23, 7, 8], [9.2, 4.1, 0]), capView = V([9.5, 18, 6], [6, 11.3, -.8]), drainView = V([1, 2.4, -.5], [3.8, 6.6, 4.9]), underView = V([7, -5.5, 9], [0, 4.2, 1.5]), pipeView = V([2.5, 19, 12], [1.6, 10.4, 2.2]);
const outward = [[.5, 0, 0], [4, 0, 0]];
const star = ['Order', 'In a star, crossing over each time'], clamp = ['Torque', '44 in-lb (5 N·m)'];
const cover = 'Close the open pipe ends with tape or clean rags at once.';

const perBank = banks.map(b => {
  const wheel = ['lugNutsFront', 'wheelFront', 'tireFront', 'wheelCapFront'], view = V([21, 8.5, 2.5], [7.6, 6.6, 0]), turboView = b.v([14, 11, 6], [3.9, 8, -1]), coolerView = b.v([10.5, 9, 13], [3.9, 7.2, 2.4]);
  // both hot pipes run to the driver's end of the cooler
  const end = b.left ? V([9, 6.5, 13], [3.3, 6, 5.5]) : V([8, 9.5, 12.5], [2.9, 6.2, 5]);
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
    ['airPipesOff' + b.S]: {
      name: `Take the ${b.word} air pipes off`, safety: ['openTurbo'],
      steps: [
        { part: b.p('bypassHose'), do: 'Take the bypass hose off both pipes.', tools: ['clampPliers'], view: b.v([9, 15, 7], [4, 8.4, .6]), motion: pull(b.m([.3, .3, 0], [1.6, 2, 0])), removes: [b.p('bypassHose')], was: { bypassHoseLeft: [3.99, 8.47, 0.7], bypassHoseRight: [-4, 8.34, 0.54] } },
        { part: b.p('intakePipe'), do: 'Loosen the clamp at the turbocharger and take the air pipe out.', tools: ['sockets', 'extension', 'swivel'], stuck: [cover], view: turboView, motion: pull(b.m([0, .1, 0], [.5, 2.4, 1.5])), removes: [b.p('intakePipe')], was: { intakePipeLeft: [3.25, 8.98, 1.04], intakePipeRight: [-2.56, 8.93, 1.13] } },
        ...(b.left ? [{ part: 'cacPipeBracket', do: 'Remove the bolt of the bracket and take the bracket off the pipe.', tools: ['sockets', 'ratchet'], view: V([9, 14, 6], [4, 8.4, .5]), motion: pull([[.1, .1, 0], [1.6, 1.8, 0]]), removes: ['cacPipeBracket'], was: { cacPipeBracket: [3.78, 8.28, 0.51] } }] : []),
        { part: 'chargeAirCooler', with: [b.p('cacPipe')], do: `Loosen the clamp of the ${b.word} pipe at the charge air cooler.`, tools: ['sockets', 'ratchet'], specs: [['Where', 'Driver’s side end']], view: end, was: { chargeAirCooler: [0, 6.2, 6.65] } },
        { part: b.p('cacPipe'), do: 'Loosen the clamp at the turbocharger and take the charge air pipe out.', tools: ['sockets', 'extension'], stuck: [cover, 'A little oil in the pipe is normal.'], view: coolerView, motion: pull(b.left ? [[.1, .05, 0], [3.2, .8, .6]] : [[-.1, .05, 0], [-3.2, .8, .6]]), removes: [b.p('cacPipe')], was: { cacPipeLeft: [3.7, 7.25, 2.38], cacPipeRight: [-0.5, 7.45, 2.4] } },
      ],
    },
    ['airPipesOn' + b.S]: {
      name: `Fit the ${b.word} air pipes`, safety: ['openTurbo'],
      steps: [
        { part: b.p('cacPipe'), do: 'Look through the pipe and wipe it clean. Push it onto the turbocharger and the charge air cooler.', tools: ['lintCloth', 'flashlight'], view: coolerView, motion: fit(b.left ? [[.1, .05, 0], [3.2, .8, .6]] : [[-.1, .05, 0], [-3.2, .8, .6]]), fits: [b.p('cacPipe')], was: { cacPipeLeft: [3.7, 7.25, 2.38], cacPipeRight: [-0.5, 7.45, 2.4] } },
        { part: 'chargeAirCooler', with: [b.p('cacPipe')], do: 'Tighten both clamps of the charge air pipe.', tools: ['torqueIn', 'sockets', 'extension'], specs: [clamp], view: end, was: { chargeAirCooler: [0, 6.2, 6.65] } },
        ...(b.left ? [{ part: 'cacPipeBracket', do: 'Fit the bracket and tighten its bolt.', tools: ['torqueIn', 'sockets'], specs: [['Torque', '53 in-lb (6 N·m)']], view: V([9, 14, 6], [4, 8.4, .5]), motion: fit([[.1, .1, 0], [1.6, 1.8, 0]]), fits: ['cacPipeBracket'], was: { cacPipeBracket: [3.78, 8.28, 0.51] } }] : []),
        { part: b.p('intakePipe'), do: 'Take the cover off the turbocharger inlet, fit the air pipe and tighten its clamp.', tools: ['torqueIn', 'sockets', 'extension', 'swivel'], specs: [clamp], view: turboView, motion: fit(b.m([0, .1, 0], [.5, 2.4, 1.5])), fits: [b.p('intakePipe')], was: { intakePipeLeft: [3.25, 8.98, 1.04], intakePipeRight: [-2.56, 8.93, 1.13] } },
        { part: b.p('bypassHose'), do: 'Push the bypass hose onto both pipes and set its clamps.', tools: ['clampPliers'], view: b.v([9, 15, 7], [4, 8.4, .6]), motion: fit(b.m([.3, .3, 0], [1.6, 2, 0])), fits: [b.p('bypassHose')], was: { bypassHoseLeft: [3.99, 8.47, 0.7], bypassHoseRight: [-4, 8.34, 0.54] } },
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
  outletPipeOff: {
    name: 'Take the air cleaner outlet pipe off', safety: ['openTurbo'],
    steps: [
      { part: 'ventTube', do: 'Unlock the connector of the crankcase vent tube and pull it off the air pipe.', tools: [], view: V([8.5, 15.5, 8], [3, 10.1, 1]), motion: pull([[0, .3, -.1], [.8, 1.8, -.4]]), removes: ['ventTube'], was: { ventTube: [2.93, 10.16, 0.92] } },
      { part: 'airOutletPipe', do: 'Loosen the three clamps and lift the outlet pipe out.', tools: ['sockets', 'ratchet'], specs: [['Clamps', 'At the air cleaner and at both turbocharger pipes']], stuck: [cover], view: pipeView, motion: pull(up), removes: ['airOutletPipe'], was: { airOutletPipe: [1.51, 10.57, 2.49] } },
    ],
  },
  outletPipeOn: {
    name: 'Fit the air cleaner outlet pipe', safety: ['openTurbo'],
    steps: [
      { part: 'airOutletPipe', do: 'Look into both pipes for dirt and rags. Fit the outlet pipe and tighten the three clamps.', tools: ['flashlight', 'sockets', 'torqueIn'], specs: [clamp], view: pipeView, motion: fit(up), fits: ['airOutletPipe'], was: { airOutletPipe: [1.51, 10.57, 2.49] } },
      { part: 'ventTube', do: 'Push the vent tube on until its connector clicks.', tools: [], view: V([8.5, 15.5, 8], [3, 10.1, 1]), motion: fit([[0, .3, -.1], [.8, 1.8, -.4]]), fits: ['ventTube'], was: { ventTube: [2.93, 10.16, 0.92] } },
    ],
  },
  drainCoolant: {
    name: 'Drain the coolant', safety: ['capHot', 'coolant', 'fansStart'],
    steps: [
      { part: 'degasCap', do: 'Lay a thick rag over the cap. Turn it slowly until the hiss stops, then take it off.', tools: ['rags', 'glasses', 'gloves'], stuck: ['The upper radiator hose must feel cold first.'], view: capView, motion: pull(up), removes: ['degasCap'], was: { degasCap: [6, 11.68, -0.9] } },
      { part: 'radiatorDrain', with: ['radiator'], do: 'Set the pan under the lower left corner of the radiator and open the draincock.', tools: ['coolantPan', 'pliers'], specs: [['Comes out', 'Less than 80% of 16.5 qt (15.6 L)']], stuck: ['It is plastic. Turn it gently, and don’t screw it all the way out.'], view: drainView, was: { radiatorDrain: [3.8, 6.62, 5.12] } },
      { part: 'radiatorDrain', with: ['radiator'], do: 'When it only drips, close the draincock, by hand.', tools: [], specs: [['Reuse the coolant', 'Only if it is clear and went into a clean pan']], view: drainView, was: { radiatorDrain: [3.8, 6.62, 5.12] } },
    ],
  },
  fillCoolant: {
    name: 'Fill the cooling system', safety: ['capHot', 'coolant', 'running', 'fumes'], supplies: ['Motorcraft Orange coolant (WSS-M97B44-D), 50/50 with distilled water, up to 16.5 qt (15.6 L)'],
    steps: [
      { part: 'degasBottle', do: 'Pour coolant into the degas bottle slowly, until the level stays between the marks.', tools: ['funnel'], specs: [['Coolant', 'Motorcraft Orange, WSS-M97B44-D'], ['Mix', 'Half coolant, half distilled water']], stuck: ['Never mix in another kind of coolant.'], view: capView, was: { degasBottle: [5.98, 10.49, -0.9] } },
      { part: 'degasCap', do: 'Screw the cap on until it stops.', tools: [], view: capView, motion: fit(up), fits: ['degasCap'], was: { degasCap: [6, 11.68, -0.9] } },
      { part: 'dash', area: 'cabin', do: 'Start the engine, set the heater to the hottest and let it idle until hot air comes out.', stuck: ['Watch the gauge. Turn the engine off if it goes above normal.', 'If the air stays cold, there is still air in the system. Let the engine cool and fill up again.'], view: V([.8, 14.2, -16], [.4, 11.6, -8.3]), was: { dash: [0, 11.15, -7.06] } },
      { part: 'degasBottle', do: 'Let the engine cool completely. Fill up to the mark, and repeat until the level stays the same.', tools: ['funnel', 'coolantTester'], specs: [['Freeze point', '−30 to −34 °F (−34 to −37 °C) at half and half']], view: capView, was: { degasBottle: [5.98, 10.49, -0.9] } },
    ],
  },
  leakCheck: {
    name: 'Look for leaks', safety: ['running', 'fumes', 'exhaustHot'],
    steps: [
      { part: 'engineCover', do: 'Start the engine and look over everything you had apart, from above and from below.', tools: ['flashlight', 'helper'], stuck: ['Turn the engine off at once if oil runs out or the oil light stays on.'], view: V([13, 17, 12], [0, 8.5, -1]), was: { engineCover: [0, 10.93, -1.25] } },
      { part: 'degasBottle', do: 'Drive a few miles. When the engine is cold again, check the coolant level and look for wet spots.', tools: ['flashlight'], view: capView, was: { degasBottle: [5.98, 10.49, -0.9] } },
    ],
  },
};
