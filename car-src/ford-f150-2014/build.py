"""The outer body and the wheels. There is no scan: outlines follow published sizes and public photos, see README.md."""
import functools
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *  # noqa: E402,F403

cut = functools.partial(shapes.cut, first='MANIFOLD')
NOSE, CAB_END, BOX_START, BOX_END = 9.15, -28.95, -29.2, REAR + 1.15
soft = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
ARCH = 5.15

HALF = [(NOSE, 9.75), (6, 9.85), (3, 9.95), (0, 10.0), (-5, 10.0), (-28, 10.02), (-36, 10.0), (-43, 9.95), (-47, 9.8), (REAR, 9.7)]
LOW = [(NOSE, 7.1), (5.3, 7.1), (4.9, 4.95), (REAR, 4.95)]
MID = [(NOSE, 11.45), (8.9, 11.72), (8.4, 11.98), (7.6, 12.2), (6, 12.45), (3, 12.82), (0, 13.15), (-3.6, 13.5), (-6, 13.35), (-29, 13.35), (-29.1, 13.75), (REAR, 13.85)]      # the height in the middle
EDGE = [(NOSE, 11.05), (8.3, 11.4), (6, 11.72), (3, 12.05), (0, 12.38), (-4, 12.75), (-6, 13.0), (-29, 13.05), (-29.1, 13.72), (REAR, 13.82)]      # and at the top of the side
ROUND = [(NOSE, .7), (4, 1.15), (-3, 1.0), (-6, .55), (-29, .55), (-29.1, .22), (REAR, .22)]
bow = lambda x: .5 * (abs(x) / 7.5) ** 2.2 + 2.5 * (max(0, abs(x) - 6.3) / 3.5) ** 2.4      # how far the front sweeps back


def half_ring(z, g):
    w, low, mid, edge, r = smooth(z, HALF) + g, curve(z, LOW) - g, smooth(z, MID, .15) + g, smooth(z, EDGE, .15) + g, smooth(z, ROUND, .3)
    out = []
    for y in np.r_[np.linspace(low, 7.05, 7), np.linspace(7.17, edge - r, 20)]:
        t = .16 * (1 - soft((y - 6.9) / .35)) + .02 * max(0, y - 9.5) ** 2 + .35 * soft((low + .5 - y) / .5)      # below the crease the panel steps in, above the middle it leans in
        out.append((w - t, y))
    x0 = out[-1][0]
    for a in np.linspace(0, math.pi / 2, 9)[1:]:
        out.append((x0 - r * 1.5 * (1 - math.cos(a)), edge - r + r * math.sin(a)))
    x1 = out[-1][0]
    for q in np.linspace(1, .002, 26)[1:]:
        out.append((x1 * q, edge + (mid - edge) * (1 - q ** 2.6)))
    return out


def lower(name='body', g=0, mat=paint, rear=BOX_END, front=NOSE):
    zs = [z for z in np.r_[np.linspace(rear, -29.15, 42), np.linspace(-29.05, -6.2, 30), np.linspace(-6, 5.5, 34), np.linspace(5.7, front, 22)] if rear <= z <= front]
    zs = sorted({round(float(z), 4) for z in [*zs, rear, front]})
    rings = []
    for z in zs:
        k = float(soft((z - .5) / 8))
        zz = z + (g if z == front else -g if z == rear else 0)
        half = half_ring(z, g)
        full = half + [(-x, y) for x, y in half[::-1]]
        rings.append([(x, y, zz - k * bow(x)) for x, y in full])
    if front > 5:                                            # the front face, as rings that shrink to its middle
        half = half_ring(front, g)
        full, c = half + [(-x, y) for x, y in half[::-1]], 9.3
        for q in (.93, .8, .6, .4, .2, .03):
            rings.append([(x * q, c + (y - c) * q, front + g + .1 * (1 - q) - k * bow(x * q)) for x, y in full])
    return loft(name, rings, mat)


front_skin = functools.partial(lower, rear=2)
side_skin = functools.partial(lower, rear=-30.5, front=-3)
box_skin = functools.partial(lower, front=-28)


def cab(name='cab', g=0, mat=paint):
    """Everything above the belt line, as level rings."""
    rings = []
    for y, zf, zr, w in [(12.4, -1.9, -28.95, 9.72), (13.2, -3.1, -28.9, 9.5), (14.4, -5.05, -28.75, 9.1), (16, -7.75, -28.4, 8.55), (17.3, -10.0, -28.0, 8.05), (18.1, -11.5, -27.65, 7.72), (18.7, -13.1, -27.1, 7.25), (19.1, -15, -26.1, 6.4), (19.35, -17.2, -24.4, 4.9), (19.44, -19.3, -22.3, 2.6)]:
        zf, zr, w, r = zf + g, zr - g, w + g, []
        mid, half = (zf + zr) / 2, (zf - zr) / 2
        for i in range(128):
            a = 2 * math.pi * i / 128
            c, s = math.cos(a), math.sin(a)
            n = 10 if c > 0 else 12
            q = (abs(c) ** n + abs(s) ** n) ** (-1 / n)
            x, zz = w * q * s, half * q * c
            if c > 0:
                zz -= (abs(x) / w) ** 2.4 * 1.0 * zz / half
            r.append((x, y + g, mid + zz))
        rings.append(r)
    return loft(name, rings, mat)


