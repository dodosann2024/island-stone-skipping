# Builds the rigged island boy and exports public/models/island_boy_v19.glb
# Run: blender -b --python tools/build_island_boy.py
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix, noise

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'models', 'island_boy_v19.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)

def V(x, y, z): return Vector((x, y, z))
def B(p): return Vector((p.x, -p.z, p.y))
def lerp(a, b, t): return a + (b - a) * t
def ss(x, a, b):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)
def lin(h):
    c = [((h >> s) & 255) / 255 for s in (16, 8, 0)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)
def mixc(a, b, t): return tuple(lerp(a[i], b[i], t) for i in range(3))

# ---------------- skeleton (three.js space: +X left, +Y up, +Z forward) ----------------
J = {
    'Root': (None, V(0, 0, 0)),
    'Hips': ('Root', V(0, 0.76, 0)),
    'Spine': ('Hips', V(0, 0.84, 0)),
    'Spine1': ('Spine', V(0, 0.93, 0)),
    'Chest': ('Spine1', V(0, 1.02, 0)),
    'Neck': ('Chest', V(0, 1.135, -0.005)),
    'Head': ('Neck', V(0, 1.205, 0.0)),
}
ARM_A = math.radians(14)
for side, s in (('Left', 1), ('Right', -1)):
    sh = V(s * 0.035, 1.105, -0.005)
    ua = V(s * 0.148, 1.095, -0.008)
    d = V(s * math.sin(ARM_A), -math.cos(ARM_A), 0)
    fa = ua + d * 0.245 + V(0, 0, -0.012)
    ha = fa + d * 0.215 + V(0, 0, 0.03)
    J[side + 'Shoulder'] = ('Chest', sh)
    J[side + 'UpperArm'] = (side + 'Shoulder', ua)
    J[side + 'Forearm'] = (side + 'UpperArm', fa)
    J[side + 'Hand'] = (side + 'Forearm', ha)
    J[side + 'UpLeg'] = ('Hips', V(s * 0.082, 0.745, 0))
    J[side + 'Leg'] = (side + 'UpLeg', V(s * 0.082, 0.405, 0.012))
    J[side + 'Foot'] = (side + 'Leg', V(s * 0.082, 0.078, -0.012))
    J[side + 'ToeBase'] = (side + 'Foot', V(s * 0.082, 0.026, 0.095))

def jp(n): return J[n][1].copy()

arm_data = bpy.data.armatures.new('IslandBoyRig')
arm = bpy.data.objects.new('IslandBoyRig', arm_data)
bpy.context.scene.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='EDIT')
for n, (par, p) in J.items():
    eb = arm_data.edit_bones.new(n)
    eb.head = B(p)
    eb.tail = B(p) + Vector((0, 0, 0.05))
    eb.roll = 0
    if par: eb.parent = arm_data.edit_bones[par]
bpy.ops.object.mode_set(mode='OBJECT')

# ---------------- mesh builder ----------------
class Mesh:
    def __init__(self, name):
        self.name = name; self.v = []; self.f = []; self.c = []; self.w = []; self.uv = []
    def vert(self, p, col, w, uv=(0, 0)):
        self.v.append(Vector(p)); self.c.append(col); self.w.append(w); self.uv.append(uv)
        return len(self.v) - 1
    def quad(self, a, b, c, d): self.f.append((a, b, c, d))
    def tri(self, a, b, c): self.f.append((a, b, c))

def W1(n): return {n: 1.0}
def blend(a, b, t):
    t = max(0.0, min(1.0, t))
    if t <= 0: return {a: 1.0}
    if t >= 1: return {b: 1.0}
    return {a: 1 - t, b: t}
def chain(y, stops):
    # stops: [(y, bone)] ascending; blend between neighbours
    if y <= stops[0][0]: return W1(stops[0][1])
    for (y0, b0), (y1, b1) in zip(stops, stops[1:]):
        if y <= y1: return blend(b0, b1, ss(y, y0, y1))
    return W1(stops[-1][1])

def torsoW(p):
    return chain(p.y, [(0.80, 'Hips'), (0.88, 'Spine'), (0.97, 'Spine1'), (1.05, 'Chest')])

def paint(col, p, amt=0.06, f=18):
    n = noise.noise(p * f) + 0.5 * noise.noise(p * f * 2.7 + V(3, 1, 2))
    k = 1 + n * amt
    return tuple(max(0, c * k) for c in col)

def frame(t, ref=V(0, 0, 1)):
    t = t.normalized()
    if abs(t.dot(ref)) > 0.95: ref = V(0, 1, 0)
    u = t.cross(ref).normalized()
    v = u.cross(t).normalized()
    return u, v

