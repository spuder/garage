"""What sits around the engine: cooling pack, air and charge pipes, hoses, battery, brake hydraulics, A/C lines, steering shaft. And the inside of the cab,
the lift arms and the testers, which only show in the steps that use them. Routes follow the drawings of Ford's manual by eye, see README.md."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *  # noqa: E402,F403

core = m.material('core', (.2, .2, .21), .5, .6)
TH, TS = V(.35, CRANK + 2.98, 1.05), V(.9, CRANK + 2.96, 1.07)      # thermostat housing and its inlet, from engine.py
T = V(3.742, 7.49, 0)                                        # the shaft of the left turbo, from turbos.py


def grill(lo, hi, n, mat, along='y'):
    """A cooler core: a slab with its tubes showing on both faces."""
    o = [box(lo, hi, mat)]
    for y in np.linspace(lo[1], hi[1], n + 2)[1:-1]:
        o.append(box((lo[0], y - .025, lo[2] - .025), (hi[0], y + .025, hi[2] + .025), alu))
    return o


def pipe(path, r, mat, clamps=(0, -1), sides=22):
    """A charge or air pipe with a worm clamp at the named ends."""
    P = [V(*p) for p in path]
    o = [tube('tool', P, r, mat, sides=sides)]
    for k in clamps:
        a, b = (P[0], P[1]) if k == 0 else (P[-1], P[-2])
        d = (b - a) / np.linalg.norm(b - a)
        o += [rod(a + d * .05, a + d * .17, r + .035, zinc, 28), brick(a + d * .11 + np.cross(d, V(0, 0, 1) if abs(d[2]) < .9 else V(0, 1, 0)) * (r + .02), np.cross(d, V(0, 0, 1) if abs(d[2]) < .9 else V(0, 1, 0)), d, .22, .1, .09, zinc)]
    return o


# ---- cooling pack
start('cooling')
rad = grill((-3.6, 6.5, 5.35), (3.6, 10.95, 5.62), 26, core) + [soft_box((min(s * 3.55, s * 4.02), 6.45, 5.25), (max(s * 3.55, s * 4.02), 11.0, 5.72), .1, plastic) for s in (1, -1)]
rad += [rod((-3.8, 10.3, 5.3), (-3.8, 10.3, 4.85), .24, plastic, 24), rod((3.8, 7.0, 5.3), (3.8, 7.0, 4.85), .24, plastic, 24), *[rod((-x, 6.5, 5.5), (-x, 6.35, 5.5), .1, zinc, 14) for x in (2.2, 2.5)]]
put('radiator', *rad, twin=False)
put('radiator_drain', rod((3.8, 6.62, 5.3), (3.8, 6.62, 5.08), .1, plastic, 16), brick((3.8, 6.62, 5.1), (0, 0, -1), (0, 1, 0), .3, .09, .16, blue_clip), twin=False)
shroud = soft_box((-3.55, 6.6, 4.75), (3.55, 10.9, 5.25), .12, plastic)
fans = []
for x in (-1.75, 1.75):
    cut(shroud, rod((x, 8.75, 4), (x, 8.75, 6), 1.62, plastic, 48))
    fans += [lathe_ for lathe_ in [disc((x, 8.75, 4.72), (0, 0, 1), [(0, .5), (.3, .5), (.32, .3)], black, 28)]]
    fans += [beam([(x + 1.75 * math.cos(a), 8.75 + 1.75 * math.sin(a), 4.85), (x, 8.75, 4.85)], .1, .12, plastic, 'x' if abs(math.cos(a)) > .5 else 'z') for a in np.radians([90, 210, 330])]
    for k in range(7):
        a = 2 * math.pi * k / 7
        e, f = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        c = V(x, 8.75, 5.05)
        fans.append(loft('tool', [[tuple(c + e * r + f * q + V(0, 0, z)) for q, z in ((-w, -.1), (-w, -.07), (w, .1), (w, .07))] for r, w in ((.45, .2), (1.0, .32), (1.55, .42))], black))
put('fan_shroud', shroud, *fans, twin=False)
put('condenser', *grill((-3.5, 6.8, 5.92), (3.5, 10.8, 6.02), 30, core), rod((-3.62, 6.8, 5.97), (-3.62, 10.8, 5.97), .13, alu, 16), rod((3.62, 6.8, 5.97), (3.62, 10.8, 5.97), .13, alu, 16), *[box((min(s * 3.5, s * 4.1), y, 5.68), (max(s * 3.5, s * 4.1), y + .2, 5.95), alu) for s in (1, -1) for y in (7.3, 10.2)], twin=False)
cac = grill((-3.0, 5.5, 6.55), (3.0, 6.9, 7.1), 9, core) + [soft_box((min(s * 2.95, s * 3.5), 5.45, 6.5), (max(s * 2.95, s * 3.5), 6.95, 7.15), .12, alu) for s in (1, -1)]
cac += [rod((3.25, y, 6.55), (3.25, y, 6.2), .2, alu, 24) for y in (5.72, 6.2)] + [rod((-3.25, 6.1, 6.55), (-3.25, 6.1, 6.15), .29, alu, 24)] + [box((min(s * 3.3, s * 3.7), 5.6, 6.7), (max(s * 3.3, s * 3.7), 5.9, 6.95), alu) for s in (1, -1)]
put('charge_air_cooler', *cac, twin=False)
sup = [beam([(-4.5, 11.35, 5.6), (4.5, 11.35, 5.6)], .9, .28, black, 'x'), *[beam([(s * 4.4, 11.3, 5.6), (s * 6.8, 11.05, 4.9), (s * 7.9, 10.9, 4.0)], .5, .3, black, 'z') for s in (1, -1)], *[box((min(s * 4.05, s * 4.6), 6.86, 5.45), (max(s * 4.05, s * 4.6), 11.3, 5.95), black) for s in (1, -1)], *[box((min(s * 3.3, s * 4.6), 6.86, 5.75), (max(s * 3.3, s * 4.6), 7.0, 6.7), black) for s in (1, -1)]]
sup += [beam([(-4.3, 6.36, 5.5), (4.3, 6.36, 5.5)], .4, .12, black, 'x') if False else box((-4.1, 6.33, 5.3), (4.1, 6.43, 5.34), black)] + [beam([(0, 11.35, 5.9), (0, 11.3, 7.0), (0, 11.1, 7.6)], .5, .2, black, 'z'), box((-4.55, 11.2, 5.3), (4.55, 11.3, 5.4), black)]
put('radiator_support', *sup, twin=False)
put('hood_latch', box((-.5, 11.35, 6.5), (.5, 11.75, 6.9), steel), tube('tool', [(-.22, 11.7, 6.7), (-.22, 11.95, 6.7), (.22, 11.95, 6.7), (.22, 11.7, 6.7)], .05, zinc, sides=10), twin=False)

# hoses
U0, L0 = TH + V(-1.2, .2, .55), TS + V(.85, -.5, .25)
start('hoses')
put('radiator_hose_upper', *hose([U0 - V(-.14, .03, .1), U0 + V(-.3, .1, .2), (-1.9, 9.85, 2.4), (-3.1, 10.25, 3.9), (-3.8, 10.3, 4.55), (-3.8, 10.3, 5.05)], .27), twin=False)
put('radiator_hose_lower', *hose([L0 - V(.05, -.12, .05), L0 + V(.12, -.25, .2), (2.4, 8.1, 2.3), (3.05, 7.4, 3.5), (3.8, 7.0, 4.4), (3.8, 7.0, 5.05)], .27), rod((2.5, 8.0, 2.45), (2.75, 7.72, 2.95), .31, plastic, 20), rod((2.65, 7.85, 2.7), (3.1, 8.15, 2.75), .13, plastic, 16), twin=False)
DEG = ((5.05, 9.6, -1.9), (7.1, 11.45, .1))                  # the degas bottle
put('degas_hose_lower', *hose([(3.0, 8.08, 2.73), (3.3, 8.35, 2.6), (4.55, 9.1, 1.2), (5.3, 9.15, -.1), (5.4, 9.35, -.5), (5.4, 9.62, -.5)], .15), twin=False)
put('degas_hose_upper', *hose([TH + V(.66, .55, .09), TH + V(.95, .8, .15), (2.3, 10.55, 1.0), (3.6, 10.85, .1), (4.6, 11.05, -1.0), (5.12, 11.1, -1.1)], .1), twin=False)
H0 = TH + V(-1.15, -.2, -.15)
put('heater_hose_supply', *hose([H0 + V(.15, 0, 0), H0 + V(-.3, 0, .0), (-2.0, 9.2, 1.1), (-3.25, 9.85, .5), (-3.55, 10.25, -.8), (-3.5, 10.3, -3.0), (-3.0, 10.2, -4.5), (-3.0, 10.2, -4.8)], .14), twin=False)
XO = V(.45, CRANK + 2.9, -3.95)
put('heater_hose_return', *hose([XO - V(.03, .12, -.05), XO + V(.02, .3, -.15), (.1, 10.0, -4.45), (-1.3, 10.4, -4.5), (-2.3, 10.25, -4.55), (-2.4, 10.2, -4.8)], .14), twin=False)
put('heater_tubes', *[rod((x, 10.2, -5.0), (x, 10.2, -4.55), .11, alu, 16) for x in (-3.0, -2.4)], rounded((-3.3, 9.9, -4.92), (-2.1, 10.5, -4.84), .15, rubber, 'z'), twin=False)

# ---- air: box and degas bottle in one piece, pipes to the turbos, charge pipes
start('air')
low = soft_box((4.75, 9.4, .25), (7.45, 10.35, 3.6), .15, plastic)
put('air_box', low, soft_box((6.9, 9.35, -1.95), (7.5, 9.6, .4), .05, plastic), *[box((7.4, 9.9, z - .15), (7.75, 10.1, z + .15), plastic) for z in (-.9, 2.6)], *[rod((x, 9.2, 2.0), (x, 9.45, 2.0), .1, rubber, 14) for x in (5.4, 6.8)], tube('tool', [(7.2, 9.9, 3.5), (7.2, 9.95, 4.4), (7.0, 9.9, 5.1)], .4, plastic, .3), twin=False)
put('air_box_bolts', *[bolt((7.6, 10.1, z), (0, 1, 0), .08, .4) for z in (-.9, 2.6)], twin=False)
lid = loft('tool', [[(6.1 + (x - 6.1) * k, y, 1.92 + (z - 1.92) * k) for x, z in round_off(rect(4.72, 7.48, .22, 3.62), .2)] for y, k in ((10.35, 1.0), (10.5, 1.0), (10.52, .96), (11.1, .92), (11.3, .82), (11.32, .5))], plastic)
put('air_box_lid', lid, tube('tool', [(5.0, 10.75, 2.1), (4.5, 10.72, 2.15), (4.15, 10.7, 2.2)], .36, plastic), *[box((x - .1, 10.15, z - .05), (x + .1, 10.6, z + .05), zinc) for x in (5.3, 6.1, 6.9) for z in (.2, 3.63)], twin=False)
put('air_flow_sensor', soft_box((4.28, 11.0, 2.0), (4.62, 11.25, 2.3), .04, plug_black), *plug((4.45, 11.2, 2.15), (0, .5, .9), (1, 0, 0), .2, .16, .22), twin=False)
bottle = soft_box(*DEG, .25, white)
ribs = [box((DEG[0][0] - .02, 9.8, z - .03), (DEG[1][0] + .02, 11.2, z + .03), white) for z in (-1.3, -.5)]
neck = [rod((6.0, 11.4, -.9), (6.0, 11.62, -.9), .33, white, 28), rod((5.4, 9.65, -.5), (5.4, 9.35, -.5), .11, white, 16), rod((5.1, 11.1, -1.1), (4.85, 11.1, -1.08), .07, white, 14)]
put('degas_bottle', bottle, *ribs, *neck, twin=False)
cap = [disc((6.0, 11.52, -.9), (0, 1, 0), [(0, .4), (.26, .42), (.3, .38), (.31, .01)], black, 32)] + [rod((6.0 + .42 * math.cos(a), 11.55, -.9 + .42 * math.sin(a)), (6.0 + .42 * math.cos(a), 11.78, -.9 + .42 * math.sin(a)), .045, black, 8) for a in np.linspace(0, 2 * math.pi, 14, endpoint=False)]
put('degas_cap', *cap, twin=False)
split = V(2.55, 10.6, 2.55)
bellows = tube('tool', [V(4.2, 10.7, 2.2) + (split + V(.35, 0, -.03) - V(4.2, 10.7, 2.2)) * t for t in np.linspace(0, 1, 23)], [.4 if i % 2 else .34 for i in range(23)], rubber, sides=26, bend=False)
put('air_outlet_pipe', bellows, *pipe([(4.28, 10.71, 2.18), (4.0, 10.69, 2.24), (3.9, 10.685, 2.26)], .36, rubber, (0,)), *pipe([split + V(.4, 0, -.03), split, (1.2, 10.55, 2.75), (-.6, 10.4, 2.85), (-1.25, 10.3, 2.75)], .33, plastic, ()), twin=False)
lp = [split + V(.1, 0, -.02), split + V(.5, -.45, .05), (3.45, 9.55, 2.2), (3.72, 8.7, 1.3), (3.82, 7.95, .45), T + V(.01, .05, -.1), T + V(0, 0, -.82)]
put('intake_pipe_left', *pipe(lp, .29, plastic), twin=False)
rp = [(-1.05, 10.33, 2.78), (-1.7, 10.15, 2.65), (-2.7, 9.6, 2.05), (-3.45, 8.75, 1.15), (-3.75, 7.95, .35), T * V(-1, 1, 1) + V(0, .05, -.15), T * V(-1, 1, 1) + V(0, 0, -.82)]
put('intake_pipe_right', *pipe(rp, .29, plastic), twin=False)
O = V(4.19, 8.27, -1.41)
hot = [O - V(0, .07, .05), O + V(.02, .28, .22), (4.25, 8.8, -.7), (4.28, 8.8, .4), (4.12, 8.3, 1.5), (3.65, 7.2, 2.6), (3.48, 6.1, 3.6), (3.3, 5.72, 4.6), (3.25, 5.72, 6.4)]
put('cac_pipe_left', *pipe(hot, .22, alu), *pipe([(3.25, 5.72, 5.55), (3.25, 5.72, 6.3)], .245, rubber), twin=False)
R = O * V(-1, 1, 1)
hot = [R - V(0, .07, .05), R + V(-.02, .28, .22), (-4.3, 8.75, -.7), (-4.3, 8.7, .6), (-3.5, 8.3, 2.1), (-1.2, 7.95, 2.8), (1.1, 7.6, 2.95), (2.4, 6.9, 3.25), (2.75, 6.35, 4.2), (3.0, 6.2, 5.2), (3.25, 6.2, 6.4)]
put('cac_pipe_right', *pipe(hot, .22, alu), *pipe([(3.08, 6.2, 5.55), (3.25, 6.2, 6.3)], .245, rubber), twin=False)
thr = [(0, CRANK + 3.89, 1.02), (0, CRANK + 3.89, 1.45), (-.1, 10.05, 1.95), (-.8, 9.5, 2.95), (-2.3, 8.1, 3.75), (-3.05, 6.7, 4.1), (-3.25, 6.1, 4.9), (-3.25, 6.1, 6.3)]
put('throttle_pipe', *pipe(thr, .34, plastic), twin=False)
put('cac_pipe_bracket', box((4.05, 8.55, .28), (4.5, 8.62, .52), steel), tube('tool', [(4.05, 8.58, .4), (3.5, 8.2, .6), (3.1, 7.95, .7)], .04, steel, .1, sides=10), *bolt((4.42, 8.62, .4), (0, 1, 0), .06, .2), twin=False)
put('bypass_hose_left', *hose([(3.84, 8.2, .75), (4.0, 8.45, .75), (4.18, 8.72, .62)], .11), twin=False)
put('bypass_hose_right', *hose([(-3.72, 8.1, .5), (-4.0, 8.3, .55), (-4.25, 8.6, .55)], .11), twin=False)

# ---- electrics
start('electrics')
put('battery', soft_box((-7.45, 9.5, -3.45), (-5.05, 11.35, -1.75), .08, black), soft_box((-7.48, 11.25, -3.48), (-5.02, 11.5, -1.72), .06, black), *[rod((x, 11.48, -2.1), (x, 11.72, -2.1), .11, steel, 18) for x in (-7.0, -5.5)], twin=False)
put('battery_tray', soft_box((-7.6, 9.33, -3.6), (-4.9, 9.55, -1.6), .06, black), twin=False)
put('battery_clamp', box((-6.5, 9.55, -1.72), (-6.0, 9.72, -1.55), steel), *bolt((-6.25, 9.72, -1.62), (0, 1, 0), .08, .3), twin=False)
term = lambda x: [soft_box((x - .2, 11.5, -2.32), (x + .2, 11.68, -1.88), .05, zinc), *bolt((x + .18, 11.6, -1.95), (1, 0, 0), .06, .4)]
put('battery_cable_negative', *term(-5.5), tube('tool', [(-5.4, 11.6, -2.3), (-5.1, 11.5, -3.0), (-4.85, 10.8, -3.8), (-4.9, 10.2, -4.7), (-5.1, 10.1, -4.88)], .1, black, sides=14), tube('tool', [(-5.3, 11.55, -2.3), (-4.75, 11.0, -2.5), (-4.55, 9.3, -2.9), (-4.2, 7.3, -3.0), (-4.15, 6.1, -3.0)], .1, black, sides=14), *bolt((-5.1, 10.1, -4.84), (0, 0, 1), .07, .2), rod((-4.15, 5.9, -3.0), (-4.15, 6.15, -3.0), .15, zinc, 18), twin=False)
put('battery_cable_positive', *term(-7.0), soft_box((-7.25, 11.66, -2.4), (-6.75, 11.85, -1.8), .05, red), tube('tool', [(-6.9, 11.65, -1.9), (-6.8, 11.6, -1.3), (-6.6, 11.4, -.9)], .1, red, sides=14), twin=False)
put('fuse_box', soft_box((-7.35, 9.55, -1.15), (-5.25, 11.1, 1.35), .1, black), soft_box((-7.4, 11.05, -1.2), (-5.2, 11.45, 1.4), .12, plastic), *[box((-7.0, 9.3, z), (-5.6, 9.6, z + .2), black) for z in (-.8, .8)], twin=False)
put('ground_strap', tube('tool', [tuple(bank(-1, 3.2, .1, -3.64)), (-2.1, 9.0, -4.1), (-3.6, 9.2, -4.4), (-4.1, 9.2, -4.86)], .05, copper, .12, sides=10), *bolt(bank(-1, 3.2, .1, -3.66), (0, 0, -1), .06, .2), *bolt((-4.1, 9.2, -4.82), (0, 0, 1), .07, .2), twin=False)
con = []
for y in (7.5, 8.1):
    con += [soft_box((5.3, y - .2, -4.5), (5.75, y + .2, -3.95), .05, plug_black), soft_box((5.32, y - .18, -3.95), (5.73, y + .18, -3.6), .05, plug_grey)]
put('harness_connectors', *con, tube('tool', [(5.5, 8.1, -4.45), (5.6, 8.4, -4.75), (5.7, 8.9, -4.9)], .12, black), tube('tool', [(5.5, 7.5, -4.45), (5.6, 7.9, -4.8), (5.75, 8.7, -4.9)], .12, black), tube('tool', [(5.5, 8.1, -3.65), (5.2, 7.8, -3.2), (4.9, 6.9, -2.2), (4.3, 6.28, -1.9)], .12, black), tube('tool', [(5.5, 7.5, -3.65), (5.1, 7.0, -3.3), (4.45, 6.1, -3.7), (4.5, 6.1, -4.8)], .12, black), twin=False)

# ---- brake hydraulics
start('hydraulics')
B = V(4.9, 10.75, -4.9)
put('brake_booster', disc(B, (0, 0, 1), [(0, .95), (.2, 1.15), (.55, 1.18), (.62, 1.12), (.95, .95), (1.1, .5), (1.15, .45)], black, 48), twin=False)
M = B + V(0, 0, 1.12)
put('master_cylinder', disc(M, (0, 0, 1), [(.06, .22), (.15, .3), (1.25, .3), (1.3, .2)], alu, 28), flange(M + V(0, 0, .03), (0, 0, 1), (1, 0, 0), [(0, .5), (0, -.5)], .18, .12, alu), *[rod(M + V(0, .28, z), M + V(0, .42, z), .12, alu, 16) for z in (.4, .95)], *[rod(M + V(-.28, 0, z), M + V(-.45, 0, z), .09, zinc, 6) for z in (.5, .95)], twin=False)
put('master_cylinder_nuts', *[nut(M + V(x, 0, .15), (0, 0, 1), .09, .12, .12) for x in (-.5, .5)], twin=False)
res = soft_box(M + V(-.5, .4, .05), M + V(.45, 1.1, 1.5), .14, white)
put('brake_reservoir', res, disc(M + V(0, 1.08, .95), (0, 1, 0), [(0, .33), (.22, .33), (.25, .28), (.26, .01)], black, 28), twin=False)
put('brake_booster_valve', rod(V(4.55, 11.35, -3.95), V(4.55, 11.35, -3.68), .13, black, 18), twin=False)
ABS = V(5.05, 6.55, -3.1)
put('abs_unit', soft_box(ABS + V(-.35, -.45, -.5), ABS + V(.4, .35, .1), .05, alu), soft_box(ABS + V(-.32, -.42, .1), ABS + V(.38, .32, .55), .06, plug_black), box((4.2, 6.02, -3.5), (5.3, 6.12, -2.7), frame_black), rod(ABS + V(0, -.1, -.5), ABS + V(0, -.1, -.95), .3, black, 20), twin=False)
put('brake_lines', *[tube('tool', [M + V(-.44, 0, z), M + V(-.62, -.05, z), M + V(-.66, -.6, z - .1), (4.3 + k * .12, 8.6, -3.0), (4.5 + k * .15, 7.4, -3.1), (4.9 + k * .3, 7.0, -3.3), (4.9 + k * .3, 6.88, -3.35)], .045, zinc, sides=10) for k, z in enumerate((.95, .5))], twin=False)

# ---- steering shaft, A/C and transmission cooler lines
start('links')
J0, J1, J2 = V(4.82, 8.7, -4.95), V(4.82, 7.95, -1.25), V(3.1, RYG := 5.12, 1.95)
uj = lambda p, d: [rod(V(*p) - d * .22, V(*p) + d * .22, .15, steel, 20), rod(V(*p) - np.cross(d, V(1, 0, 0)) * .2, V(*p) + np.cross(d, V(1, 0, 0)) * .2, .07, zinc, 12)]
d1, d2 = (J1 - J0) / np.linalg.norm(J1 - J0), (J2 - J1) / np.linalg.norm(J2 - J1)
put('steering_shaft_upper', rod(J0, J1 - d1 * .2, .11, steel, 20), rod(J0 + d1 * .1, J0 - d1 * .1, .3, rubber, 28), twin=False)
put('steering_shaft_lower', *uj(J1, d1), rod(J1 + d2 * .1, J2, .1, steel, 20), *uj(J2, d2), twin=False)
put('steering_shaft_bolt', *bolt(J1 - d1 * .1 + V(.17, 0, 0), (1, 0, 0), .07, .36), twin=False)
P = V(-2.5, 6.62, .1)
put('ac_lines', soft_box(P + V(-.25, 0, -.15), P + V(.2, .22, .2), .05, alu), tube('tool', [P + V(-.1, .15, 0), P + V(-.3, .5, .3), (-3.6, 7.4, .95), (-4.75, 7.75, 1.35), (-5.0, 9.2, 3.3), (-4.45, 9.9, 5.0), (-4.3, 9.9, 5.97), (-3.7, 9.9, 5.97)], .09, alu, sides=12), tube('tool', [P + V(.05, .15, .05), P + V(-.1, .7, .5), (-3.5, 7.8, 1.2), (-4.7, 8.2, 1.5), (-4.95, 9.2, .5), (-4.8, 9.6, -1.5), (-4.5, 9.7, -3.6), (-3.8, 9.6, -4.9)], .14, rubber, sides=14), tube('tool', [(-3.62, 7.4, 5.97), (-4.35, 7.4, 5.9), (-4.9, 8.6, 4.9), (-5.15, 9.35, 2.0), (-4.98, 9.45, -1.5), (-4.6, 9.4, -4.0), (-4.0, 9.3, -4.9)], .07, alu, sides=10), twin=False)
put('cooler_lines', *[tube('tool', [(-.9, 5.5, -5.7 - k * .5), (-1.75 - k * .16, 4.95, -4.6), (-1.75 - k * .2, 4.78, -3.0), (-1.75 - k * .2, 4.8, -1.0), (-1.78 - k * .2, 4.95, .9), (-1.9 - k * .2, 5.35, 2.0), (-2.05 - k * .25, 5.42, 3.3), (-2.2 - k * .3, 5.7, 4.9), (-2.2 - k * .3, 6.1, 5.48), (-2.2 - k * .3, 6.45, 5.5)], .065, alu, sides=10) for k in (0, 1)], twin=False)

# ---- the inner fenders, which carry the battery and the air box
start('aprons')
put('fender_apron', beam([(8.15, 11.35, -5.0), (7.95, 11.2, 0), (7.75, 10.95, 4.1)], .35, .55, black), prism(round_off([(5.15, -4.9), (8.1, -4.9), (7.9, 3.9), (5.9, 4.3), (5.15, 1.5)], .3), 'y', 9.24, 9.34, black), box((8.0, 9.24, -4.9), (8.12, 11.2, 3.6), black))

# ---- inside the cab
start('cabin')
grey = m.material('trim_grey', (.17, .17, .175), 0, .75)
cloth = m.material('cloth', (.1, .1, .105), 0, .95)
dash = loft('tool', [[(x, y, z) for z, y in round_off([(-5.5, 12.95), (-6.8, 13.1), (-7.9, 12.5), (-8.3, 11.6), (-8.1, 10.2), (-7.2, 9.4), (-5.5, 9.4)], .5)] for x in (-8.7, -8.5, 8.5, 8.7)], grey)
put('dash', dash, soft_box((-1.3, 9.2, -8.5), (1.3, 12.4, -7.6), .2, black), soft_box((-.95, 11.0, -8.62), (.95, 12.1, -8.4), .08, glass), soft_box((2.4, 11.9, -8.6), (5.4, 13.1, -7.6), .25, black), *[soft_box((x - .55, 11.4, -8.5), (x + .55, 12.0, -8.2), .08, black) for x in (-7.6, 7.6)], twin=False)
WH, tilt = V(3.9, 11.9, -9.9), V(0, .42, -1) / np.linalg.norm(V(0, .42, -1))
a_, b_ = V(1, 0, 0), np.cross(tilt, V(1, 0, 0))
ringw = [tuple(WH + (a_ * math.cos(q) + b_ * math.sin(q)) * 1.9) for q in np.linspace(0, 2 * math.pi, 48, endpoint=False)]
verts, faces = [], []
for i, p in enumerate(ringw):
    e = (V(*p) - WH) / 1.9
    for k in range(10):
        verts.append(at(*(V(*p) + (e * math.cos(2 * math.pi * k / 10) + tilt * math.sin(2 * math.pi * k / 10)) * .17)))
        faces.append((i * 10 + k, i * 10 + (k + 1) % 10, (i + 1) % 48 * 10 + (k + 1) % 10, (i + 1) % 48 * 10 + k))
put('steering_wheel', m.add('tool', verts, faces, black), disc(WH, tilt, [(-.25, .55), (.1, .7), (.3, .6), (.32, .01)], black, 32), *[beam([tuple(WH), tuple(WH + (a_ * math.cos(q) + b_ * math.sin(q)) * 1.85)], .35 if abs(math.cos(q)) < .5 else .12, .14, black, 'x' if abs(math.cos(q)) > .5 else 'z') for q in np.radians([0, 180, 90])], twin=False)
put('steering_column', tube('tool', [WH - tilt * .2, WH - tilt * 1.9, (3.95, 10.0, -6.2), (4.7, 8.8, -5.1)], [.45, .45, .2, .14], black), twin=False)
put('brake_pedal', soft_box((3.35, 8.1, -7.35), (4.45, 8.75, -7.15), .06, rubber), tube('tool', [(4.1, 8.5, -7.1), (4.5, 9.8, -6.4), (4.6, 11.0, -5.9)], .08, steel, .2), box((4.3, 10.6, -6.2), (5.3, 11.2, -5.0), steel), twin=False)
put('heater_box', soft_box((-3.6, 9.6, -6.9), (-1.2, 12.2, -5.1), .2, black), twin=False)
for name, x, z0, w in (('front_seat', 4.3, -12.4, 2.3),):
    cushion = soft_box((x - w, 8.6, z0 - 4.7), (x + w, 10.2, z0), .45, cloth)
    back = loft('tool', [[(x + a * k, y, z + b) for a, b in round_off(rect(-w, w, -.65, .65), .4)] for y, z, k in ((9.8, z0 - 4.6, .96), (11, z0 - 4.9, 1), (14, z0 - 5.7, .95), (15.2, z0 - 6.0, .8))], cloth)
    put(name, cushion, back, soft_box((x - 1.0, 15.4, z0 - 6.5), (x + 1.0, 16.6, z0 - 5.8), .25, cloth), *[rod((x + q, 15.0, z0 - 6.05), (x + q, 15.6, z0 - 6.15), .07, steel, 10) for q in (-.5, .5)], box((x - 1.7, 6.9, z0 - 4.3), (x + 1.7, 8.7, z0 - .6), black))
put('rear_seat', soft_box((-7.8, 9.0, -25.4), (7.8, 10.5, -21.3), .5, cloth), loft('tool', [[(a * k, y, z + b) for a, b in round_off(rect(-7.8, 7.8, -.7, .7), .4)] for y, z, k in ((10.0, -25.6, 1), (13.5, -26.5, 1), (15.0, -27.0, .97))], cloth), box((-7.2, 6.9, -25.6), (7.2, 9.1, -22.0), black), twin=False)
put('console', soft_box((-1.5, 8.3, -17.5), (1.5, 11.0, -12.5), .3, grey), soft_box((-1.2, 8.3, -12.8), (1.2, 9.6, -8.3), .25, grey), twin=False)
put('floor_mat', prism(round_off([(-9.1, -5.3), (9.1, -5.3), (9.1, -28.4), (-9.1, -28.4)], .3), 'y', 6.86, 6.94, cloth), soft_box((-2.5, 6.9, -20.1), (2.5, 8.62, -5.2), .2, cloth), twin=False)

# ---- only in the steps that use them: arms of the lift, testers
start('gear')
yellow = m.material('lift_yellow', (.75, .5, .03), .2, .5)
for z, k in ((-8.3, 'front'), (-24.5, 'rear')):
    put('lift_arm_' + k, disc((9.3, 4.72, z), (0, -1, 0), [(0, .6), (.18, .65), (.3, .65), (.32, .25), (.85, .25)], rubber, 32), beam([(9.1, 3.75, z), (12.5, 3.75, -16.4 + (z + 16.4) * .45), (15.5, 3.75, -16.4 + (z + 16.4) * .12)], .8, .5, yellow), twin=True)
G = V(6.0, 11.62, -.9)
put('pressure_tester', disc(G, (0, 1, 0), [(-.08, .42), (.25, .42), (.28, .2), (.4, .15)], alu, 28), tube('tool', [G + V(0, .35, 0), G + V(-.2, .9, .1), G + V(-.9, 1.0, .5), G + V(-1.6, .7, 1.0)], .07, black, sides=12), disc(G + V(-1.6, .7, 1.0), V(-.5, .2, .6), [(-.1, .17), (2.0, .17), (2.02, .08), (2.5, .07), (2.52, .3), (2.65, .3)], red, 24), disc(G + V(-1.9, 1.15, 1.35), V(0, .9, .35), [(-.4, .06), (0, .06), (.0, .42), (.15, .42), (.17, .01)], white, 32), twin=False)
put('gas_tester', disc(G, (0, 1, 0), [(-.08, .3), (.2, .36), (.25, .2), (.35, .24), (1.5, .24), (1.55, .15), (1.7, .15)], lens, 28), rod(G + V(0, .4, 0), G + V(0, .95, 0), .2, m.material('test_fluid', (.03, .2, .75), 0, .15), 24), disc(G + V(0, 1.65, 0), (0, 1, 0), [(0, .18), (.15, .3), (.5, .34), (.8, .25), (.85, .01)], rubber, 24), twin=False)

print({k: len(v) for k, v in groups.items()})
if '--picture' in sys.argv:
    have = set(bpy.data.objects)
    for name in ('engine', 'front', 'turbos', 'manifolds', 'vacuum', 'frame', 'mounts'):
        bpy.ops.import_scene.gltf(filepath=f'{OUT}/{name}.glb')
    extra = [o for o in bpy.data.objects if o not in have]
    gear = groups['gear'] + groups['cabin']
    for o in gear:
        o.location.z = 500
    pics('bay', ((0, 24, 12), (0, 9, 0)), ((13, 15, 11), (1, 9, 0)), ((-12, 14, 10), (-1, 9, 0)), ((3, 6, 17), (0, 8, 2)))
    for o in gear:
        o.location.z = 0
    for o in extra:
        bpy.data.objects.remove(o)
for g in groups:
    finish(g)
