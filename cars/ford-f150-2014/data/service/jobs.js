// Regular service and the brake vacuum pump. Their steps are in procedures.js next to this file and in ../access/.
export default {
  vacuumPump: {
    name: 'Brake vacuum pump', area: 'bay', files: ['vacuum', 'engine'], part: 'vacuumPump', parts: ['vacuumPump', 'vacuumPumpGasket'], view: { from: [-6.5, 15, -7.5], at: [-1.5, 9.6, -3.8] },
    procedures: ['parkTruck', 'checkBooster', 'engineCoverOff', 'raiseFront', 'wheelWellOpenRight', 'vacuumPumpOff', 'vacuumPumpOn', 'wheelWellCloseRight', 'lowerFront', 'engineCoverOn', 'testBrakes'],
    related: [['turboCoolantLines', 'The coolant fitting of the right turbocharger sits next to this pump. Look at it while the pump is off.']], was: { vacuumPump: [-1.46, 9.72, -3.82] },
  },
  sparkPlugs: {
    name: 'Spark plugs and coil boots', area: 'bay', files: ['engine'], part: 'sparkPlugsLeft', parts: ['sparkPlugsLeft', 'sparkPlugsRight', 'coilBootsLeft', 'coilBootsRight'], view: { from: [8.5, 15, 3.5], at: [2, 9.7, -1.6] },
    procedures: ['parkTruck', 'disconnectBattery', 'engineCoverOff', 'plugsRight', 'plugsLeft', 'engineCoverOn', 'connectBattery', 'tryEngine'], was: { sparkPlugsLeft: [1.55, 8.96, -1.6] },
  },
  oilChange: {
    name: 'Engine oil and filter', area: 'bay', files: ['engine'], part: 'oilFilter', parts: ['oilFilter'], view: { from: [6, 0.8, 4.5], at: [2.9, 5.7, -0.4] },
    procedures: ['warmOil', 'raiseFront', 'shieldsOff', 'drainEngineOil', 'swapOilFilter', 'shieldsOn', 'lowerFront', 'fillEngineOil', 'checkOil'], was: { oilFilter: [2.83, 5.65, -0.42] },
  },
};
