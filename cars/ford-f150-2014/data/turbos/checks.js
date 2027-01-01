// The turbocharger jobs that come in versions. Rules: docs/checks.md
export default {
  turboCoolantLines: {
    ask: 'Which side leaks?',
    ends: {
      right: { name: 'Passenger’s side', part: 'coolantReturnLineRight', parts: ['coolantReturnLineRight', 'headReturnFittingRight', 'turboReturnFittingRight'], procedures: ['parkTruck', 'engineCoverOff', 'drainCoolant', 'raiseFront', 'wheelWellOpenRight', 'vacuumPumpOff', 'coolantLineOffRight', 'coolantLineOnRight', 'vacuumPumpOn', 'wheelWellCloseRight', 'lowerFront', 'engineCoverOn', 'fillCoolant', 'testBrakes', 'leakCheck'] },
      left: { name: 'Driver’s side', part: 'coolantReturnLineLeft', parts: ['coolantReturnLineLeft', 'headReturnFittingLeft', 'turboReturnFittingLeft'], procedures: ['parkTruck', 'engineCoverOff', 'drainCoolant', 'crossoverOff', 'coolantLineOffLeft', 'coolantLineOnLeft', 'crossoverOn', 'engineCoverOn', 'fillCoolant', 'leakCheck'] },
    },
  },
};