wall = lambda z0, z1, y0, y1, x0, x1, mat=paint: prism([(z0, y0), (z1, y0), (z1, y1), (z0, y1)], 'x', x0, x1, mat)


def panel(name, *pieces, twin=False, group='body'):
    o = one(name, *pieces)
    groups.setdefault(group, []).extend(both(o) if twin else [o])
    return o


def only(skin, outline, axis, lo, hi, g=0, t=.22, mat=paint):
    return sheet(skin, outline, axis, lo, hi, mat, g, t)


def arch(z, r=ARCH):
    """The wheel opening, flat below."""
    return [(z + r * 1.0, 2), (z + r, TIRE)] + [(z + r * math.cos(a), TIRE + .12 + (r + .05) * math.sin(a)) for a in np.linspace(0, math.pi, 41)] + [(z - r, TIRE), (z - r * 1.0, 2)]


def lip(skin, z, x0=6, x1=12):
    """The raised edge around a wheel opening."""
    ring = [(z + 5.8 * math.cos(a), TIRE + .12 + 5.8 * math.sin(a)) for a in np.linspace(-.05, math.pi + .05, 49)]
    ring += [(z + 5.08 * math.cos(a), TIRE + .12 + 5.12 * math.sin(a)) for a in np.linspace(math.pi + .05, -.05, 49)]
    o = only(skin, ring, 'x', x0, x1, .17, .5)
    flat = [(z + 5.79, 4.96), (z - 5.79, 4.96), (z - 5.79, 15), (z + 5.79, 15)]
    return recolor(cut(o, prism(flat, 'x', x0 - 1, x1 + 1), 'INTERSECT'), paint)


# ---- openings, as (z, y)
DOOR_F = [(-6.05, 13.1), (-5.95, 11), (-6.1, 6.2), (-6.45, 5.55), (-6.9, 5.3), (-17.0, 5.3), (-17.0, 18.75), (-14.5, 18.7), (-12.9, 18.3), (-11.5, 17.55), (-9.6, 16.4), (-7.6, 15.0), (-6.4, 14.0)]
DOOR_R = [(-17.0, 5.3), (-26.6, 5.3), (-27.3, 5.6), (-27.6, 6.3), (-27.6, 11), (-27.55, 15), (-27.1, 17.4), (-26.5, 18.3), (-25.5, 18.7), (-17.0, 18.75)]
GLASS_F = [(-7.3, 13.05), (-7.15, 13.85), (-8.9, 15.15), (-10.6, 16.4), (-12.2, 17.45), (-13.3, 17.95), (-15.95, 18.05), (-15.95, 13.55), (-10.3, 13.5), (-9.5, 13.0), (-8.9, 12.85)]      # the lower edge drops toward the mirror
GLASS_R = [(-17.95, 13.55), (-17.95, 18.05), (-25.1, 18.05), (-25.9, 17.6), (-26.45, 15), (-26.3, 13.9), (-25.9, 13.55)]
TRIM = round_off([(-6.55, 12.55), (-6.5, 13.7), (-8.7, 15.35), (-10.45, 16.65), (-12.1, 17.68), (-13.2, 18.2), (-25.3, 18.28), (-26.2, 17.75), (-26.75, 15), (-26.6, 13.3), (-10.1, 13.25), (-9.3, 12.65), (-8.8, 12.5)], .35)
SCREEN = round_off([(-8.75, 13.5), (8.75, 13.5), (7.1, 18.45), (-7.1, 18.45)], .5)
BACK = round_off([(-7.7, 14.2), (7.7, 14.2), (6.9, 17.9), (-6.9, 17.9)], .4)

# ---- the cab: lower body, floor, sills, roof
body = cut(triangles(side_skin()), wall(-40, CAB_END, 0, 20, -12, 12))
cut(body, wall(-5.55, 5, 0, 20, -12, 12))
cut(body, wall(-28.65, -4.9, 6.85, 20, -9.35, 9.35))         # the room inside
cut(body, wall(-28.65, -4.9, 13.0, 20, -9.6, 9.6))
cut(body, wall(-30, -4, 0, 6.6, -8.5, 8.5))                  # from below, between the sills
tunnel = cut(cut(wall(-20, -4.9, 6.6, 8.5, -2.35, 2.35, paint), wall(-21, -4, 6, 8.2, -2.05, 2.05)), wall(-30, 0, 0, 6.7, -3, 3))
cut(body, wall(-20, -4, 6, 7.5, -2.1, 2.1))
greenhouse = shell(cab, 0, .38, paint)
cut(greenhouse, wall(-40, 5, 0, 12.95, -12, 12))
cut(greenhouse, prism([(-5.9, 12), (5, 12), (5, 15), (-3.5, 15)], 'x', -12, 12))
cut(greenhouse, prism(inset(SCREEN, .2), 'z', -16, 2))
cut(greenhouse, prism(inset(BACK, .25), 'z', -31, -26))
for s in (1, -1):
    for line in (DOOR_F, DOOR_R):
        cut(body, prism(line, 'x', *sorted((s * 8.95, s * 12))))
        cut(greenhouse, prism(line, 'x', *sorted((s * 6, s * 12))))
