// The tools that the steps use. Common ones come from the list all cars share (cars/shared/tools.js): put their ids in `use`. Others go below.
import known from '../../shared/tools.js';

const use = ['ratchet', 'extension', 'breakerBar', 'sparkSocket', 'torqueFt', 'torqueIn', 'clampPliers', 'pliers', 'needlePliers', 'flatSmall', 'trimTool', 'scraper', 'filterWrench', 'chocks2', 'funnel', 'wireBrush', 'phone', 'flashlight', 'strongWire', 'tape', 'rags', 'lintCloth', 'gloves', 'workGloves', 'glasses', 'helper', 'paintMarker', 'extinguisher'];
export default {
  ...Object.fromEntries(use.map(id => [id, known[id]])),
  sockets: { name: 'Metric socket set' },
  swivel: { name: 'Universal joint for the ratchet' },
  lugSocket: { name: '21 mm lug nut socket' },
  crowfoot: { name: 'Flare-nut crowfoot set, 3/8 in drive' },
  socket19: { name: '19 mm short socket' },
  lineTool: { name: 'Quick-disconnect tool for 3/8 in line' },
  picks: { name: 'Hook and pick set' },
  mirror: { name: 'Inspection mirror' },
  angleGauge: { name: 'Torque angle gauge' },
  beltTool: { name: 'Serpentine belt tool with a long handle' },
  stretchTool: { name: 'Stretch belt tool, Ford 303-1419 or equal' },
  airBlower: { name: 'Compressed air' },
  truckJack: { name: 'Floor jack, 3 tons or more' },
  truckStands: { name: '2 jack stands, 3 tons or more' },
  transJack: { name: 'Transmission jack' },
  oilDrainPan: { name: 'Drain pan, 8 qt or more' },
  coolantPan: { name: 'Clean drain pan, 5 gal or more' },
  coolantTester: { name: 'Coolant tester (refractometer)' },
  lockPliers: { name: 'Locking pliers' },
  studTool: { name: 'Stud tool, or two nuts locked against each other' },
  welder: { name: 'MIG welder and M8 nuts' },
  drillGuide: { name: 'Right-angle drill, left-hand drill bits and a drill guide for the manifold holes' },
  threadChaser: { name: 'Thread chaser, M8 x 1.25' },
  tester: { name: 'Cooling system pressure tester with the adapter for the degas bottle' },
  dyeKit: { name: 'UV lamp and yellow glasses' },
  blockTester: { name: 'Combustion leak tester with blue test fluid' },
};
