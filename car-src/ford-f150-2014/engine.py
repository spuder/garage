"""The 3.5 EcoBoost: block, heads, covers, ignition, intake, lubrication and the front drive. Shapes and places: README.md."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *  # noqa: E402,F403

SIDES = ((1, '_left'), (-1, '_right'))
Z0, Z1 = -3.4, .05                                           # rear and front face of the block
start('engine')


def slab(s, h0, h1, n0, n1, z0, z1, mat, r=.06):
    """A block on a bank: between two heights along the cylinder and two distances from its middle."""
    P = round_off([(h0, n0), (h1, n0), (h1, n1), (h0, n1)], r)
    return loft('tool', [[tuple(bank(s, h, n, z)) for h, n in P] for z in (z0, z1)], mat)


def head_bolt(s, h, n, z, size=.07, length=.3, mat=None):
    return bolt(bank(s, h, n, z), bank_dir(s, 1, 0), size, length, mat)


# ---- block, pan, heads, front cover
skirt = prism([(x, y + CRANK) for x, y in [(-1.72, -.35), (1.72, -.35), (1.72, .55), (1.78, 1.55), (.9, 1.95), (0, 1.35), (-.9, 1.95), (-1.78, 1.55), (-1.72, .55)]], 'z', Z0, Z1, alu)
ribs = [box((min(s * 1.68, s * 1.84), CRANK - .3, z - .05), (max(s * 1.68, s * 1.84), CRANK + 1.4, z + .05), alu) for s in (1, -1) for z in (-3.2, -2.5, -1.3, -.2)]
ribs += [beam([(s * 1.74, CRANK + .1, -3.1), (s * 1.74, CRANK + 1.2, -1.4)], .12, .1, alu) for s in (1, -1)]
bell = prism([(1.95 * math.cos(a), CRANK + .1 + 1.95 * math.sin(a)) for a in np.linspace(-.3, math.pi + .3, 40)], 'z', Z0 - .12, Z0 + .18, alu)
bores = [box((-.5, CRANK + 1.2, -3.1), (.5, CRANK + 1.75, -.2), alu)]
put('engine_block', skirt, *ribs, bell, *bores, *[slab(s, 1.0, 2.25, -.82, .86, Z0, Z1, alu) for s, _ in SIDES], twin=False)
put('core_plugs', *[rod((s * 1.7, CRANK + .75, z), (s * 1.81, CRANK + .75, z), .2, zinc, 24) for s in (1, -1) for z in (-2.85, -.75)], twin=False)
pan = prism([(Z0, CRANK - .35), (Z1 + .9, CRANK - .35), (Z1 + .9, CRANK - .85), (-.9, CRANK - 1.0), (-1.35, CRANK - 1.65), (Z0 + .1, CRANK - 1.75), (Z0, CRANK - 1.5)], 'x', -1.5, 1.5, alu)
put('oil_pan', pan, rounded((-1.74, CRANK - .47, Z0), (1.74, CRANK - .33, Z1 + .9), .1, alu), *[bolt((s * 1.64, CRANK - .47, z), (0, -1, 0), .05, .25) for s in (1, -1) for z in np.linspace(Z0 + .2, Z1 + .7, 8)], twin=False)
DRAIN = V(-.9, CRANK - 1.3, Z0 + .03)                        # at the rear of the pan, pointing back
put('oil_drain_plug', disc(DRAIN, (0, 0, -1), [(-.3, .11), (.01, .11), (.01, .2), (.05, .2)], zinc, 24), tube('tool', [DRAIN + V(0, 0, -.05), DRAIN + V(0, 0, -.19)], .15, zinc, sides=6), twin=False)
for s, side in SIDES:
    lo = slab(s, 2.25, 3.5, -.95, 1.05, -3.6, .0, alu, .05)
    for z in CYL:                                            # the three exhaust ports
        c = bank(s, 2.78, 1.05, z)
        cut(lo, rod(c - bank_dir(s, 0, .6), c + bank_dir(s, 0, .3), .17, dark, 24), first='MANIFOLD')
    put('head' + side, lo, *[slab(s, 2.35, 3.4, 1.0, 1.05, z - .03, z + .03, alu, .02) for z in (-1.08, -2.12)], slab(s, 2.3, 3.45, -.5, .6, -3.64, -3.58, alu), twin=False)
    cover = slab(s, 3.5, 4.0, -.92, 1.0, -3.55, -.02, plastic, .18)
    lid = slab(s, 3.95, 4.18, -.7, .78, -3.4, -.15, plastic, .1)
    for z in CYL:
        for o in (cover, lid):
            cut(o, rod(bank(s, 3.0, 0, z), bank(s, 5, 0, z), .19, plastic, 24), first='MANIFOLD')
    rim = slab(s, 3.48, 3.56, -.99, 1.07, -3.6, .02, plastic, .1)
    for z in CYL:
        cut(rim, rod(bank(s, 3.0, 0, z), bank(s, 5, 0, z), .19, plastic, 24), first='MANIFOLD')
    put('cam_cover' + side, cover, lid, rim, *[head_bolt(s, 3.56, n, z, .05, .25) for n in (-.94, 1.02) for z in (-3.3, -2.1, -1.0, -.25)], twin=False)
front = prism(round_off([(-1.45, CRANK - .8), (1.45, CRANK - .8), (1.72, CRANK + 1.0), (2.1, CRANK + 1.6), (2.62, CRANK + 2.5), (2.35, CRANK + 3.3), (1.0, CRANK + 3.75), (.55, CRANK + 3.0), (-.55, CRANK + 3.0), (-1.0, CRANK + 3.75), (-2.35, CRANK + 3.3), (-2.62, CRANK + 2.5), (-2.1, CRANK + 1.6), (-1.72, CRANK + 1.0)], .2), 'z', .0, .85, alu)
cams = [disc(bank(s, 3.55, n, .8), (0, 0, 1), [(0, .42), (.18, .42), (.22, .36), (.23, .01)], alu, 32) for s, _ in SIDES for n in (-.42, .48)]
put('front_cover', front, *cams, *[bolt((x, y, .85), (0, 0, 1), .06, .3) for s in (1, -1) for x, y in ((s * 1.35, CRANK - .5), (s * 1.58, CRANK + .6), (s * 2.0, CRANK + 1.75), (s * 2.42, CRANK + 2.5), (s * .75, CRANK + 3.4))], twin=False)

# ---- ignition: a coil on each cylinder
for s, side in SIDES:
    coils, boots, screws, plugs, conns = [], [], [], [], []
    d = bank_dir(s, 1, 0)
    for z in CYL:
        p = bank(s, 4.18, 0, z)
        a, b, e = d, bank_dir(s, 0, 1), V(0, 0, 1)
        top = loft('tool', [[tuple(p + d * k + b * x + e * y) for x, y in round_off(rect(-.26, .42, -.19, .19), .06)] for k in (.02, .3)], plastic)
        coils += [top, rod(p - d * .1, p + d * .05, .17, plastic, 20)]
        conns.append(brick(p + d * .17 - b * .24, -b, d, .2, .17, .3, plug_black))
        boots += [rod(p - d * .85, p - d * .08, .11, rubber, 20), rod(p - d * .92, p - d * .8, .13, rubber, 20)]
        screws += bolt(p + d * .3 + b * .34, d, .055, .4)
        q = bank(s, 3.06, 0, z)
        plugs += [disc(q, d, [(-.42, .05), (-.4, .062), (-.02, .062), (0, .11), (.05, .11)], zinc, 20), tube('tool', [q + d * .05, q + d * .17], .1, zinc, sides=6), disc(q + d * .17, d, [(0, .075), (.05, .065), (.3, .05), (.31, .03)], white, 16), rod(q + d * .46, q + d * .53, .028, zinc, 10),
                  tube('tool', [q - d * .42 + b * .045, q - d * .48 + b * .045, q - d * .5 + b * .0], .012, zinc, sides=6)]
    put('coils' + side, *coils, twin=False)
    put('coil_boots' + side, *boots, twin=False)
    put('coil_bolts' + side, *screws, twin=False)
    put('spark_plugs' + side, *plugs, twin=False)
    loom = [tuple(bank(s, 4.35, -.66, z)) for z in (-3.5, *CYL[::-1], .0)]
    put('coil_connectors' + side, *conns, tube('tool', loom, .06, plug_black, sides=10), *[tube('tool', [bank(s, 4.35, -.66, z), bank(s, 4.35, -.5, z)], .035, plug_black, sides=8) for z in CYL], twin=False)

# ---- intake manifold on top, its throttle at the front
IN_Y = CRANK + 3.87
plenum = loft('tool', [[(x * k, IN_Y + y * q, z) for x, y in round_off(rect(-1.0, 1.0, -.42, .5), .3)] for z, k, q in ((-3.0, .8, .8), (-2.8, 1, 1), (-.3, 1, 1), (-.02, .75, .85), (.15, .5, .8))], plastic)
runners = []
for s, side in SIDES:
    for z in CYL:
        runners.append(tube('tool', [(s * .5, IN_Y + .25, z), (s * 1.15, IN_Y + .05, z), tuple(bank(s, 3.45, -1.1, z)), tuple(bank(s, 2.95, -.93, z))], [.3, .3, .26, .24], plastic, sides=18))
fins = [box((-.95, IN_Y + .45, z - .03), (.95, IN_Y + .58, z + .03), plastic) for z in np.arange(-2.7, -.3, .35)]
put('intake_manifold', plenum, *runners, *fins, disc((0, IN_Y + .02, .1), (0, 0, 1), [(0, .42), (.3, .42), (.3, .48), (.42, .48)], plastic, 32), twin=False)
put('intake_bolts', *[bolt((s * .72, IN_Y + .52, z), (0, 1, 0), .06, .5) for s in (1, -1) for z in (-2.9, -2.1, -1.07, -.3)], twin=False)
throttle = [disc((0, IN_Y + .02, .52), (0, 0, 1), [(0, .46), (.5, .46), (.5, .4), (.62, .4), (.62, .34), (.05, .33), (.04, .01)], alu, 36), soft_box((.4, IN_Y - .32, .55), (.9, IN_Y + .38, .98), .08, plastic)]
put('throttle_body', *throttle, twin=False)
put('fuel_rails', *[tube('tool', [bank(s, 3.2, -1.18, -3.2), bank(s, 3.2, -1.18, -.2)], .09, steel, sides=14) for s, _ in SIDES], *[rod(bank(s, 2.9, -.9, z + .3), bank(s, 3.2, -1.18, z + .3), .07, steel, 12) for s, _ in SIDES for z in CYL],
    tube('tool', [bank(1, 3.2, -1.18, -3.2), (1.1, CRANK + 3.0, -3.55), (.0, CRANK + 2.95, -3.66), (-1.1, CRANK + 3.0, -3.55), bank(-1, 3.2, -1.18, -3.2)], .07, steel, sides=10), twin=False)
PUMP = bank(1, 4.15, .1, -3.25)
pump = [disc(PUMP, bank_dir(1, 1, 0), [(0, .36), (.18, .36), (.18, .28), (.5, .28), (.5, .2), (.62, .2), (.63, .01)], alu, 28), plug(PUMP + bank_dir(1, .35, .2), bank_dir(1, .2, 1), (0, 1, 0), .2, .16, .26)]
put('fuel_pump', *pump, tube('tool', [PUMP + bank_dir(1, .4, -.2), PUMP + bank_dir(1, .5, -.8), bank(1, 3.6, -1.3, -3.3), bank(1, 3.2, -1.18, -3.15)], .06, steel, sides=10), twin=False)
put('fuel_pump_shield', soft_box(PUMP + V(-.5, .16, -.3), PUMP + V(.35, .95, .42), .12, black), twin=False)
# the crankcase vent from the left cover to the air pipe, with a quick connector at each end
VENT = [bank(1, 4.2, .55, -.45), bank(1, 4.5, .6, -.35), (3.05, CRANK + 4.35, .8), (3.26, CRANK + 3.75, 2.15), (3.2, CRANK + 3.72, 2.35)]
put('vent_tube', tube('tool', VENT, .12, plastic), rod(VENT[0], VENT[1], .17, blue_clip, 18), rod(mean(VENT[2], VENT[3], .6), VENT[3], .17, blue_clip, 18), twin=False)
cap = bank(1, 4.18, -.45, -.33)
put('oil_filler_cap', disc(cap, bank_dir(1, 1, 0), [(-.05, .2), (.12, .2), (.12, .3), (.28, .3), (.32, .24), (.33, .01)], black, 24), brick(cap + bank_dir(1, .3, 0), bank_dir(1, 1, 0), (0, 0, 1), .1, .5, .1, black), twin=False)
DIP = [(1.75, CRANK - .32, -.35), (1.95, CRANK - .3, -.35), (2.1, CRANK + .5, -.2), (2.35, CRANK + 1.25, .05), bank(1, 3.2, 1.3, .2), bank(1, 4.35, 1.28, .15)]
put('dipstick', tube('tool', DIP, .06, steel, sides=10), disc(DIP[-1], (0, 1, 0), [(0, .1), (.1, .1), (.1, .15), (.22, .15)], amber, 16), tube('tool', [V(*DIP[-1]) + V(0, .2, -.13), V(*DIP[-1]) + V(0, .42, 0), V(*DIP[-1]) + V(0, .2, .13)], .045, amber, sides=8), twin=False)
lid_y = CRANK + 4.75
cover = loft('tool', [[(x * k, y + b * max(0, 1 - (x / 2.3) ** 2), z * q - 1.35) for x, z in round_off(rect(-2.35, 2.35, -1.55, 1.75), .5, 9)] for y, k, q, b in ((lid_y - .5, 1.0, 1.0, .0), (lid_y - .15, 1.0, 1.0, .22), (lid_y, .95, .94, .3), (lid_y + .06, .8, .8, .3), (lid_y + .07, .3, .3, .3))], plastic)
inside = loft('tool', [[(x * k, y, z * q - 1.35) for x, z in round_off(rect(-2.28, 2.28, -1.48, 1.68), .45, 9)] for y, k, q in ((lid_y - 1, 1, 1), (lid_y - .2, 1, 1), (lid_y - .08, .9, .9))], plastic)
cut(cover, inside)
cut(cover, rod(V(1.95, lid_y - 1, .05), V(1.95, lid_y + 1, .05), .42, plastic))
put('engine_cover', cover, *[box((x - .05, lid_y + .15, -2.2), (x + .05, lid_y + .36 - abs(x) * .12, -.3), plastic) for x in (-.8, .8)], twin=False)

# ---- lubrication: the filter on its cooler, left front
FIL = V(1.7, CRANK - .12, -.75)
fd = V(.87, -.42, .26) / np.linalg.norm(V(.87, -.42, .26))
put('oil_filter_adapter', soft_box((1.55, CRANK - .55, -1.15), (1.98, CRANK + .5, -.3), .08, alu), *[bolt((1.98, y, z), (1, 0, 0), .055, .4) for y, z in ((CRANK + .38, -1.0), (CRANK + .38, -.45), (CRANK - .42, -1.02))], twin=False)
put('oil_cooler', *[disc(FIL + fd * (.3 + k * .085), fd, [(0, .36), (.06, .36)], alu, 32) for k in range(5)], disc(FIL + fd * .2, fd, [(0, .3), (.62, .3)], alu, 32), twin=False)
F0 = FIL + fd * .83
put('oil_filter', disc(F0, fd, [(0, .3), (.03, .385), (.1, .39), (.82, .39), (.9, .36), (.96, .28), (.97, .01)], m.material('filter', (.75, .76, .78), .3, .35), 40), *[brick(F0 + fd * .78 + V(0, 0, 0), fd, (0, 1, 0), .01, .01, .01, zinc)], twin=False)

# ---- the front drive
start('front')
BELT_Z, AC_Z = 1.72, 1.3
GEN, WP, TEN, AC = (2.85, CRANK + 1.05), (0, CRANK + 1.85), (1.98, CRANK + .18), (-2.5, CRANK - .25)
put('crank_pulley', pulley((0, CRANK, BELT_Z), .85, .5, black, 6), pulley((0, CRANK, AC_Z), .8, .3, black, 4), rod((0, CRANK, .8), (0, CRANK, AC_Z), .35, steel, 28), bolt((0, CRANK, BELT_Z + .1), (0, 0, 1), .17, .6), twin=False)
put('accessory_belt', belt([(0, CRANK, .85, 1), (*TEN, .36, -1), (*GEN, .3, 1), (*WP, .72, 1)], BELT_Z, .42), twin=False)
put('ac_belt', belt([(0, CRANK, .8, 1), (*WP, .01, 1), (*AC, .58, 1)][::2], AC_Z, .26), twin=False)
ten = [pulley((*TEN, BELT_Z), .36, .44, black, 1, .12), bolt((*TEN, BELT_Z + .22), (0, 0, 1), .1, .3), tube('tool', [(*TEN, 1.3), (1.6, CRANK + .7, 1.28)], [.24, .3], alu, .14), disc((1.6, CRANK + .7, .83), (0, 0, 1), [(0, .32), (.52, .32), (.56, .25)], alu, 32)]
put('belt_tensioner', *ten, twin=False)
put('tensioner_bolts', *[bolt((1.6 + dx, CRANK + .7 + dy, 1.0), (0, 0, 1), .07, .5) for dx, dy in ((-.42, -.1), (.1, .42))], twin=False)
gen = [disc((*GEN, .12), (0, 0, 1), [(0, .4), (.06, .6), (.25, .64), (1.05, .64), (1.2, .55), (1.28, .3), (1.5, .14)], alu, 40), pulley((*GEN, BELT_Z), .3, .44, black, 6, .12)]
for i in range(12):
    a = 2 * math.pi * i / 12
    cut(gen[0], box((GEN[0] + .48 * math.cos(a) - .05, GEN[1] + .48 * math.sin(a) - .05, 1.1), (GEN[0] + .48 * math.cos(a) + .05, GEN[1] + .48 * math.sin(a) + .05, 1.5), dark), first='MANIFOLD')
put('generator', *gen, box((1.7, GEN[1] - .18, .3), (2.35, GEN[1] + .05, .8), alu), soft_box((GEN[0] - .2, GEN[1] + .5, .15), (GEN[0] + .25, GEN[1] + .8, .5), .05, plastic), twin=False)
# the coolant pump, bolted to the front cover, and its pulley
wp = flange((*WP, .85), (0, 0, 1), (0, 1, 0), [(.62 * math.cos(a), .62 * math.sin(a)) for a in np.radians([20, 75, 130, 180, 235, 285, 335])], .15, .14, alu)
volute = [tube('tool', [(*(np.array(WP) + np.array([math.cos(a), math.sin(a)]) * (.44 - .03 * k)), 1.03) for k, a in enumerate(np.linspace(2.2, 7.4, 16))], list(np.linspace(.12, .2, 16)), alu, sides=14, bend=False), disc((*WP, .95), (0, 0, 1), [(0, .5), (.2, .48), (.32, .2), (.62, .18), (.63, .3), (.69, .3)], alu, 36),
          tube('tool', [(.45, CRANK + 2.15, 1.05), (.55, CRANK + 2.55, 1.05), (.42, CRANK + 2.95, 1.08)], [.2, .2, .22], alu)]
put('water_pump', wp, *volute, twin=False)
put('water_pump_gasket', tube('tool', [(WP[0] + .6 * math.cos(a), WP[1] + .6 * math.sin(a), .852) for a in np.linspace(0, 2 * math.pi - .05, 40)], .03, orange, sides=8, bend=False), twin=False)
put('water_pump_bolts', *[bolt((WP[0] + .66 * math.cos(a), WP[1] + .66 * math.sin(a), .99), (0, 0, 1), .06, .5) for a in np.radians([20, 75, 130, 180, 235, 285, 335])], twin=False)
pl = pulley((*WP, BELT_Z), .72, .44, steel, 6, .3, .26)
put('water_pump_pulley', pl, twin=False)
put('water_pump_pulley_bolts', *[bolt((WP[0] + .3 * math.cos(a), WP[1] + .3 * math.sin(a), 1.68), (0, 0, 1), .07, .25) for a in np.radians([45, 135, 225, 315])], twin=False)
# the new pump of the repair kit has a pulley with three bolts. It only shows in the steps that fit it
put('water_pump_pulley_new', pulley((*WP, BELT_Z), .72, .44, zinc, 6, .3, .26), twin=False)
put('water_pump_pulley_bolts_new', *[bolt((WP[0] + .3 * math.cos(a), WP[1] + .3 * math.sin(a), 1.68), (0, 0, 1), .07, .25) for a in np.radians([90, 210, 330])], twin=False)
# the thermostat housing above it, with four necks, and the thermostat under its inlet on the left
TH = V(.35, CRANK + 2.98, 1.05)
body = [soft_box(TH + V(-.75, -.3, -.28), TH + V(.55, .3, .3), .12, alu), flange(TH + V(-.1, 0, -.3), (0, 0, 1), (0, 1, 0), [(-.72, .3), (.6, .3), (.6, -.3), (-.72, -.3)], .12, .1, alu)]
necks = [((-.5, .05, .1), (-1.2, .2, .55), .22), ((-.6, -.12, -.05), (-1.15, -.2, -.15), .13), ((.35, .2, .0), (.75, .62, .1), .1)]
for a, b, r in necks:                                        # upper radiator hose, heater, degas bottle
    d = V(*b) - V(*a)
    body += [rod(TH + V(*a), TH + V(*b), r, alu, 24), rod(TH + V(*b) - d * .16, TH + V(*b) - d * .05, r + .035, alu, 24)]
put('thermostat_housing', *body, rod(TH + V(-.1, 0, -.35), TH + V(-.1, 0, -.2), .25, alu, 24), twin=False)
put('thermostat_housing_bolts', *[bolt(TH + V(-.1 + x, y, -.2), (0, 0, 1), .06, .5) for x, y in ((-.72, .3), (.6, .3), (.6, -.3), (-.72, -.3))], twin=False)
put('thermostat_housing_gasket', tube('tool', [TH + V(-.1 + .3 * math.cos(a), .3 * math.sin(a), -.31) for a in np.linspace(0, 2 * math.pi - .05, 30)], .03, orange, sides=8, bend=False), twin=False)
TS = TH + V(.55, -.02, .02)                                  # the thermostat's seat, facing left
put('thermostat', disc(TS, (1, 0, 0), [(-.3, .1), (-.24, .16), (-.02, .2), (0, .29), (.03, .29), (.04, .2), (.14, .12), (.2, .04)], copper, 28), helix(TS + V(-.3, 0, 0), TS + V(-.02, 0, 0), .2, .018, 4, zinc), twin=False)
put('thermostat_seal', tube('tool', [TS + V(.02, .29 * math.cos(a), .29 * math.sin(a)) for a in np.linspace(0, 2 * math.pi - .08, 30)], .03, orange, sides=8, bend=False), twin=False)
put('coolant_inlet', flange(TS + V(.05, 0, 0), (1, 0, 0), (0, 1, 0), [(-.36, 0), (.36, 0)], .15, .1, alu), rod(TS + V(.06, 0, 0), TS + V(.25, 0, 0), .3, alu, 28), tube('tool', [TS + V(.2, 0, 0), TS + V(.5, -.03, .05), TS + V(.72, -.22, .15), TS + V(.85, -.5, .25)], [.27, .25, .23, .23], alu, sides=22), twin=False)
put('coolant_inlet_bolts', *[bolt(TS + V(.15, 0, z), (1, 0, 0), .06, .4) for z in (-.38, .38)], twin=False)
# a pipe through the valley to the crossover at the back of both heads
XO = V(0, CRANK + 2.15, -3.5)
put('coolant_inlet_pipe', tube('tool', [(.1, TH[1] - .1, .8), (.1, CRANK + 2.55, .4), (.05, CRANK + 2.3, -.5), (0, CRANK + 2.25, -3.3)], .17, alu, sides=20), twin=False)
xo = [tube('tool', [bank(1, 2.95, -.55, -3.66), (.75, XO[1] + .35, -3.72), (0, XO[1] + .2, -3.72), (-.75, XO[1] + .35, -3.72), bank(-1, 2.95, -.55, -3.66)], .2, alu, sides=20), rod((0, XO[1] + .15, -3.72), (0, XO[1] + .1, -3.25), .2, alu, 20)]
xo += [flange(bank(s, 2.95, -.55, -3.64), (0, 0, -1), (0, 1, 0), [(0, .28), (0, -.2)], .14, .1, alu) for s, _ in SIDES] + [rod((.35, XO[1] + .3, -3.75), (.45, XO[1] + .75, -3.95), .12, alu, 18)]
put('coolant_crossover', *xo, twin=False)
put('coolant_crossover_bolts', *[bolt(bank(s, 2.95, -.55, -3.74) + V(0, y, 0), (0, 0, -1), .06, .4) for s, y in ((1, .3), (-1, .3), (1, -.22))], twin=False)
# the A/C compressor, right front, low
ac = [disc((*AC, -.45), (0, 0, 1), [(0, .3), (.1, .5), (.25, .52), (1.2, .52), (1.35, .42), (1.5, .3)], alu, 36), pulley((*AC, AC_Z), .58, .3, black, 4, .3), disc((*AC, AC_Z + .1), (0, 0, 1), [(0, .3), (.1, .34), (.14, .2), (.15, .01)], steel, 24)]
AC_BOLTS = [(AC[0] + .1, AC[1] + .62, .75), (AC[0] + .1, AC[1] - .62, .75), (AC[0] - .05, AC[1] + .1, -.62)]
ac += [tube('tool', [(AC[0], AC[1], .6), AC_BOLTS[0]], [.3, .13], alu, .15), tube('tool', [(AC[0], AC[1], .6), AC_BOLTS[1]], [.3, .13], alu, .15), box((AC[0] - .2, AC[1] - .1, -.65), (AC[0] + .6, AC[1] + .25, -.4), alu), *[rod(V(*q) + V(.0, 0, -.05), (-1.6, q[1] * .4 + (CRANK - .2) * .6, .45 if q[2] > 0 else -.55), .12, alu, 14) for q in AC_BOLTS]]
put('ac_compressor', *ac, rod((AC[0], AC[1] + .45, .1), (AC[0], AC[1] + .72, .1), .2, alu, 20), twin=False)
put('ac_compressor_bolts', *[bolt(V(*q) + V(-.1, 0, 0), (-1, 0, 0), .07, .9) for q in AC_BOLTS], twin=False)

# ---- engine mounts
start('engine_mounts')
put('engine_mount', soft_box((2.6, CRANK - 1.35, -1.5), (3.35, CRANK - .8, -.7), .12, rubber), box((1.7, CRANK - .8, -1.45), (3.3, CRANK - .68, -.75), steel), box((1.72, CRANK - .8, -1.4), (1.86, CRANK - .1, -.8), steel), box((2.5, CRANK - 1.45, -1.55), (3.75, CRANK - 1.33, -.65), steel), *bolt((3.0, CRANK - .68, -1.1), (0, 1, 0), .1, .3))

print({k: len(v) for k, v in groups.items()})
pics('engine', ((11, 14, 9), (0, 8.2, -1)), ((-11, 11, 7), (0, 8, -1)), ((0, 9.5, 14), (0, 8, 0)), ((-8, 13, -12), (0, 8, -2)))
for g in groups:
    finish(g)
