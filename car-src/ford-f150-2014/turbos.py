"""Exhaust manifolds, turbos, their oil and coolant lines, the brake vacuum pump and the starter. The two sides are parts of their own,
since their lines run differently. Shapes and places follow the drawings of Ford's manual by eye, see README.md."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *  # noqa: E402,F403

FACE, PORT = 1.05, 2.78                                      # the exhaust side of the head, and the height of its ports
UP_, LO_ = PORT + .29, PORT - .29
# the studs of Ford's manifold, and of the one that uses every hole of the head: (height, z)
FORD = [(UP_, -.27), (UP_, -.82), (UP_, -1.34), (UP_, -1.88), (LO_, -.27), (LO_, -1.34), (LO_, -2.39), (PORT, -3.42)]
ALL = FORD + [(UP_, -2.42), (LO_, -.82), (LO_, -1.88)]
FL_H, FL_N, FL_Z = 3.0, 1.62, -2.93                          # the middle of the flange that carries the turbo
TRI = [(.05, .42), (-.36, -.12), (.33, -.26)]                # its three bolts


def manifold(name, s, holes, mat, r):
    out, up = bank_dir(s, 0, 1), bank_dir(s, 1, 0)
    plate = []
    for z in CYL:
        plate.append(tube('tool', [bank(s, PORT, FACE + .04, z), bank(s, PORT, FACE + .18, z)], .3, mat, .25, sides=28))
        plate.append(tube('tool', [bank(s, PORT, FACE + .1, z), bank(s, PORT + .02, FACE + .5, z - .08)], [.2, r], mat, sides=20))
    for h, z in holes:                                       # an ear around each stud, and its arm to the nearest port
        near = min(CYL, key=lambda c: abs(c - z))
        plate.append(tube('tool', [bank(s, h, FACE + .04, z), bank(s, h, FACE + .18, z)], .13, mat, sides=18))
        plate.append(tube('tool', [bank(s, h, FACE + .11, z), bank(s, PORT, FACE + .11, near if abs(near - z) > .1 else z)], .07, mat, .1, sides=10, bend=False) if abs(h - PORT) + abs(z - near) > .15 else None)
    log = [bank(s, PORT, FACE + .42, -.33), bank(s, PORT + .02, FACE + .5, -.7), bank(s, PORT + .02, FACE + .52, -1.6), bank(s, PORT + .05, FACE + .5, -2.35), bank(s, FL_H - .05, FL_N - .22, FL_Z + .1), bank(s, FL_H, FL_N - .04, FL_Z)]
    plate.append(tube('tool', log, [r * .8, r, r * 1.08, r * 1.2, r * 1.35, r * 1.35], mat, sides=24))
    p = bank(s, FL_H, FL_N - .13, FL_Z)
    plate.append(flange(p, out, up, [(-x * s, y) for x, y in TRI], .15, .13, mat, bore=.24))
    return put(name, *[q for q in plate if q], twin=False)


for group in ('turbos', 'manifolds', 'manifolds_bd'):
    groups[group] = []
TO = lambda g: now.__setitem__(0, g)
for s, side in ((1, '_left'), (-1, '_right')):
    out, up = bank_dir(s, 0, 1), bank_dir(s, 1, 0)
    # ---- manifolds
    TO('manifolds')
    manifold('exhaust_manifold' + side, s, FORD, iron, .2)
    gask = flange(bank(s, PORT, FACE, -1.6), out, up, [(x, y) for x in (-1.2, 1.2) for y in (-.27, .27)], .12, .04, gasket)
    for z in CYL:
        cut(gask, rod(bank(s, PORT, FACE - .2, z), bank(s, PORT, FACE + .3, z), .19, gasket, 24))
    put('exhaust_manifold_gasket' + side, gask, tube('tool', [bank(s, PORT, FACE + .02, -2.8), bank(s, PORT, FACE + .02, -3.42)], .1, gasket, .02, sides=12), twin=False)
    studs = lambda holes, length: [rod(bank(s, h, FACE - .3, z), bank(s, h, FACE + length, z), .06, zinc, 14) for h, z in holes]
    put('manifold_studs' + side, *studs(FORD, .42), twin=False)
    put('manifold_nuts' + side, *[nut(bank(s, h, FACE + .18, z), out, .09, .12, .0) for h, z in FORD], twin=False)
    TO('manifolds_bd')
    cast_new = m.material('manifold_new', (.42, .43, .45), .7, .5)
    manifold('bd_manifold' + side, s, ALL, cast_new, .235)
    put('bd_studs' + side, *studs(ALL, .62), twin=False)
    put('bd_nuts' + side, *[[rod(bank(s, h, FACE + .18, z), bank(s, h, FACE + .36, z), .11, steel, 18), *nut(bank(s, h, FACE + .36, z), out, .09, .12, .0)] for h, z in ALL], twin=False)
    # ---- the turbo: turbine at the rear, compressor in front, its shaft along the truck
    TO('turbos')
    F = bank(s, FL_H, FL_N, FL_Z)
    put('turbo_gasket' + side, flange(F, out, up, [(-x * s, y) for x, y in TRI], .15, .04, gasket, bore=.26), twin=False)
    C = F + out * .98 + V(0, -.1, 0)                         # the middle of the turbine
    x, y = C[0], C[1]
    hot = [flange(F + out * .04, out, up, [(-a * s, b) for a, b in TRI], .15, .14, iron)]
    hot.append(tube('tool', [F + out * .1, F + out * .45 + V(0, .05, 0), V(x, y + .33, FL_Z)], [.3, .31, .28], iron, sides=22))
    way = -s                                                 # the housing winds down and around, away from the flange
    ring = [V(x + .42 * (1 - .2 * k) * math.cos(a), y + .42 * (1 - .2 * k) * math.sin(a), FL_Z) for k, a in zip(np.linspace(0, 1, 26), math.pi / 2 + way * np.linspace(0, 1.9 * math.pi, 26))]
    hot.append(tube('tool', ring, list(np.linspace(.27, .16, 26)), iron, sides=16, bend=False))
    hot.append(disc((x, y, FL_Z), (0, 0, -1), [(-.34, .3), (-.3, .46), (.2, .44), (.35, .4), (.5, .42)], iron, 36))
    ADAPT = V(x, y - .1, FL_Z - .62)
    ad = V(0, -.5, -1) / np.linalg.norm(V(0, -.5, -1))       # the outlet points back and down
    hot.append(rod(V(x, y, FL_Z - .3), ADAPT, .38, iron, 28))
    mid = [disc((x, y, FL_Z + .3), (0, 0, 1), [(0, .48), (.08, .48), (.08, .3), (.55, .3), (.55, .52), (.62, .52)], alu, 32), soft_box((x - .25, y - .42, FL_Z + .42), (x + .25, y - .12, FL_Z + .84), .05, alu), rod((x, y, FL_Z + .63), (x, y + .36, FL_Z + .63), .19, alu, 24), soft_box((min(x, x - s * .42), y - .12, FL_Z + .44), (max(x, x - s * .42), y + .14, FL_Z + .8), .05, alu)]
    zc = FL_Z + 1.22                                         # the compressor
    ring = [V(x + .46 * (.72 + .28 * k) * math.cos(a), y + .46 * (.72 + .28 * k) * math.sin(a), zc) for k, a in zip(np.linspace(0, 1, 28), (0 if s > 0 else math.pi) + s * np.linspace(-1.75 * math.pi, 0, 28))]
    cold = [tube('tool', ring, list(np.linspace(.12, .25, 28)), alu, sides=16, bend=False), disc((x, y, zc), (0, 0, 1), [(-.3, .5), (-.1, .48), (.15, .42), (.25, .33), (.8, .31), (.86, .34), (.92, .34)], alu, 36)]
    cut(cold[1], rod((x, y, zc + .3), (x, y, zc + 2), .25, dark, 28), first='MANIFOLD')
    OUTLET = [V(x + s * .46, y, zc), V(x + s * .47, y + .4, zc + .03), V(x + s * .45, y + .78, zc + .3)]
    cold.append(tube('tool', OUTLET, [.25, .24, .24], alu, sides=22))
    cold.append(tube('tool', [OUTLET[-1] - V(0, .06, .05), OUTLET[-1] - V(0, .0, .0)], .28, alu, sides=22))
    # the wastegate: its can on a bracket above the compressor, the rod to the arm at the turbine
    CAN = V(x - s * .18, y + 1.02, zc - .05)
    gate = [disc(CAN, V(0, .32, -1), [(-.3, .05), (-.2, .24), (-.12, .3), (.06, .3), (.2, .26), (.24, .1)], steel, 28), rod(CAN + V(0, .07, -.22), V(x - s * .2, y + .62, FL_Z - .05), .035, zinc, 10), box((CAN[0] - .03, y + .45, zc - .28), (CAN[0] + .03, CAN[1] + .05, zc - .2), steel), rod(V(x - s * .22, y + .62, FL_Z - .05), V(x - s * .22, y + .4, FL_Z - .3), .05, steel, 10), rod(CAN - V(0, .09, -.28), CAN - V(0, .13, -.42), .05, steel, 12)]
    put('turbo' + side, *hot, *mid, *cold, *gate, twin=False)
    put('turbo_bolts' + side, *[bolt(spot(F + out * .18, out, up, -a * s, b), out, .1, .45) for a, b in TRI], twin=False)
    u2 = V(0, 1, -.5)
    put('exhaust_adapter_gasket' + side, flange(ADAPT, ad, u2, [(-.52, 0), (.52, 0), (0, .3), (0, -.3)], .14, .03, gasket, bore=.3), twin=False)
    put('exhaust_adapter' + side, flange(ADAPT + ad * .03, ad, u2, [(-.52, 0), (.52, 0), (0, .3), (0, -.3)], .14, .1, iron, bore=.3), disc(ADAPT + ad * .12, ad, [(0, .4), (.16, .33)], iron, 30), twin=False)
    PINS = [spot(ADAPT + ad * .13, ad, u2, q, 0) for q in (-.54, .54)]
    put('exhaust_adapter_studs' + side, *[[tube('tool', [p, p + ad * .12], .12, zinc, sides=6), rod(p - ad * .3, p + ad * .62, .06, zinc, 14)] for p in PINS], twin=False)
    # ---- the wastegate hose, from the intake side over the cover
    put('wastegate_hose' + side, tube('tool', [CAN - V(0, .11, -.34), CAN + V(s * .02, .1, .62), bank(s, 4.1, 1.25, -1.15), bank(s, 4.45, .95, -1.05), bank(s, 4.55, -.3, -1.05), bank(s, 4.4, -.85, -1.05), V(s * 1.3, 10.55, -1.05), V(s * .9, 10.5, -1.05)], .07, rubber, sides=12), twin=False)
    # ---- coolant out: from the top of the turbo back and up to the head
    TOP = V(x, y + .36, FL_Z + .63)
    fit = lambda p, d, r=.15: [tube('tool', [p, p + d * .16], r, alu, sides=6), rod(p + d * .16, p + d * .27, r * .86, alu, 20), tube('tool', [p + d * .225 + np.cross(d, V(1, .3, .2)) * 0, p + d * .245], r * .9, zinc, sides=20), rod(p - d * .18, p, r * .62, alu, 16)]
    yv = V(0, 1, 0)
    put('turbo_return_fitting' + side, *fit(TOP, yv), twin=False)
    HEAD = bank(s, 3.0, .62, -3.6)                           # the fitting in the back of the head
    hd = V(0, 0, -1)
    put('head_return_fitting' + side, *fit(HEAD, hd, .17), twin=False)
    line = [TOP + yv * .2, TOP + V(0, .5, 0), TOP + V(-s * .06, .62, -.12), TOP + V(-s * .16, .66, -.6), V(x - s * .3, TOP[1] + .68, -3.35), V(x - s * .62, TOP[1] + .62, -3.85), HEAD + V(s * .35, -.02, -.44), HEAD + hd * .44]
    put('coolant_return_line' + side, tube('tool', line, .075, alu, sides=14), rod(HEAD + hd * .2, HEAD + hd * .56, .13, alu, 18), rod(TOP + yv * .2, TOP + yv * .34, .1, alu, 16), twin=False)
    # ---- coolant in: from the fitting in the block under the manifold
    BLK = V(s * 1.79, CRANK + .98, -.55)
    bd_ = V(s, 0, 0)
    put('block_supply_fitting' + side, *fit(BLK, bd_, .17), twin=False)
    SUP = V(x - s * .42, y, FL_Z + .62)
    put('turbo_supply_fitting' + side, *fit(SUP, V(-s, 0, 0)), twin=False)
    line = [SUP + V(-s * .2, 0, 0), SUP + V(-s * .38, -.02, .05), V(s * 2.45, y - .28, -1.75), V(s * 2.32, CRANK + .92, -1.1), V(s * 2.3, CRANK + .95, -.72), BLK + V(s * .42, 0, 0), BLK + V(s * .2, 0, 0)]
    put('coolant_supply_line' + side, tube('tool', line, .075, alu, sides=14), rod(BLK + V(s * .2, 0, 0), BLK + V(s * .4, 0, 0), .11, alu, 16), twin=False)
    # ---- oil: feed and return in one assembly on a shared flange under the turbo
    BOT = V(x, y - .42, FL_Z + .63)
    dn = V(0, -1, 0)
    put('oil_tube_gasket' + side, flange(BOT, dn, V(0, 0, 1), [(-.3, 0), (.3, 0)], .15, .03, gasket, bore=.08), twin=False)
    OF = V(s * 1.79, CRANK + .5, -.9)                        # the feed fitting in the block
    DR = V(s * 1.74, CRANK - .1 if s > 0 else CRANK + .02, -2.15)      # and the bore that the oil runs back into
    pipe = [BOT + V(-s * .08, -.05, 0), BOT + V(-s * .1, -.3, 0), BOT + V(-s * .5, -.55, .05), DR + V(s * .62, .28, .0), DR + V(s * .4, .02, 0), DR + V(s * .06, 0, 0)]
    feed = [BOT + V(s * .1, -.05, .1), BOT + V(s * .1, -.28, .14), BOT + V(-s * .35, -.42, .42), V(s * 2.5, CRANK + .55, -1.45), V(s * 2.35, CRANK + .52, -1.0), OF + V(s * .4, 0, 0), OF + V(s * .1, 0, 0)]
    tab = [beam([DR + V(s * .2, .1, 0), DR + V(s * .2, -.34, 0)], .07, .24, steel) if False else box((min(DR[0] + s * .16, DR[0] + s * .22), DR[1] - .4, DR[2] - .12), (max(DR[0] + s * .16, DR[0] + s * .22), DR[1] + .16, DR[2] + .12), steel)]
    tab += [box((min(OF[0] + s * .24, OF[0] + s * .3), OF[1] - .1, OF[2] - .1), (max(OF[0] + s * .24, OF[0] + s * .3), OF[1] + .1, OF[2] + .62), steel)]
    put('oil_tube' + side, flange(BOT + dn * .03, dn, V(0, 0, 1), [(-.3, 0), (.3, 0)], .15, .1, steel), tube('tool', pipe, .14, steel, sides=18), tube('tool', feed, .05, steel, sides=12), *tab, twin=False)
    put('oil_tube_bolts' + side, *[bolt(BOT + V(q, -.13, 0), dn, .075, .4) for q in (-.3, .3)], twin=False)
    put('oil_tube_lower_bolt' + side, *bolt(DR + V(s * .22, -.29, 0), bd_, .07, .45), twin=False)
    put('oil_tube_seal' + side, tube('tool', [DR + V(s * .1, .15 * math.cos(a), .15 * math.sin(a)) for a in np.linspace(0, 2 * math.pi - .1, 26)], .03, orange, sides=8, bend=False), twin=False)
    put('oil_feed_fitting' + side, tube('tool', [OF, OF + bd_ * .17], .17, alu, sides=6), rod(OF - bd_ * .25, OF, .1, alu, 16), rod(OF + bd_ * .17, OF + bd_ * .22, .12, alu, 18), rod(OF - bd_ * .2, OF - bd_ * .02, .08, copper, 14), twin=False)
    put('line_bracket_bolt' + side, *bolt(OF + V(s * .3, 0, .52), bd_, .07, .55), twin=False)

TO('turbos')
# ---- the starter, right rear, under the turbo
ST = V(-2.14, CRANK - .48, -3.25)
motor = [disc(ST + V(0, 0, .25), (0, 0, 1), [(0, .3), (.05, .42), (.3, .42), (.35, .38), (1.45, .38), (1.55, .3)], alu, 32), disc(ST + V(-.1, .52, .35), (0, 0, 1), [(0, .2), (.85, .2), (.9, .17)], steel, 24), flange(ST, (0, 0, 1), (0, 1, 0), [(.25, .52), (-.2, -.5), (0, 0)], .17, .25, alu), box((ST[0] - .25, ST[1] + .2, ST[2] + .4), (ST[0] + .05, ST[1] + .45, ST[2] + 1.0), alu)]
put('starter', *motor, twin=False)
put('starter_bolts', *[bolt(ST + V(a, b, .25), (0, 0, 1), .1, .6) for a, b in ((-.25, .52), (.2, -.5))], twin=False)
TERM = ST + V(-.1, .55, 1.25)
put('starter_wires', soft_box(TERM + V(-.16, -.12, 0), TERM + V(.16, .14, .18), .04, black), tube('tool', [TERM + V(0, 0, .15), TERM + V(-.05, .1, .45), (-2.55, CRANK + .5, -1.35), (-2.9, CRANK + 1.4, -.1), (-3.3, CRANK + 2.5, .4), (-4.6, CRANK + 3.4, .2), (-5.35, CRANK + 3.6, .2)], .1, black, sides=12), twin=False)
# ---- the brake vacuum pump on the back of the right head, driven by the camshaft. 3 bolts
start('vacuum')
VP = bank(-1, 3.55, -.42, -3.62)
outline = [(-.62, .12), (.52, -.4), (-.02, -.66)]
pump = [disc(VP, (0, 0, -1), [(0, .56), (.1, .6), (.34, .6), (.42, .54), (.43, .01)], alu, 40), *[tube('tool', [VP + V(a * .8, b * .8, -.06), VP + V(a, b, -.06)], .13, alu, .06, sides=14) for a, b in outline], *[rod(VP + V(a, b, 0), VP + V(a, b, -.16), .12, alu, 18) for a, b in outline],
        *[rod(VP + V(.48 * math.cos(a), .48 * math.sin(a), -.4), VP + V(.48 * math.cos(a), .48 * math.sin(a), -.47), .05, zinc, 10) for a in np.radians([20, 90, 150, 215, 275, 330])], rod(VP + V(-.05, .45, -.28), VP + V(-.16, .74, -.3), .15, alu, 18), rod(VP + V(-.14, .7, -.3), VP + V(.18, .98, -.34), .09, plastic, 16)]
put('vacuum_pump', *pump, twin=False)
put('vacuum_pump_bolts', *[bolt(VP + V(a, b, -.16), (0, 0, -1), .075, .5) for a, b in outline], twin=False)
put('vacuum_pump_drive', rod(VP + V(0, 0, .0), VP + V(0, 0, .16), .13, steel, 20), box((VP[0] - .22, VP[1] - .05, VP[2] + .1), (VP[0] + .22, VP[1] + .05, VP[2] + .2), steel), twin=False)
put('vacuum_pump_gasket', tube('tool', [VP + V(.43 * math.cos(a), .43 * math.sin(a), -.005) for a in np.linspace(0, 2 * math.pi - .05, 40)], .03, orange, sides=8, bend=False), twin=False)
put('vacuum_pump_screen', disc(VP + V(-.2, -.1, .02), (0, 0, 1), [(0, .07), (.12, .07)], copper, 16), twin=False)
Q = VP + V(.18, .98, -.34)
BOOST = V(4.55, 11.35, -3.75)                                # the check valve in the brake booster
put('vacuum_hose', tube('tool', [Q - V(.08, .07, 0), Q + V(.25, .2, -.03), (-.4, 10.9, -4.1), (1.2, 11.25, -4.15), (3.2, 11.35, -3.95), BOOST + V(-.35, .1, .12), BOOST], .11, rubber, sides=14), rod(Q - V(.1, .09, -.01), Q + V(.1, .08, -.01), .17, plastic, 18), twin=False)
put('vacuum_hose_lock', rod(Q + V(.02, .015, 0), Q + V(.06, .047, 0), .2, blue_clip, 18), twin=False)

print({k: len(v) for k, v in groups.items()})
if '--picture' in sys.argv:
    have = set(bpy.data.objects)
    for name in ('engine', 'front'):
        bpy.ops.import_scene.gltf(filepath=f'{OUT}/{name}.glb')
    for o in groups['manifolds_bd']:
        o.hide_render = True
    extra = [o for o in bpy.data.objects if o not in have]
    bd = groups['manifolds_bd']
    for o in bd:
        o.location.z = 500
    pics('turbos', ((10, 9, -6), (3, 7.6, -2)), ((-9.5, 9.5, 1), (-3, 7.8, -2)), ((-3, 11.5, -10), (-1, 8.6, -3)), ((9, 8, 1), (3, 7.6, -2)))
    for o in bd:
        o.location.z = 0
    for o in extra:
        bpy.data.objects.remove(o)
for g in groups:
    finish(g)