def loft(m, rings, col, wf, seg=20, cap0=True, cap1=True, shape=None, ref=V(0, 0, 1), uvf=None, arc=None, axis=None):
    """rings: list of (center, ru, rv). u is sideways, v is along ref."""
    rows = []
    n = len(rings)
    cs = [r[0] for r in rings]
    for i, (c, ru, rv) in enumerate(rings):
        t = axis if axis is not None else (cs[min(n - 1, i + 1)] - cs[max(0, i - 1)])
        u, v = frame(t, ref)
        row = []
        cnt = seg if arc is None else seg + 1
        for k in range(cnt):
            a = (k / seg) * math.tau if arc is None else lerp(arc[0], arc[1], k / seg)
            cu, cv = math.cos(a), math.sin(a)
            su, sv = ru, rv
            if shape: su, sv = shape(i / (n - 1), a, ru, rv)
            p = c + u * (cu * su) + v * (cv * sv)
            cc = col(p, i / (n - 1), a) if callable(col) else col
            w = wf(p, i / (n - 1), a) if callable(wf) else wf
            row.append(m.vert(p, cc, w, uvf(p) if uvf else (0, 0)))
        rows.append(row)
    for i in range(n - 1):
        A, Bq = rows[i], rows[i + 1]
        for k in range(seg):
            k2 = (k + 1) % len(A) if arc is None else k + 1
            m.quad(A[k], Bq[k], Bq[k2], A[k2])
    if arc is None:
        for cap, i, flip in ((cap0, 0, False), (cap1, n - 1, True)):
            if not cap: continue
            c = cs[i]
            cc = col(c, i / (n - 1), 0) if callable(col) else col
            w = wf(c, i / (n - 1), 0) if callable(wf) else wf
            ci = m.vert(c, cc, w, uvf(c) if uvf else (0, 0))
            R = rows[i]
            for k in range(seg):
                a, b = R[k], R[(k + 1) % seg]
                m.tri(ci, a, b) if not flip else m.tri(ci, b, a)
    return rows

def ellipsoid(m, c, r, col, w, seg=16, nr=10, rot=None, uvf=None):
    rings = []
    for i in range(nr + 1):
        th = lerp(-math.pi / 2 + 0.12, math.pi / 2 - 0.12, i / nr)
        y = math.sin(th) * r[1]; k = math.cos(th)
        rings.append((V(0, y, 0), r[0] * k, r[2] * k))
    start = len(m.v)
    loft(m, rings, col, w, seg=seg, uvf=uvf)
    for i in range(start, len(m.v)):
        p = m.v[i]
        if rot: p = rot @ p
        m.v[i] = c + p
        if uvf: m.uv[i] = uvf(m.v[i])

def profile(keys, y):
    # keys: [(y, a, b, ...)]
    if y <= keys[0][0]: return keys[0][1:]
    for k0, k1 in zip(keys, keys[1:]):
        if y <= k1[0]:
            t = (y - k0[0]) / (k1[0] - k0[0])
            t = t * t * (3 - 2 * t)
            return tuple(lerp(a, b, t) for a, b in zip(k0[1:], k1[1:]))
    return keys[-1][1:]

def smoothprof(keys, y):
    # catmull-rom
    ys = [k[0] for k in keys]
    if y <= ys[0]: return keys[0][1:]
    if y >= ys[-1]: return keys[-1][1:]
    i = max(j for j in range(len(ys) - 1) if ys[j] <= y)
    t = (y - ys[i]) / (ys[i + 1] - ys[i])
    out = []
    for d in range(1, len(keys[0])):
        p0 = keys[max(0, i - 1)][d]; p1 = keys[i][d]; p2 = keys[i + 1][d]; p3 = keys[min(len(keys) - 1, i + 2)][d]
        out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    return tuple(out)

SKIN = lin(0xf0b48c); SKIN_D = lin(0xd9906c)
SHIRT = lin(0xf6eedb); SHIRT_D = lin(0xe2d4b8)
VEST = lin(0xd2402e); VEST_D = lin(0xa82c24); VEST_L = lin(0xe8604a)
SHORT = lin(0xd9a94e); SHORT_D = lin(0xb8863a)
LEATHER = lin(0x7a4a2c); LEATHER_D = lin(0x4e2e1c); LEATHER_L = lin(0x9a6440)
HAIR = lin(0x3a2a24); HAIR_L = lin(0x5a4032)
STRAW = lin(0xe9c46e); STRAW_D = lin(0xc99a48)
RIBBON = lin(0xc8322a)

body = Mesh('Body')

# ---------------- torso / shirt ----------------
# y, half width, half depth, z offset
TORSO = [(0.80, 0.126, 0.088, 0.0), (0.86, 0.116, 0.082, 0.0), (0.92, 0.11, 0.078, 0.004),
         (0.99, 0.126, 0.086, 0.006), (1.05, 0.138, 0.088, 0.004), (1.08, 0.14, 0.082, -0.002), (1.1, 0.132, 0.076, -0.004),
         (1.118, 0.11, 0.066, -0.006), (1.135, 0.075, 0.054, -0.005), (1.148, 0.046, 0.044, -0.004)]

