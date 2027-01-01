// The tools that the steps use. Common ones come from the list all cars share (cars/shared/tools.js): put their ids in `use`. Others go below.
import known from '../../shared/tools.js';

const use = ['ratchet', 'extension', 'breakerBar', 'sparkSocket', 'torqueFt', 'torqueIn', 'flatSmall', 'trimTool', 'scraper', 'filterWrench', 'chocks2', 'funnel', 'wireBrush', 'flashlight', 'rags', 'lintCloth', 'gloves', 'glasses', 'helper'];
export default {
  ...Object.fromEntries(use.map(id => [id, known[id]])),
  sockets: { name: 'Metric socket set' },
  swivel: { name: 'Universal joint for the ratchet' },
  lugSocket: { name: '21 mm lug nut socket' },
  mirror: { name: 'Inspection mirror' },
  angleGauge: { name: 'Torque angle gauge' },
  airBlower: { name: 'Compressed air' },
  truckJack: { name: 'Floor jack, 3 tons or more' },
  truckStands: { name: '2 jack stands, 3 tons or more' },
  oilDrainPan: { name: 'Drain pan, 8 qt or more' },
};
