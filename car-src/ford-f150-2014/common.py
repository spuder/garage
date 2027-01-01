"""Sizes of this truck and what its scripts share. The general shapes come from the Ram's scripts, so that they exist once.
Run a script from the repo's folder:  python3 car-src/ford-f150-2014/NAME.py OUT_FOLDER [--picture]"""
import sys

sys.argv = [sys.argv[0]] + (sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:])
sys.path.insert(0, 'car-src/ram-1500-2023')
import shapes  # noqa: E402
from shapes import *  # noqa: E402,F403


def outward(o):
    """The skin with its faces out. A skin below the surface can come out of the loft turned inside out, and a cut would then add it."""
    b = bmesh.new()
    b.from_mesh(o.data)
    bmesh.ops.triangulate(b, faces=b.faces)
    if b.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(b, faces=b.faces)
    b.to_mesh(o.data)
    b.free()
    return o


def shell(skin, g, t, mat):  # noqa: F811
    """The skin as a sheet: `g` above it, `t` thick."""
    return recolor(shapes.cut(outward(skin('tool', g, mat)), outward(skin('tool', g - t, mat)), 'DIFFERENCE', 'MANIFOLD'), mat)


def sheet(skin, outline, axis, lo, hi, mat, g=.05, t=.12):  # noqa: F811
    """A piece of that sheet, cut to an outline."""
    return recolor(shapes.cut(shell(skin, g, t, mat), prism(outline, axis, lo, hi, mat), 'INTERSECT', 'MANIFOLD'), mat)


OUT = sys.argv[1]
# published sizes, app units (1 = 10 cm)
LENGTH, BASE, FRONT = 58.90, 36.70, 9.73                     # the front overhang is 38.3 in
REAR = FRONT - LENGTH
TIRE, TIRE_W, RIM = 9 * .254 + .65 * 2.75, 2.75, 9 * .254    # 275/65R18
HUB = 17.02 / 2 + TIRE_W / 2                                # the outer face of the tire, from the 67.0 in track

paint = m.material('paint_truck', (.05, .09, .2), .35, .3)   # a dark blue: the color is free to choose
alu = m.material('aluminum', (.62, .63, .64), .75, .42)
iron = m.material('cast_iron', (.24, .2, .17), .55, .65)
gasket = m.material('gasket', (.42, .43, .45), .6, .5)
plastic = m.material('plastic', (.055, .055, .06), 0, .55)
white = m.material('tank', (.78, .78, .74), 0, .45)
copper = m.material('copper', (.72, .4, .22), .8, .35)
blue_clip = m.material('clip_blue', (.1, .25, .6), 0, .4)
orange = m.material('seal_orange', (.75, .3, .05), 0, .5)


def finish(name):
    """One group as one file: soft where a surface bends, sharp at the edges."""
    shapes.lift, keep = lambda group: None, shapes.lift      # only the Ram is raised on its springs
    shapes.finish(f'{OUT}/{name}.glb', groups[name])
    shapes.lift = keep


def pics(name, *views):
    if '--picture' in sys.argv:
        for i, (eye, look) in enumerate(views):
            m.picture(f'{OUT}/{name}_{i}.png', eye=eye, look=look, size=(800, 512))


rect = lambda x0, x1, y0, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
mean = lambda a, b, t=.5: V(*a) + (V(*b) - V(*a)) * t


def rounded(lo, hi, r, mat, axis='y'):
    """A box with round corners around one axis."""
    a, b = {'x': (2, 1), 'y': (0, 2), 'z': (0, 1)}[axis]
    k = 'xyz'.index(axis)
    return prism(round_off([(lo[a], lo[b]), (hi[a], lo[b]), (hi[a], hi[b]), (lo[a], hi[b])], r), axis, lo[k], hi[k], mat)


def soft_box(lo, hi, r, mat):
    """A box with every edge rounded, as plastic housings have."""
    lo, hi = V(*lo), V(*hi)
    c, h = (lo + hi) / 2, (hi - lo) / 2
    o, n, rings = rounded(lo, hi, r, mat), 5, []
    bpy.data.objects.remove(o)
    for a in np.r_[np.linspace(-math.pi / 2, 0, n), np.linspace(0, math.pi / 2, n)]:
        d = r * (1 - math.cos(a))
        y = (lo[1] + r if a <= 0 and len(rings) < n else hi[1] - r) + r * math.sin(a)
        P = round_off(rect(c[0] - h[0] + d, c[0] + h[0] - d, c[2] - h[2] + d, c[2] + h[2] - d), max(r, .02))
        rings.append([(x, y, z) for x, z in P])
    return loft('tool', rings, mat)


def disc(p, axis, profile, mat, sides=40):
    """Turned around a line: profile of (along the line, radius), starting and ending at any radius."""
    p, d = V(*p), V(*axis) / np.linalg.norm(V(*axis))
    return tube('tool', [p + d * a for a, _ in profile], [max(r, .004) for _, r in profile], mat, sides=sides, bend=False)


