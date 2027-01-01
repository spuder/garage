// The coolant lines of the turbochargers. Each block is written once for both banks.
import { banks, V, pull, fit, up } from '../views.js';

const lineTool = 'Close the tool around the line, push it into the fitting and turn it until it sits all the way in. Then pull the line.';

const perBank = banks.map(b => {
  const { p, v, word } = b;
  const top = v([8, 15, -1], [3, 8.3, -3.2]), headTop = v([4.5, 14.5, -7], [2.1, 8.5, -3.6]);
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
  };
});

export default {
  ...perBank[0], ...perBank[1],
};