def torso_rings(y0, y1, n, grow=0.0, gz=None):
    out = []
    for i in range(n + 1):
        y = lerp(y0, y1, i / n)
        hw, hd, zo = smoothprof(TORSO, y)
        out.append((V(0, y, zo), hw + grow, hd + (grow if gz is None else gz)))
    return out

def shirt_col(p, t, a):
    fold = 0.5 + 0.5 * math.sin(a * 9 + p.y * 30)
    c = mixc(SHIRT, SHIRT_D, 0.25 * fold + 0.25 * (1 - ss(p.y, 0.82, 0.95)))
    return paint(c, p, 0.04)

def shoulderW(p, t, a):
    w = dict(torsoW(p))
    ax = abs(p.x)
    k = ss(ax, 0.07, 0.15) * ss(p.y, 1.04, 1.09)
    if k > 0:
        side = 'Left' if p.x > 0 else 'Right'
        w = {n: v * (1 - k * 0.7) for n, v in w.items()}
        w[side + 'Shoulder'] = w.get(side + 'Shoulder', 0) + k * 0.5
        w[side + 'UpperArm'] = w.get(side + 'UpperArm', 0) + k * 0.2
    return w

loft(body, torso_rings(0.80, 1.148, 24), shirt_col, shoulderW, seg=28, axis=V(0, 1, 0))

# collar
loft(body, [(V(0, 1.128, -0.004), 0.062, 0.056), (V(0, 1.148, -0.004), 0.054, 0.05), (V(0, 1.158, -0.006), 0.05, 0.047)],
     lambda p, t, a: paint(SHIRT, p, 0.03), W1('Chest'), seg=20, cap0=False, cap1=False)

# ---------------- vest ----------------
def vest_col(p, t, a):
    edge = 1 - ss(min(abs(a - VA0), abs(a - VA1)), 0.0, 0.12)
    hem = 1 - ss(t, 0.0, 0.06)
    c = mixc(VEST, VEST_D, max(edge, hem) * 0.8 + 0.15 * (1 - ss(p.y, 0.85, 1.0)))
    c = mixc(c, VEST_L, 0.25 * ss(p.y, 1.0, 1.1) * (1 - edge))
    return paint(c, p, 0.07)

# front is +v (angle pi/2). Open front gap.
gap = 0.36
VA0, VA1 = math.pi / 2 + gap, math.pi / 2 + math.tau - gap
vr = []
for i in range(17):
    y = lerp(0.835, 1.1, i / 16)
    hw, hd, zo = smoothprof(TORSO, y)
    g = 0.011
    flare = 0.008 * (1 - ss(y, 0.835, 0.9))
    vr.append((V(0, y, zo), hw + g + flare, hd + g + flare))
# widen opening toward neck by shaping? Use a custom ring set instead.
rows = []
seg = 30
for i, (c, ru, rv) in enumerate(vr):
    t = i / (len(vr) - 1)
    u, v = frame(V(0, 1, 0))
    g = gap + 0.4 * ss(t, 0.5, 1.0)
    row = []
    for k in range(seg + 1):
        a = lerp(math.pi / 2 + g, math.pi / 2 + math.tau - g, k / seg)
        p = c + u * math.cos(a) * ru + v * math.sin(a) * rv
        e = min(k, seg - k) / seg
        edge = 1 - ss(e, 0.0, 0.05)
        hem = 1 - ss(t, 0.0, 0.07)
        col = mixc(VEST, VEST_D, max(edge, hem) * 0.75 + 0.18 * (1 - ss(p.y, 0.84, 1.0)))
        col = mixc(col, VEST_L, 0.3 * ss(p.y, 0.98, 1.1) * (1 - edge))
        row.append(body.vert(p, paint(col, p, 0.07), shoulderW(p, t, a)))
    rows.append(row)
for i in range(len(rows) - 1):
    for k in range(seg):
        body.quad(rows[i][k], rows[i + 1][k], rows[i + 1][k + 1], rows[i][k + 1])
# vest thickness lip along edges
def lip(idx):
    inner = []
    for vi in idx:
        p = body.v[vi]
        q = V(p.x * 0.93, p.y, p.z * 0.9)
        inner.append(body.vert(q, VEST_D, body.w[vi]))
    for j in range(len(idx) - 1):
        body.quad(idx[j], idx[j + 1], inner[j + 1], inner[j])
