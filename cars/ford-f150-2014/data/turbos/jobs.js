// The turbocharger jobs. Their steps are in procedures.js next to this file, and in ../access/ and ../service/. The jobs with versions are in checks.js.
export const turbosOff = ['parkTruck', 'disconnectBattery', 'engineCoverOff', 'drainCoolant', 'raiseFront', 'shieldsOff', 'wheelWellOpenLeft', 'wheelWellOpenRight', 'outletPipeOff', 'airPipesOffLeft', 'airPipesOffRight', 'yPipeOff', 'compressorAside', 'starterOff', 'turboOffLeft', 'turboOffRight'];
export const turbosOn = ['turboOnLeft', 'turboOnRight', 'starterOn', 'compressorBack', 'yPipeOn', 'drainEngineOil', 'swapOilFilter', 'airPipesOnLeft', 'airPipesOnRight', 'outletPipeOn', 'wheelWellCloseLeft', 'wheelWellCloseRight', 'shieldsOn', 'lowerFront', 'fillEngineOil', 'engineCoverOn', 'connectBattery', 'oilFirst', 'fillCoolant', 'leakCheck'];
const files = ['turbos', 'manifolds', 'exhaust'];
export default {
  turboCoolantLines: {
    name: 'Turbo coolant line and fittings', area: 'bay', files: ['turbos', 'vacuum'], part: 'coolantReturnLineRight', view: { from: [-4.5, 14.5, -7], at: [-2.1, 8.5, -3.6] }, parts: [], procedures: [],
    related: [['coolantLeak', 'If you don’t know yet where the coolant comes from.'], ['turbos', 'The line comes off there too.']], was: { coolantReturnLineRight: [-2.88, 8.39, -3.18] },
  },
  turbos: {
    name: 'Both turbochargers', area: 'bay', files, part: 'turboLeft', parts: ['turboLeft', 'turboRight', 'turboGasketLeft', 'turboGasketRight', 'turboBoltsLeft', 'turboBoltsRight', 'oilFeedFittingLeft', 'oilFeedFittingRight', 'oilTubeGasketLeft', 'oilTubeGasketRight', 'oilTubeSealLeft', 'oilTubeSealRight'],
    view: { from: [13, 9.5, -2.5], at: [3.5, 7.6, -2.7] }, procedures: [...turbosOff, ...turbosOn],
    related: [['manifolds', 'They sit right behind the turbochargers. Look for broken studs while you are here.'], ['turboCoolantLines', 'For a leak at the coolant line only.'], ['oilChange', 'Fresh oil protects the new turbochargers.']], was: { turboLeft: [3.61, 7.84, -2.23] },
  },
  manifolds: {
    name: 'Exhaust manifolds and broken studs', area: 'bay', files, part: 'manifoldRight', view: { from: [-11.5, 5.5, -2], at: [-2.4, 8.1, -1.9] }, parts: [], procedures: [],
    related: [['turbos', 'They have to come off for this job anyway.']], was: { manifoldRight: [-2.66, 8.18, -1.84] },
  },
};