firewall = [box((-7.6, 6.6, -5.05), (7.6, 12.9, -4.9), paint)]
cut(firewall[0], box((-2.05, 5, -6), (2.05, 8.2, -4), paint))
rockers = [beam([(s * 7.9, 6.25, -5.6), (s * 7.9, 6.25, -28.3)], .9, .75, paint) for s in (1, -1)]
pinch = [box((min(s * 9.3, s * 9.38), 4.72, -27.8), (max(s * 9.3, s * 9.38), 5.05, -6.3), paint) for s in (1, -1)]
pillars = [rounded((min(s * 9.05, s * 9.45), 6.8, -17.3), (max(s * 9.05, s * 9.45), 13.4, -16.7), .1, paint) for s in (1, -1)]
cross = [box((-8.3, 6.45, z - .5), (8.3, 6.7, z + .5), paint) for z in (-15.5, -26.5)]
cross += [box((min(s * 4.9, s * 8.3), 6.45, -5.9), (max(s * 4.9, s * 8.3), 6.7, -4.95), paint) for s in (1, -1)]
panel('body_shell', recolor(body, paint), recolor(greenhouse, paint), tunnel, *firewall, *rockers, *pinch, *pillars, *cross)
panel('windshield', sheet(cab, SCREEN, 'z', -16, 1, glass, .03, .1))
panel('windshield_edge', cut(sheet(cab, SCREEN, 'z', -16, 1, black, .04, .02), prism(inset(SCREEN, .28), 'z', -16, 1)))
panel('glass_rear', sheet(cab, BACK, 'z', -31, -26, privacy, .03, .1))
cowl = prism([(-3.35, 13.15), (-3.35, 12.9), (-5.3, 12.9), (-5.3, 14.0), (-4.4, 13.55)], 'x', -8.75, 8.75, plastic)
cut(cowl, cab('tool', -.02))
panel('cowl_panel', cowl, *[rod((s * x, 13.25, -3.75), (s * x, 13.5, -3.75), .12, black, 16) for s, x in ((1, 5.8), (-1, .9))],
      *[tube('tool', [(x, 13.5, -3.75), (x - 1.2, 13.72, -4.0), (x - 4.6, 13.83, -4.05)], .05, black, sides=8) for x in (5.8, -.9)])


def side_door(name, outline, window, handle):
    gap = inset(outline, .06)
    low = recolor(cut(shell(side_skin, 0, .2, paint), prism(gap, 'x', 8.9, 12), 'INTERSECT'), paint)
    cut(low, wall(-40, 0, 13.0, 20, 5, 13))
    inner = cut(wall(-30, -4, 5.6, 13.1, 9.0, 9.1), prism(inset(outline, .25), 'x', 6, 12), 'INTERSECT')
    rim_ = cut(cut(prism(inset(outline, .1), 'x', 9.05, 9.9, paint), prism(inset(outline, .28), 'x', 8, 12, paint)), triangles(side_skin('tool', -.1)), 'INTERSECT')
    cut(rim_, wall(-40, 0, 12.9, 20, 5, 13))
    hole = lambda d=0: prism(inset(round_off(window, .3), d), 'x', 6, 12)
    top = cut(cut(shell(cab, 0, .34, paint), prism(gap, 'x', 6, 12), 'INTERSECT'), wall(-60, 10, 0, 12.85, 0, 12))
    cut(top, hole())
    trim = cut(cut(sheet(cab, TRIM, 'x', 6, 12, black, .035, .1), prism(gap, 'x', 5, 13), 'INTERSECT'), hole(.05))
    panel(name, low, recolor(inner, paint), recolor(rim_, paint), recolor(top, paint), twin=True)
    panel(name + '_trim', recolor(trim, black), twin=True)
    panel(name.replace('door', 'glass_door'), sheet(cab, inset(round_off(window, .3), -.1), 'x', 6, 12, glass if 'front' in name else privacy, -.05, .1), twin=True)
    z, y = handle
    cup = sheet(side_skin, round_off([(z - .8, y - .42), (z + .8, y - .42), (z + .8, y + .42), (z - .8, y + .42)], .2), 'x', 9, 12, black, .03, .12)
    bar_ = sheet(side_skin, round_off([(z - .85, y - .14), (z + .85, y - .14), (z + .85, y + .2), (z - .85, y + .2)], .14), 'x', 9, 12, paint, .22, .12)
    posts = [box((9.7, y - .1, z + k - .08), (10.1, y + .14, z + k + .08), paint) for k in (-.7, .7)]
    panel(name.replace('door', 'handle'), cup, bar_, *posts, twin=True)
    card = prism(inset(outline[:1] + [q for q in outline if q[1] < 13.1][1:] + [(outline[-1][0] if 'rear' in name else -17.0, 13.0)], .45), 'x', 8.72, 9.02, plastic)
    panel(name + '_card', card, soft_box((8.35, 10.6, z + .2 if 'front' in name else z), (8.8, 11.1, z + 5.5), .1, plastic), twin=True)