lip([r[0] for r in rows]); lip([r[-1] for r in rows][::-1]); lip(rows[0][::-1])
# buttons and pocket
for y in (0.89, 0.95, 1.01):
    hw, hd, zo = smoothprof(TORSO, y)
    a = math.pi / 2 + gap + 0.12
    u, v = frame(V(0, 1, 0))
    p = V(0, y, zo) + u * math.cos(a) * (hw + 0.014) + v * math.sin(a) * (hd + 0.014)
    ellipsoid(body, p, (0.008, 0.008, 0.005), lin(0xf2d08a), torsoW(p), seg=8, nr=4)
# small chest pocket on the other side
hw, hd, zo = smoothprof(TORSO, 1.0)
pk = V(0.075, 1.0, zo + hd * 0.82 + 0.012)


# ---------------- neck ----------------
loft(body, [(V(0, 1.11, -0.005), 0.042, 0.042), (V(0, 1.15, -0.008), 0.037, 0.037), (V(0, 1.19, -0.012), 0.036, 0.036), (V(0, 1.26, -0.02), 0.036, 0.036)],
     lambda p, t, a: mixc(SKIN, SKIN_D, 0.35 * ss(p.y, 1.17, 1.21)),
     lambda p, t, a: chain(p.y, [(1.12, 'Chest'), (1.16, 'Neck'), (1.215, 'Head')]), seg=16)

# ---------------- arms ----------------
for side, s in (('Left', 1), ('Right', -1)):
    ua, fa, ha = jp(side + 'UpperArm'), jp(side + 'Forearm'), jp(side + 'Hand')
    U, F, H, S = side + 'UpperArm', side + 'Forearm', side + 'Hand', side + 'Shoulder'
    d1 = (fa - ua).normalized(); d2 = (ha - fa).normalized()
    L1 = (fa - ua).length; L2 = (ha - fa).length
    def at(x):
        if x <= L1: return ua + d1 * x
        return fa + d2 * (x - L1)
    def aw(x):
        if x < 0.03: return blend(S, U, ss(x, -0.04, 0.03) * 0.85 + 0.15)
        if x < L1 + 0.05: return blend(U, F, ss(x, L1 - 0.022, L1 + 0.022))
        return blend(F, H, ss(x, L1 + L2 - 0.015, L1 + L2 + 0.012))
    AP = [(-0.03, 0.03), (0.0, 0.04), (0.06, 0.037), (0.14, 0.032), (L1, 0.028), (L1 + 0.05, 0.03), (L1 + 0.13, 0.025), (L1 + L2, 0.02)]
    xs = [lerp(0.02, L1 - 0.04, i / 10) for i in range(10)] + [L1 + d for d in (-0.04, -0.025, -0.012, 0, 0.012, 0.025, 0.04)] + [lerp(L1 + 0.04, L1 + L2 + 0.01, i / 10) for i in range(1, 11)]
    rings = []
    for x in xs:
        r = smoothprof(AP, x)[0]
        rings.append((at(x), r, r * 1.05))
    def armw(p, t, a, ua=ua, d1=d1, fa=fa, d2=d2, L1=L1, aw=aw):
        x = (p - ua).dot(d1)
        if x > L1: x = L1 + max(0, (p - fa).dot(d2))
        return aw(x)
    loft(body, rings, lambda p, t, a: paint(mixc(SKIN, SKIN_D, 0.12 * (1 - ss(t, 0, 0.2))), p, 0.03), armw, seg=14)
    # sleeve
    sr = [(ua + V(-s * 0.05, -0.01, 0), 0.03, 0.035), (ua + V(-s * 0.025, -0.005, 0), 0.038, 0.042), (at(0.02), 0.044, 0.047), (at(0.055), 0.048, 0.05), (at(0.09), 0.048, 0.049), (at(0.125), 0.047, 0.048), (at(0.135), 0.05, 0.051), (at(0.155), 0.05, 0.051), (at(0.158), 0.04, 0.041)]
    loft(body, sr, lambda p, t, a: paint(mixc(SHIRT, SHIRT_D, 0.45 if t > 0.7 else 0.1), p, 0.04),
         lambda p, t, a, S=S, U=U: blend(S, U, 0.35 + 0.65 * ss(t, 0.0, 0.35)), seg=16, cap1=True)
    # hand: palm + fingers + thumb
    hd = d2
    side_v = V(s, 0, 0); side_v = (side_v - hd * side_v.dot(hd)).normalized()
    fwd = V(0, 0, 1); fwd = (fwd - hd * fwd.dot(hd)).normalized()
    rot = Matrix((side_v, hd, fwd)).transposed()
    palm = ha + hd * 0.04
    ellipsoid(body, palm, (0.017, 0.045, 0.033), SKIN, W1(H), seg=12, nr=8, rot=rot)
    for i, o in enumerate((-0.02, -0.007, 0.007, 0.02)):
        base = ha + hd * 0.07 + fwd * o
        ln = (0.04, 0.05, 0.052, 0.046)[i]
        mid = base + hd * ln * 0.55 - side_v * 0.004
        tip = mid + hd * ln * 0.4 - side_v * 0.008
        loft(body, [(base - hd * 0.01, 0.008, 0.008), (mid, 0.0078, 0.0078), (tip, 0.006, 0.006), (tip + hd * 0.005, 0.002, 0.002)], SKIN, W1(H), seg=8)
    tb = ha + hd * 0.025 + fwd * 0.028 - side_v * 0.004
    tm = tb + hd * 0.025 + fwd * 0.014 - side_v * 0.008
    tt = tm + hd * 0.02 - side_v * 0.006
    loft(body, [(tb, 0.011, 0.011), (tm, 0.0095, 0.0095), (tt, 0.007, 0.007)], SKIN, W1(H), seg=8)

