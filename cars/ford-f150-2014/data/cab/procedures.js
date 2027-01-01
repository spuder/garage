// Lifting the cab off the frame with a two-post lift. The A/C stays full: the compressor goes up with the cab. The brake lines stay closed: the master cylinder stays down with the frame.
import { V, pull, fit, up, ahead } from '../views.js';

const whole = V([40, 13, 8], [0, 9, -12]), sideView = V([30, 5, -2], [7, 6.5, -14]), padFront = V([20, 4, -2], [9.3, 4.9, -8.3]), padRear = V([20, 4, -18], [9.3, 4.9, -24.5]), brakes = V([10, 17, 3], [4.9, 10.9, -3.2]), abs = V([12, 8.5, -11], [5, 6.5, -3]);
const shaft = V([11.5, 9.5, -11], [4.8, 7.6, -1.6]), nose = V([6.5, 17, 10], [0, 10, 4]), firewall = V([-2, 17, 3], [-2.8, 10, -4.3]), leftBay = V([10, 18, 9], [5.9, 10.8, .9]), under = V([8, -3.5, -14], [0, 5.5, -8]), compressor = V([-11, 3, 8], [-2.3, 6, .4]);
const boltView = z => V([10.5, .8, z - 5.5], [5.8, 5.6, z]), frontBolt = V([10, 1, 11], [4, 5.5, 6.1]);
const downOff = [[0, -.4, 0], [0, -3, 0]]; const boxUp = [[-.05, .12, 0], [-.3, 3, 0]];
// everything that goes up with the cab
const cab = ['bodyShell', 'hood', 'hoodHinge', 'fender', 'fenderLiner', 'fenderLinerFasteners', 'fenderApron', 'cowlPanel', 'windshield', 'rearWindow', 'doorFront', 'glassDoorFront', 'handleFront', 'doorRear', 'glassDoorRear', 'handleRear', 'mirror', 'mirrorGlass', 'grille', 'badgeGrille', 'headlight',
  'radiator', 'radiatorDrain', 'fanShroud', 'condenser', 'chargeAirCooler', 'radiatorSupport', 'hoodLatch', 'dash', 'steeringWheel', 'steeringColumn', 'brakePedal', 'heaterBox', 'heaterTubes', 'frontSeat', 'rearSeat', 'console', 'floorMat', 'battery', 'batteryTray', 'batteryClamp', 'batteryCableNegative', 'batteryCablePositive', 'fuseBox',
  'brakeBooster', 'brakeBoosterValve', 'steeringShaftUpper', 'acLines', 'acCompressor', 'cageNut1', 'cageNut2', 'cageNut3', 'liftArmFront', 'liftArmRear'];
const skin = ['hood', 'fender', 'windshield', 'rearWindow', 'doorFront', 'glassDoorFront', 'doorRear', 'glassDoorRear'];
const at = h => ({ parts: cab, move: [0, h, 0] });
const locker = ['Thread locker', 'On clean threads, Motorcraft TA-25 or equal'];
const numbers = [[1, 'at the firewall', -5.42], [2, 'under the middle pillar', -15.5], [3, 'at the back of the cab', -26.5]];