side_door('door_front', DOOR_F, GLASS_F, (-15.6, 11.9))
side_door('door_rear', DOOR_R, GLASS_R, (-26.1, 11.9))

# the mirror, on the corner of the front window
head = soft_box((10.1, 12.9, -8.35), (12.35, 14.75, -7.35), .3, black)
panel('mirror', head, tube('tool', [(9.35, 13.2, -7.3), (9.8, 13.25, -7.6), (10.4, 13.5, -7.9)], [.32, .26, .3], black), twin=True)
panel('mirror_glass', soft_box((10.3, 13.1, -8.42), (12.15, 14.55, -8.3), .05, chrome), twin=True)

# ---- the front: fenders, hood, grille, lamps
HOOD = [(0, 8.75), (3, 8.65), (5.4, 8.35), (6.9, 7.75), (7.45, 7.0), (7.75, 4), (7.95, 0), (8.05, -3.0), (7.6, -3.35), (0, -3.35)]
whole = lambda P: P + [(-x, y) for x, y in P[::-1] if x > .001]
hood_plan = lambda d: prism(inset(whole(HOOD), d), 'y', 10.4, 18)
hood = cut(shell(functools.partial(lower, rear=-5), 0, .2, paint), hood_plan(.05), 'INTERSECT')
under = cut(shell(functools.partial(lower, rear=-5), -.18, .25, paint), hood_plan(.5), 'INTERSECT')
for s in (1, -1):
    cut(under, prism(round_off([(s * .5, -2.3), (s * 6.6, -2.3), (s * 6.3, 5.2), (s * .5, 6.6)], .8), 'y', 5, 18))
# the raised middle of the hood
power = cut(shell(functools.partial(lower, rear=-5), .07, .14, paint), prism(whole([(0, 7.95), (2.9, 7.8), (3.9, 4), (4.5, -3.1), (0, -3.1)]), 'y', 10.4, 18), 'INTERSECT')
panel('hood', recolor(hood, paint), recolor(under, paint), recolor(power, paint))
GRILLE = round_off([(-5.15, 8.05), (5.15, 8.05), (5.45, 11.35), (-5.45, 11.35)], .35)
GRILLE_IN = round_off([(-4.6, 8.5), (4.6, 8.5), (4.85, 10.95), (-4.85, 10.95)], .25)
LAMP = [(5.62, 11.25), (9.2, 11.1), (9.32, 10.6), (9.3, 9.75), (8.6, 9.5), (8.3, 9.0), (7.9, 8.25), (5.45, 8.2)]
LAMP_L = round_off(LAMP, .15)


def fender(s):
    f = shell(functools.partial(lower, rear=-6.2), 0, .18, paint)
    cut(f, wall(-10, -5.9, 0, 20, -12, 12))
    cut(f, wall(-10, 12, 0, 20, *sorted((0, -s * 12))))
    cut(f, hood_plan(0))
    cut(f, prism(arch(0), 'x', *sorted((s * 6, s * 12))))
    cut(f, prism(DOOR_F, 'x', *sorted((s * 8.9, s * 12))))
    cut(f, prism(inset([(s * x, y) for x, y in LAMP], -.05) if s > 0 else inset([(s * x, y) for x, y in LAMP[::-1]], -.05), 'z', 3.5, 12))
    cut(f, prism(inset(GRILLE, -.04), 'z', 4, 12))
    cut(f, wall(-12, 12, 12.95, 20, -12, 12))
    cut(f, wall(-8.3, 8.3, 0, 7.6, -12, 8.2))      # the floor of the closed shape, below the engine
    return f


f = fender(1)
panel('fender', recolor(f, paint), box((7.99, 11.3, -1.5), (8.14, 12.2, 1.0), paint), lip(functools.partial(lower, rear=-6.5), 0), twin=True)
panel('fender_liner', prism([(z_, y_) for z_, y_ in [(5.1 * math.cos(a), TIRE + .1 + 5.16 * math.sin(a)) for a in np.linspace(.12, math.pi - .15, 30)] + [(4.85 * math.cos(a), TIRE + .1 + 4.9 * math.sin(a)) for a in np.linspace(math.pi - .15, .12, 30)]], 'x', 6.1, 9.74, plastic),
      cut(prism([(5.02 * math.cos(a), TIRE + .1 + 5.05 * math.sin(a)) for a in np.linspace(.62, math.pi - .62, 30)], 'x', 6.05, 6.18, plastic), box((5, 0, -1.2), (7, 8.0, 1.6), plastic)), twin=True)
