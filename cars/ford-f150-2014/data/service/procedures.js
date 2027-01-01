// Oil, spark plugs and the brake vacuum pump.
import { banks, V, pull, fit, up, down } from '../views.js';

const drain = V([-6, .5, -11], [-.9, 5, -3.3]), filterView = V([6, .8, 4.5], [2.9, 5.7, -.4]), filler = V([7, 15, 4], [1.8, 10.2, -.4]), dip = V([8, 14.5, 7], [3, 9.2, .2]), pumpView = V([-6.5, 15, -7.5], [-1.5, 9.6, -3.8]), headBack = V([-3.5, 12, -11], [-1.4, 9.2, -3.6]), booster = V([6, 15.5, -11], [4.9, 10.8, -4]), pedal = { area: 'cabin', view: V([1.4, 12.4, -11.5], [3.9, 8.6, -7.2]) };
const away = [[0, 0, -.2], [0, 2.4, -.9]], newOnes = 'One at a time, so that each coil goes back to its own cylinder.';

const plugs = banks.map(b => {
  const { p, v, m } = b, along = m([.15, .26, 0], [1.3, 2.3, 0]), view = v([8.5, 15, 3.5], [2, 9.7, -1.6]), close = v([7.5, 14, 2], [1.6, 9.2, -1.6]), cylinders = b.left ? '4, 5 and 6' : '1, 2 and 3';
  return {
    ['plugs' + b.S]: {
      name: `Replace the ${b.word} plugs and boots`, safety: ['openPlugHole', 'cold'], supplies: ['6 spark plugs, Motorcraft SP-580-X, gapped by the maker', '6 coil boots, Motorcraft WR-6135', 'Silicone dielectric grease'],
      steps: [
        ...(b.left ? [
          { part: 'ventTube', do: 'Unlock both connectors of the crankcase vent tube and take it off.', tools: [], view: V([8.5, 15.5, 8], [3, 10.1, 1]), motion: pull([[.1, .3, 0], [1, 2, 0]]), removes: ['ventTube'], was: { ventTube: [2.93, 10.16, 0.92] } },
          { part: 'fuelPumpShield', with: ['fuelPump'], do: 'Unplug the fuel pump and take its noise shield off.', tools: [], stuck: ['Leave all fuel lines closed.'], view: V([8, 15.5, -4], [1.9, 10.3, -3.1]), motion: pull(up), removes: ['fuelPumpShield'], was: { fuelPumpShield: [2.09, 10.4, -3.19] } },
        ] : [
          { part: 'wastegateHoseRight', do: 'Pull the two small turbocharger hoses off and lay them aside.', tools: [], view: v([8.5, 15, 3.5], [2.2, 9.8, -1.3]), motion: pull([[0, .3, 0], [-.6, 2, 0]]), removes: ['wastegateHoseRight'], was: { wastegateHoseRight: [-2.29, 9.49, -1.21] } },
        ]),
        { part: p('coilConnectors'), do: `Slide the lock back and unplug the coils of cylinders ${cylinders}.`, tools: ['flatSmall'], view, motion: pull(m([.05, .22, 0], [.3, 1.2, 0])), removes: [p('coilConnectors')], was: { coilConnectorsLeft: [1.78, 10.28, -1.75], coilConnectorsRight: [-1.78, 10.28, -1.75] } },
        { part: p('coilBolts'), do: 'Remove the coil bolts.', tools: ['sockets', 'extension', 'ratchet'], view, motion: pull(along), removes: [p('coilBolts')], was: { coilBoltsLeft: [2.46, 9.87, -1.6], coilBoltsRight: [-2.46, 9.87, -1.6] } },
        { part: p('coils'), with: [p('coilBoots')], do: 'Turn each coil a little to break it loose and pull it straight out.', tools: [], stuck: [newOnes, 'If a boot stays behind, pull it out with long pliers.'], view, motion: pull(along), removes: [p('coils'), p('coilBoots')], was: { coilsLeft: [2.24, 10.02, -1.6], coilsRight: [-2.24, 10.02, -1.6] } },
        { part: p('sparkPlugs'), seeThrough: [p('camCover'), p('head')], do: 'Blow the plug wells clean. Then screw the spark plugs out.', tools: ['airBlower', 'glasses', 'sparkSocket', 'extension', 'ratchet'], stuck: ['If one is tight, stop, put penetrating oil on it and wait. Never force it.', 'Look at the tips. One that looks washed clean can mean a coolant leak into that cylinder.'], view: close, motion: pull(along), removes: [p('sparkPlugs')], was: { sparkPlugsLeft: [1.55, 8.96, -1.6], sparkPlugsRight: [-1.55, 8.96, -1.6] } },
        { part: p('sparkPlugs'), fits: [p('sparkPlugs')], seeThrough: [p('camCover'), p('head')], do: 'Look at the gap of each new plug. Return a plug that is outside the range or was dropped.', tools: ['flashlight'], specs: [['Gap', '0.028–0.037 in (0.70–0.95 mm)'], ['Adjust it', 'No. Bending the iridium tip breaks it']], view: close, was: { sparkPlugsLeft: [1.55, 8.96, -1.6], sparkPlugsRight: [-1.55, 8.96, -1.6] } },
        { part: p('sparkPlugs'), seeThrough: [p('camCover'), p('head')], do: 'Turn the new plugs in by hand with only the socket and the extension. Then tighten them.', tools: ['sparkSocket', 'extension', 'torqueIn'], specs: [['Torque', '133 in-lb (15 N·m)']], stuck: ['The threads stay dry and clean.'], view: close, motion: fit(along), fits: [p('sparkPlugs')], was: { sparkPlugsLeft: [1.55, 8.96, -1.6], sparkPlugsRight: [-1.55, 8.96, -1.6] } },
        { part: p('coilBoots'), with: [p('coils')], do: 'Pull the old boots off the coils and push the new ones on. Put a thin film of dielectric grease inside the end of each.', tools: ['gloves'], view, motion: fit(along), fits: [p('coilBoots')], was: { coilBootsLeft: [1.83, 9.48, -1.6], coilBootsRight: [-1.83, 9.48, -1.6] } },
        { part: p('coils'), do: 'Push each coil straight down onto its plug.', tools: [], view, motion: fit(along), fits: [p('coils')], was: { coilsLeft: [2.24, 10.02, -1.6], coilsRight: [-2.24, 10.02, -1.6] } },
        { part: p('coilBolts'), do: 'Fit the coil bolts and tighten them.', tools: ['sockets', 'torqueIn'], specs: [['Torque', '62 in-lb (7 N·m)']], view, motion: fit(along), fits: [p('coilBolts')], was: { coilBoltsLeft: [2.46, 9.87, -1.6], coilBoltsRight: [-2.46, 9.87, -1.6] } },
        { part: p('coilConnectors'), do: 'Plug the coils in until they click, and slide the locks shut.', tools: [], view, motion: fit(m([.05, .22, 0], [.3, 1.2, 0])), fits: [p('coilConnectors')], was: { coilConnectorsLeft: [1.78, 10.28, -1.75], coilConnectorsRight: [-1.78, 10.28, -1.75] } },
        ...(b.left ? [
          { part: 'fuelPumpShield', do: 'Fit the noise shield and plug the fuel pump in.', tools: [], view: V([8, 15.5, -4], [1.9, 10.3, -3.1]), motion: fit(up), fits: ['fuelPumpShield'], was: { fuelPumpShield: [2.09, 10.4, -3.19] } },
          { part: 'ventTube', do: 'Push the crankcase vent tube on until both connectors click.', tools: [], view: V([8.5, 15.5, 8], [3, 10.1, 1]), motion: fit([[.1, .3, 0], [1, 2, 0]]), fits: ['ventTube'], was: { ventTube: [2.93, 10.16, 0.92] } },
        ] : [
          { part: 'wastegateHoseRight', do: 'Push the two small turbocharger hoses back on. Use a new tie strap if the old one was cut.', tools: [], view: v([8.5, 15, 3.5], [2.2, 9.8, -1.3]), motion: fit([[0, .3, 0], [-.6, 2, 0]]), fits: ['wastegateHoseRight'], was: { wastegateHoseRight: [-2.29, 9.49, -1.21] } },
        ]),
      ],
    },
  };
});

