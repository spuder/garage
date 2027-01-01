// The turbocharger jobs. Their steps are in procedures.js next to this file, and in ../access/, ../service/ and ../cooling/. The versions are in checks.js.
export default {
  turboCoolantLines: {
    name: 'Turbo coolant line and fittings', area: 'bay', files: ['turbos', 'vacuum'], part: 'coolantReturnLineRight', view: { from: [-4.5, 14.5, -7], at: [-2.1, 8.5, -3.6] }, parts: [], procedures: [],
    related: [['coolantLeak', 'If you don’t know yet where the coolant comes from.']], was: { coolantReturnLineRight: [-2.88, 8.39, -3.18] },
  },
};