panel('fender_liner_fasteners', *[tube('tool', [(x, TIRE + .1 + 4.9 * math.sin(a), 4.9 * math.cos(a)), (x, TIRE + .1 + 4.78 * math.sin(a), 4.78 * math.cos(a))], .13, black, sides=14) for a, x in
                                 ((.3, 7.2), (.3, 8.8), (.95, 9.1), (1.57, 9.1), (2.2, 9.1), (2.8, 7.2), (2.8, 8.8), (1.57, 6.8))], twin=True)      # 3 pins and 5 screws
rim_ = cut(sheet(front_skin, GRILLE, 'z', 4, 12, paint, .08, .45), prism(GRILLE_IN, 'z', 3, 13))
bars = []
for y in np.linspace(8.5, 10.95, 9)[1:-1]:
    bars.append(cut(sheet(front_skin, rect(-5, 5, y - .1, y + .09), 'z', 4, 12, black, -.04, .35), prism(inset(GRILLE_IN, -.03), 'z', 3, 13), 'INTERSECT'))
bars += [cut(sheet(front_skin, rect(x - .05, x + .05, 8.4, 11), 'z', 4, 12, black, -.15, .3), prism(inset(GRILLE_IN, -.03), 'z', 3, 13), 'INTERSECT') for x in (-3.4, -1.7, 1.7, 3.4)]
net = sheet(front_skin, GRILLE, 'z', 4, 12, dark, -.55, .06)
panel('hood_hinge', box((7.05, 11.9, -5.0), (7.2, 12.5, -3.9), steel), beam([(7.12, 12.3, -4.5), (7.12, 12.55, -3.3), (7.12, 12.45, -2.2)], .12, .25, steel), twin=True)
panel('grille', recolor(rim_, black), *[recolor(b, black) for b in bars], net)
oval = lambda a, b, n=40: [(a * math.cos(2 * math.pi * i / n), 9.75 + b * math.sin(2 * math.pi * i / n)) for i in range(n)]
panel('badge_oval', sheet(front_skin, oval(1.15, .46), 'z', 4, 12, chrome, .1, .3), sheet(front_skin, oval(1.07, .39), 'z', 4, 12, blue, .13, .1))
lampskin = functools.partial(lower, rear=2)
lens_ = sheet(lampskin, LAMP_L, 'z', 3, 12, lens, .05, .08)
bowl = sheet(lampskin, inset(LAMP_L, .04), 'z', 5.3, 12, lamp, -1.7, .08)
frame_ = cut(sheet(lampskin, inset(LAMP_L, -.06), 'z', 5.3, 12, black, -.02, 1.73), prism(inset(LAMP_L, .16), 'z', 1, 13))
bulbs = []
for x, y, r in ((7.1, 9.95, .78), (6.3, 8.85, .3)):
    zf = NOSE - bow(x) - 1.0
    bulbs += [disc((x, y, zf), (0, 0, 1), [(0, r * .25), (.03, r * .55), (.18, r * .85), (.42, r), (.46, r), (.46, r * .97), (.2, r * .8), (.1, .12), (.34, .1), (.36, .01)], chrome, 32)]
side_ = sheet(lampskin, round_off([(8.55, 10.95), (9.1, 10.9), (9.15, 9.9), (8.75, 9.72)], .1), 'z', 5.3, 12, amber, -.12, .1)
panel('headlight', lens_, twin=True)
panel('headlight_housing', bowl, frame_, side_, *bulbs, twin=True)

# ---- bumpers
def bumper(name, pts, mat, steps=60, half=9.9, depth=.35, z0=None, sign=1, ends=2.6):
    """A bar whose face has the outline pts (out, y), swept across the truck and around the corners."""
    path = []
    for x in np.linspace(-half, half, steps):
        q = bow(x) * (1 if sign > 0 else .35)
        path.append((x, z0 - sign * q))
    path = [(-half - .02, path[0][1] - sign * ends)] + path + [(half + .02, path[-1][1] - sign * ends)]
    rings = []
    for i, (x, z) in enumerate(path):
        a, b = np.array(path[max(i - 1, 0)]), np.array(path[min(i + 1, len(path) - 1)])
        d = (b - a) / np.linalg.norm(b - a)
        n = np.array([-d[1], d[0]]) * sign
        rings.append([(x + n[0] * (o), y, z + n[1] * o) for o, y in pts])
    return loft(name, rings, mat)


face = [(-.35, 7.05), (-.12, 7.1), (0, 6.95), (0, 6.3), (-.05, 6.15), (-.05, 5.3), (-.15, 5.1), (-.2, 4.55), (-.45, 4.4), (-.6, 4.5), (-.5, 6.85)]
b = bumper('tool', face, paint, z0=FRONT)
mouth = round_off([(-4.3, 5.45), (4.3, 5.45), (4.55, 6.4), (-4.55, 6.4)], .15)
cut(b, prism(mouth, 'z', 5, 12))
for s in (1, -1):
    cut(b, prism(circle(s * 7.55, 5.5, .55), 'z', 4, 12))
    cut(b, prism(round_off(rect(*sorted((s * 3.2, s * 4.4)), 4.5, 5.05), .12), 'z', 5, 12))
