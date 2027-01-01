// Cooling jobs. Their steps are in procedures.js next to this file and in ../access/. The leak job is in checks.js.
export default {
  coolantLeak: {
    name: 'Find a coolant leak', area: 'bay', files: ['turbos'], part: 'turboReturnFittingRight', view: { from: [-8, 15, -1], at: [-3, 8.3, -3.2] }, parts: [], procedures: [],
    related: [['turboCoolantLines', 'The most common leak on this engine.'], ['waterPump', 'It drips from a small hole at its front left.']], was: { degasBottle: [5.98, 10.49, -0.9] },
  },
  waterPump: {
    name: 'Water pump and thermostat', area: 'bay', files: ['front'], part: 'waterPump', parts: ['waterPump', 'waterPumpGasket', 'newPumpPulley', 'thermostat', 'thermostatSeal', 'thermostatHousingGasket'],
    view: { from: [2.5, 10.5, 11], at: [0, 8.2, 1.2] },
    procedures: ['parkTruck', 'disconnectBattery', 'engineCoverOff', 'drainCoolant', 'outletPipeOff', 'airPipesOffLeft', 'beltOff', 'thermostatHousingOff', 'waterPumpOff', 'waterPumpOn', 'swapThermostat', 'thermostatHousingOn', 'beltOn', 'airPipesOnLeft', 'outletPipeOn', 'engineCoverOn', 'connectBattery', 'fillCoolant', 'leakCheck'],
    related: [['coolantLeak', 'If you don’t know yet where the coolant comes from.']], was: { waterPump: [-0.01, 8.37, 1.23] },
  },
};
