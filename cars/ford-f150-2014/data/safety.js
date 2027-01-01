// Safety notes that procedures name in `safety`. Those that are true for any car come from cars/shared/safety.js.
import known from '../../shared/safety.js';

export default {
  ...known,
  capHot: 'Never open the degas bottle while the engine is warm. Coolant at up to 16 psi sprays out and burns.',
  fansStart: 'The radiator fans can start by themselves. Disconnect the battery before you work next to them.',
  stands: 'Never reach under a truck that only a jack holds. Put it on stands on hard, level ground.',
  wheelsBlocked: 'Block the wheels that stay on the ground and set the parking brake before you lift.',
  runningBoards: 'Turn power running boards off before you lift the truck. They can move and crush a hand.',
  batteryGas: 'A battery holds acid and gives off gas that can explode. Wear glasses and gloves, take off rings, and keep sparks away.',
  starterLive: 'The starter cable is live as long as the battery is connected. Disconnect the battery first.',
  exhaustHot: 'The exhaust and the turbochargers stay hot for hours. Let them cool.',
  heavyPipe: 'The Y-pipe with its converters is heavy. Hold it with a jack and a helper before the last nut comes off.',
  transHeld: 'The crossmember carries the transmission. Put a transmission jack under it before you loosen the crossmember.',
  openTurbo: 'Cover every open port at once. A grain of sand that gets into a turbocharger ruins its wheel.',
  brakeBooster: 'Without vacuum the brake pedal goes hard and the truck hardly stops. Test the brakes before you drive.',
  hotOil: 'Oil and the drain plug can be hot enough to burn. Wear gloves and glasses.',
  drilling: 'Drilling and grinding throw metal. Wear glasses. Plug the exhaust ports so that nothing falls in.',
  weldCable: 'Disconnect the battery before you weld on the truck, and keep a fire extinguisher next to you.',
  openPlugHole: 'Let nothing fall into an open spark plug hole. It can destroy the engine.',
  testPressure: 'The system is under pressure during the test. Let the pressure off at the tester before you take it off or open a hose.',
};