for s in (1, -1):
    cut(b, prism(arch(0), 'x', *sorted((s * 6, s * 12))))
panel('bumper_front', recolor(b, paint), group='bumpers')
dam_ = bumper('tool', [(-.35, 4.6), (-.45, 3.6), (-.75, 2.75), (-.85, 2.8), (-.6, 3.6), (-.55, 4.6)], plastic, z0=FRONT, half=7.9, ends=.6)
filler = bumper('tool', [(-.3, 6.9), (-.3, 7.12), (-1.1, 7.75), (-1.3, 7.75), (-1.3, 6.9)], black, z0=FRONT, half=9.3, ends=.3)
cut(filler, prism(arch(0), 'x', -12, 12))
grid = [box((-4.5, y - .05, 8.75), (4.5, y + .05, 9.1), black) for y in (5.7, 5.95, 6.2)] + [box((x - .04, 5.45, 8.75), (x + .04, 6.4, 9.0), black) for x in np.arange(-4, 4.1, 1)]
panel('air_dam', dam_, filler, *grid, group='bumpers')
fog = [disc((7.55, 5.5, FRONT - bow(7.55) - .55), (0, 0, 1), [(-.3, .2), (-.2, .45), (.25, .5), (.32, .5), (.32, .44), (.1, .4), (.0, .12), (.15, .1), (.17, .01)], black, 32), rod((7.55, 5.5, FRONT - bow(7.55) - .32), (7.55, 5.5, FRONT - bow(7.55) - .27), .46, lens, 32)]
fog.append(box((7.4, 5.3, FRONT - bow(7.55) - 1.5), (7.7, 5.7, FRONT - bow(7.55) - .8), black))
panel('fog_light', *fog, twin=True, group='bumpers')
hook = [tube('tool', [(3.5, 5.15, 8.2), (3.5, 5.0, 8.9), (3.5, 4.8, 9.3), (3.8, 4.8, 9.75), (4.1, 4.8, 9.3), (4.1, 5.0, 8.9), (4.1, 5.15, 8.2)], .14, black, sides=12)]
panel('tow_hook', *hook, twin=True, group='bumpers')
beam_ = [beam([(-7.3, 5.8, 8.5), (-3, 5.8, 9.0), (3, 5.8, 9.0), (7.3, 5.8, 8.5)], .25, 1.3, steel, 'x')] + [box((min(s * 3.75, s * 4.35), 5.2, 7.9), (max(s * 3.75, s * 4.35), 6.3, 8.75), steel) for s in (1, -1)]
panel('bumper_beam_front', *beam_, group='bumpers')
rface = [(-.5, 7.5), (-.1, 7.55), (0, 7.4), (0, 5.95), (-.12, 5.75), (-.4, 5.7), (-.55, 5.9), (-.55, 7.3)]
rb = bumper('tool', rface, paint, z0=REAR, half=9.75, sign=-1, ends=1.4)
cut(rb, prism(round_off(rect(-1.6, 1.6, 6.05, 7.1), .15), 'z', REAR - 1, REAR + .25))
panel('bumper_rear', recolor(rb, paint), bumper('tool', [(-.03, 7.48), (-.06, 7.62), (-1.25, 7.62), (-1.25, 7.48)], plastic, z0=REAR, half=9.3, sign=-1, ends=.4), *[box((min(s * 4.1, s * 4.5), 6.1, REAR + .4), (max(s * 4.1, s * 4.5), 7.2, REAR + 2.2), steel) for s in (1, -1)], group='bumpers')
panel('hitch_receiver', cut(rounded((-.5, 5.0, REAR + .5), (.5, 6.0, REAR + 2.6), .08, frame_black, 'z'), box((-.27, 5.25, REAR), (.27, 5.79, REAR + 2), frame_black)), beam([(-4.45, 5.7, REAR + 2.2), (4.45, 5.7, REAR + 2.2)], .55, .55, frame_black, 'x'), group='bumpers')

# ---- the box and the tailgate
bx = cut(triangles(box_skin()), wall(BOX_START, 10, 0, 20, -12, 12))
cut(bx, prism(round_off([(-8.35, BOX_END - 2), (8.35, BOX_END - 2), (8.35, BOX_START - .35), (-8.35, BOX_START - .35)], .3), 'y', 8.35, 20))
cut(bx, wall(-60, BOX_START - .25, 0, 8.1, -9.6, 9.6))
cut(bx, wall(-60, BOX_START - .4, 7.9, 12.9, 8.5, 9.55))
cut(bx, wall(-60, BOX_START - .4, 7.9, 12.9, -9.55, -8.5))
houses = []
for s in (1, -1):
    cut(bx, prism(arch(-BASE), 'x', *sorted((s * 6.2, s * 12))))
    house = prism([(-BASE + 5.3 * math.cos(a), TIRE + .1 + 5.3 * math.sin(a)) for a in np.linspace(.35, math.pi - .35, 30)], 'x', *sorted((s * 6.35, s * 9.6)), paint)
    cut(house, prism([(-BASE + 5.18 * math.cos(a), TIRE + .1 + 5.18 * math.sin(a)) for a in np.linspace(0, math.pi, 40)] + [(-BASE - 5.2, 0), (-BASE + 5.2, 0)], 'x', *sorted((s * 6.47, s * 12)), paint))
    houses.append(recolor(house, paint))
