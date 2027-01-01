// What the steps of all job folders share: cameras, directions of movement, and a way to write a step once for both banks of the engine.
const over = p => [-p[0], p[1], p[2]];
// `b` is a bank: b.v mirrors a view, b.m a movement, b.p makes the id of its part
export const banks = [['Left', 'left', 'driver'], ['Right', 'right', 'passenger']].map(([S, word, side]) => {
  const turn = S === 'Left' ? p => p : over;
  return { S, word, side, left: S === 'Left', p: id => id + S, v: (from, at) => ({ from: turn(from), at: turn(at) }), m: (...out) => out.map(turn) };
});
export const V = (from, at) => ({ from, at });
export const pull = out => ({ kind: 'pull', out }), fit = out => ({ kind: 'fit', out });
export const on = { kind: 'turn', deg: -120 }, off = { kind: 'turn', deg: 120 };
export const up = [[0, .3, 0], [0, 2.6, 0]], down = [[0, -.3, 0], [0, -2.6, 0]], ahead = [[0, 0, .3], [0, 0, 2.6]], back = [[0, 0, -.3], [0, 0, -2]];
