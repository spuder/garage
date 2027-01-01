// Water pump, thermostat and the coolant crossover at the back of the engine.
import { V, pull, fit, ahead, on, off } from '../views.js';

const front = V([4, 13.5, 11], [.2, 8.6, 1.2]), housing = V([5, 15, 8], [.3, 9.3, .9]), pump = V([2.5, 10.5, 11], [0, 8.2, 1.2]), crossover = V([3, 16, -5.5], [.2, 9.1, -3.7]), beltView = V([5, 10, 13], [.8, 7, 1.7]), inlet = V([8, 13, 6], [1.2, 9.2, 1]);
const out = [[0, 0, .1], [0, .8, 2.4]], catchIt = 'Hold rags below. Some coolant always runs out.', clampHint = 'If the hose sticks, twist it first. Never pry against the plastic.';
const pumpOrder = ['Order', 'Crosswise, from the middle out'];

export default {
  beltOff: {
    name: 'Take the accessory belt off', safety: ['cold'],
    steps: [
      { part: 'accessoryBelt', do: 'Take a photo of the way the belt runs.', tools: ['phone'], view: beltView, was: { accessoryBelt: [1.15, 7.16, 1.72] } },
      { part: 'waterPumpPulleyBolts', do: 'Loosen the pulley bolts half a turn while the belt still holds the pulley.', tools: ['sockets', 'ratchet'], specs: [['Count', '4']], view: pump, motion: off, was: { waterPumpPulleyBolts: [0, 8.15, 1.59] } },
      { part: 'beltTensioner', do: 'Turn the tensioner against its spring, slip the belt off one pulley and let the tensioner back slowly.', tools: ['beltTool'], stuck: ['Keep your fingers away from the belt and the pulleys.'], view: beltView, motion: { kind: 'turn', deg: 30 }, was: { beltTensioner: [1.81, 6.72, 1.44] } },
      { part: 'accessoryBelt', do: 'Take the belt out.', tools: [], stuck: ['Look at the ribs. Replace the belt if it has cracks, or oil or coolant on it.'], view: beltView, motion: pull(ahead), removes: ['accessoryBelt'], was: { accessoryBelt: [1.15, 7.16, 1.72] } },
      { part: 'acBelt', do: 'Cover the A/C belt with a plastic bag, so that no coolant gets on it.', tools: ['tape'], view: V([-4, 7, 14], [-1.1, 6.2, 1.3]), was: { acBelt: [-1.14, 6.28, 1.3] } },
    ],
  },
  beltOn: {
    name: 'Fit the accessory belt',
    steps: [
      { part: 'accessoryBelt', do: 'Lay the belt around the pulleys as on your photo.', tools: ['phone'], view: beltView, motion: fit(ahead), fits: ['accessoryBelt'], was: { accessoryBelt: [1.15, 7.16, 1.72] } },
      { part: 'beltTensioner', with: ['accessoryBelt'], do: 'Turn the tensioner, slip the belt over the last pulley and let the tensioner back slowly. Every rib must sit in its groove.', tools: ['beltTool', 'flashlight'], view: beltView, motion: { kind: 'turn', deg: 30 }, was: { beltTensioner: [1.81, 6.72, 1.44] } },
      { part: 'newPumpPulleyBolts', do: 'Tighten the pulley bolts while the belt holds the pulley.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '18 ft-lb (25 N·m)', 'check']], stuck: ['If the sheet in the pump kit gives another torque, use that one.'], view: pump, motion: on, was: { newPumpPulleyBolts: [0, 8.15, 1.59] } },
    ],
  },
  thermostatHousingOff: {
    name: 'Take the thermostat housing off', safety: ['coolant'],
    steps: [
      { part: 'degasHoseUpper', do: 'Release the clamp and pull the degas bottle hose off the housing.', tools: ['clampPliers', 'rags'], stuck: [catchIt], view: housing, motion: pull([[.15, .25, 0], [1.5, 1.8, 0]]), removes: ['degasHoseUpper'], was: { degasHoseUpper: [3.03, 10.53, 0.04] } },
      { part: 'radiatorHoseLower', with: ['degasHoseLower'], do: 'Release the clamp and pull the lower radiator hose off.', tools: ['clampPliers', 'rags'], stuck: [clampHint], view: inlet, motion: pull([[.2, -.15, .1], [1.8, -.8, .8]]), removes: ['radiatorHoseLower', 'degasHoseLower'], was: { radiatorHoseLower: [2.79, 7.86, 3.06] } },
      { part: 'heaterHoseSupply', do: 'Release the clamp and pull the heater hose off.', tools: ['clampPliers', 'rags'], view: V([-5, 14.5, 9], [-.9, 9.1, 1]), motion: pull([[-.25, 0, 0], [-2, .8, 0]]), removes: ['heaterHoseSupply'], was: { heaterHoseSupply: [-2.18, 9.68, -1.8] } },
      { part: 'radiatorHoseUpper', do: 'Release the clamp and pull the upper radiator hose off.', tools: ['clampPliers', 'rags'], stuck: [clampHint], view: V([-5, 14.5, 9], [-.9, 9.4, 1.6]), motion: pull([[-.25, .1, .1], [-2, 1, .8]]), removes: ['radiatorHoseUpper'], was: { radiatorHoseUpper: [-2.34, 9.94, 3.18] } },
      { part: 'thermostatHousingBolts', do: 'Remove the four bolts of the housing.', tools: ['sockets', 'extension', 'ratchet'], view: front, motion: pull(out), removes: ['thermostatHousingBolts'], was: { thermostatHousingBolts: [0.19, 9.28, 0.63] } },
      { part: 'thermostatHousing', with: ['coolantInlet', 'coolantInletBolts', 'thermostat', 'thermostatSeal', 'thermostatHousingGasket'], do: 'Hold the coolant pipe behind the housing by its ear and take the housing off with its gasket.', tools: ['helper'], specs: [['Gasket and O-ring', 'Fit new ones']], stuck: ['The pipe must not slide out at the back of the engine. Its O-ring there gets damaged.'], view: front, motion: pull(out), removes: ['thermostatHousing', 'coolantInlet', 'coolantInletBolts', 'thermostat', 'thermostatSeal', 'thermostatHousingGasket'], was: { thermostatHousing: [0.1, 9.42, 1.25] } },
    ],
  },
  swapThermostat: {
    name: 'Replace the thermostat', supplies: ['Thermostat, Motorcraft RT-1255, with a new O-ring'],
    steps: [
      { part: 'thermostatHousing', with: ['coolantInlet', 'coolantInletBolts'], do: 'On the bench, remove the two bolts and take the inlet connector and the old thermostat off the housing.', tools: ['sockets', 'ratchet'], view: inlet, fits: ['thermostatHousing'], was: { thermostatHousing: [0.1, 9.42, 1.25] } },
      { part: 'thermostat', with: ['thermostatSeal'], do: 'Wet the new O-ring with coolant and put the new thermostat in the way the old one sat.', tools: ['lintCloth'], view: inlet, motion: fit([[.1, 0, 0], [2, .3, 0]]), fits: ['thermostat', 'thermostatSeal'], was: { thermostat: [0.84, 9.26, 1.07] } },
      { part: 'coolantInletBolts', with: ['coolantInlet'], do: 'Fit the inlet connector and tighten its two bolts.', tools: ['torqueIn', 'sockets'], specs: [['Torque', '89 in-lb (10 N·m)']], view: inlet, motion: fit([[.1, 0, 0], [2.4, .3, 0]]), fits: ['coolantInlet', 'coolantInletBolts'], was: { coolantInletBolts: [0.88, 9.26, 1.07] } },
    ],
  },
  thermostatHousingOn: {
    name: 'Fit the thermostat housing', safety: ['coolant'], supplies: ['Thermostat housing gasket and O-ring'],
    steps: [
      { part: 'thermostatHousingGasket', with: ['coolantInletPipe'], do: 'Clean both faces. Fit a new gasket, and a new O-ring on the coolant pipe. Wet the O-ring with coolant.', tools: ['scraper', 'lintCloth'], view: front, motion: fit(out), fits: ['thermostatHousingGasket'], was: { thermostatHousingGasket: [0.25, 9.28, 0.74] } },
      { part: 'thermostatHousing', with: ['coolantInlet', 'coolantInletBolts'], do: 'Hold the coolant pipe by its ear and push the housing onto it.', tools: ['helper'], view: front, fits: ['thermostatHousing', 'coolantInlet', 'coolantInletBolts'], was: { thermostatHousing: [0.1, 9.42, 1.25] } },
      { part: 'thermostatHousingBolts', do: 'Start the four bolts by hand and tighten them crosswise. Then turn each further by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'angleGauge'], specs: [['Torque', '71 in-lb (8 N·m)'], ['Then', '45°']], view: front, motion: fit(out), fits: ['thermostatHousingBolts'], was: { thermostatHousingBolts: [0.19, 9.28, 0.63] } },
      { part: 'radiatorHoseUpper', with: ['heaterHoseSupply'], do: 'Push the upper radiator hose and the heater hose on and set their clamps.', tools: ['clampPliers'], view: V([-5, 14.5, 9], [-.9, 9.4, 1.6]), motion: fit([[-.25, .1, .1], [-2, 1, .8]]), fits: ['radiatorHoseUpper', 'heaterHoseSupply'], was: { radiatorHoseUpper: [-2.34, 9.94, 3.18] } },
      { part: 'radiatorHoseLower', with: ['degasHoseLower'], do: 'Push the lower radiator hose on and set its clamp.', tools: ['clampPliers'], view: inlet, motion: fit([[.2, -.15, .1], [1.8, -.8, .8]]), fits: ['radiatorHoseLower', 'degasHoseLower'], was: { radiatorHoseLower: [2.79, 7.86, 3.06] } },
      { part: 'degasHoseUpper', do: 'Push the degas bottle hose on and set its clamp.', tools: ['clampPliers'], view: housing, motion: fit([[.15, .25, 0], [1.5, 1.8, 0]]), fits: ['degasHoseUpper'], was: { degasHoseUpper: [3.03, 10.53, 0.04] } },
    ],
  },
  waterPumpOff: {
    name: 'Take the water pump off', safety: ['coolant'],
    steps: [
      { part: 'waterPumpPulleyBolts', with: ['waterPumpPulley'], do: 'Remove the pulley bolts and take the pulley off.', tools: ['sockets', 'ratchet'], view: pump, motion: pull(ahead), removes: ['waterPumpPulleyBolts', 'waterPumpPulley'], was: { waterPumpPulleyBolts: [0, 8.15, 1.59] } },
      { part: 'waterPumpBolts', do: 'Remove the seven pump bolts.', tools: ['sockets', 'extension', 'ratchet'], specs: [['Count', '7']], view: pump, motion: pull(ahead), removes: ['waterPumpBolts'], was: { waterPumpBolts: [-0.02, 8.15, 0.77] } },
      { part: 'waterPump', with: ['waterPumpGasket'], do: 'Work the pump off the front cover and take it out with its gasket.', tools: ['rags'], stuck: ['Tap it loose with a rubber mallet. Don’t pry on the sealing face.', catchIt], view: pump, motion: pull(ahead), removes: ['waterPump', 'waterPumpGasket'], was: { waterPump: [-0.01, 8.37, 1.23] } },
      { part: 'frontCover', do: 'Clean the sealing face of the front cover. Nothing may fall into the coolant passage.', tools: ['scraper', 'lintCloth'], view: pump, was: { frontCover: [0, 7.75, 0.51] } },
    ],
  },
  waterPumpOn: {
    name: 'Fit the new water pump', safety: ['coolant'], supplies: ['Water pump kit, Motorcraft PW-569, with its gasket and O-ring'],
    steps: [
      { part: 'waterPump', do: 'Compare the new pump with the old one. Look at the bolt holes, the pulley flange and the depth.', specs: [['New pulley', '3 bolts', 'check'], ['Old pulley', '4 bolts']], stuck: ['The new pump and its own pulley belong together. The old pulley doesn’t fit on it.'], view: pump, motion: fit(ahead), fits: ['waterPump'], was: { waterPump: [-0.01, 8.37, 1.23] } },
      { part: 'waterPump', with: ['waterPumpGasket'], do: 'Put the new O-ring in the pump and wet it with coolant. Lay the new gasket on and press the pump into the front cover.', tools: ['gloves'], view: pump, motion: fit(ahead), fits: ['waterPumpGasket'], was: { waterPump: [-0.01, 8.37, 1.23] } },
      { part: 'waterPumpBolts', do: 'Start all seven bolts by hand. Tighten them, then turn each by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'angleGauge'], specs: [['Torque', '89 in-lb (10 N·m)'], ['Then', '45°'], pumpOrder], view: pump, motion: fit(ahead), fits: ['waterPumpBolts'], was: { waterPumpBolts: [-0.02, 8.15, 0.77] } },
      { part: 'newPumpPulleyBolts', with: ['newPumpPulley'], do: 'Fit the pulley that came with the pump and screw its three bolts in by hand.', tools: [], view: pump, motion: fit(ahead), fits: ['newPumpPulley', 'newPumpPulleyBolts'], was: { newPumpPulleyBolts: [0, 8.15, 1.59] } },
    ],
  },
  crossoverOff: {
    name: 'Take the coolant crossover off', safety: ['coolant'],
    steps: [
      { part: 'heaterHoseReturn', do: 'Release the clamp and pull the heater hose off the crossover.', tools: ['clampPliers', 'rags'], stuck: [catchIt], view: crossover, motion: pull([[0, .25, 0], [-.5, 2, 0]]), removes: ['heaterHoseReturn'], was: { heaterHoseReturn: [-0.96, 9.78, -4.27] } },
      { part: 'intakeBolts', do: 'Remove only the rear bolt of the intake manifold on the driver’s side.', tools: ['sockets', 'extension', 'ratchet'], view: V([6, 16.5, -2], [.7, 10.4, -2.7]), was: { intakeBolts: [0, 10.47, -1.6] } },
      { part: 'coolantCrossoverBolts', do: 'Remove the three bolts of the crossover.', tools: ['sockets', 'extension', 'swivel', 'mirror'], view: crossover, motion: pull([[0, 0, -.25], [0, 2, -.8]]), removes: ['coolantCrossoverBolts'], was: { coolantCrossoverBolts: [0, 9.17, -3.57] } },
      { part: 'coolantCrossover', do: 'Take the crossover out to the back and up. Throw the two gaskets away.', tools: ['rags'], stuck: ['Hold the coolant pipe under the intake manifold still. It stays on the engine.'], view: crossover, motion: pull([[0, .1, 0], [0, 2.6, -.4]]), removes: ['coolantCrossover'], was: { coolantCrossover: [0, 8.95, -3.64] } },
    ],
  },
  crossoverOn: {
    name: 'Fit the coolant crossover', safety: ['coolant'], supplies: ['2 coolant crossover gaskets'],
    steps: [
      { part: 'coolantCrossover', do: 'Clean the sealing faces. Lay two new gaskets in and put the crossover in place, over the coolant pipe.', tools: ['scraper', 'lintCloth'], view: crossover, motion: fit([[0, .1, 0], [0, 2.6, -.4]]), fits: ['coolantCrossover'], was: { coolantCrossover: [0, 8.95, -3.64] } },
      { part: 'coolantCrossoverBolts', do: 'Start the three bolts by hand. Tighten them, then turn each by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'swivel', 'angleGauge'], specs: [['Torque', '89 in-lb (10 N·m)'], ['Then', '45°']], view: crossover, motion: fit([[0, 0, -.25], [0, 2, -.8]]), fits: ['coolantCrossoverBolts'], was: { coolantCrossoverBolts: [0, 9.17, -3.57] } },
      { part: 'intakeBolts', do: 'Fit the rear bolt of the intake manifold and tighten it.', tools: ['torqueIn', 'sockets', 'extension'], specs: [['Torque', '89 in-lb (10 N·m)']], view: V([6, 16.5, -2], [.7, 10.4, -2.7]), was: { intakeBolts: [0, 10.47, -1.6] } },
      { part: 'heaterHoseReturn', do: 'Push the heater hose on and set its clamp.', tools: ['clampPliers'], view: crossover, motion: fit([[0, .25, 0], [-.5, 2, 0]]), fits: ['heaterHoseReturn'], was: { heaterHoseReturn: [-0.96, 9.78, -4.27] } },
    ],
  },
};