cut(bx, wall(BOX_END - 1, BOX_END + .62, 8.0, 20, -8.45, 8.45))
TAIL = round_off([(BOX_END - .5, 13.3), (BOX_END + .95, 13.25), (BOX_END + 1.25, 12.9), (BOX_END + 1.55, 10.0), (BOX_END + 1.3, 9.75), (BOX_END - .5, 9.75)], .15)
for s in (1, -1):
    cut(bx, prism(inset(TAIL, -.04), 'x', *sorted((s * 8.62, s * 12))))
sills = [box((-8.3, 7.75, z - .35), (8.3, 8.15, z + .35), paint) for z in (-31, -35.4, -40, -44.5)]
ribs = [box((x - .35, 8.33, BOX_END + .7), (x + .35, 8.43, BOX_START - .5), paint) for x in np.arange(-5.6, 5.7, 1.4)]
panel('box', recolor(bx, paint), lip(box_skin, -BASE), recolor(cut(lip(box_skin, -BASE, -12, -6), wall(-60, 0, 0, 1, -1, 1)), paint), *houses, *sills, *ribs, box((-9.3, 7.55, BOX_END + .25), (9.3, 7.97, BOX_END + .75), paint), *[box((min(s * 8.42, s * 9.55), 7.6, BOX_END + .55), (max(s * 8.42, s * 9.55), 13.5, BOX_END + .75), paint) for s in (1, -1)])
panel('box_rail_cap', prism(round_off([(BOX_END + .35, 13.68), (BOX_START - .1, 13.62), (BOX_START - .1, 13.9), (BOX_END + .35, 13.98)], .08), 'x', 8.3, 9.6, black), twin=True)
gate = cut(shell(box_skin, 0, .2, paint), prism(rect(-8.38, 8.38, 7.95, 13.9), 'z', BOX_END - 1, BOX_END + .3), 'INTERSECT')
inside_ = box((-8.35, 8.05, BOX_END + .38), (8.35, 13.6, BOX_END + .5), paint)
edge_ = [box((min(s * 8.25, s * 8.36), 8.05, BOX_END + .05), (max(s * 8.25, s * 8.36), 13.6, BOX_END + .5), paint) for s in (1, -1)] + [box((-8.35, 13.5, BOX_END + .02), (8.35, 13.72, BOX_END + .5), black), box((-8.35, 8.0, BOX_END + .02), (8.35, 8.12, BOX_END + .5), paint)]
panel('tailgate', recolor(gate, paint), inside_, *edge_)
panel('tailgate_handle', rounded((-1.3, 12.0, BOX_END - .06), (1.3, 12.95, BOX_END + .08), .15, black, 'z'), rounded((-1.0, 12.5, BOX_END - .16), (1.0, 12.85, BOX_END), .1, black, 'z'))
panel('badge_tail', prism([(x, y + 1.0) for x, y in [(1.15 * math.cos(a), 9.7 + .46 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 40, endpoint=False)]], 'z', BOX_END - .08, BOX_END + .05, chrome), prism([(1.07 * math.cos(a), 10.7 + .39 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 40, endpoint=False)], 'z', BOX_END - .11, BOX_END, blue))


def outside(o, x):
    mat = o.data.materials[0]
    return recolor(cut(o, prism([(-60, 0), (12, 0), (12, 25), (-60, 25)], 'x', x, 14, mat), 'INTERSECT'), mat)


red_ = outside(sheet(box_skin, TAIL, 'x', 5, 12, red, .06, .2), 8.64)
clear_ = [(BOX_END - .5, 11.0), (BOX_END + 1.3, 11.0), (BOX_END + 1.38, 10.35), (BOX_END - .5, 10.35)]
cut(red_, prism(clear_, 'x', 5, 12))
panel('taillight', red_, outside(sheet(box_skin, clear_, 'x', 5, 12, lens, .05, .12), 8.66), outside(sheet(box_skin, clear_, 'x', 5, 12, chrome, -.25, .06), 8.66), outside(sheet(box_skin, inset(TAIL, .05), 'x', 5, 12, black, -.35, .1), 8.64), twin=True)
panel('fuel_door', sheet(box_skin, circle(-31.0, 11.6, .8), 'x', 5, 12, paint, .03, .1))

