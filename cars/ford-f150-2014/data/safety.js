// Safety notes that procedures name in `safety`. Those that are true for any car come from cars/shared/safety.js.
import known from '../../shared/safety.js';

export default {
  ...known,
  stands: 'Never reach under a truck that only a jack holds. Put it on stands on hard, level ground.',
  wheelsBlocked: 'Block the wheels that stay on the ground and set the parking brake before you lift.',
  runningBoards: 'Turn power running boards off before you lift the truck. They can move and crush a hand.',
  batteryGas: 'A battery holds acid and gives off gas that can explode. Wear glasses and gloves, take off rings, and keep sparks away.',
  brakeBooster: 'Without vacuum the brake pedal goes hard and the truck hardly stops. Test the brakes before you drive.',
  hotOil: 'Oil and the drain plug can be hot enough to burn. Wear gloves and glasses.',
  openPlugHole: 'Let nothing fall into an open spark plug hole. It can destroy the engine.',
};