# ---------------- shorts & legs ----------------
# pelvis of shorts
SP = [(0.705, 0.05, 0.045, 0), (0.725, 0.1, 0.07, 0), (0.76, 0.13, 0.086, 0), (0.81, 0.134, 0.091, 0), (0.855, 0.124, 0.087, 0)]
def short_col(p, t, a):
    c = mixc(SHORT, SHORT_D, 0.2 + 0.2 * (0.5 + 0.5 * math.sin(a * 7 + p.y * 20)))
    return paint(c, p, 0.06)
def pelvisW(p, t, a):
    side = 'Left' if p.x > 0 else 'Right'
    k = (1 - ss(p.y, 0.69, 0.78)) * ss(abs(p.x), 0.0, 0.08) * 0.6
    return blend('Hips', side + 'UpLeg', k)
loft(body, [(V(0, y, 0), *smoothprof(SP, y)[:2]) for y in [lerp(0.705, 0.855, i / 10) for i in range(11)]], short_col, pelvisW, seg=28)
# belt
loft(body, [(V(0, 0.835, 0), 0.133, 0.094), (V(0, 0.84, 0), 0.136, 0.097), (V(0, 0.862, 0), 0.132, 0.094), (V(0, 0.866, 0), 0.126, 0.089)],
     lambda p, t, a: paint(LEATHER, p, 0.08), W1('Hips'), seg=28, cap0=False, cap1=False)
ellipsoid(body, V(0, 0.85, 0.097), (0.02, 0.016, 0.006), lin(0xe0b860), W1('Hips'), seg=10, nr=4)

bare = Mesh('BareFeet')
shoes = Mesh('Sandals')

