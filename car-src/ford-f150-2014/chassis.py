"""Frame, cab mounts, suspension, brakes, steering gear, driveline, transmission, fuel tank and exhaust. Mostly estimates, see README.md."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *  # noqa: E402,F403

silver = m.material('rotor', (.45, .45, .46), .85, .35)
# ---- frame
start('frame')
RAIL = [(4.0, 5.63, 8.4), (4.0, 5.63, 4), (4.0, 5.55, 1.5), (4.05, 5.5, -.5), (4.2, 5.35, -3.5), (4.35, 5.3, -6.5), (4.45, 5.3, -10), (4.45, 5.3, -27.5), (4.45, 5.55, -30), (4.45, 6.45, -33), (4.45, 6.85, -36), (4.45, 6.75, -39), (4.45, 6.2, -42.5), (4.45, 6.1, -47.6)]
rail_y = lambda z: float(np.interp(-z, [-p[2] for p in RAIL], [p[1] for p in RAIL]))
rail_x = lambda z: float(np.interp(-z, [-p[2] for p in RAIL], [p[0] for p in RAIL]))
W, H = .7, 1.34
pieces = []
for s in (1, -1):
    pieces.append(beam([(s * x, y, z) for x, y, z in RAIL], W, H, frame_black))
    pieces += [box((min(s * 2.45, s * 3.9), 4.72, -1.6), (max(s * 2.45, s * 3.9), 4.86, -.6), frame_black), tube('tool', [(s * 3.75, 5.4, -1.1), (s * 3.3, 4.79, -1.1)], .2, frame_black, .35)]      # the engine mount's shelf
    pieces += [tube('tool', [(s * 4.2, 6.1, .1), (s * 5.1, 7.4, .1), (s * 5.55, 8.35, .1)], [.45, .4, .4], frame_black, .6), rod((s * 5.6, 8.3, .1), (s * 5.6, 8.5, .1), .78, frame_black, 32)]      # the top of the front shock
    pieces += [box((min(s * 3.5, s * 4.5), 3.95, z - .22), (max(s * 3.5, s * 4.5), 4.95, z + .22), frame_black) for z in (1.35, -1.35)]
    pieces += [tube('tool', [(s * 4.2, 6.2, z), (s * 4.55, 6.85, z)], .25, frame_black) for z in (.75, -.75)]
    for z in (-5.42, -15.5, -26.5):                          # the shelf of each cab mount
        pieces.append(loft('tool', [[(s * 4.6, rail_y(z) + y, z + q) for y, q in ((-.55, -.5), (-.55, .5), (.35, .6), (.35, -.6))], [(s * 6.55, 5.62 + y, z + q) for y, q in ((-.06, -.42), (-.06, .42), (.05, .42), (.05, -.42))]], frame_black))
    pieces += [box((min(s * 4.1, s * 4.8), rail_y(z) + .5, z - .3), (max(s * 4.1, s * 4.8), 7.74, z + .3), frame_black) for z in (-31, -35.4, -40, -44.5)]      # and of the box
    pieces += [box((min(s * 4.6, s * 5.9), 5.0, -31.75), (max(s * 4.6, s * 5.9), 5.9, -31.25), frame_black), box((min(s * 4.6, s * 5.9), 6.0, -42.9), (max(s * 4.6, s * 5.9), 6.6, -42.4), frame_black)]
    pieces.append(box((min(s * 3.3, s * 4.15), 4.35, -9.45), (max(s * 3.3, s * 4.15), 4.75, -8.75), frame_black))
for z, y, h in ((5.6, 5.1, .7), (1.35, 4.15, .4), (-20.5, 6.15, .35), (-30.0, 6.2, .45), (-39.5, 6.9, .4), (-47.2, 6.1, .6)):
    pieces.append(beam([(-4, y, z), (4, y, z)], .55, h, frame_black, 'x'))
pieces.append(beam([(-4, 4.15, -1.35), (-1.9, 4.05, -1.35)], .4, .35, frame_black, 'x'))
put('frame', *pieces, twin=False)
put('transmission_crossmember', beam([(-4.0, 4.28, -9.1), (-2.6, 4.18, -9.1), (2.6, 4.18, -9.1), (4.0, 4.28, -9.1)], .65, .2, frame_black, 'x'), *[box((min(s * 3.3, s * 4.1), 4.2, -9.42), (max(s * 3.3, s * 4.1), 4.36, -8.78), frame_black) for s in (1, -1)], twin=False)
put('transmission_crossmember_bolts', *[bolt((s * x, 4.2, -9.1), (0, -1, 0), .1, .5) for s in (1, -1) for x in (3.5, 3.9)], twin=False)
put('transmission_mount', soft_box((-.75, 4.28, -9.4), (.75, 4.62, -8.8), .08, rubber), *[nut((x, 4.08, -9.1), (0, -1, 0), .1, .12, .1) for x in (-.4, .4)], twin=False)

# ---- the eight mounts that carry the cab and the front sheet metal
start('mounts')
for i, z in enumerate((-5.42, -15.5, -26.5), 1):
    p = V(5.85, 0, z)
    put(f'body_mount_{i}', disc((5.85, 5.66, z), (0, 1, 0), [(0, .55), (.1, .56), (.35, .5), (.55, .44), (.66, .42), (.7, .42)], rubber, 32), disc((5.85, 5.53, z), (0, -1, 0), [(0, .42), (.25, .42), (.28, .38)], rubber, 32), rod((5.85, 6.36, z), (5.85, 6.42, z), .46, steel, 28), rod((5.85, 5.2, z), (5.85, 5.26, z), .44, steel, 28),
        flange((5.85, 5.66, z), (0, 1, 0), (0, 0, 1), [(0, .0)], .5, .06, steel))
    put(f'body_mount_nuts_{i}', *[nut((5.85 + dx, 5.69, z), (0, 1, 0), .08, .11, .1) for dx in (-.68, .52)])
    put(f'body_bolt_{i}', *bolt((5.85, 5.19, z), (0, -1, 0), .15, 1.55, steel), disc((5.85, 5.19, z), (0, -1, 0), [(0, .28), (.04, .28)], steel, 24))
    put(f'cage_nut_{i}', box((5.65, 6.72, z - .2), (6.05, 6.9, z + .2), steel), rod((5.85, 6.7, z), (5.85, 6.78, z), .14, steel, 16))
put('front_mount', disc((4.0, 6.3, 6.15), (0, 1, 0), [(0, .48), (.3, .46), (.52, .4)], rubber, 32), rod((4.0, 6.82, 6.15), (4.0, 6.86, 6.15), .42, steel, 28))
put('front_mount_bolt', *bolt((4.0, 4.93, 6.15), (0, -1, 0), .14, 2.35, steel), disc((4.0, 4.96, 6.15), (0, -1, 0), [(0, .26), (.04, .26)], steel, 24))

# ---- front suspension, left
start('front_corner')
BJL, BJU = (7.75, 3.15, 0), (6.95, 6.75, -.15)
lca = [tube('tool', [(4.0, 4.35, z), (5.6, 3.95, z * .75), (7.3, 3.25, z * .15)], [.3, .28, .3], frame_black, .22) for z in (1.35, -1.35)] + [rod((4.0, 4.35, z - .35), (4.0, 4.35, z + .35), .26, frame_black, 24) for z in (1.35, -1.35)] + [rod(V(*BJL) + V(-.35, .0, 0), V(*BJL) + V(-.0, .25, 0), .3, steel, 24), box((4.9, 3.9, -.95), (5.9, 4.12, .95), frame_black)]
put('front_lower_arm', *lca)
uca = [tube('tool', [(4.55, 6.85, z), (5.7, 6.95, z * 1.05), (6.75, 6.85, -.15 + z * .2)], .2, frame_black, .15) for z in (.75, -.75)] + [rod((4.55, 6.85, z - .28), (4.55, 6.85, z + .28), .2, frame_black, 20) for z in (.75, -.75)] + [rod((6.75, 6.95, -.15), (6.95, 6.55, -.15), .22, steel, 20)]
put('front_upper_arm', *uca)
put('front_shock', rod((5.45, 4.0, .1), (5.55, 6.3, .1), .3, steel, 28), rod((5.55, 6.3, .1), (5.6, 8.3, .1), .1, chrome, 16), rod((5.45, 4.1, -.45), (5.45, 4.1, .65), .17, steel, 18), disc((5.5, 5.0, .1), (0, 1, 0), [(0, .3), (.05, .72), (.1, .72)], steel, 32))
put('front_spring', helix((5.5, 5.15, .1), (5.6, 8.28, .1), .6, .09, 6.5, black))
kn = [tube('tool', [BJL, (7.85, 3.6, 0), (7.75, 4.4, .1), (7.5, 5.4, 0), (7.15, 6.2, -.1), BJU], [.2, .32, .38, .28, .24, .2], iron), rod((7.6, TIRE, 0), (8.05, TIRE, 0), .75, iron, 32), tube('tool', [(7.8, 3.7, .3), (7.6, 4.15, 1.0), (7.35, 4.25, 1.55)], [.25, .2, .17], iron)]
put('front_knuckle', *kn)


def brake(name, z, back):
    """Rotor, hub and caliper. `back`: which side of the axle the caliper sits on."""
    c = (TIRE, z)
    r = 1.75
    ro = [lathe([(.95, x0), (r, x0), (r, x0 + .13), (.95, x0 + .13)], *c, silver, 72) for x0 in (8.02, 8.24)] + [lathe([(.3, 8.66), (.98, 8.66), (1.0, 8.6), (1.0, 8.02), (.9, 8.02), (.9, 8.58), (.3, 8.6)], *c, silver, 64), lathe([(.98, 8.13), (1.2, 8.13), (1.2, 8.26), (.98, 8.26)], *c, silver, 48)]
    for i in range(36):
        a = 2 * math.pi * i / 36
        ro.append(loft('tool', [[(x, c[0] + q * math.sin(a + d), c[1] + q * math.cos(a + d)) for q, d in ((1.05, -.02), (r - .02, -.012), (r - .02, .012), (1.05, .02))] for x in (8.13, 8.26)], silver))
    put(name + '_rotor', *ro)
    hub = [disc((8.0, *c), (1, 0, 0), [(0, .6), (.3, .6), (.55, .8), (.66, .8), (.67, .36), (.95, .35), (.97, .3)], steel, 40)]
    hub += [rod((8.6, c[0] + .675 * math.sin(a), c[1] + .675 * math.cos(a)), (9.2, c[0] + .675 * math.sin(a), c[1] + .675 * math.cos(a)), .07, zinc, 14) for a in np.radians(60 + 60 * np.arange(6))]
    put(name + '_hub', *hub)
    a0 = 180 if back < 0 else 0
    ca = [sweep([(1.15, 8.42), (2.0, 8.42), (2.05, 8.6), (1.95, 8.72), (1.3, 8.72), (1.15, 8.62)], *c, a0 - 32, a0 + 32, alu), sweep([(1.15, 7.98), (2.0, 7.98), (2.05, 7.7), (1.9, 7.45), (1.3, 7.45), (1.15, 7.6)], *c, a0 - 30, a0 + 30, alu), sweep([(1.82, 7.9), (2.05, 7.9), (2.05, 8.5), (1.82, 8.5)], *c, a0 - 24, a0 + 24, alu)]
    ca += [sweep([(1.15, x0), (1.72, x0), (1.72, x0 + .07), (1.15, x0 + .07)], *c, a0 - 26, a0 + 26, black) for x0 in (7.95, 8.37)]
    put(name + '_caliper', *ca)
    put(name + '_brake_hose', tube('tool', [(7.5, c[0] + .4, c[1] + back * 1.45), (7.1, c[0] + 1.3, c[1] + back * 1.35), (5.9, c[0] + 2.2, c[1] + back * 1.3), (4.4 if z > -5 else 4.8, 5.85 if z > -5 else 6.9, c[1] + back * 1.3)], .07, rubber, sides=12))


brake('front', 0, -1)
# ---- steering gear in front of the axle, with its motor
RZ, RY = 1.95, 4.62
put('steering_gear', rod((-3.1, RY, RZ), (3.1, RY, RZ), .24, alu, 28), disc((-1.9, RY + .05, RZ + .5), (1, 0, 0), [(-.7, .35), (-.6, .42), (.6, .42), (.65, .3)], black, 32), soft_box((-1.35, RY - .35, RZ - .3), (-.9, RY + .4, RZ + .75), .08, alu), rod((3.0, RY, RZ), (3.12, RY + .5, RZ), .2, alu, 20), *[box((x - .25, RY - .5, RZ - .75), (x + .25, RY - .15, RZ + .1), alu) for x in (-2.7, 2.5)], twin=False)
put('tie_rod', tube('tool', [(3.0, RY, RZ), (3.3, RY, RZ), (4.5, RY - .05, RZ - .03)], [.3, .3, .16], rubber), rod((4.4, RY - .05, RZ - .03), (6.6, RY - .22, RZ - .25), .09, steel, 16), tube('tool', [(6.4, RY - .21, RZ - .23), (7.35, RY - .33, RZ - .4)], .15, steel), rod((7.35, RY - .6, RZ - .4), (7.35, RY - .1, RZ - .4), .17, steel, 18))

# ---- front axle
start('driveline')
DX = 2.1
put('front_differential', disc((DX, 4.1, .05), (0, 0, 1), [(-1.1, .3), (-.8, .35), (-.55, .62), (-.1, .74), (.3, .74), (.55, .6), (.62, .5)], alu, 32), rod((DX - .2, 4.1, .05), (DX + .95, 4.1, .05), .32, alu, 24), rod((-2.3, 4.1, .05), (DX, 4.1, .05), .24, alu, 24), disc((-2.5, 4.1, .05), (1, 0, 0), [(0, .32), (.3, .32), (.4, .24)], alu, 24), box((-2.3, 4.0, -1.3), (-1.95, 4.3, .1), alu), box((DX - .2, 4.1, .4), (DX + .2, 4.35, 1.3), alu), twin=False)
for s, side, x0 in ((1, '_left', DX + .95), (-1, '_right', -2.5)):
    bell_ = lambda x, d: disc((x, 4.08, 0), (d, 0, 0), [(0, .36), (.15, .38), (.22, .33), (.3, .36), (.37, .3), (.45, .32), (.52, .25), (.6, .26), (.68, .16)], rubber, 28)
    put('front_halfshaft' + side, bell_(x0, s), bell_(s * 7.7, -s), rod((x0 + s * .5, 4.08, 0), (s * 7.2, 4.08, 0), .12, steel, 18), rod((s * 7.6, TIRE, 0), (s * 8.95, TIRE, 0), .2, steel, 24), twin=False)
put('transmission', *[disc((-2.14, 5.82, -3.75), (0, 0, 1), [(0, .8), (.5, .8)], alu, 32)], loft('tool', [[(r * math.cos(a) * k, 6.38 + dy + r * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 40, endpoint=False)] for z, r, k, dy in ((-3.55, 1.95, 1, 0), (-3.9, 1.9, 1, 0), (-4.9, 1.5, 1, -.05), (-5.3, 1.22, 1, -.1), (-8.2, 1.1, 1, -.15), (-9.3, .9, 1, -.25), (-9.5, 1.0, 1, -.3))], alu), *[box((-.06, 7.3, -8.2), (.06, 7.55, -5.2), alu), box((-1.28, 6.1, -8.3), (-1.1, 6.25, -5.3), alu), box((1.1, 6.1, -8.3), (1.28, 6.25, -5.3), alu)], soft_box((-.35, 4.55, -9.4), (.35, 5.5, -8.8), .05, alu), twin=False)
put('transmission_pan', rounded((-1.15, 4.72, -8.6), (1.15, 5.15, -5.3), .2, black), rounded((-1.3, 5.12, -8.75), (1.3, 5.24, -5.15), .2, alu), box((-1.15, 5.2, -8.5), (1.15, 5.6, -5.4), alu), twin=False)
put('transfer_case', loft('tool', [[(x * k + .9 * (1 - k), 5.85 + (y - 5.85) * k, z) for x, y in round_off([(-1.0, 5.3), (.6, 4.4), (2.7, 4.35), (2.9, 5.5), (1.0, 7.0), (-.8, 7.05)], .6)] for z, k in ((-9.5, .9), (-9.65, 1), (-10.9, 1), (-11.1, .88))], alu), disc((0, 6.1, -11.0), (0, 0, -1), [(0, .6), (.3, .5), (.9, .38), (1.1, .38)], alu, 28), rod((DX, 5.0, -9.0), (DX, 5.0, -9.7), .33, alu, 24), soft_box((-.9, 4.55, -10.8), (.2, 5.3, -10.0), .1, black), twin=False)
yoke = lambda p, d, r: [disc(p, d, [(0, r), (.12, r), (.2, r * .6), (.5, r * .5), (.55, r * .75), (.75, r * .75)], steel, 24)]
put('front_driveshaft', *yoke((DX, 5.0, -9.0), (0, -.1, 1), .32), *yoke((DX, 4.12, -1.05), (0, .1, -1), .32), rod((DX, 4.93, -8.4), (DX, 4.18, -1.6), .17, steel, 24), twin=False)
put('rear_driveshaft', *yoke((0, 6.08, -12.05), (0, -.08, -1), .4), *yoke((0, 4.25, -34.85), (0, .08, 1), .4), rod((0, 6.0, -12.7), (0, 4.32, -34.2), .42, alu, 32), twin=False)
put('splash_shield', loft('tool', [[(x, y + k, z) for x, z in round_off(rect(-3.3, 3.3, 2.5, 7.2), .4)] for k, y in ((0, 4.0), (.07, 4.0))], plastic), *[rod((s * 2.9, 4.0, z), (s * 2.9, 4.75, z), .09, plastic, 12) for s in (1, -1) for z in (5.6,)], *[rod((s * 2.9, 3.95, z), (s * 2.9, 4.1, z), .15, black, 14) for s in (1, -1) for z in (2.9, 5.6)], twin=False)
skid = prism([(2.3, 3.55), (2.3, 3.63), (-1.9, 3.63), (-2.9, 3.93), (-2.9, 3.85), (-1.9, 3.55)], 'x', -3.0, 3.0, steel)
for x in (-1.6, 0, 1.6):
    cut(skid, prism(round_off(rect(x - .25, x + .25, -1.2, .9), .2), 'y', 3, 4.5))
put('skid_plate', skid, twin=False)
put('skid_plate_bolts', *[[*bolt((s * 2.75, 3.55 if z > 0 else 3.84, z), (0, -1, 0), .1, .2), rod((s * 2.75, 3.6 if z > 0 else 3.9, z), (s * 2.75, 4.1, z * .7 if z > 0 else -1.6), .12, steel, 14)] for s in (1, -1) for z in (2.0, -2.7)], twin=False)

# ---- rear axle on leaf springs
start('rear_corner')
AZ = -BASE
ax = [tube('tool', [(-8.05, TIRE, AZ), (-1.3, TIRE, AZ), (1.3, TIRE, AZ), (8.05, TIRE, AZ)], .36, frame_black, sides=28, bend=False), disc((-.1, TIRE, AZ + .9), (0, 0, -1), [(-1.0, .3), (-.6, .4), (-.1, .75), (.5, 1.0), (1.2, 1.02), (1.3, 1.0), (1.6, .7), (1.65, .1)], frame_black, 36), *[box((s * 5.35 - .35, TIRE + .2, AZ - .45), (s * 5.35 + .35, TIRE + .5, AZ + .45), frame_black) for s in (1, -1)]]
put('rear_axle', *ax, twin=False)
leaf = lambda z, k: (TIRE + .55 + .16 * k + 1.35 * abs((z - AZ) / 5.5) ** 2 * .75)
leaves = []
for k, half in enumerate((5.4, 4.2, 3.0)):
    zs = np.linspace(AZ - half, AZ + half, 24)
    leaves.append(beam([(5.35, leaf(z, 2 - k) + .05, z) for z in zs], .32, .11, frame_black))
ends = [rod((5.15, leaf(z, 2) + .05, z), (5.55, leaf(z, 2) + .05, z), .18, frame_black, 20) for z in (AZ - 5.45, AZ + 5.4)]
put('rear_leaf_spring', *leaves, *ends, tube('tool', [(5.35, leaf(AZ - 5.45, 2), AZ - 5.45), (5.35, 6.35, AZ - 5.9)], .1, steel, .25), *[tube('tool', [(5.35 + x, TIRE + .95, AZ + z), (5.35 + x, TIRE + .2, AZ + z), (5.35 + x, TIRE - .42, AZ + z)], .055, zinc, sides=10) for x in (-.24, .24) for z in (-.3, .3)], box((5.0, TIRE - .46, AZ - .42), (5.7, TIRE - .36, AZ + .42), steel))
put('rear_shock', rod((4.95, TIRE - .1, AZ + .5), (4.9, TIRE + 1.9, AZ + 1.5), .26, steel, 24), rod((4.9, TIRE + 1.9, AZ + 1.5), (4.88, 7.2, AZ + 2.1), .1, chrome, 14), rod((4.6, 7.2, AZ + 2.1), (5.1, 7.2, AZ + 2.1), .15, steel, 16))
brake('rear', -BASE, 1)

# ---- fuel tank and spare wheel
start('rear_body')
tank = loft('tool', [[(x * k + 2.25 * (1 - k), y, -23.5 + (z + 23.5) * q) for x, z in round_off(rect(.75, 3.75, -29, -18), .5)] for y, k, q in ((3.95, .85, .95), (4.15, 1, 1), (5.7, 1, 1), (5.95, .85, .95))], black)
put('fuel_tank', tank, *[box((.7, 3.86, z - .2), (3.9, 3.94, z + .2), steel) for z in (-20.5, -26.5)], *[box((3.78, 3.9, z - .2), (4.0, 5.0, z + .2), steel) for z in (-20.5, -26.5)], *[box((.62, 3.9, z - .2), (.72, 6.05, z + .2), steel) for z in (-20.5, -26.5)], twin=False)
put('spare_wheel', disc((0, 4.5, -43.2), (0, 1, 0), [(0, 2.35), (.05, 3.4), (.3, 3.7), (.9, 3.75), (1.2, 3.5), (1.3, 2.35)], rubber, 56), disc((0, 4.65, -43.2), (0, 1, 0), [(0, 2.3), (.2, 2.1), (.4, 1.0), (.5, .01)], steel, 40), rod((0, 5.0, -43.2), (0, 6.75, -43.2), .1, steel, 12), box((-.6, 6.6, -43.5), (.6, 6.8, -39.5), frame_black), twin=False)

# ---- exhaust from the turbos back
start('exhaust')
FZ = -2.93
C = bank(1, 3.0, 1.62, FZ) + bank_dir(1, 0, 1) * .98 + V(0, -.1, 0)      # the same places as in turbos.py
ad = V(0, -.5, -1) / np.linalg.norm(V(0, -.5, -1))
A = V(C[0], C[1] - .1, FZ - .62) + ad * .16
pipes = []
for s in (1, -1):
    p = V(s * A[0], A[1], A[2])
    f = flange(p + ad * .0, ad, V(0, 1, -.5), [(-.52, 0), (.52, 0), (0, .3), (0, -.3)], .14, .12, steel, bore=.36)
    way = [p + ad * .08, p + ad * .4, V(s * 3.45, 6.25, -4.55), V(s * 3.2, 5.75, -5.1)]
    pipes += [f, tube('tool', way, [.38, .38, .36, .38], rust, sides=24), tube('tool', [V(s * 3.25, 5.85, -5.0), V(s * 3.1, 5.6, -5.5), V(s * 2.95, 5.25, -6.6), V(s * 2.85, 5.05, -7.1)], [.34, .5, .5, .34], rust, sides=28)]
    pipes += [disc(mean((s * 3.2, 5.75, -5.1), (s * 3.1, 5.6, -5.5), .3) + V(s * .0, .36, 0), (0, 1, 0), [(0, .1), (.15, .1), (.16, .07), (.4, .06)], steel, 14)]
pipes += [tube('tool', [(2.87, 5.08, -7.05), (2.7, 4.5, -7.55), (1.9, 4.05, -7.95), (0, 3.98, -8.05), (-1.6, 4.25, -8.3), (-2.5, 4.9, -9.2)], .3, rust, sides=22), tube('tool', [(-2.87, 5.08, -7.05), (-2.8, 5.0, -8.0), (-2.65, 5.0, -9.0), (-2.6, 5.0, -10.6)], .34, rust, sides=22)]
put('exhaust_y_pipe', *pipes, twin=False)
put('exhaust_y_pipe_nuts_left', *[nut(spot(A + ad * .12, ad, V(0, 1, -.5), q, 0), ad, .1, .16, .1) for q in (-.54, .54)], twin=False)
B = V(-A[0], A[1], A[2])
put('exhaust_y_pipe_nuts_right', *[nut(spot(B + ad * .12, ad, V(0, 1, -.5), q, 0), ad, .1, .16, .1) for q in (-.54, .54)], twin=False)
put('exhaust_clamp', rod((-2.6, 5.0, -10.35), (-2.6, 5.0, -10.95), .41, zinc, 28), *bolt((-2.6, 4.5, -10.65), (0, 0, 1), .08, .5), box((-2.75, 4.42, -10.85), (-2.45, 4.72, -10.45), zinc), twin=False)
muf = loft('tool', [[(-2.6 + x * k, 5.0 + y * k, z) for x, y in [(.95 * math.cos(a), .62 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 36, endpoint=False)]] for z, k in ((-18.9, .5), (-19, .95), (-19.15, 1), (-25, 1), (-25.15, .95), (-25.25, .5))], rust)
put('muffler', tube('tool', [(-2.6, 5.0, -10.6), (-2.6, 5.0, -14), (-2.6, 5.0, -19.1)], .33, rust, sides=22), muf, tube('tool', [(-2.6, 5.0, -25.1), (-2.7, 5.2, -29), (-3.3, 6.3, -33.5), (-3.45, 6.55, -36.5), (-3.45, 5.9, -38.6), (-4.1, 4.9, -40.0), (-6.4, 4.85, -41.8), (-8.9, 4.75, -43.0)], .29, rust, sides=20), *[rod((-4.15, y + .62, z), (-3.0, y + .3, z), .06, steel, 10) for y, z in ((4.9, -18), (5.0, -27))], *[soft_box((-3.95, y + .45, z - .15), (-3.65, y + .8, z + .15), .05, rubber) for y, z in ((4.9, -18), (5.0, -27))], twin=False)

print({k: len(v) for k, v in groups.items()})
pics('chassis', ((17, 12, 14), (0, 5, -5)), ((16, 1.5, 6), (2, 5, -3)), ((-12, .5, -18), (0, 5, -8)), ((16, 11, -52), (0, 5, -36)))
for g in groups:
    finish(g)