export default {
  ...plugs[0], ...plugs[1],
  tryEngine: {
    name: 'Try the engine', safety: ['running', 'fumes'],
    steps: [{ part: 'engineCover', do: 'Start the engine and listen. It must idle evenly, with no warning light.', stuck: ['If it shakes or the check engine light blinks, turn it off. A coil isn’t plugged in or a boot doesn’t sit on its plug.'], view: V([13, 17, 12], [0, 8.5, -1]), was: { engineCover: [0, 10.93, -1.25] } }],
  },
  // ---- oil
  warmOil: {
    name: 'Get the truck ready', safety: ['fumes'],
    steps: [{ part: 'oilFillerCap', do: 'Let the engine run for a few minutes, so that the oil is warm but not hot. Turn it off and open the oil filler cap.', tools: [], view: filler, motion: { kind: 'turn', deg: 90 }, was: { oilFillerCap: [1.8, 10.27, -0.33] } }],
  },
  drainEngineOil: {
    name: 'Drain the oil', safety: ['hotOil', 'usedOil'],
    steps: [
      { part: 'oilDrainPlug', do: 'Set the pan below. Take the drain plug out and let the oil run until it only drips.', tools: ['oilDrainPan', 'sockets', 'ratchet', 'gloves', 'glasses'], specs: [['Comes out', 'About 6 qt (5.6 L)']], view: drain, motion: pull(down), removes: ['oilDrainPlug'], was: { oilDrainPlug: [-0.9, 5, -3.31] } },
      { part: 'oilDrainPlug', do: 'Clean the plug and look at its seal. Screw it in and tighten it.', tools: ['sockets', 'torqueFt', 'rags'], specs: [['Torque', '20 ft-lb (27 N·m)']], stuck: ['Fit a new plug if the seal is flat or cracked.'], view: drain, motion: fit(down), fits: ['oilDrainPlug'], was: { oilDrainPlug: [-0.9, 5, -3.31] } },
    ],
  },
  swapOilFilter: {
    name: 'Replace the oil filter', safety: ['hotOil', 'usedOil'], supplies: ['Oil filter, WIX 57502XP or Motorcraft FL-500-S'],
    steps: [
      { part: 'oilFilter', do: 'Hold the pan below and screw the old filter off.', tools: ['filterWrench', 'oilDrainPan', 'gloves'], stuck: ['Check that the old gasket came off with it. Two gaskets on top of each other pour the oil out.'], view: filterView, motion: pull([[.12, -.12, 0], [2, -1.6, 0]]), removes: ['oilFilter'], was: { oilFilter: [2.83, 5.65, -0.42] } },
      { part: 'oilFilter', do: 'Wipe the sealing face clean. Screw the new filter on until it is snug, then turn it further by half a turn.', tools: ['lintCloth', 'gloves'], specs: [['Torque', '44 in-lb (5 N·m)'], ['Then', '180°'], ['Gasket', 'Fit it dry, as Ford says for this engine']], view: filterView, motion: fit([[.12, -.12, 0], [2, -1.6, 0]]), fits: ['oilFilter'], was: { oilFilter: [2.83, 5.65, -0.42] } },
    ],
  },
  fillEngineOil: {
    name: 'Fill the oil', safety: ['usedOil'], supplies: ['6.0 qt (5.6 L) of 5W-30 oil, Ford WSS-M2C946-A'],
    steps: [
      { part: 'oilFillerCap', do: 'Pour the new oil in through the filler hole and screw the cap on.', tools: ['funnel'], specs: [['Oil', '5W-30, Ford WSS-M2C946-A'], ['Amount with filter', '6.0 qt (5.6 L)']], view: filler, was: { oilFillerCap: [1.8, 10.27, -0.33] } },
      { part: 'dipstick', do: 'Wait a few minutes. Pull the dipstick, wipe it, push it all the way in and read it.', tools: ['rags'], specs: [['Level', 'Between the two marks, with the truck level']], view: dip, was: { dipstick: [2.58, 7.89, -0.05] } },
    ],
  },
  checkOil: {
    name: 'Check for leaks', safety: ['running', 'fumes'],
    steps: [
      { part: 'oilFilter', with: ['oilDrainPlug'], do: 'Run the engine for a minute and look at the filter and the drain plug.', tools: ['flashlight'], stuck: ['Turn the engine off at once if the oil light stays on.'], view: filterView, was: { oilFilter: [2.83, 5.65, -0.42] } },
      { part: 'dipstick', do: 'Turn the engine off, wait ten minutes and read the dipstick once more.', tools: ['rags'], view: dip, was: { dipstick: [2.58, 7.89, -0.05] } },
    ],
  },
  // ---- brake vacuum pump
  vacuumPumpOff: {
    name: 'Take the brake vacuum pump off', safety: ['cold', 'openEngine'],
    steps: [
      { part: 'vacuumHoseLock', with: ['vacuumHose'], do: 'Squeeze the lock of the quick connector and pull the vacuum hose off the pump.', tools: [], view: pumpView, motion: pull([[.1, .25, 0], [.8, 2, 0]]), removes: ['vacuumHoseLock', 'vacuumHose'], was: { vacuumHoseLock: [-1.19, 10.6, -3.96] } },
      { part: 'vacuumPumpBolts', do: 'Loosen the three bolts. Take two out. The upper inner one stays in the pump.', tools: ['sockets', 'extension', 'swivel', 'mirror'], stuck: ['Mind the line that is clipped to the outer bolt.'], view: pumpView, motion: pull(away), removes: ['vacuumPumpBolts'], was: { vacuumPumpBolts: [-1.46, 9.31, -3.57] } },
      { part: 'vacuumPump', with: ['vacuumPumpDrive', 'vacuumPumpGasket', 'vacuumPumpScreen'], do: 'Work the pump off the cylinder head by hand and take it out.', tools: ['rags'], stuck: ['Don’t pry or jerk. If its thin oil tube comes loose, the pump has to be replaced.'], view: pumpView, motion: pull(away), removes: ['vacuumPump', 'vacuumPumpDrive', 'vacuumPumpGasket', 'vacuumPumpScreen'], was: { vacuumPump: [-1.46, 9.72, -3.82] } },
      { part: 'headRight', do: 'Close the hole in the cylinder head with a clean rag.', tools: ['rags'], view: headBack, was: { headRight: [-1.48, 8.76, -1.82] } },
    ],
  },
  vacuumPumpOn: {
    name: 'Fit the brake vacuum pump', safety: ['openEngine'], supplies: ['Brake vacuum pump, Motorcraft BRPV-23, with its seal', 'Silicone sealant for engines, Motorcraft TA-357', 'Metal surface cleaner'],
    steps: [
      { part: 'headRight', do: 'Take the rag out. Clean the face of the cylinder head until no old sealant is left.', tools: ['scraper', 'lintCloth'], view: headBack, was: { headRight: [-1.48, 8.76, -1.82] } },
      { part: 'vacuumPump', with: ['vacuumPumpScreen', 'vacuumPumpGasket', 'vacuumPumpDrive'], do: 'Check that the screen of the oil tube is clean and that the seal sits in its groove. Try the pump on dry, then take it off again.', tools: ['flashlight'], view: pumpView, motion: fit(away), fits: ['vacuumPump', 'vacuumPumpDrive', 'vacuumPumpGasket', 'vacuumPumpScreen'], removes: ['vacuumPump', 'vacuumPumpDrive', 'vacuumPumpGasket', 'vacuumPumpScreen'], was: { vacuumPump: [-1.46, 9.72, -3.82] } },
      { part: 'headRight', do: 'Put a drop of sealant on the two joints between the cylinder head and the front edge of the camshaft cap. Then fit the pump right away.', tools: ['gloves'], specs: [['Size of each drop', '0.31 in (8 mm)'], ['Time until the bolts are tight', '10 minutes']], view: headBack, was: { headRight: [-1.48, 8.76, -1.82] } },
      { part: 'vacuumPump', with: ['vacuumPumpScreen', 'vacuumPumpGasket', 'vacuumPumpDrive'], do: 'Look at the slot in the end of the camshaft. Turn the drive of the pump so that it fits into it, and push the pump on by hand.', tools: ['mirror', 'flashlight'], stuck: ['If the pump doesn’t go on all the way by hand, the drive is out of line. Never pull it in with the bolts.'], view: pumpView, motion: fit(away), fits: ['vacuumPump', 'vacuumPumpDrive', 'vacuumPumpGasket', 'vacuumPumpScreen'], was: { vacuumPump: [-1.46, 9.72, -3.82] } },
      { part: 'vacuumPumpBolts', do: 'Start the three bolts by hand. Tighten them, then turn each by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'swivel', 'angleGauge'], specs: [['Torque', '89 in-lb (10 N·m)'], ['Then', '45°'], ['Order', 'Lower outer, upper inner, bottom']], view: pumpView, motion: fit(away), fits: ['vacuumPumpBolts'], was: { vacuumPumpBolts: [-1.46, 9.31, -3.57] } },
      { part: 'vacuumHoseLock', with: ['vacuumHose'], do: 'Push the vacuum hose on until it clicks, then pull on it.', tools: [], view: pumpView, motion: fit([[.1, .25, 0], [.8, 2, 0]]), fits: ['vacuumHose', 'vacuumHoseLock'], was: { vacuumHoseLock: [-1.19, 10.6, -3.96] } },
    ],
  },
  testBrakes: {
    name: 'Test the brakes', safety: ['brakeBooster', 'fumes'],
    steps: [
      { part: 'brakePedal', ...pedal, do: 'With the engine off, press the brake pedal at least five times until it is hard. Keep your foot on it and start the engine.', specs: [['Good', 'The pedal sinks a little as the engine starts']], stuck: ['If it stays hard, the booster gets no vacuum. Look at the hose at both ends. Don’t drive.'], was: { brakePedal: [4.33, 9.65, -6.17] } },
      { part: 'vacuumPump', with: ['vacuumHose'], do: 'Let the engine idle and look for oil at the vacuum pump. Listen for a hiss at the hose.', tools: ['flashlight'], view: pumpView, was: { vacuumPump: [-1.46, 9.72, -3.82] } },
      { part: 'brakePedal', ...pedal, do: 'Roll slowly in an empty place and brake several times before you drive on the road.', was: { brakePedal: [4.33, 9.65, -6.17] } },
    ],
  },
  checkBooster: {
    name: 'Make sure it is the pump', safety: ['brakeBooster', 'fumes'],
    steps: [
      { part: 'brakeBoosterValve', with: ['vacuumHose'], do: 'Follow the vacuum hose from the pump to the booster. Look for cracks and for a loose valve.', tools: ['flashlight'], stuck: ['A hose costs less than a pump.'], view: booster, was: { brakeBoosterValve: [4.55, 11.35, -3.82] } },
    ],
  },
};