for side, s in (('Left', 1), ('Right', -1)):
    T, K, F, O = side + 'UpLeg', side + 'Leg', side + 'Foot', side + 'ToeBase'
    th, kn, ft, to = jp(T), jp(K), jp(F), jp(O)
    x = th.x
    def legc(y):
        if y >= kn.y: return lerp(kn, th, (y - kn.y) / (th.y - kn.y))
        return lerp(ft, kn, (y - ft.y) / (kn.y - ft.y))
    def lw(p, t, a, T=T, K=K, F=F, kn=kn, ft=ft):
        y = p.y
        if y > kn.y + 0.1: return blend(T, 'Hips', ss(y, 0.70, 0.78) * 0.5)
        if y > ft.y + 0.06: return blend(K, T, ss(y, kn.y - 0.025, kn.y + 0.025))
        return blend(F, K, ss(y, ft.y + 0.0, ft.y + 0.03))
    # y, r, depth scale, z push
    LP = [(0.07, 0.026, 1.1, 0), (0.12, 0.027, 1.1, 0), (0.2, 0.034, 1.15, -0.004), (0.29, 0.043, 1.15, -0.008),
          (0.36, 0.04, 1.05, -0.002), (0.405, 0.041, 1.08, 0.004), (0.45, 0.045, 1.05, 0), (0.55, 0.056, 1.05, 0), (0.68, 0.064, 1.05, 0), (0.76, 0.06, 1.0, 0)]
    ys = [lerp(0.07, kn.y - 0.045, i / 14) for i in range(14)] + [kn.y + d for d in (-0.045, -0.03, -0.015, 0, 0.015, 0.03, 0.045)] + [lerp(kn.y + 0.045, 0.74, i / 12) for i in range(1, 13)]
    rings = []
    for y in ys:
        r, ds, zp = smoothprof(LP, y)
        rings.append((legc(y) + V(0, 0, zp), r, r * ds))
    loft(body, rings, lambda p, t, a, kn=kn: paint(mixc(SKIN, SKIN_D, 0.18 * (1 - ss(abs(p.y - kn.y), 0, 0.04)) * ss(math.sin(a), 0.3, 1)), p, 0.03), lw, seg=16, axis=V(0, 1, 0))
    # shorts leg
    SL = [(0.545, 0.07), (0.56, 0.072), (0.62, 0.074), (0.69, 0.077), (0.75, 0.075), (0.8, 0.068), (0.83, 0.06)]
    sr = []
    for i in range(11):
        y = lerp(0.83, 0.545, i / 10)
        r = smoothprof(SL, y)[0]
        c = legc(min(y, th.y)) + V(s * lerp(0.004, -0.016, ss(y, 0.68, 0.82)), y - min(y, th.y), 0)
        sr.append((c, r, r * lerp(1.08, 1.3, ss(y, 0.7, 0.8))))
    def sw(p, t, a, T=T):
        return blend(T, 'Hips', ss(p.y, 0.69, 0.81))
    loft(body, sr, short_col, sw, seg=18, cap0=False, cap1=False, axis=V(0, -1, 0))
    # cuff
    c0 = legc(0.55) + V(s * 0.004, 0, 0)
    loft(body, [(c0 + V(0, 0.03, 0), 0.073, 0.079), (c0 + V(0, 0.025, 0), 0.078, 0.084), (c0 + V(0, -0.008, 0), 0.078, 0.084), (c0 + V(0, -0.012, 0), 0.06, 0.065)],
         lambda p, t, a: paint(SHORT_D, p, 0.05), W1(T), seg=18, cap0=False, cap1=True)
    # side pocket
    pp = legc(0.64) + V(s * 0.078, 0, 0)
    

    # feet
    def fw(p, t, a, F=F, O=O, to=to):
        return blend(F, O, ss(p.z, to.z - 0.015, to.z + 0.015))
    def foot(m, lift, col):
        FP = [(-0.07, 0.018, 0.02, 0.03), (-0.055, 0.03, 0.03, 0.036), (-0.01, 0.033, 0.036, 0.042), (0.04, 0.037, 0.03, 0.034),
              (0.09, 0.042, 0.022, 0.025), (0.13, 0.04, 0.017, 0.02), (0.155, 0.026, 0.012, 0.016), (0.162, 0.01, 0.007, 0.014)]
        rr = []
        for i in range(15):
            z = lerp(-0.07, 0.162, i / 14)
            rw, rh, cy = smoothprof(FP, z)
            rr.append((V(x, cy + lift, z), rw, rh))
        loft(m, rr, col, fw, seg=14, ref=V(0, 1, 0), axis=V(0, 0, 1))
        # ankle connector
        loft(m, [(V(x, 0.03 + lift, -0.012), 0.03, 0.034), (V(x, 0.07, -0.012), 0.028, 0.03), (V(x, 0.1, -0.012), 0.026, 0.028)],
             SKIN, lambda p, t, a, F=F, K=K: blend(F, K, ss(p.y, 0.075, 0.105)), seg=12)
    foot(bare, 0.0, SKIN)
    foot(shoes, 0.012, SKIN)
    # sole
    SO = [(-0.078, 0.02), (-0.06, 0.036), (0.0, 0.038), (0.06, 0.044), (0.11, 0.047), (0.15, 0.04), (0.172, 0.018)]
    rr = [(V(x, 0.009, lerp(-0.078, 0.172, i / 12)), smoothprof(SO, lerp(-0.078, 0.172, i / 12))[0], 0.01) for i in range(13)]
    loft(shoes, rr, lambda p, t, a: paint(LEATHER_D, p, 0.08), fw, seg=12, ref=V(0, 1, 0))
    # straps
    for z, rw, rh, cy in ((0.03, 0.04, 0.036, 0.045), (0.1, 0.046, 0.025, 0.036)):
        loft(shoes, [(V(x, cy, z - 0.014), rw, rh), (V(x, cy, z), rw + 0.003, rh + 0.003), (V(x, cy, z + 0.014), rw, rh)],
             lambda p, t, a: paint(LEATHER_L, p, 0.08), fw, seg=14, ref=V(0, 1, 0), cap0=False, cap1=False)
    # ankle strap and heel cup
    loft(shoes, [(V(x, 0.085, -0.012), 0.033, 0.036), (V(x, 0.1, -0.012), 0.033, 0.036)], LEATHER, W1(F), seg=14, cap0=False, cap1=False)
    loft(shoes, [(V(x, 0.04, -0.075), 0.02, 0.025), (V(x, 0.045, -0.05), 0.035, 0.035), (V(x, 0.045, -0.03), 0.036, 0.036)], LEATHER, W1(F), seg=14, ref=V(0, 1, 0), cap1=False)