export default {
  cabReady: {
    name: 'Get the truck and the lift ready', safety: ['liftRated', 'runningBoards', 'cabHelper'], supplies: ['Penetrating oil', 'Zip ties and labels for the connectors'],
    steps: [
      { part: 'bodyShell', with: skin, do: 'Empty the cab. Drive the truck onto the lift, in the middle and straight, and set the parking brake.', tools: ['helper'], stuck: ['A SuperCrew cab sits well balanced on the arms. A shorter cab is heavy at the front.'], view: whole, was: { bodyShell: [0, 12.08, -16.75] } },
      { part: 'steeringWheel', area: 'cabin', do: 'Turn the front wheels straight ahead. Take the key out and turn the steering wheel until it locks.', tools: ['tape'], stuck: ['If the steering wheel turns while the shaft is apart, the airbag wiring inside the column tears. Tape the wheel in place too.'], view: V([3.2, 15, -18], [3.9, 11.9, -9.9]), was: { steeringWheel: [3.9, 11.9, -9.9] } },
      { part: 'bodyShell', with: skin, do: 'Take photos of the gaps between cab and box, and between bumper and grille, on both sides.', tools: ['phone'], view: whole, was: { bodyShell: [0, 12.08, -16.75] } },
    ],
  },
  truckUp: {
    name: 'Lift the whole truck to work below it', safety: ['liftRated', 'runningBoards'],
    steps: [{ part: 'frame', do: 'Set the four lift pads under the frame rails, lift the truck and let the lift down onto its locks.', tools: ['lift', 'helper'], stuck: ['Shake the truck when the wheels are just off the ground. It must sit still.'], view: sideView, was: { frame: [0, 6.23, -19.6] } }],
  },
  cabBoltsLoose: {
    name: 'Break the cab bolts loose', safety: ['liftRated'],
    steps: [
      ...numbers.map(([n, where, z]) => ({ part: 'cabBolt' + n, with: ['cabMount' + n], side: 'both', do: `Loosen both bolts No. ${n}, ${where}, one turn. Then snug them again, by hand.`, tools: n === 1 ? ['socket18?', 'breakerBar', 'heater', 'extinguisher'] : ['socket18?', 'breakerBar'], stuck: n === 1 ? ['These two seize most often, and then their cage nut turns with them in the floor.', 'Lift the carpet and heat the nut from above, best with an induction heater. Watch for the carpet and the wires, and keep an extinguisher ready.'] : ['Thread locker holds them. Heat softens it.'], view: boltView(z), motion: { kind: 'turn', deg: 120 }, was: { cabBolt1: [5.85, 5.88, -5.42], cabBolt2: [5.85, 5.88, -15.5], cabBolt3: [5.85, 5.88, -26.5] } })),
      { part: 'frontMountBolt', with: ['frontMount'], side: 'both', do: 'Do the same with the two bolts below the radiator support.', tools: ['socket18?', 'breakerBar'], view: frontBolt, motion: { kind: 'turn', deg: 120 }, was: { frontMountBolt: [4, 6.03, 6.15] } },
    ],
  },
  cabBelow: {
    name: 'Free what links the cab to the frame, from below', safety: ['liftRated', 'starterLive', 'cabLineClosed'],
    steps: [
      { part: 'batteryCableNegative', do: 'Remove the bolt of the ground cable at the right frame rail.', tools: ['sockets', 'ratchet'], view: V([-12, 1.5, -11], [-4.2, 6.1, -3]), was: { batteryCableNegative: [-4.86, 8.8, -3.46] } },
      { part: 'coolerLines', do: 'Put the drain pan below. Take both transmission cooler lines off at the radiator and plug the ends.', tools: ['drainPan', 'sockets', 'gloves'], view: V([-9, 2, 11], [-2.4, 6, 5]), was: { coolerLines: [-1.71, 5.58, -0.32] } },
      { part: 'transmission', do: 'Take the shift cable off its lever and bracket on the transmission.', tools: ['trimTool'], stuck: ['Mark where the cable sits in its bracket.'], view: under, was: { transmission: [-0.5, 6.38, -6.38] } },
      { part: 'frame', do: 'Unhook the parking brake cable where it comes down from the cab on the driver’s side.', tools: ['pliers'], stuck: ['Release the parking brake first, with the wheels blocked.'], view: V([12, 1, -16], [4.6, 5.3, -12]), was: { frame: [0, 6.23, -19.6] } },
      { part: 'frontKnuckle', side: 'both', do: 'Unplug the wheel speed sensor wire of both front wheels and free it from the body.', tools: ['trimTool'], view: V([2, 9, -8], [7.3, 5.6, 0]), was: { frontKnuckle: [7.47, 4.96, 0.44] } },
      { part: 'frontDifferential', do: 'Take the vacuum lines of the four-wheel drive off at the front axle and mark them.', tools: ['paintMarker'], view: V([7, 0, 9], [1, 4.1, .3]), was: { frontDifferential: [0.27, 4.1, 0] } },
      { part: 'fogLight', side: 'both', do: 'Unplug both fog lights. The bumper stays on the frame.', tools: [], view: V([11, 2, 3], [7.5, 5.4, 8]), was: { fogLight: [7.55, 5.5, 8.15] } },
    ],
  },
  compressorUp: {
    name: 'Strap the A/C compressor to the body', safety: ['cabLineClosed'],
    steps: [
      { part: 'acBelt', do: 'Take the A/C belt off with the stretch belt tool while you turn the engine clockwise at the crankshaft pulley.', tools: ['stretchTool', 'sockets', 'breakerBar'], view: V([-4, 7, 14], [-1.1, 6.2, 1.3]), motion: pull(ahead), removes: ['acBelt'], was: { acBelt: [-1.14, 6.28, 1.3] } },
      { part: 'acCompressorBolts', with: ['acCompressor'], do: 'Unplug the compressor. Hold it and remove its three bolts.', tools: ['sockets', 'extension', 'ratchet', 'helper'], view: compressor, motion: pull([[-.3, 0, 0], [-2.2, 0, 0]]), removes: ['acCompressorBolts'], was: { acCompressorBolts: [-2.16, 6.05, 0.06] } },
      { part: 'acCompressor', with: ['acLines'], do: 'Strap the compressor to the radiator support, so that it goes up with the cab. Its hoses must hang loose.', tools: ['straps', 'blanket'], stuck: ['Check that it can’t swing against the radiator fans.'], view: compressor, was: { acCompressor: [-2.31, 6.05, 0.38] } },
    ],
  },
  truckDown: {
    name: 'Put the truck back on its wheels', safety: ['liftRated'],
    steps: [{ part: 'tireFront', with: ['tireRear'], do: 'Lower the truck onto its wheels. Block all four wheels and take the lift arms away from the frame.', tools: ['lift', 'chocks2'], view: whole, was: { tireFront: [8.51, 4.07, 0] } }],
  },
  cabCoolantLines: {
    name: 'Free the hoses between cab and engine', safety: ['coolant', 'openTurbo'],
    steps: [
      { part: 'throttlePipe', do: 'Unplug its sensor. Open the clamp at the throttle body and the spring clip at the charge air cooler, and take the pipe out.', tools: ['sockets', 'flatSmall'], stuck: ['Close the throttle body and the cooler with clean rags.'], view: nose, motion: pull([[0, .1, 0], [0, 3, 1]]), removes: ['throttlePipe'], was: { throttlePipe: [-1.63, 8.14, 3.66] } },
      { part: 'radiatorHoseUpper', do: 'Take the upper radiator hose off at the radiator.', tools: ['clampPliers', 'rags'], view: V([-8, 16, 10], [-2.4, 10, 3.4]), motion: pull(up), removes: ['radiatorHoseUpper'], was: { radiatorHoseUpper: [-2.34, 9.94, 3.18] } },
      { part: 'degasHoseUpper', do: 'Take the small hose off the degas bottle.', tools: ['clampPliers', 'rags'], view: leftBay, motion: pull(up), removes: ['degasHoseUpper'], was: { degasHoseUpper: [3.03, 10.53, 0.04] } },
      { part: 'radiatorHoseLower', with: ['degasHoseLower'], do: 'Take the lower radiator hose off the radiator, and its branch off the degas bottle.', tools: ['clampPliers', 'rags'], view: V([9, 14, 11], [3, 8, 3]), motion: pull([[0, .2, .2], [1, 3, 1]]), removes: ['radiatorHoseLower', 'degasHoseLower'], was: { radiatorHoseLower: [2.79, 7.86, 3.06] } },
      { part: 'airBoxBolts', with: ['airBox'], do: 'Unplug the air sensor. Remove the bolts of the air cleaner housing.', tools: ['sockets', 'ratchet'], view: leftBay, motion: pull(boxUp), removes: ['airBoxBolts'], was: { airBoxBolts: [7.6, 9.94, 0.85] } },
      { part: 'airBox', with: ['airBoxLid', 'airFlowSensor', 'degasBottle'], do: 'Pull the housing off its pins and lift it out together with the degas bottle.', tools: [], view: leftBay, motion: pull(boxUp), removes: ['airBox', 'airBoxLid', 'airFlowSensor', 'degasBottle'], was: { airBox: [6.25, 9.78, 1.64] } },
      { part: 'heaterTubes', with: ['heaterHoseSupply', 'heaterHoseReturn'], do: 'Release both quick connectors of the heater hoses at the firewall and lay the hoses on the engine.', tools: ['rags'], view: firewall, was: { heaterTubes: [-2.7, 10.2, -4.78] } },
    ],
  },
  cabBrakesFree: {
    name: 'Lay the master cylinder aside', safety: ['brakeFluid'],
    steps: [
      { part: 'brakePedal', area: 'cabin', do: 'With the engine off, press the brake pedal at least five times until it is hard.', stuck: ['That lets the vacuum out of the booster.'], view: V([1.4, 12.4, -11.5], [3.9, 8.6, -7.2]), was: { brakePedal: [4.33, 9.65, -6.17] } },
      { part: 'brakeBoosterValve', with: ['vacuumHose'], do: 'Take the vacuum hose off the booster.', tools: [], view: brakes, was: { brakeBoosterValve: [4.55, 11.35, -3.82] } },
      { part: 'absUnit', do: 'Unlock the big connector of the ABS unit and unplug it. The unit stays on the frame.', tools: [], view: abs, was: { absUnit: [4.82, 6.46, -3.3] } },
      { part: 'masterCylinderNuts', do: 'Unplug the fluid level sensor. Remove the two nuts of the master cylinder.', tools: ['socket13?', 'extension', 'ratchet'], view: brakes, motion: pull([[0, 0, .1], [0, .3, 1.6]]), removes: ['masterCylinderNuts'], was: { masterCylinderNuts: [4.9, 10.75, -3.56] } },
      { part: 'masterCylinder', with: ['brakeReservoir', 'brakeLines'], do: 'Slide the master cylinder off the booster. Tie it upright to the engine, with its lines on.', tools: ['strongWire', 'rags'], stuck: ['Bend the lines as little as you can. A kinked line has to be replaced.', 'Keep it upright, so that no fluid runs out and no air gets in.'], view: brakes, pose: { parts: ['masterCylinder', 'brakeReservoir'], move: [-.5, 0, .5] }, was: { masterCylinder: [4.9, 10.81, -3.12] } },
    ],
  },
  cabSteeringFree: {
    name: 'Take the steering shaft apart',
    steps: [
      { part: 'steeringShaftLower', with: ['steeringShaftUpper'], do: 'Mark how the two shafts sit in each other.', tools: ['paintMarker'], view: shaft, was: { steeringShaftLower: [3.92, 6.51, 0.36] } },
      { part: 'steeringShaftBolt', do: 'Remove the joint bolt.', tools: ['sockets', 'extension', 'ratchet'], specs: [['Reuse', 'No, fit a new one']], view: shaft, motion: pull([[.3, 0, 0], [2.2, 0, 0]]), removes: ['steeringShaftBolt'], was: { steeringShaftBolt: [4.85, 7.97, -1.35] } },
      { part: 'steeringShaftLower', do: 'Push the lower shaft together, down and off the upper one. Leave it at the steering gear.', tools: [], stuck: ['The steering wheel must stay locked from now on.'], view: shaft, pose: { parts: ['steeringShaftLower'], move: [-.1, -.35, .35] }, was: { steeringShaftLower: [3.92, 6.51, 0.36] } },
    ],
  },
  cabWiresFree: {
    name: 'Free the wires and grounds', safety: ['batteryGas'],
    steps: [
      { part: 'groundStrap', do: 'Remove the ground strap between the engine and the firewall.', tools: ['sockets', 'ratchet'], view: firewall, motion: pull(up), removes: ['groundStrap'], was: { groundStrap: [-2.9, 9.1, -4.24] } },
      { part: 'starterWires', with: ['fuseBox'], do: 'Take the cable of the starter and the generator off the battery junction box and mark it.', tools: ['sockets', 'ratchet', 'paintMarker'], view: V([-12, 16, 6], [-6, 10.4, .2]), was: { starterWires: [-3.72, 8.12, -0.75] } },
      { part: 'harnessConnectors', do: 'Unlock and unplug the big harness connectors below the brake booster. Mark each pair.', tools: ['paintMarker', 'flashlight'], view: V([12, 9.5, 1], [5.5, 7.8, -4]), was: { harnessConnectors: [5.04, 7.43, -3.4] } },
      { part: 'engineBlock', do: 'Unplug the engine harness from the body. Follow every wire and hose: none may still lead to the cab.', tools: ['flashlight', 'phone', 'helper'], stuck: ['Look for the engine computer, the boost sensors, the evaporative line and small grounds. Trucks differ.'], view: V([1, 19, 7], [0, 9.5, -2.5]), was: { engineBlock: [0, 7.23, -1.73] } },
    ],
  },
  cabArms: {
    name: 'Set the lift to the cab', safety: ['liftRated', 'cabLoad'],
    steps: [
      { part: 'liftArmFront', side: 'both', do: 'Swing the front arms in and set their pads under the pinch weld of the cab, just behind the front wheels.', tools: ['lift'], stuck: ['The pads must carry the strong seam, and stay clear of the doors.', 'Lay wood or rubber between pad and seam, so that the seam can’t slip or bend.'], view: padFront, motion: fit([[.5, 0, 0], [4, 0, 0]]), fits: ['liftArmFront'], was: { liftArmFront: [12.27, 4.11, -11.54] } },
      { part: 'liftArmRear', side: 'both', do: 'Set the rear pads under the pinch weld near the back of the cab.', tools: ['lift'], view: padRear, motion: fit([[.5, 0, 0], [4, 0, 0]]), fits: ['liftArmRear'], was: { liftArmRear: [12.27, 4.11, -21.26] } },
      { part: 'box', do: 'Hang a blanket between the cab and the box, and another one over the front bumper.', tools: ['blanket'], view: V([24, 20, -24], [5, 12, -29.2]), was: { box: [0, 9.38, -38.61] } },
      { part: 'bodyShell', with: skin, do: 'Raise the lift until all four pads just touch. Compare the two sides and lift only as much as takes the weight.', tools: ['lift', 'helper'], stuck: ['The wheels stay on the ground. The pads only take the cab.'], view: whole, was: { bodyShell: [0, 12.08, -16.75] } },
    ],
  },
  cabBoltsOut: {
    name: 'Take the eight cab bolts out', safety: ['cabLoad'],
    steps: [
      ...numbers.map(([n, where, z]) => ({ part: 'cabBolt' + n, side: 'both', do: `Take both bolts No. ${n} out, ${where}.`, tools: ['sockets', 'breakerBar'], stuck: ['Mark each bolt with its place.'], view: boltView(z), motion: pull(downOff), removes: ['cabBolt' + n], was: { cabBolt1: [5.85, 5.88, -5.42], cabBolt2: [5.85, 5.88, -15.5], cabBolt3: [5.85, 5.88, -26.5] } })),
      { part: 'frontMountBolt', side: 'both', do: 'Take out the two bolts below the radiator support.', tools: ['sockets', 'breakerBar'], specs: [['Bolts in all', '8']], view: frontBolt, motion: pull(downOff), removes: ['frontMountBolt'], was: { frontMountBolt: [4, 6.03, 6.15] } },
    ],
  },
  cabRaise: {
    name: 'Raise the cab', safety: ['cabLoad', 'cabHelper', 'cabClear'],
    steps: [
      { part: 'bodyShell', with: skin, do: 'Raise the cab 2 in and stop. Walk around it: all eight mounts must be free and the cab level.', tools: ['lift', 'helper', 'flashlight'], stuck: ['If a corner hangs, go down again and look for a bolt or a line.'], view: whole, pose: at(.5), was: { bodyShell: [0, 12.08, -16.75] } },
      { part: 'acCompressor', with: ['acLines', 'radiatorSupport'], do: 'Raise it a few inches more. Guide the compressor past the engine and check that its hoses hang loose.', tools: ['lift', 'helper', 'workGloves'], stuck: ['Guide it with a strap, and keep your hands out of the gap.'], view: V([-15, 7, 10], [-2.3, 7.4, .6]), pose: at(1), was: { acCompressor: [-2.31, 6.05, 0.38] } },
      { part: 'bodyShell', with: skin, do: 'Stop at 5 to 10 in and look again for tight wires, hoses and cables, all around the firewall and the radiator.', tools: ['flashlight', 'helper'], view: whole, pose: at(2.2), was: { bodyShell: [0, 12.08, -16.75] } },
      { part: 'liftArmFront', with: ['liftArmRear'], side: 'both', do: 'Raise it as far as the job needs, and let the lift down onto its locks. Strap the cab to all four arms.', tools: ['lift', 'straps'], stuck: ['More height than you need only makes it shakier.'], view: V([30, 9, -2], [8, 7.6, -15]), pose: at(2.8), was: { liftArmFront: [12.27, 4.11, -11.54] } },
      { part: 'bodyShell', with: skin, do: 'Put a tall support stand under the front and the back of the cab. Push against the cab: it must not move.', tools: ['cabStands', 'helper'], stuck: ['Now the engine, the turbochargers and the manifolds are open from all sides.'], view: whole, was: { bodyShell: [0, 12.08, -16.75] } },
    ],
  },
  cabLower: {
    name: 'Lower the cab', safety: ['cabLoad', 'cabHelper', 'cabClear'],
    steps: [
      { part: 'cabMount1', with: ['cabMount2', 'cabMount3', 'frontMount'], side: 'both', do: 'Look at the eight rubber mounts. Replace worn ones. Tighten their nuts to the frame.', tools: ['flashlight', 'socket15?', 'torqueFt'], specs: [['Torque', '52 ft-lb (70 N·m)'], ['Count', '2 nuts for each of the mounts No. 1, 2 and 3']], view: V([18, 10, -1], [5.8, 5.8, -6]), was: { cabMount1: [5.85, 5.81, -5.42] } },
      { part: 'engineBlock', do: 'Take all tools and rags off the engine and the frame. Lay every wire and hose out of the way of the cab.', tools: ['flashlight', 'strongWire'], view: V([14, 9, 9], [0, 8.5, -2]), was: { engineBlock: [0, 7.23, -1.73] } },
      { part: 'bodyShell', with: skin, do: 'Take the stands and straps away. Lower the cab a few inches at a time, and look at every line at each stop.', tools: ['lift', 'helper'], view: whole, pose: at(1), was: { bodyShell: [0, 12.08, -16.75] } },
      { part: 'acCompressor', with: ['acLines'], do: 'Guide the compressor past the engine, back to its place.', tools: ['lift', 'helper', 'workGloves'], stuck: ['Keep your hands out of the gap.'], view: V([-15, 7, 10], [-2.3, 6.8, .6]), pose: at(.5), was: { acCompressor: [-2.31, 6.05, 0.38] } },
      { part: 'bodyShell', with: skin, do: 'Stop just above the mounts and line the bolt holes up. Lower the cab until it just sits on them.', tools: ['lift', 'helper', 'phone', 'flashlight'], view: whole, pose: at(0), was: { bodyShell: [0, 12.08, -16.75] } },
    ],
  },
  cabBoltsIn: {
    name: 'Fit the eight cab bolts', safety: ['cabLoad'], supplies: ['Thread locker, Motorcraft TA-25 or equal', '8 new cab bolts if the old ones are rusty'],
    steps: [
      { part: 'cabBolt1', with: ['cabBolt2', 'cabBolt3', 'frontMountBolt'], side: 'both', do: 'Clean the threads, put new thread locker on, and screw all eight bolts in a few turns by hand.', tools: ['wireBrush', 'gloves'], specs: [locker], stuck: ['If one doesn’t start, lift the cab a little and move it. Never force a bolt into its cage nut.'], view: V([14, .5, -10], [5.4, 5.6, -5]), motion: fit(downOff), fits: ['cabBolt1', 'cabBolt2', 'cabBolt3', 'frontMountBolt'], was: { cabBolt1: [5.85, 5.88, -5.42] } },
      { part: 'bodyShell', with: skin, do: 'Lower the lift until the mounts carry the whole cab. Compare the gaps with your photos.', tools: ['lift', 'phone'], view: whole, was: { bodyShell: [0, 12.08, -16.75] } },
      ...numbers.map(([n, where, z]) => ({ part: 'cabBolt' + n, side: 'both', do: `Tighten both bolts No. ${n}, ${where}.`, tools: ['sockets', 'torqueFt'], specs: [['Torque', '85 ft-lb (115 N·m)']], view: boltView(z), motion: { kind: 'turn', deg: -120 }, was: { cabBolt1: [5.85, 5.88, -5.42], cabBolt2: [5.85, 5.88, -15.5], cabBolt3: [5.85, 5.88, -26.5] } })),
      { part: 'frontMountBolt', side: 'both', do: 'Tighten the two bolts below the radiator support.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '59 ft-lb (80 N·m)']], view: frontBolt, motion: { kind: 'turn', deg: -120 }, was: { frontMountBolt: [4, 6.03, 6.15] } },
      { part: 'liftArmFront', with: ['liftArmRear'], side: 'both', do: 'Swing the lift arms out from under the cab.', tools: ['lift'], view: padFront, motion: pull([[.5, 0, 0], [4, 0, 0]]), removes: ['liftArmFront', 'liftArmRear'], was: { liftArmFront: [12.27, 4.11, -11.54] } },
    ],
  },
  cabWiresBack: {
    name: 'Connect the wires and grounds', safety: ['batteryGas'],
    steps: [
      { part: 'harnessConnectors', do: 'Plug the big harness connectors together and lock them.', tools: ['flashlight'], view: V([12, 9.5, 1], [5.5, 7.8, -4]), was: { harnessConnectors: [5.04, 7.43, -3.4] } },
      { part: 'engineBlock', do: 'Plug the engine harness in, and everything else that you marked.', tools: ['flashlight', 'phone'], view: V([1, 19, 7], [0, 9.5, -2.5]), was: { engineBlock: [0, 7.23, -1.73] } },
      { part: 'starterWires', with: ['fuseBox'], do: 'Fit the cable of the starter and the generator to the battery junction box. Snug the nut, by hand.', tools: ['sockets', 'ratchet'], specs: [['Torque', 'No value given. Snug, by hand']], view: V([-12, 16, 6], [-6, 10.4, .2]), was: { starterWires: [-3.72, 8.12, -0.75] } },
      { part: 'groundStrap', do: 'Fit the ground strap to clean metal and tighten both bolts.', tools: ['sockets', 'ratchet', 'wireBrush'], specs: [['Torque', 'No value given. Snug, by hand']], view: firewall, motion: fit(up), fits: ['groundStrap'], was: { groundStrap: [-2.9, 9.1, -4.24] } },
    ],
  },
  cabSteeringBack: {
    name: 'Join the steering shaft', supplies: ['New steering shaft joint bolt'],
    steps: [
      { part: 'steeringShaftLower', with: ['steeringShaftUpper'], do: 'Slide the lower shaft onto the upper one at your marks.', tools: [], stuck: ['The front wheels must still point straight ahead.'], view: shaft, pose: { parts: ['steeringShaftLower'], move: [0, 0, 0] }, was: { steeringShaftLower: [3.92, 6.51, 0.36] } },
      { part: 'steeringShaftBolt', do: 'Fit a new bolt and tighten it.', tools: ['sockets', 'extension', 'torqueFt'], specs: [['Torque', '35 ft-lb (48 N·m)'], ['Reuse', 'No, fit a new one']], stuck: ['Pull on the shaft. It must not come off. This bolt holds your steering together.'], view: shaft, motion: fit([[.3, 0, 0], [2.2, 0, 0]]), fits: ['steeringShaftBolt'], was: { steeringShaftBolt: [4.85, 7.97, -1.35] } },
    ],
  },
  cabBrakesBack: {
    name: 'Fit the master cylinder', safety: ['brakeFluid', 'brakeBooster'],
    steps: [
      { part: 'masterCylinder', with: ['brakeReservoir', 'brakeLines'], do: 'Slide the master cylinder onto the booster. Look along both brake lines for kinks.', tools: ['flashlight'], stuck: ['The push rod of the booster must go into the back of the cylinder.'], view: brakes, pose: { parts: ['masterCylinder', 'brakeReservoir'], move: [0, 0, 0] }, was: { masterCylinder: [4.9, 10.81, -3.12] } },
      { part: 'masterCylinderNuts', do: 'Fit the two nuts and tighten them. Plug the fluid level sensor in.', tools: ['socket13?', 'extension', 'torqueFt'], specs: [['Torque', '18 ft-lb (25 N·m)']], view: brakes, motion: fit([[0, 0, .1], [0, .3, 1.6]]), fits: ['masterCylinderNuts'], was: { masterCylinderNuts: [4.9, 10.75, -3.56] } },
      { part: 'absUnit', do: 'Plug the ABS unit in and lock its connector.', tools: [], view: abs, was: { absUnit: [4.82, 6.46, -3.3] } },
      { part: 'brakeBoosterValve', with: ['vacuumHose'], do: 'Push the vacuum hose onto the booster.', tools: [], view: brakes, was: { brakeBoosterValve: [4.55, 11.35, -3.82] } },
    ],
  },
  cabCoolantBack: {
    name: 'Connect the hoses between cab and engine', safety: ['coolant', 'openTurbo'],
    steps: [
      { part: 'heaterTubes', with: ['heaterHoseSupply', 'heaterHoseReturn'], do: 'Push both heater hoses onto their tubes until they click, then pull on them.', tools: [], view: firewall, was: { heaterTubes: [-2.7, 10.2, -4.78] } },
      { part: 'airBox', with: ['airBoxLid', 'airFlowSensor', 'degasBottle'], do: 'Press the air cleaner housing with the degas bottle onto its pins. Plug the air sensor in.', tools: [], view: leftBay, motion: fit(boxUp), fits: ['airBox', 'airBoxLid', 'airFlowSensor', 'degasBottle'], was: { airBox: [6.25, 9.78, 1.64] } },
      { part: 'airBoxBolts', do: 'Fit the bolts of the housing and tighten them.', tools: ['sockets', 'torqueIn'], specs: [['Torque', '150 in-lb (17 N·m)']], view: leftBay, motion: fit(boxUp), fits: ['airBoxBolts'], was: { airBoxBolts: [7.6, 9.94, 0.85] } },
      { part: 'radiatorHoseLower', with: ['degasHoseLower'], do: 'Fit the lower radiator hose and its branch to the degas bottle.', tools: ['clampPliers'], view: V([9, 14, 11], [3, 8, 3]), motion: fit([[0, .2, .2], [1, 3, 1]]), fits: ['radiatorHoseLower', 'degasHoseLower'], was: { radiatorHoseLower: [2.79, 7.86, 3.06] } },
      { part: 'degasHoseUpper', do: 'Fit the small hose to the degas bottle.', tools: ['clampPliers'], view: leftBay, motion: fit(up), fits: ['degasHoseUpper'], was: { degasHoseUpper: [3.03, 10.53, 0.04] } },
      { part: 'radiatorHoseUpper', do: 'Fit the upper radiator hose.', tools: ['clampPliers'], view: V([-8, 16, 10], [-2.4, 10, 3.4]), motion: fit(up), fits: ['radiatorHoseUpper'], was: { radiatorHoseUpper: [-2.34, 9.94, 3.18] } },
      { part: 'throttlePipe', do: 'Take the rags out. Fit the pipe to the throttle body and the charge air cooler, close its spring clip and tighten its clamp. Plug the sensor in.', tools: ['sockets', 'torqueIn', 'flashlight'], specs: [['Torque', '44 in-lb (5 N·m)']], view: nose, motion: fit([[0, .1, 0], [0, 3, 1]]), fits: ['throttlePipe'], was: { throttlePipe: [-1.63, 8.14, 3.66] } },
    ],
  },
  cabBelowBack: {
    name: 'Connect what links the cab to the frame, from below', safety: ['liftRated'], supplies: ['Transmission fluid, as the owner’s manual says, for what ran out'],
    steps: [
      { part: 'batteryCableNegative', do: 'Fit the ground cable to clean metal on the right frame rail and tighten its bolt.', tools: ['sockets', 'torqueIn', 'wireBrush'], specs: [['Torque', '177 in-lb (20 N·m)']], view: V([-12, 1.5, -11], [-4.2, 6.1, -3]), was: { batteryCableNegative: [-4.86, 8.8, -3.46] } },
      { part: 'coolerLines', do: 'Fit both transmission cooler lines to the radiator.', tools: ['sockets', 'gloves'], stuck: ['Pull on each line. It must not move.'], view: V([-9, 2, 11], [-2.4, 6, 5]), was: { coolerLines: [-1.71, 5.58, -0.32] } },
      { part: 'transmission', do: 'Fit the shift cable. A helper moves the shifter through all gears while you watch the lever.', tools: ['helper'], stuck: ['The engine must start only in P and N.'], view: under, was: { transmission: [-0.5, 6.38, -6.38] } },
      { part: 'frame', do: 'Hook the parking brake cable in and try the parking brake.', tools: ['pliers'], view: V([12, 1, -16], [4.6, 5.3, -12]), was: { frame: [0, 6.23, -19.6] } },
      { part: 'frontKnuckle', side: 'both', do: 'Plug in the wires of both front wheel speed sensors and clip them in place.', tools: [], view: V([2, 9, -8], [7.3, 5.6, 0]), was: { frontKnuckle: [7.47, 4.96, 0.44] } },
      { part: 'frontDifferential', do: 'Push the vacuum lines of the four-wheel drive on at your marks.', tools: [], view: V([7, 0, 9], [1, 4.1, .3]), was: { frontDifferential: [0.27, 4.1, 0] } },
      { part: 'fogLight', side: 'both', do: 'Plug both fog lights in.', tools: [], view: V([11, 2, 3], [7.5, 5.4, 8]), was: { fogLight: [7.55, 5.5, 8.15] } },
    ],
  },
  cabCheck: {
    name: 'Check the truck before you drive', safety: ['running', 'fumes'],
    steps: [
      { part: 'steeringWheel', area: 'cabin', do: 'Unlock the steering and turn the wheel to both ends. It must turn smoothly and stand straight when the wheels do.', view: V([3.2, 15, -18], [3.9, 11.9, -9.9]), was: { steeringWheel: [3.9, 11.9, -9.9] } },
      { part: 'dash', area: 'cabin', do: 'Start the engine and look for warning lights. Try the lights, the wipers, the A/C and four-wheel drive.', stuck: ['An ABS or airbag light means that a connector is still open.'], view: V([.8, 14.2, -16], [.4, 11.6, -8.3]), was: { dash: [0, 11.15, -7.06] } },
      { part: 'transmissionPan', do: 'Check the transmission fluid level as the manual says, and fill up what ran out.', tools: ['gloves'], stuck: ['This transmission has no dipstick in the engine bay. Without the tool and the steps for it, have a shop check the level.'], view: under, was: { transmissionPan: [0, 5.16, -6.95] } },
      { part: 'cabBolt1', with: ['cabBolt2', 'cabBolt3', 'frontMountBolt'], side: 'both', do: 'After about 100 miles, look at all eight cab bolts and at the gaps once more.', tools: ['flashlight'], view: V([14, .5, -10], [5.4, 5.6, -5]), was: { cabBolt1: [5.85, 5.88, -5.42] } },
    ],
  },
};