# ---- the wheels: 18 inch, six spokes
def wheel(name, z):
    s0 = HUB - TIRE_W
    c = (TIRE, z)
    w = TIRE_W
    t = [(RIM - .02, s0 + .2), (RIM + .25, s0 + .03), (TIRE * .8, s0 - .02), (TIRE * .93, s0 + .12), (TIRE - .05, s0 + .3)]
    for x in np.linspace(s0 + .42, HUB - .42, 5)[:]:
        t += [(TIRE, x - .22), (TIRE, x + .14), (TIRE - .12, x + .16), (TIRE - .12, x + .24)]
    t = [q for q in t if q[1] < HUB - .3] + [(TIRE - .05, HUB - .3), (TIRE * .93, HUB - .12), (TIRE * .8, HUB + .02), (RIM + .25, HUB - .03), (RIM - .02, HUB - .2)]
    tire = lathe(t, *c, rubber, 72)
    for i in range(36):                                      # the cross grooves of an all-terrain tread
        a = 2 * math.pi * i / 36
        for x0, x1, k in ((s0 - .1, s0 + .75, 0), (HUB - .75, HUB + .1, .5)):
            q = a + k * 2 * math.pi / 36
            p = V(0, c[0] + TIRE * math.sin(q), c[1] + TIRE * math.cos(q))
            r_ = V(0, math.sin(q), math.cos(q))
            g = brick((x0, p[1] - r_[1] * .1, p[2] - r_[2] * .1), (1, 0, 0), r_, .13, .3, x1 - x0, rubber)
            cut(tire, g)
    panel('tire_' + name, recolor(tire, rubber), twin=True, group='wheels')
    face_x = HUB - .28
    barrel = lathe([(RIM, s0 + .2), (RIM + .12, s0 + .18), (RIM + .12, s0 + .3), (RIM - .05, s0 + .5), (RIM - .2, s0 + .9), (RIM - .2, HUB - .7), (RIM - .05, HUB - .4), (RIM + .12, HUB - .3), (RIM + .12, HUB - .18), (RIM, HUB - .15), (RIM - .14, HUB - .3), (RIM - .33, HUB - .75), (RIM - .33, s0 + .9), (RIM - .15, s0 + .5)], *c, rim_mat, 72)
    spokes = []
    for i in range(6):
        a = math.radians(90 + 60 * i)
        e, f_ = V(0, math.sin(a), math.cos(a)), V(0, math.cos(a), -math.sin(a))
        o_ = V(0, *c)
        rings = []
        for r_, half, x0, x1 in ((.5, .36, face_x - .75, face_x - .32), (.95, .4, face_x - .7, face_x - .22), (1.5, .44, face_x - .62, face_x - .12), (RIM - .28, .56, face_x - .6, face_x - .04), (RIM - .12, .62, face_x - .5, face_x - .02)):
            rings.append([tuple(o_ + e * r_ + f_ * q * half + V(x, 0, 0)) for q, x in ((-1, x0), (1, x0), (1, x1 - .1), (.72, x1), (.14, x1), (.08, x1 - .1), (-.08, x1 - .1), (-.14, x1), (-.72, x1), (-1, x1 - .1))])
        spokes.append(loft('tool', rings, rim_mat))
    center = disc((face_x - .96, *c), (1, 0, 0), [(0, .9), (.18, .95), (.3, .98), (.42, .92), (.44, .5), (.5, .4)], rim_mat, 48)
    for i in range(6):
        a = math.radians(60 + 60 * i)
        cut(center, rod((face_x - .6, c[0] + .675 * math.sin(a), c[1] + .675 * math.cos(a)), (face_x + .5, c[0] + .675 * math.sin(a), c[1] + .675 * math.cos(a)), .17, rim_mat, 20))
    panel('rim_' + name, barrel, *spokes, center, twin=True, group='wheels')
    panel('cap_' + name, disc((face_x - .3, *c), (1, 0, 0), [(-.25, .36), (.1, .4), (.16, .34), (.18, .01)], black, 32), twin=True, group='wheels')
    nuts_ = []
    for i in range(6):
        a = math.radians(60 + 60 * i)
        y_, z_ = c[0] + .675 * math.sin(a), c[1] + .675 * math.cos(a)
        nuts_ += [tube('tool', [(face_x - .62, y_, z_), (face_x - .3, y_, z_)], .125, chrome, sides=6), disc((face_x - .32, y_, z_), (1, 0, 0), [(0, .11), (.07, .09), (.1, .01)], chrome, 14)]
    panel('lug_nuts_' + name, *nuts_, twin=True, group='wheels')


rim_mat = m.material('wheel_grey', (.1, .1, .105), .6, .38)
wheel('front', 0)
wheel('rear', -BASE)
print({k: len(v) for k, v in groups.items()})
pics('body', ((28, 13, 22), (0, 8.5, -14)), ((60, 9, -19.5), (0, 9, -19.5)), ((0, 11, 45), (0, 9, 0)), ((-28, 15, -62), (0, 8, -26)))
for g in ('body', 'bumpers', 'wheels'):
    finish(g)