# ---------------- head ----------------
head = Mesh('Face')
HC = V(0, 1.325, 0.005)
# face projection region
FX0, FX1, FY0, FY1 = -0.1, 0.1, 1.205, 1.405
def fuv(p): return ((p.x - FX0) / (FX1 - FX0), (p.y - FY0) / (FY1 - FY0))
HP = [(1.192, 0.015, 0.018, 0.035), (1.198, 0.032, 0.036, 0.03), (1.21, 0.05, 0.055, 0.024), (1.228, 0.068, 0.073, 0.017), (1.25, 0.083, 0.088, 0.011),
      (1.275, 0.093, 0.098, 0.008), (1.30, 0.1, 0.106, 0.005), (1.33, 0.103, 0.11, 0.003), (1.36, 0.103, 0.11, 0.0), (1.39, 0.098, 0.106, -0.002), (1.415, 0.087, 0.096, -0.004),
      (1.435, 0.068, 0.077, -0.005), (1.448, 0.045, 0.052, -0.006), (1.455, 0.018, 0.022, -0.006)]
hr = []
for i in range(29):
    y = lerp(1.192, 1.455, i / 28)
    rw, rd, zo = smoothprof(HP, y)
    hr.append((V(0, y, zo), rw, rd))
def hshape(t, a, ru, rv):
    # slightly flatter face front
    return ru, rv * (0.97 if math.sin(a) > 0 else 1.03)
loft(head, hr, lambda p, t, a: SKIN, W1('Head'), seg=36, shape=hshape, uvf=fuv, axis=V(0, 1, 0))
# ears
for s in (1, -1):
    ellipsoid(body, V(s * 0.098, 1.305, -0.005), (0.012, 0.022, 0.015), mixc(SKIN, SKIN_D, 0.2), W1('Head'), seg=10, nr=6)
# nose
ellipsoid(body, V(0, 1.294, 0.104), (0.008, 0.01, 0.008), mixc(SKIN, SKIN_D, 0.15), W1('Head'), seg=10, nr=6)

# ---------------- hair ----------------
hair = Mesh('Hair')
def hcol(p, t=0, a=0):
    return paint(mixc(HAIR, HAIR_L, 0.4 * ss(p.y, 1.3, 1.45) + 0.12 * noise.noise(p * 40)), p, 0.12, 30)
def skull(a, y, g):
    yy = min(max(y, 1.2), 1.45)
    rw, rd, zo = smoothprof(HP, yy)
    return V(math.cos(a) * (rw + g), y, zo - 0.004 + math.sin(a) * (rd + g))
rows = []
seg = 40
for i in range(17):
    t = i / 16
    row = []
    for k in range(seg):
        a = k / seg * math.tau
        ca, sa = math.cos(a), math.sin(a)
        low = lerp(1.27, 1.39, ss(sa, -0.1, 0.8)) + 0.012 * math.sin(a * 9) * (1 - ss(sa, 0.2, 0.6))
        low = lerp(low, 1.32, ss(abs(ca), 0.6, 0.95) * ss(sa, -0.3, 0.2))
        y = lerp(low, 1.452, t ** 0.9)
        g = -0.002 + 0.018 * ss(t, 0, 0.3)
        p = skull(a, y, g)
        if i == 16: p = V(p.x * 0.3, 1.466, -0.01 + (p.z + 0.01) * 0.3)
        row.append(hair.vert(p, hcol(p), W1('Head')))
    rows.append(row)
for i in range(16):
    for k in range(seg):
        k2 = (k + 1) % seg
        hair.quad(rows[i][k], rows[i][k2], rows[i + 1][k2], rows[i + 1][k])
top = hair.vert(V(0, 1.468, -0.01), hcol(V(0, 1.47, 0)), W1('Head'))
for k in range(seg): hair.tri(rows[-1][k], rows[-1][(k + 1) % seg], top)

def lock(a0, y0, a1, y1, w, g0=0.012, g1=0.016, flat=0.45):
    rr = []
    n = 8
    for i in range(n + 1):
        t = i / n
        a = lerp(a0, a1, t); y = lerp(y0, y1, t)
        c = skull(a, y, lerp(g0, g1, t) + 0.006 * math.sin(t * math.pi))
        r = w * (0.75 + 0.25 * math.sin(min(1, t * 2) * math.pi / 2)) * (1 - t ** 1.6) + 0.0015
        rr.append((c, r, r * flat))
    out = V(math.cos(a0), 0, math.sin(a0))
    loft(hair, rr, hcol, W1('Head'), seg=8, ref=out)

# bangs sweeping to one side
for i in range(7):
    a = lerp(0.75, 2.4, i / 6)
    ln = (0.045, 0.06, 0.052, 0.066, 0.055, 0.06, 0.045)[i]
    lock(a + 0.12, 1.43, a - 0.1, 1.43 - ln - 0.012, 0.03, 0.006, 0.012)
# side locks
for s, base in ((1, 0.0), (-1, math.pi)):
    lock(base + s * 0.42, 1.41, base + s * 0.36, 1.315, 0.022)
    lock(base - s * 0.15, 1.41, base - s * 0.2, 1.29, 0.03)
