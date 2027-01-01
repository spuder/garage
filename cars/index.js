// The cars in the garage. The first one shows until the user picks another. `at`: the folder with its data/ and model/. `by`: who built it, GitHub names only. `early: true`: the Cars screen says "Early model", for a car below level 2 of docs/car-models.md.
// To add one: node scripts/new-car.mjs, which also writes its line here. Guide: car-src/README.md
export default [
  { id: 'mx5-mazdaspeed-2005', name: '2005 Mazda MX-5 Mazdaspeed', at: 'cars/mx5-mazdaspeed-2005/', by: ['iprotsiuk'], saved: '' }, // was here before there were others, so what people saved for it has no prefix: leave saved: '' as it is
  { id: 'chevrolet-silverado-1500-2013', name: '2013 Chevrolet Silverado 1500 LT Crew Cab', at: 'cars/chevrolet-silverado-1500-2013/', by: ['TwistedTransistors'], early: true },
  { id: 'volvo-xc70-2004', name: '2004 Volvo XC70', at: 'cars/volvo-xc70-2004/', by: ['wkumik'], early: true },
  { id: 'gmc-sonoma-1995-ext', name: '1995 GMC Sonoma Extended Cab', at: 'cars/gmc-sonoma-1995-ext/', by: ['RivasMario'] },
  { id: 'ram-1500-2023', name: '2023 Ram 1500 Big Horn Crew Cab 4x4', at: 'cars/ram-1500-2023/', by: ['vibe-coder-jesse'] },
  { id: 'jeep-wrangler-unlimited-2014', name: '2014 Jeep Wrangler Unlimited', at: 'cars/jeep-wrangler-unlimited-2014/', by: ['TheBoatsy'], early: true },
  { id: 'mazda-mx5-nc-2006', name: '2006 Mazda MX-5 NC 1.8', at: 'cars/mazda-mx5-nc-2006/', by: ['andreffborges'] },
  { id: 'ford-f150-2014', name: '2014 Ford F-150 FX4 SuperCrew 4x4, 3.5L EcoBoost', at: 'cars/ford-f150-2014/', by: ['spuder'] },
];
