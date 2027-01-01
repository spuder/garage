// The turbochargers: their coolant lines, taking them off and putting them on, and the exhaust manifolds behind them. Each block is written once for both banks.
import { banks, V, pull, fit, up, down, back } from '../views.js';

const underTrans = V([8, -3.5, -15], [0, 4.6, -9]), pipeBelow = V([8.5, -3, -13], [0, 5, -7]), clampView = V([-9, 1, -14], [-2.6, 4.9, -10.7]), starterView = V([-9.5, 1.5, 3], [-2.2, 5.9, -2.2]), compressorView = V([-11, 3, 8], [-2.3, 6, .4]);
const beltView = V([-4, 7, 14], [-1.1, 6.2, 1.3]), lineTool = 'Close the tool around the line, push it into the fitting and turn it until it sits all the way in. Then pull the line.';
const once = ['Reuse', 'No, fit new ones'], newSeal = ['Reuse', 'No, fit a new one'];
const fordOrder = ['Order', 'Lower middle, upper second, upper front middle, upper rear, lower front, lower rear, upper front, rear end'];

const perBank = banks.map(b => {
  const { p, v, m, word } = b;
  const top = v([8, 15, -1], [3, 8.3, -3.2]), headTop = v([4.5, 14.5, -7], [2.1, 8.5, -3.6]), side = v([13, 9.5, -2.5], [3.5, 7.6, -2.7]), low = v([11, 4.2, 0], [3, 6.8, -2]), lower = v([7.5, 3.6, -5.6], [2.1, 6.5, -1.5]), face = v([11.5, 5.5, -2], [2.4, 8.1, -1.9]);
  const out = m([.1, -.05, .03], [2.6, -.6, .9]), slant = m([.14, -.08, 0], [2.2, -1.2, 0]), drop = [[0, -.12, 0], [0, -2.4, 0]];
  const turboParts = ['turbo', 'exhaustAdapter', 'exhaustAdapterGasket', 'exhaustAdapterStuds', 'turboReturnFitting', 'turboSupplyFitting', 'coolantSupplyLine'].map(p);
  const supplyTorque = b.left ? '35 ft-lb (48 N·m)' : '31 ft-lb (42 N·m)';
  return {
    // ---- the coolant return line with its two fittings
    ['coolantLineOff' + b.S]: {
      name: `Take the ${word} coolant line and its fittings out`, safety: ['cold', 'coolant', 'exhaustHot'],
      steps: [
        ...(b.left ? [{ part: 'fuelRails', seeThrough: ['intakeManifold', 'intakeBolts'], do: 'Unclip the left injector connectors and their harness from the fuel rail and lay the harness aside.', tools: ['trimTool'], stuck: ['Don’t open any fuel line. This engine injects fuel at a very high pressure.'], view: V([5.5, 15.5, 3], [.9, 9.5, -2]), was: { fuelRails: [0, 9.46, -1.95] } }] : []),
        { part: p('turboReturnFitting'), with: [p('coolantReturnLine')], do: 'Put rags under the fitting on top of the turbocharger. Release the line with the quick-disconnect tool.', tools: ['lineTool', 'picks', 'rags', 'flashlight'], stuck: [lineTool, 'If it won’t let go, pick the clip out of the fitting and pull the line.'], view: top, was: { turboReturnFittingLeft: [3.75, 7.9, -2.3], turboReturnFittingRight: [-3.75, 7.9, -2.3] } },
        { part: p('headReturnFitting'), with: [p('coolantReturnLine')], do: 'Screw the fitting out of the back of the cylinder head and take it out with the line.', tools: ['crowfoot', 'extension', 'swivel', 'mirror'], specs: [['Wrench', '19 mm', 'check']], stuck: ['The fitting is soft. Keep the crowfoot all the way on and square.', 'Reach it from on top of the engine, with a long extension and a joint.'], view: headTop, motion: pull([[0, .05, -.35], [0, 2.4, -1]]), removes: [p('headReturnFitting'), p('coolantReturnLine')], was: { headReturnFittingLeft: [2.04, 8.59, -3.64], headReturnFittingRight: [-2.04, 8.59, -3.64] } },
        { part: p('turboReturnFitting'), do: 'Unscrew the fitting from the turbocharger. Close the hole with a clean rag.', tools: ['socket19?', 'extension', 'ratchet'], stuck: ['A short 19 mm socket on a 3 in extension fits over it.'], view: top, motion: pull(up), removes: [p('turboReturnFitting')], was: { turboReturnFittingLeft: [3.75, 7.9, -2.3], turboReturnFittingRight: [-3.75, 7.9, -2.3] } },
      ],
    },
    ['coolantLineOn' + b.S]: {
      name: `Fit the new ${word} coolant line and fittings`, safety: ['coolant'], supplies: [b.left ? 'Coolant line Dorman 926-187' : 'Coolant line Dorman 926-186', 'Silicone dielectric grease'],
      steps: [
        { part: p('turboReturnFitting'), do: 'Wipe the hole clean. Screw the new fitting in by hand, then tighten it.', tools: ['lintCloth', 'socket19?', 'extension', 'torqueIn'], specs: [['Torque', '159 in-lb (18 N·m)']], stuck: ['It must turn easily by hand at first. If it binds, take it out and start again.'], view: top, motion: fit(up), fits: [p('turboReturnFitting')], was: { turboReturnFittingLeft: [3.75, 7.9, -2.3], turboReturnFittingRight: [-3.75, 7.9, -2.3] } },
        { part: p('headReturnFitting'), with: [p('coolantReturnLine')], do: 'Clean the hole in the head. Put the new line in its place and screw its fitting into the head by hand.', tools: ['lintCloth', 'mirror'], view: headTop, motion: fit([[0, .05, -.35], [0, 2.4, -1]]), fits: [p('headReturnFitting'), p('coolantReturnLine')], was: { headReturnFittingLeft: [2.04, 8.59, -3.64], headReturnFittingRight: [-2.04, 8.59, -3.64] } },
        { part: p('headReturnFitting'), do: 'Tighten the fitting in the head.', tools: ['crowfoot', 'extension', 'swivel', 'torqueIn'], specs: [['Torque', '159 in-lb (18 N·m)']], stuck: ['Set the crowfoot square to the wrench, at 90°. Then the wrench reads right.'], view: headTop, was: { headReturnFittingLeft: [2.04, 8.59, -3.64], headReturnFittingRight: [-2.04, 8.59, -3.64] } },
        { part: p('coolantReturnLine'), with: [p('turboReturnFitting')], do: 'Put a little grease on the O-ring. Push the line into the turbocharger fitting until it clicks, then pull on it.', tools: ['gloves'], stuck: ['It must not come out. If it does, look at the clip and push again.'], view: top, was: { coolantReturnLineLeft: [2.88, 8.39, -3.18], coolantReturnLineRight: [-2.88, 8.39, -3.18] } },
        ...(b.left ? [{ part: 'fuelRails', seeThrough: ['intakeManifold', 'intakeBolts'], do: 'Clip the left injector connectors and their harness back onto the fuel rail.', tools: [], view: V([5.5, 15.5, 3], [.9, 9.5, -2]), was: { fuelRails: [0, 9.46, -1.95] } }] : []),
      ],
    },
    // ---- the turbocharger
    ['turboOff' + b.S]: {
      name: `Take the ${word} turbocharger off`, safety: ['exhaustHot', 'openTurbo', 'coolant'],
      steps: [
        { part: p('turboReturnFitting'), with: [p('coolantReturnLine')], do: 'Release the coolant return line on top of the turbocharger and bend it up a little.', tools: ['lineTool', 'rags'], stuck: [lineTool, 'This is a good time to replace the line. Look at both of its fittings.'], view: top, was: { turboReturnFittingLeft: [3.75, 7.9, -2.3], turboReturnFittingRight: [-3.75, 7.9, -2.3] } },
        { part: p('wastegateHose'), do: 'Pull the wastegate hose off the turbocharger.', tools: ['needlePliers'], view: top, motion: pull(m([0, .3, 0], [-.4, 2, .4])), removes: [p('wastegateHose')], was: { wastegateHoseLeft: [2.29, 9.49, -1.21], wastegateHoseRight: [-2.29, 9.49, -1.21] } },
        { part: p('lineBracketBolt'), with: [p('oilTube'), p('coolantSupplyLine')], do: 'Remove the bolt that holds the oil and coolant lines to the block.', tools: ['sockets', 'extension', 'ratchet'], view: lower, motion: pull(slant), removes: [p('lineBracketBolt')], was: { lineBracketBoltLeft: [1.85, 6.8, -0.38], lineBracketBoltRight: [-1.85, 6.8, -0.38] } },
        { part: p('oilTubeBolts'), with: [p('oilTube')], do: 'Put the drain pan below. Remove the two oil tube bolts under the turbocharger.', tools: ['oilDrainPan', 'sockets', 'extension', 'swivel'], view: low, motion: pull(drop), removes: [p('oilTubeBolts')], was: { oilTubeBoltsLeft: [3.75, 7.11, -2.3], oilTubeBoltsRight: [-3.75, 7.11, -2.3] } },
        { part: p('turboBolts'), do: 'Soak the three mounting bolts in penetrating oil, then remove them. Hold the turbocharger at the last one.', tools: ['sockets', 'extension', 'swivel', 'breakerBar', 'helper'], specs: [once], stuck: ['If a bolt feels like rubber, stop, soak it again and work it back and forth.'], view: side, motion: pull(slant), removes: [p('turboBolts')], was: { turboBoltsLeft: [2.96, 8.14, -2.94], turboBoltsRight: [-2.96, 8.14, -2.94] } },
        { part: p('turbo'), with: turboParts, do: 'Move the turbocharger away from the manifold. Pull its coolant supply line out of the block and take both out.', tools: ['lineTool', 'workGloves', 'helper'], stuck: [lineTool], view: side, motion: pull(out), removes: turboParts, was: { turboLeft: [3.61, 7.84, -2.23], turboRight: [-3.61, 7.84, -2.23] } },
        { part: p('turboGasket'), do: 'Take the old turbocharger gasket off and close the manifold with a clean rag.', tools: ['rags'], specs: [newSeal], view: face, motion: pull(slant), removes: [p('turboGasket')], was: { turboGasketLeft: [2.96, 8.15, -2.95], turboGasketRight: [-2.96, 8.15, -2.95] } },
        { part: p('oilTubeLowerBolt'), with: [p('oilTube'), p('oilTubeSeal'), p('oilTubeGasket')], do: 'Remove the lower bolt. Pull the oil tube out of the block with its O-ring and gasket.', tools: ['sockets', 'extension', 'ratchet'], specs: [['O-ring and gasket', 'Fit new ones']], view: lower, motion: pull(slant), removes: ['oilTubeLowerBolt', 'oilTube', 'oilTubeSeal', 'oilTubeGasket'].map(p), was: { oilTubeLowerBoltLeft: [1.77, 5.91, -2.15], oilTubeLowerBoltRight: [-1.77, 6.03, -2.15] } },
        { part: p('oilFeedFitting'), do: 'Unscrew the oil feed fitting with its screen from the block.', tools: ['sockets', 'extension', 'ratchet'], stuck: ['Hold the old screen against the light. Dirt in it shows why a turbocharger failed.'], view: lower, motion: pull(slant), removes: [p('oilFeedFitting')], was: { oilFeedFittingLeft: [1.77, 6.8, -0.9], oilFeedFittingRight: [-1.77, 6.8, -0.9] } },
      ],
    },
    ['turboOn' + b.S]: {
      name: `Fit the new ${word} turbocharger`, safety: ['openTurbo'],
      supplies: ['Turbochargers, SCT kit 57100', `Oil feed fitting with screen, Dorman ${b.left ? '918-361' : '918-365'}`, `${word === 'left' ? 'Left' : 'Right'} turbocharger gasket, Ford ${b.left ? 'CL3Z-9450-B' : 'CL3Z-9450-A'}`, '6 turbocharger mounting bolts, Ford W715673-S900', '2 oil tube gaskets, Ford BL3Z-6N652-B', '2 oil return O-rings, Ford AA5Z-00815-C', '2 exhaust adapter gaskets and 4 stud bolts', 'High-temperature nickel anti-seize', 'Clean engine oil'],
      steps: [
        { part: p('oilFeedFitting'), do: 'Screw the new oil feed fitting with its screen into the block and tighten it.', tools: ['sockets', 'extension', 'torqueFt'], specs: [['Torque', supplyTorque], ['Dorman', b.left ? '918-361' : '918-365']], stuck: ['Never use the old screen again.'], view: lower, motion: fit(slant), fits: [p('oilFeedFitting')], was: { oilFeedFittingLeft: [1.77, 6.8, -0.9], oilFeedFittingRight: [-1.77, 6.8, -0.9] } },
        { part: p('oilTube'), with: [p('oilTubeSeal')], do: 'Blow the oil tube clean. Fit a new O-ring, oil it and the hole in the block, and push the tube in.', tools: ['airBlower', 'glasses', 'lintCloth'], view: lower, motion: fit(slant), fits: [p('oilTube'), p('oilTubeSeal')], was: { oilTubeLeft: [3, 6.42, -1.37], oilTubeRight: [-3, 6.48, -1.37] } },
        { part: p('oilTubeLowerBolt'), do: 'Fit the lower bolt. Tighten it, then turn it further by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'angleGauge'], specs: [['Torque', '71 in-lb (8 N·m)'], ['Then', '30°']], view: lower, motion: fit(slant), fits: [p('oilTubeLowerBolt')], was: { oilTubeLowerBoltLeft: [1.77, 5.91, -2.15], oilTubeLowerBoltRight: [-1.77, 6.03, -2.15] } },
        { part: p('exhaustAdapter'), with: [p('exhaustAdapterGasket'), p('exhaustAdapterStuds')], do: 'On the bench, fit the exhaust adapter to the turbocharger with a new gasket and two new studs.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '30 ft-lb (40 N·m)'], ['Threads', 'High-temperature nickel anti-seize']], view: v([10, 7, -9], [3.7, 7.4, -3.5]), motion: fit([[0, 0, -.3], [0, 0, -2.4]]), fits: ['exhaustAdapter', 'exhaustAdapterGasket', 'exhaustAdapterStuds'].map(p), was: { exhaustAdapterLeft: [3.75, 7.36, -3.66], exhaustAdapterRight: [-3.75, 7.36, -3.66] } },
        { part: p('turboSupplyFitting'), with: [p('turboReturnFitting')], do: 'Compare the old and the new turbocharger. Move over the coolant fittings that the kit doesn’t bring and tighten them.', tools: ['sockets', 'torqueIn'], specs: [['Torque', '159 in-lb (18 N·m)']], view: top, motion: fit(up), fits: [p('turboSupplyFitting'), p('turboReturnFitting')], was: { turboSupplyFittingLeft: [3.29, 7.5, -2.31], turboSupplyFittingRight: [-3.29, 7.5, -2.31] } },
        { part: p('turboGasket'), do: 'Put the new gasket on the manifold.', tools: ['scraper'], specs: [['Ford', b.left ? 'CL3Z-9450-B' : 'CL3Z-9450-A']], stuck: ['Take every rest of the old one off first.'], view: face, motion: fit(slant), fits: [p('turboGasket')], was: { turboGasketLeft: [2.96, 8.15, -2.95], turboGasketRight: [-2.96, 8.15, -2.95] } },
        { part: p('turbo'), do: 'Pour a little clean oil into the oil inlet and turn the wheel by hand a few times.', tools: ['gloves'], stuck: ['It must turn freely and not touch its housing.'], view: side, motion: fit(out), fits: [p('turbo')], was: { turboLeft: [3.61, 7.84, -2.23], turboRight: [-3.61, 7.84, -2.23] } },
        { part: p('coolantSupplyLine'), with: [p('turbo'), p('blockSupplyFitting')], do: 'Hold the turbocharger in place and push its coolant supply line into the block until it clicks.', tools: ['helper'], view: lower, motion: fit(slant), fits: [p('coolantSupplyLine')], was: { coolantSupplyLineLeft: [2.56, 7.35, -1.42], coolantSupplyLineRight: [-2.56, 7.35, -1.42] } },
        { part: p('turboBolts'), do: 'Start the three new mounting bolts by hand. Tighten them evenly.', tools: ['sockets', 'extension', 'swivel', 'torqueFt'], specs: [['Torque', '24 ft-lb (32 N·m)'], once], stuck: ['New bolts cut their own hold in the lugs, so they turn with some drag.'], view: side, motion: fit(slant), fits: [p('turboBolts')], was: { turboBoltsLeft: [2.96, 8.14, -2.94], turboBoltsRight: [-2.96, 8.14, -2.94] } },
        { part: p('oilTubeGasket'), with: [p('oilTube')], seeThrough: [p('oilTube')], do: 'Slide a new gasket between the oil tube and the turbocharger.', tools: [], specs: [['Ford', 'BL3Z-6N652-B']], view: low, motion: fit(drop), fits: [p('oilTubeGasket')], was: { oilTubeGasketLeft: [3.75, 7.06, -2.3], oilTubeGasketRight: [-3.75, 7.06, -2.3] } },
        { part: p('oilTubeBolts'), do: b.left ? 'Start both bolts. Snug the outer one, then tighten the inner one and last the outer one.' : 'Start both bolts by hand. Tighten the one at the drain side, then the one at the pressure side.', tools: ['torqueIn', 'sockets', 'extension', 'swivel', 'angleGauge'], specs: [...(b.left ? [['Snug the outer bolt', '44 in-lb (5 N·m)']] : []), ['Torque', '89 in-lb (10 N·m)'], ['Then', '30°']], view: low, motion: fit(drop), fits: [p('oilTubeBolts')], was: { oilTubeBoltsLeft: [3.75, 7.11, -2.3], oilTubeBoltsRight: [-3.75, 7.11, -2.3] } },
        { part: p('lineBracketBolt'), do: 'Fit the bolt of the line bracket. Tighten it, then turn it further by the angle.', tools: ['torqueIn', 'sockets', 'extension', 'angleGauge'], specs: [['Torque', '71 in-lb (8 N·m)'], ['Then', '30°']], view: lower, motion: fit(slant), fits: [p('lineBracketBolt')], was: { lineBracketBoltLeft: [1.85, 6.8, -0.38], lineBracketBoltRight: [-1.85, 6.8, -0.38] } },
        { part: p('wastegateHose'), do: 'Push the wastegate hose on.', tools: [], view: top, motion: fit(m([0, .3, 0], [-.4, 2, .4])), fits: [p('wastegateHose')], was: { wastegateHoseLeft: [2.29, 9.49, -1.21], wastegateHoseRight: [-2.29, 9.49, -1.21] } },
        { part: p('coolantReturnLine'), with: [p('turboReturnFitting')], do: 'Put a little silicone grease on the O-ring. Push the coolant return line in until it clicks, then pull on it.', tools: ['gloves'], view: top, was: { coolantReturnLineLeft: [2.88, 8.39, -3.18], coolantReturnLineRight: [-2.88, 8.39, -3.18] } },
      ],
    },
    // ---- the exhaust manifold
    ['manifoldOff' + b.S]: {
      name: `Take the ${word} exhaust manifold off`, safety: ['exhaustHot'], supplies: ['Penetrating oil'],
      steps: [
        { part: p('manifoldNuts'), do: 'Soak the eight nuts with penetrating oil and wait. Then remove them.', tools: ['sockets', 'extension', 'swivel', 'ratchet'], specs: [once], stuck: ['Work a tight nut back and forth. If the stud comes out with the nut, that is fine.'], view: face, motion: pull(slant), removes: [p('manifoldNuts')], was: { manifoldNutsLeft: [2.47, 8.08, -1.85], manifoldNutsRight: [-2.47, 8.08, -1.85] } },
        { part: p('manifold'), with: [p('manifoldGasket')], do: 'Take the manifold and its gasket off.', tools: ['workGloves'], view: face, motion: pull(slant), removes: [p('manifold'), p('manifoldGasket')], was: { manifoldLeft: [2.66, 8.18, -1.84], manifoldRight: [-2.66, 8.18, -1.84] } },
        { part: p('manifoldStuds'), do: 'Screw all whole studs out of the head.', tools: ['studTool', 'ratchet'], specs: [once], stuck: ['Mark each hole with a broken stud.'], view: face, motion: pull(slant), removes: [p('manifoldStuds')], was: { manifoldStudsLeft: [2.35, 8.15, -1.85], manifoldStudsRight: [-2.35, 8.15, -1.85] } },
      ],
    },
    ['brokenStuds' + b.S]: {
      name: `Get broken studs out of the ${word} cylinder head`, safety: ['drilling', 'weldCable'], supplies: ['Penetrating oil'],
      steps: [
        { part: p('head'), do: 'Close the three exhaust ports and the other openings with rags. Clean the broken ends and soak them.', tools: ['rags', 'wireBrush', 'flashlight', 'mirror'], stuck: ['Count the rags, and count them again when you take them out.'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
        { part: p('head'), do: 'If a stud sticks out, clamp locking pliers on it and work it back and forth until it turns out.', tools: ['lockPliers', 'glasses'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
        { part: p('head'), do: 'If it is broken off flush, weld a nut onto its end. Let it cool and turn it out.', tools: ['welder', 'extinguisher', 'glasses', 'workGloves'], stuck: ['The heat helps to break the rust. Several tries are normal.', 'Not a welder? This is the point to call one. A mobile stud repair costs less than a cylinder head.'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
        { part: p('head'), do: 'If that fails, drill the stud in its exact middle through a guide, first small, then larger. Turn the rest out.', tools: ['drillGuide', 'glasses'], stuck: ['The head is aluminum and much softer than the stud. A drill that wanders off ruins the thread, and the hole then needs a thread insert.'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
      ],
    },
    ['cleanHead' + b.S]: {
      name: `Prepare the ${word} cylinder head`, safety: ['drilling'],
      steps: [
        { part: p('head'), do: 'Turn the thread chaser through all eleven holes by hand, with a drop of oil. Blow the holes out.', tools: ['threadChaser', 'airBlower', 'glasses'], specs: [['Thread', 'M8 x 1.25']], stuck: ['Use a chaser, not a cutting tap. A tap takes good metal away.'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
        { part: p('head'), do: 'Clean the face of the head with a plastic scraper and brake cleaner. Take the rags out of the ports.', tools: ['scraper', 'rags'], stuck: ['Never use a wire brush, a metal scraper or an abrasive disc here. Scratches leak.'], view: face, was: { headLeft: [1.48, 8.76, -1.82], headRight: [-1.48, 8.76, -1.82] } },
      ],
    },
    ['bdManifoldOn' + b.S]: {
      name: `Fit the ${word} BD Diesel manifold`, supplies: ['Exhaust manifolds, BD Diesel 1043001, with studs, spacers, nuts and gaskets', 'Exhaust manifold gaskets, MAHLE MS19921, if you don’t use those of the kit'],
      steps: [
        { part: p('bdStuds'), do: 'Screw the eleven new studs into the head with the short thread first. Tighten them.', tools: ['studTool', 'torqueIn'], specs: [['Torque', '106 in-lb (12 N·m)'], ['Size', 'M8 x 1.25 x 40']], ...(b.left ? {} : { stuck: ['Start with the lower front stud. Use two nuts locked against each other there.'] }), view: face, motion: fit(slant), fits: [p('bdStuds')], was: { bdStudsLeft: [2.44, 8.1, -1.85], bdStudsRight: [-2.44, 8.1, -1.85] } },
        { part: p('bdManifold'), with: [p('manifoldGasket')], do: 'Slide the new gasket and the manifold onto the studs.', tools: [], stuck: ['Try the gasket on the studs first. All eleven holes and the three ports must line up.'], view: face, motion: fit(slant), fits: [p('bdManifold'), p('manifoldGasket')], was: { bdManifoldLeft: [2.66, 8.16, -1.84], bdManifoldRight: [-2.66, 8.16, -1.84] } },
        { part: p('bdNuts'), do: 'Put a spacer and a nut on each stud by hand. Tighten from the middle outward, and the nut next to the turbocharger flange last.', tools: ['sockets', 'extension', 'torqueIn'], specs: [['Torque', '168 in-lb (19 N·m)']], view: face, motion: fit(slant), fits: [p('bdNuts')], was: { bdNutsLeft: [2.58, 8.03, -1.85], bdNutsRight: [-2.58, 8.03, -1.85] } },
        { part: p('bdNuts'), do: 'Tighten all nuts in the same order to the final torque. Go around again until none of them moves.', tools: ['sockets', 'extension', 'torqueIn'], specs: [['Torque', '216 in-lb (24 N·m)']], stuck: ['At least one full thread must show past each nut.'], view: face, was: { bdNutsLeft: [2.58, 8.03, -1.85], bdNutsRight: [-2.58, 8.03, -1.85] } },
      ],
    },
    ['fordManifoldOn' + b.S]: {
      name: `Fit the ${word} Ford manifold`, supplies: ['Exhaust manifolds like the old ones', '16 new studs and 16 new nuts', 'Exhaust manifold gaskets, MAHLE MS19921'],
      steps: [
        { part: p('manifoldStuds'), do: 'Screw eight new studs into the head and tighten them.', tools: ['studTool', 'torqueIn'], specs: [['Torque', '106 in-lb (12 N·m)'], once], view: face, motion: fit(slant), fits: [p('manifoldStuds')], was: { manifoldStudsLeft: [2.35, 8.15, -1.85], manifoldStudsRight: [-2.35, 8.15, -1.85] } },
        { part: p('manifold'), with: [p('manifoldGasket')], do: 'Slide the new gasket and the manifold onto the studs.', tools: [], view: face, motion: fit(slant), fits: [p('manifold'), p('manifoldGasket')], was: { manifoldLeft: [2.66, 8.18, -1.84], manifoldRight: [-2.66, 8.18, -1.84] } },
        { part: p('manifoldNuts'), do: 'Fit eight new nuts by hand. Tighten them in order.', tools: ['sockets', 'extension', 'torqueIn'], specs: [['Torque', '168 in-lb (19 N·m)'], fordOrder], view: face, motion: fit(slant), fits: [p('manifoldNuts')], was: { manifoldNutsLeft: [2.47, 8.08, -1.85], manifoldNutsRight: [-2.47, 8.08, -1.85] } },
        { part: p('manifoldNuts'), do: 'Tighten them in the same order to the final torque, then go around a second time.', tools: ['sockets', 'extension', 'torqueFt'], specs: [['Torque', '18 ft-lb (25 N·m)'], fordOrder], stuck: ['Don’t skip the second round. Without it the manifold will leak.'], view: face, was: { manifoldNutsLeft: [2.47, 8.08, -1.85], manifoldNutsRight: [-2.47, 8.08, -1.85] } },
      ],
    },
  };
});

export default {
  ...perBank[0], ...perBank[1],
  yPipeOff: {
    name: 'Take the Y-pipe off', safety: ['exhaustHot', 'heavyPipe', 'transHeld', 'stands'], supplies: ['Penetrating oil'],
    steps: [
      { part: 'yPipe', do: 'Unplug the four oxygen sensors and free their wires. Mark which plug goes where.', tools: ['paintMarker', 'flatSmall'], view: pipeBelow, was: { yPipe: [0, 5.69, -7.05] } },
      { part: 'exhaustClamp', with: ['yPipe'], do: 'Loosen the clamp where the two pipes join.', tools: ['sockets', 'breakerBar'], view: clampView, motion: { kind: 'turn', deg: 120 }, was: { exhaustClamp: [-2.6, 4.91, -10.75] } },
      { part: 'transmission', with: ['transCrossmember'], do: 'Put the transmission jack under the transmission and take its weight.', tools: ['transJack'], stuck: ['Put the jack next to the crossmember, with a wide pad or a block of wood on it.'], view: underTrans, was: { transmission: [-0.5, 6.38, -6.38] } },
      { part: 'transMount', do: 'Remove the two nuts between the transmission mount and the crossmember.', tools: ['sockets', 'breakerBar'], view: underTrans, motion: { kind: 'turn', deg: 120 }, was: { transMount: [0, 4.24, -9.1] } },
      { part: 'transCrossmemberBolts', with: ['transCrossmember'], do: 'Remove the four crossmember bolts and nuts and take the crossmember down.', tools: ['sockets', 'breakerBar'], view: underTrans, motion: pull(down), removes: ['transCrossmemberBolts', 'transCrossmember'], was: { transCrossmemberBolts: [0, 4.39, -9.1] } },
      ...banks.map(b => ({ part: b.p('yPipeNuts'), do: `Remove the two nuts at the ${b.word} turbocharger.`, tools: ['sockets', 'extension', 'swivel', 'breakerBar'], specs: [once], stuck: ['Soak them with penetrating oil first.'], view: b.v([8, 3.5, -12], [3.7, 7.1, -3.9]), motion: pull(back), removes: [b.p('yPipeNuts')], was: { yPipeNutsLeft: [3.75, 7.25, -3.87], yPipeNutsRight: [-3.75, 7.25, -3.87] } })),
      { part: 'yPipe', with: ['exhaustClamp'], do: 'Undo the two bolts at the muffler pipe and lower the Y-pipe with a helper.', tools: ['sockets', 'helper', 'workGloves'], stuck: ['Hold the muffler pipe up with a stand. It must not hang from its flexible joint.'], view: pipeBelow, motion: pull([[0, -.08, -.12], [0, -3.5, -1]]), removes: ['yPipe', 'exhaustClamp'], was: { yPipe: [0, 5.69, -7.05] } },
      { part: 'transCrossmember', with: ['transCrossmemberBolts'], do: 'Put the crossmember back while you work at the engine. Tighten its bolts.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '66 ft-lb (90 N·m)', 'check']], view: underTrans, motion: fit(down), fits: ['transCrossmember', 'transCrossmemberBolts'], was: { transCrossmember: [0, 4.23, -9.1] } },
    ],
  },
  yPipeOn: {
    name: 'Fit the Y-pipe', safety: ['heavyPipe', 'transHeld', 'stands'], supplies: ['4 new catalytic converter nuts'],
    steps: [
      { part: 'transCrossmemberBolts', with: ['transCrossmember'], do: 'Take the weight of the transmission with the jack and take the crossmember down again.', tools: ['transJack', 'sockets', 'breakerBar'], view: underTrans, motion: pull(down), removes: ['transCrossmemberBolts', 'transCrossmember'], was: { transCrossmemberBolts: [0, 4.39, -9.1] } },
      { part: 'yPipe', with: ['exhaustClamp'], do: 'Lift the Y-pipe into place with a helper and push it onto the studs of both turbochargers.', tools: ['helper', 'workGloves'], view: pipeBelow, motion: fit([[0, -.08, -.12], [0, -3.5, -1]]), fits: ['yPipe', 'exhaustClamp'], was: { yPipe: [0, 5.69, -7.05] } },
      ...banks.map(b => ({ part: b.p('yPipeNuts'), do: `Start two new nuts at the ${b.word} turbocharger by hand, then tighten both a little at a time.`, tools: ['sockets', 'extension', 'swivel', 'torqueFt'], specs: [['Torque', '30 ft-lb (40 N·m)'], once], view: b.v([8, 3.5, -12], [3.7, 7.1, -3.9]), motion: fit(back), fits: [b.p('yPipeNuts')], was: { yPipeNutsLeft: [3.75, 7.25, -3.87], yPipeNutsRight: [-3.75, 7.25, -3.87] } })),
      { part: 'yPipe', do: 'Fit the two bolts at the muffler pipe and tighten them.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '46 ft-lb (63 N·m)']], view: clampView, was: { yPipe: [0, 5.69, -7.05] } },
      { part: 'exhaustClamp', do: 'Line the two pipes up and tighten the clamp.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '41 ft-lb (55 N·m)']], view: clampView, motion: { kind: 'turn', deg: -120 }, was: { exhaustClamp: [-2.6, 4.91, -10.75] } },
      { part: 'transCrossmemberBolts', with: ['transCrossmember'], do: 'Fit the crossmember and tighten its four bolts and nuts.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '66 ft-lb (90 N·m)', 'check']], stuck: ['The frame chapter of the manual says 76 ft-lb (103 N·m), the exhaust and turbocharger chapters 66 ft-lb (90 N·m).'], view: underTrans, motion: fit(down), fits: ['transCrossmember', 'transCrossmemberBolts'], was: { transCrossmemberBolts: [0, 4.39, -9.1] } },
      { part: 'transMount', do: 'Lower the transmission onto the crossmember, take the jack away and tighten the two nuts of the mount.', tools: ['sockets', 'torqueFt', 'transJack'], specs: [['Torque', '75 ft-lb (103 N·m)']], view: underTrans, motion: { kind: 'turn', deg: -120 }, was: { transMount: [0, 4.24, -9.1] } },
      { part: 'yPipe', do: 'Plug the four oxygen sensors in and clip their wires away from the exhaust.', tools: [], view: pipeBelow, was: { yPipe: [0, 5.69, -7.05] } },
    ],
  },
  compressorAside: {
    name: 'Move the A/C compressor aside', safety: ['refrigerant'],
    steps: [
      { part: 'acBelt', do: 'Take the A/C belt off with the stretch belt tool while you turn the engine clockwise at the crankshaft pulley.', tools: ['stretchTool', 'sockets', 'breakerBar'], stuck: ['It has no tensioner. Without the tool, cut the belt and fit a new one.'], view: beltView, motion: pull([[0, 0, .3], [0, 0, 2.4]]), removes: ['acBelt'], was: { acBelt: [-1.14, 6.28, 1.3] } },
      { part: 'acCompressorBolts', with: ['acCompressor'], do: 'Unplug the compressor and remove its three bolts.', tools: ['sockets', 'extension', 'ratchet'], view: compressorView, motion: pull([[-.3, 0, 0], [-2.2, 0, 0]]), removes: ['acCompressorBolts'], was: { acCompressorBolts: [-2.16, 6.05, 0.06] } },
      { part: 'acCompressor', with: ['acLines'], do: 'Hang the compressor from the frame with strong wire, with its hoses on.', tools: ['strongWire'], stuck: ['Never let it hang from the hoses.'], view: compressorView, was: { acCompressor: [-2.31, 6.05, 0.38] } },
    ],
  },
  compressorBack: {
    name: 'Fit the A/C compressor and its belt', safety: ['refrigerant'],
    steps: [
      { part: 'acCompressorBolts', with: ['acCompressor'], do: 'Put the compressor in place, start its three bolts by hand, then tighten them. Plug it in.', tools: ['sockets', 'torqueFt'], specs: [['Torque', '18 ft-lb (25 N·m)']], view: compressorView, motion: fit([[-.3, 0, 0], [-2.2, 0, 0]]), fits: ['acCompressorBolts'], was: { acCompressorBolts: [-2.16, 6.05, 0.06] } },
      { part: 'acBelt', do: 'Work the belt on with the stretch belt tool while you turn the engine clockwise. All ribs must sit in the grooves.', tools: ['stretchTool', 'sockets', 'breakerBar'], view: beltView, motion: fit([[0, 0, .3], [0, 0, 2.4]]), fits: ['acBelt'], was: { acBelt: [-1.14, 6.28, 1.3] } },
    ],
  },
  starterOff: {
    name: 'Take the starter off', safety: ['starterLive'],
    steps: [
      { part: 'starterWires', with: ['starter'], do: 'Remove the nuts of the two starter wires and the ground wire, and free the wires.', tools: ['sockets', 'extension', 'ratchet'], view: starterView, was: { starterWires: [-3.72, 8.12, -0.75] } },
      { part: 'starterBolts', with: ['starter'], do: 'Remove the two starter bolts, the lower one first, and take the starter down.', tools: ['sockets', 'extension', 'ratchet'], view: starterView, motion: pull([[0, -.03, .12], [-.4, -2, 1.6]]), removes: ['starterBolts', 'starter'], was: { starterBolts: [-2.17, 5.83, -3.25] } },
    ],
  },
  starterOn: {
    name: 'Fit the starter', safety: ['starterLive'],
    steps: [
      { part: 'starterBolts', with: ['starter'], do: 'Hold the starter in place and start both bolts by hand. Tighten the upper one first, then the lower one.', tools: ['sockets', 'extension', 'torqueFt'], specs: [['Torque', '35 ft-lb (48 N·m)']], view: starterView, motion: fit([[0, -.03, .12], [-.4, -2, 1.6]]), fits: ['starter', 'starterBolts'], was: { starterBolts: [-2.17, 5.83, -3.25] } },
      { part: 'starterWires', with: ['starter'], do: 'Fit the wires and tighten their nuts.', tools: ['sockets', 'torqueIn'], specs: [['Torque, battery cable', '106 in-lb (12 N·m)'], ['Torque', '44 in-lb (5 N·m) for the small wire']], view: starterView, was: { starterWires: [-3.72, 8.12, -0.75] } },
    ],
  },
  oilFirst: {
    name: 'Check the oil before the first start', safety: ['openTurbo'],
    steps: [{ part: 'dipstick', do: 'Check the oil level before the engine runs for the first time.', tools: ['rags'], stuck: ['When you start it, let it idle for five minutes and don’t press the gas pedal. The new turbochargers need oil first.', 'Smoke from oil on the outside burns off. Turn the engine off if the oil light stays on or something knocks.'], view: V([8, 14.5, 7], [3, 9.2, .2]), was: { dipstick: [2.58, 7.89, -0.05] } }],
  },
};