def pulley(p, r, w, mat, ribs=5, hub=.3, deep=0):
    """A ribbed pulley whose middle is at p, turning around z. `deep`: its front is a flat plate this far behind the rim, for the bolts."""
    x, y, z = p
    pro = [(-w / 2, hub), (-w / 2, r * .98), (-w / 2 + .03, r)]
    for i in range(ribs):
        a = -w / 2 + .06 + (w - .12) * i / ribs
        b = (w - .12) / ribs
        pro += [(a, r), (a + b * .5, r - .05), (a + b, r)]
    pro += [(w / 2 - .03, r), (w / 2, r * .98), (w / 2 - .02, r * .82), (w / 2 - .14, r * .78)]
    pro += [(w / 2 - deep, r * .74), (w / 2 - deep, .01)] if deep else [(w / 2 - .14, hub * 1.3), (w / 2, hub * 1.1), (w / 2, .01)]
    pro = [q for i, q in enumerate(pro) if not i or abs(q[0] - pro[i - 1][0]) + abs(q[1] - pro[i - 1][1]) > 1e-3]
    n = 40
    rings = [[(x + q * math.cos(2 * math.pi * k / n), y + q * math.sin(2 * math.pi * k / n), z + a) for k in range(n)] for a, q in pro]
    return loft('tool', rings, mat)


def belt(points, z, w, mat=rubber, t=.05):
    """A belt around pulleys: points are (x, y, r, side), side 1 if the pulley is inside the loop, -1 if it pushes from the outside."""
    path, n = [], len(points)
    tang = []
    for i in range(n):
        (x0, y0, r0, s0), (x1, y1, r1, s1) = points[i], points[(i + 1) % n]
        d = math.hypot(x1 - x0, y1 - y0)
        a = math.atan2(y1 - y0, x1 - x0)
        b = math.asin(max(-1, min(1, (s0 * (r0 + t / 2) - s1 * (r1 + t / 2)) / d)))
        k = a + b - math.pi / 2                              # the loop runs counterclockwise, seen from the front
        tang.append((k, k))
    for i in range(n):
        x, y, r, s = points[i]
        k_in, k_out = tang[i - 1][1], tang[i][0]
        q0, q1 = k_in + (0 if s > 0 else math.pi), k_out + (0 if s > 0 else math.pi)
        turn = (q1 - q0) % (2 * math.pi) if s > 0 else -((q0 - q1) % (2 * math.pi))
        for q in np.linspace(q0, q0 + turn, 16):
            path.append((x + (r + t / 2) * math.cos(q), y + (r + t / 2) * math.sin(q)))
    P = [np.array(p) for p in path]
    rings = []
    for i, p in enumerate(P):
        d = P[(i + 1) % len(P)] - P[i - 1]
        e = np.array([d[1], -d[0]]) / np.linalg.norm(d) * t / 2
        rings.append([(*(p + e), z - w / 2), (*(p + e), z + w / 2), (*(p - e), z + w / 2), (*(p - e), z - w / 2)])
    V_, F, k = [at(*q) for r in rings for q in r], [], len(rings)
    for i in range(k):
        for j in range(4):
            F.append((i * 4 + j, i * 4 + (j + 1) % 4, (i + 1) % k * 4 + (j + 1) % 4, (i + 1) % k * 4 + j))
    return m.add('tool', V_, F, mat)


def flange(p, out, up, pts, r, t, mat, holes=(), bore=0):
    """A plate that stands on a point, `t` thick the way of `out`: the hull of round ends at pts, each (across, up)."""
    p, d = V(*p), V(*out) / np.linalg.norm(V(*out))
    u = V(*up) - d * (V(*up) @ d)
    u = u / np.linalg.norm(u)
    a = np.cross(u, d)
    dots = [(x + r * math.cos(q), y + r * math.sin(q)) for x, y in pts for q in np.linspace(0, 2 * math.pi, 20, endpoint=False)]
    dots = sorted(set((round(x, 5), round(y, 5)) for x, y in dots))
    half = lambda P: [q for q in P]

    def chain(P):
        h = []
        for q in P:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (q[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (q[0] - h[-2][0]) <= 0:
                h.pop()
            h.append(q)
        return h[:-1]
    hull = chain(half(dots)) + chain(half(dots[::-1]))
    o = loft('tool', [[tuple(p + d * k + a * x + u * y) for x, y in hull] for k in (0, t)], mat)
    for x, y, q in [(*h, .07) for h in holes] + ([(0, 0, bore)] if bore else []):
        c = p + a * x + u * y
        cut(o, rod(c - d * .5, c + d * (t + .5), q, mat, 20), first='MANIFOLD')
    return o


def spot(p, out, up, x, y):
    """A point of such a plate."""
    p, d = V(*p), V(*out) / np.linalg.norm(V(*out))
    u = V(*up) - d * (V(*up) @ d)
    u = u / np.linalg.norm(u)
    return p + np.cross(u, d) * x + u * y


def hose(path, r, mat=rubber, ends=True, sides=18):
    """A hose with a spring clamp at each end."""
    P = [V(*p) for p in path]
    o = [tube('tool', P, r, mat, sides=sides)]
    if ends:
        for a, b in ((P[0], P[1]), (P[-1], P[-2])):
            d = (b - a) / np.linalg.norm(b - a)
            o.append(clamp(a + d * .18, d, r + .03))
    return o


# ---- the engine: the crank at x = 0, y = CRANK. A bank leans 30 degrees to its side
CRANK = 6.3
CYL = (-.55, -1.6, -2.65)                                    # the middle of each cylinder, front to rear


def bank(s, h, n, z):
    """A point of a bank. s: 1 left, -1 right. h: along the cylinder from the crank. n: away from the valley, square to that."""
    return V(s * (h * .5 + n * .8660254), CRANK + h * .8660254 - n * .5, z)


def bank_dir(s, h, n, z=0):
    return V(s * (h * .5 + n * .8660254), h * .8660254 - n * .5, z)