# back
for i in range(9):
    a = lerp(math.pi + 0.35, math.tau - 0.35, i / 8)
    lock(a, 1.41, a + 0.08 * (1 if i % 2 else -1), 1.25 + 0.018 * (i % 3 == 1), 0.04, 0.008, 0.014)

# ---------------- hat ----------------
hat = Mesh('Hat')
def scol(p, t, a):
    r = math.hypot(p.x, p.z)
    ring = 0.5 + 0.5 * math.sin(r * 260)
    return paint(mixc(STRAW, STRAW_D, 0.35 * ring + 0.15 * ss(r, 0.12, 0.2)), p, 0.06, 40)
HY = 1.415
# brim (closed thin disc) + crown as one lathe profile from underside center? build as lathe of (r, y)
prof = [(0.0, 0.1), (0.045, 0.099), (0.085, 0.09), (0.108, 0.07), (0.12, 0.042), (0.124, 0.012), (0.128, 0.0),
        (0.145, -0.002), (0.165, -0.007), (0.18, -0.015), (0.185, -0.021), (0.178, -0.023), (0.16, -0.015), (0.14, -0.01), (0.122, -0.008), (0.112, 0.0)]
seg = 48
rows = []
for r, y in prof:
    row = []
    for k in range(seg):
        a = k / seg * math.tau
        wob = 0.004 * math.sin(a * 3 + 1) * ss(r, 0.12, 0.19)
        p = V(math.cos(a) * r, HY + y + wob, math.sin(a) * r * 1.04 - 0.004)
        row.append(hat.vert(p, scol(p, 0, a), W1('Head')))
    rows.append(row)
for i in range(len(rows) - 1):
    for k in range(seg):
        k2 = (k + 1) % seg
        hat.quad(rows[i][k], rows[i][k2], rows[i + 1][k2], rows[i + 1][k])
# ribbon
loft(hat, [(V(0, HY + 0.004, -0.004), 0.129, 0.134), (V(0, HY + 0.008, -0.004), 0.131, 0.136), (V(0, HY + 0.032, -0.004), 0.127, 0.132), (V(0, HY + 0.035, -0.004), 0.122, 0.127)],
     lambda p, t, a: paint(RIBBON, p, 0.06), W1('Head'), seg=40, cap0=False, cap1=False)
# bow at the back-left
bc = V(0.075, HY + 0.02, -0.115)
for d in (-1, 1):
    ellipsoid(hat, bc + V(d * 0.018, 0.004, -0.004), (0.02, 0.012, 0.008), RIBBON, W1('Head'), seg=10, nr=6, rot=Matrix.Rotation(0.6, 3, 'Y'))
    loft(hat, [(bc, 0.008, 0.004), (bc + V(d * 0.012, -0.03, -0.02), 0.01, 0.004), (bc + V(d * 0.02, -0.055, -0.03), 0.009, 0.003)], RIBBON, W1('Head'), seg=6)
ellipsoid(hat, bc, (0.009, 0.01, 0.009), VEST_D, W1('Head'), seg=8, nr=4)
# tilt hat slightly back so the face reads
tilt = Matrix.Rotation(math.radians(-7), 3, 'X')
piv = V(0, HY, 0)
for i, p in enumerate(hat.v): hat.v[i] = piv + tilt @ (p - piv)

# ---------------- finalize ----------------
def build(m):
    me = bpy.data.meshes.new(m.name)
    me.from_pydata([B(p) for p in m.v], [], m.f)
    me.update()
    ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i, c in enumerate(m.c): ca.data[i].color = (*c, 1.0)
    uvl = me.uv_layers.new(name='UVMap')
    for poly in me.polygons:
        poly.use_smooth = True
        for li in poly.loop_indices:
            uvl.data[li].uv = m.uv[me.loops[li].vertex_index]
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(m.name, me)
    bpy.context.scene.collection.objects.link(ob)
    groups = {}
    for i, w in enumerate(m.w):
        tot = sum(w.values())
        for n, v in w.items():
            if v <= 1e-4: continue
            g = groups.get(n) or ob.vertex_groups.new(name=n)
            groups[n] = g
            g.add([i], v / tot, 'REPLACE')
    ob.parent = arm
    mod = ob.modifiers.new('Armature', 'ARMATURE'); mod.object = arm
    mat = bpy.data.materials.new(m.name + 'Mat'); mat.use_nodes = True
    nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    nt.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 1.0
    me.materials.append(mat)
    return ob

for m in (body, head, hair, hat, shoes, bare): build(m)

bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_skins=True, export_animations=False,
                          export_yup=True, export_apply=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False,
                          export_def_bones=False, export_rest_position_armature=True)
print('EXPORTED', OUT)
