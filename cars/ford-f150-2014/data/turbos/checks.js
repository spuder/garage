// The turbocharger jobs that come in versions. Rules: docs/checks.md
import { turbosOff, turbosOn } from './jobs.js';

const end = [['manifoldOff', 'Left'], ['manifoldOff', 'Right'], ['brokenStuds', 'Left'], ['brokenStuds', 'Right'], ['cleanHead', 'Left'], ['cleanHead', 'Right']].map(x => x.join(''));
export default {
  turboCoolantLines: {
    ask: 'Which side leaks?',
    ends: {
      right: { name: 'Passenger’s side', part: 'coolantReturnLineRight', parts: ['coolantReturnLineRight', 'headReturnFittingRight', 'turboReturnFittingRight'], procedures: ['parkTruck', 'engineCoverOff', 'drainCoolant', 'raiseFront', 'wheelWellOpenRight', 'vacuumPumpOff', 'coolantLineOffRight', 'coolantLineOnRight', 'vacuumPumpOn', 'wheelWellCloseRight', 'lowerFront', 'engineCoverOn', 'fillCoolant', 'testBrakes', 'leakCheck'] },
      left: { name: 'Driver’s side', part: 'coolantReturnLineLeft', parts: ['coolantReturnLineLeft', 'headReturnFittingLeft', 'turboReturnFittingLeft'], procedures: ['parkTruck', 'engineCoverOff', 'drainCoolant', 'crossoverOff', 'coolantLineOffLeft', 'coolantLineOnLeft', 'crossoverOn', 'engineCoverOn', 'fillCoolant', 'leakCheck'] },
    },
  },
  manifolds: {
    ask: 'Which manifolds are you fitting?',
    ends: {
      bd: { name: 'BD Diesel, 11 studs each', installs: 'manifolds/bd', part: 'bdManifoldRight', parts: ['bdManifoldLeft', 'bdManifoldRight', 'bdStudsLeft', 'bdStudsRight', 'bdNutsLeft', 'bdNutsRight', 'manifoldGasketLeft', 'manifoldGasketRight', 'turboBoltsLeft', 'turboBoltsRight'], procedures: [...turbosOff, ...end, 'bdManifoldOnLeft', 'bdManifoldOnRight', ...turbosOn] },
      ford: { name: 'Ford, 8 studs each', part: 'manifoldRight', parts: ['manifoldLeft', 'manifoldRight', 'manifoldStudsLeft', 'manifoldStudsRight', 'manifoldNutsLeft', 'manifoldNutsRight', 'manifoldGasketLeft', 'manifoldGasketRight', 'turboBoltsLeft', 'turboBoltsRight'], procedures: [...turbosOff, ...end, 'fordManifoldOnLeft', 'fordManifoldOnRight', ...turbosOn] },
    },
  },
};
