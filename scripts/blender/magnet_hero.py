"""Rare earth magnet hero shots (27 DEC 2026): the long table with five pans. All OUR ILLUSTRATION.

  python -I scripts/blender/magnet_hero.py --shot pour --out out --frames 0-719 [--step 2] [--w 1920 --h 1080] [--gpu]

Shots (60 fps, every frame a pure function of its number):
  line    8 s    the five pans from beside the fifth (frame 0 = the thumbnail), the silver block at our elbow; powder falls into the first three
  pour    8.5 s  the set piece: 200, 167 and 133 tonnes fall, front to back; the camera comes back down the line to the two empty pans
  empty   6.2 s   the fourth and fifth pans close up, bright and bare, with a small tremble when each is tapped
  grain   15.5 s   ten grains side by side across a hair; then a field comes on and every grain turns one way (4 and 70 thousandths of a millimetre, general process)
  furnace 16.5 s  pressed blocks in a vacuum furnace: they glow, shrink unevenly (up to a quarter of their length), they cool to silver; scribed lines show where they ended
Heaps keep the true shares: 200 : 167 : 133 by volume. A full pan would be 400 (a 1,200-tonne plant), so the first is half full.
General shapes only, never the real plant. Textures: Poly Haven (CC0). Helpers from tejas_kaveri_hero.py and minesweeper_hero.py.
"""
import argparse
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ph_assets  # noqa: E402
from minesweeper_hero import base, grid, keys, lamp, lerp, mesh, seg  # noqa: E402
from tejas_kaveri_hero import V, add, camera, ease, frames, mat, prim, tex_mat  # noqa: E402

STEP = 0.62                          # metres between pans along the table (x)
PW, PD, PH = 0.25, 0.36, 0.13        # half length along x, half depth along y, height
SHARE = (200, 167, 133, 0, 0)
TOP = 0.90


def rrect(hx, hy, r, n=10):
    """a rounded rectangle, counter-clockwise"""
    out = []
    for cx, cy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for k in range(n + 1):
            q = math.radians(a0 + 90 * k / n)
            out.append((cx * (hx - r) + math.cos(q) * r, cy * (hy - r) + math.sin(q) * r))
    return out


def loft(name, rings, m, parent=None, cap=True):
    """rings: (z, half x, half y, corner radius), joined into one smooth skin"""
    vs, fs, n = [], [], 0
    for z, hx, hy, r in rings:
        p = rrect(hx, hy, r)
        n = len(p)
        vs += [(x, y, z) for x, y in p]
    for j in range(len(rings) - 1):
        fs += [(j * n + k, j * n + (k + 1) % n, (j + 1) * n + (k + 1) % n, (j + 1) * n + k) for k in range(n)]
    if cap:
        fs.append(tuple(range((len(rings) - 1) * n, len(rings) * n)))
    return mesh(name, vs, fs, m, parent)


def brushed(name, col, rough, stretch=(3, 160, 3), bump=0.05):
    """steel with a brushed grain and faint wear"""
    m = mat(name, col, 1.0, rough)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc, mp = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = stretch
    nt.links.new(tc.outputs["Object"], mp.inputs[0])
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value, n.inputs["Detail"].default_value = 4.0, 6
    nt.links.new(mp.outputs[0], n.inputs["Vector"])
    w = nt.nodes.new("ShaderNodeTexNoise")
    w.inputs["Scale"].default_value, w.inputs["Detail"].default_value = 7.0, 8
    nt.links.new(tc.outputs["Object"], w.inputs["Vector"])
    mx = nt.nodes.new("ShaderNodeMath")
    mx.operation = "MULTIPLY_ADD"
    nt.links.new(w.outputs["Fac"], mx.inputs[0])
    mx.inputs[1].default_value, mx.inputs[2].default_value = 0.34, rough - 0.15
    nt.links.new(mx.outputs[0], b.inputs["Roughness"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = bump, 0.002
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def powder_mat():
    m = mat("powder", (0.045, 0.038, 0.036), 0.0, 0.95)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value, n.inputs["Detail"].default_value, n.inputs["Roughness"].default_value = 420, 6, 0.75
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (0.010, 0.009, 0.009, 1), (0.062, 0.055, 0.052, 1)
    r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = 0.35, 0.72
    nt.links.new(n.outputs["Fac"], r.inputs[0])
    nt.links.new(r.outputs[0], b.inputs["Base Color"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.8, 0.004
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def lump(x, y, s):
    return (math.sin(x * 41 + s) * math.cos(y * 37 - s) + 0.6 * math.sin(x * 83 - y * 71 + s * 2)) * 0.5


class Heap:
    """powder in one pan: a cone that slumps against the walls, its volume the share poured so far"""
    N = 72

    def __init__(self, k, m, root):
        self.k, self.now = k, -1.0
        hx, hy = PW - 0.022, PD - 0.022
        self.xy = [((i / self.N - .5) * 2 * hx, (j / self.N - .5) * 2 * hy) for j in range(self.N + 1) for i in range(self.N + 1)]
        self.o = grid("heap", self.N, self.N, lambda u, v: ((u - .5) * 2 * hx, (v - .5) * 2 * hy, 0), m, root)
        self.cell = (2 * hx / self.N) * (2 * hy / self.N)
        self.full = 4 * hx * hy * (PH - 0.012)

    def height(self, peak):
        return [max(0.0, peak - 0.52 * math.hypot(x, y * 0.86) + 0.0045 * lump(x, y, self.k * 1.7)) for x, y in self.xy]

    def set(self, share):
        """share: 1.0 = a full pan (400 tonnes)"""
        if abs(share - self.now) < 1e-5:
            return
        self.now = share
        self.o.hide_render = share <= 0.0005
        want, lo, hi = share * self.full, 0.0, 0.5
        for _ in range(26):
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if sum(self.height(mid)) * self.cell < want else (lo, mid)
        h = self.height(hi)
        self.top = hi
        co = []
        for (x, y), z in zip(self.xy, h):
            co += [x, y, 0.0085 + z if z > 0 else 0.002]
        self.o.data.vertices.foreach_set("co", co)
        self.o.data.update()


def workshop(sc):
    nt = sc.world.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(ph_assets.hdri("empty_warehouse_01", "2k"))
    mp, tc = nt.nodes.new("ShaderNodeMapping"), nt.nodes.new("ShaderNodeTexCoord")
    mp.inputs["Rotation"].default_value[2] = math.radians(200)
    nt.links.new(tc.outputs["Generated"], mp.inputs[0])
    nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs[0], nt.nodes["Background"].inputs[0])
    nt.nodes["Background"].inputs[1].default_value = 0.34
    M = dict(pan=brushed("pan", (0.63, 0.62, 0.60), 0.27), table=brushed("table", (0.34, 0.335, 0.33), 0.42, (120, 2, 2), 0.09), block=brushed("block", (0.80, 0.80, 0.81), 0.20, (90, 4, 4), 0.04),
             powder=powder_mat(), paint=mat("paint", (0.03, 0.10, 0.17), 0.0, 0.5), brick=tex_mat("brick", "whitewashed_brick", 1, 0.8, (1.5, 1.42, 1.28)), frame=mat("frame", (0.20, 0.21, 0.20), 0.2, 0.6),
             sky=mat("sky", (0.5, 0.5, 0.5), 0, 1, ((1.0, 0.93, 0.80), 3.2)))
    M["sky"].cycles.emission_sampling = "NONE"
    floor = tex_mat("floor", "concrete_floor_02", 5, 0.55, (0.8, 0.77, 0.72))
    prim("plane", "floor", floor, None, size=16, location=(1.5, 0, 0))
    tb = prim("cube", "top", M["table"], None, size=1, location=(1.6, 0, TOP - 0.025), scale=(5.6, 1.24, 0.05))
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    tb.modifiers.new("b", "BEVEL").width = 0.006
    for x in (-1.0, 1.6, 4.2):
        for y in (-0.55, 0.55):
            prim("cube", "leg", M["paint"], None, size=1, location=(x, y, (TOP - 0.05) / 2), scale=(0.07, 0.07, TOP - 0.05))
    for y in (-0.55, 0.55):
        prim("cube", "rail", M["paint"], None, size=1, location=(1.6, y, 0.28), scale=(5.2, 0.05, 0.06))
    # the wall of windows on the left (+y), sun coming through it
    Y = 2.7
    for z0, z1 in ((0, 1.0), (3.3, 4.4)):
        w = prim("cube", "wall", M["brick"], None, size=1, location=(2.5, Y, (z0 + z1) / 2), scale=(13, 0.25, z1 - z0))
        for lp in w.data.loops:
            c = w.data.vertices[lp.vertex_index].co
            w.data.uv_layers[0].data[lp.index].uv = (c.x * 13 / 2.2, c.z * (z1 - z0) / 2.2)
    for k in range(6):
        x = -3.2 + k * 2.3
        w = prim("cube", "pier", M["brick"], None, size=1, location=(x, Y, 2.15), scale=(0.5, 0.25, 2.3))
        for lp in w.data.loops:
            c = w.data.vertices[lp.vertex_index].co
            w.data.uv_layers[0].data[lp.index].uv = ((c.x * 0.5 + c.y * 0.25) / 2.2, c.z * 2.3 / 2.2)
        for j in range(1, 4):
            prim("cube", "mullion", M["frame"], None, size=1, location=(x + 0.25 + j * 0.45, Y, 2.15), scale=(0.035, 0.05, 2.3))
        for j in range(1, 4):
            prim("cube", "transom", M["frame"], None, size=1, location=(x + 1.15, Y, 1.0 + j * 0.575), scale=(1.8, 0.05, 0.035))
    sky = prim("plane", "outside", M["sky"], None, size=1, location=(2.5, Y + 0.9, 2.2), rotation=(math.pi / 2, 0, 0))
    sky.scale = (14, 3.4, 1)
    sky.visible_shadow = False
    lamp("SUN", "sun", (1.2, 6, 5.4), (1.3, 0, TOP), 15.0, math.radians(0.9), (1.0, 0.80, 0.55))
    lamp("AREA", "fill", (0.2, -2.6, 2.6), (1.0, 0, TOP), 38, 2.4, (0.72, 0.84, 1.0))
    pans, heaps = [], []
    for k in range(5):                                    # k = rank - 1; the fifth is nearest the camera (x = 0)
        root = add(bpy.data.objects.new(f"pan{k + 1}", None))
        root.location = ((4 - k) * STEP, 0, TOP)
        t = 0.004
        rim = [(PH - 0.012, PW + 0.030, PD + 0.030, 0.052), (PH - 0.002, PW + 0.031, PD + 0.031, 0.053), (PH, PW + 0.027, PD + 0.027, 0.050), (PH, PW + 0.008, PD + 0.008, 0.045)]
        inner = [(PH - 0.006, PW - 0.001, PD - 0.001, 0.045), (0.034, PW - 0.022, PD - 0.022, 0.048), (0.014, PW - 0.031, PD - 0.031, 0.05), (0.007, PW - 0.050, PD - 0.050, 0.05)]
        loft("in", rim + inner, M["pan"], root)
        loft("out", [(PH - 0.012, PW + 0.028, PD + 0.028, 0.050), (PH - 0.014, PW + t, PD + t, 0.045), (0.034, PW - 0.022 + t, PD - 0.022 + t, 0.048), (0.008, PW - 0.034 + t, PD - 0.034 + t, 0.05), (0.001, PW - 0.052 + t, PD - 0.052 + t, 0.05)], M["pan"], root)
        pans.append(root)
        heaps.append(Heap(k, M["powder"], root))
    bl = prim("cube", "magnet", M["block"], None, size=1, scale=(0.115, 0.23, 0.085), location=(-0.05, -0.50, TOP + 0.0435), rotation=(0, 0, math.radians(-17)))
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bv = bl.modifiers.new("b", "BEVEL")
    bv.width, bv.segments = 0.007, 3
    return M, pans, heaps, bl


class Stream:
    """powder falling into a pan: a broken column of grains, the same at any frame"""

    def __init__(self, m, n=5200):
        rng = random.Random(11)
        me = bpy.data.meshes.new("grain")
        me.from_pydata([(0, 0, 0)] * (4 * n), [], [(4 * i + a, 4 * i + b, 4 * i + c) for i in range(n) for a, b, c in ((0, 1, 2), (0, 2, 3), (0, 3, 1), (1, 3, 2))])
        me.materials.append(m)
        self.o, self.n = add(bpy.data.objects.new("stream", me)), n
        self.g = [(rng.random(), rng.gauss(0, 1), rng.gauss(0, 1), rng.uniform(0.0006, 0.0018), rng.uniform(0, 6)) for _ in range(n)]

    def set(self, on, x, top, s):
        self.o.hide_render = on <= 0.01
        if self.o.hide_render:
            return
        H, co = 0.95, []
        T = math.sqrt(2 * H / 9.8)
        for ph, gx, gy, r, a in self.g:
            t = ((ph + s / T) % 1.0) * T
            z = H - 4.9 * t * t
            w = 0.010 + 0.016 * t / T
            q = r * (1.0 if ph < on else 0.0)
            px, py, pz = x + gx * w, gy * w, TOP + top + z
            if z < 0:
                q = 0
            c, d = math.cos(a + s * 9) * q, math.sin(a + s * 9) * q
            co += [px + c, py + d, pz - q, px - d, py + c, pz - q, px - c, py - d, pz - q, px, py, pz + q * 3]
        self.o.data.vertices.foreach_set("co", co)
        self.o.data.update()


def pour_state(heaps, st, s, starts, length):
    """starts: seconds at which pans 1, 2, 3 begin to fill"""
    live = None
    for k in range(3):
        g = max(0.0, min(1.0, (s - starts[k] - 0.40) / length))
        heaps[k].set(SHARE[k] / 400 * (g if g < 1 else 1.0))
        if starts[k] <= s < starts[k] + length + 0.40:
            live = k
    for k in (3, 4):
        heaps[k].set(0.0)
    if live is None:
        st.set(0, 0, 0, s)
    else:
        a, b = starts[live], starts[live] + length + 0.40
        st.set(min(1.0, (s - a) / 0.3, (b - s) / 0.25), (4 - live) * STEP, max(0.01, getattr(heaps[live], "top", 0.01)), s)


def run_line(a, sc):
    M, _, heaps, _ = workshop(sc)
    st = Stream(M["powder"])

    def state(f):
        s, t = f / 60, f / 480
        pour_state(heaps, st, s, (2.0, 2.7, 3.4), 1.9)
        camera(sc, lerp(V((-1.02, -1.10, 1.70)), V((-0.90, -0.98, 1.60)), ease(t)), lerp(V((0.62, 0.04, 0.90)), V((0.52, 0.02, 0.90)), ease(t)), lens=30, fstop=5.6, focus=1.35)
    frames(a, sc, state)


def run_pour(a, sc):
    M, _, heaps, bl = workshop(sc)
    st = Stream(M["powder"])

    def state(f):
        s = f / 60
        pour_state(heaps, st, s, (0.3, 2.7, 5.2), 2.0)
        cam = keys(f, (0, V((1.45, -0.98, 1.62))), (140, V((1.35, -0.96, 1.60))), (312, V((0.75, -0.98, 1.60))), (470, V((0.10, -1.02, 1.62))), (660, V((-0.72, -0.92, 1.58))))
        look = keys(f, (0, V((2.46, 0.02, 0.96))), (140, V((2.40, 0.02, 0.96))), (312, V((1.80, 0.02, 0.96))), (470, V((1.10, 0.02, 0.95))), (660, V((0.28, 0.02, 0.93))))
        camera(sc, cam, look, lens=34, fstop=4.5, focus=(look - cam).length)
    frames(a, sc, state)


def run_empty(a, sc):
    M, pans, heaps, bl = workshop(sc)
    for k in range(5):
        heaps[k].set(SHARE[k] / 400)
    home = [p.location.copy() for p in pans]

    def state(f):
        s, t = f / 60, f / 360
        for k, t0 in ((3, 1.45), (4, 4.05)):
            d = s - t0
            q = math.exp(-7 * d) * math.sin(d * 95) * 0.0016 if d > 0 else 0.0
            pans[k].location = home[k] + V((0, 0, abs(q)))
            pans[k].rotation_euler = (q * 1.4, q, 0)
        cam = keys(f, (0, V((-0.10, -0.86, 1.52))), (360, V((-0.62, -0.74, 1.46))))
        look = keys(f, (0, V((0.62, 0.02, 0.93))), (150, V((0.56, 0.02, 0.93))), (238, V((0.04, 0.0, 0.93))), (372, V((0.02, 0.0, 0.93))))
        camera(sc, cam, look, lens=36, fstop=4.0, focus=(look - cam).length)
    frames(a, sc, state)


# ---------------------------------------------------------------- the dust (1 unit = 0.01 mm)
def run_grain(a, sc):
    from mathutils import Quaternion
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value, bg.inputs[1].default_value = (0.30, 0.42, 0.60, 1), 0.16
    rng = random.Random(4)
    bed = mat("bed", (0.035, 0.037, 0.042), 0.6, 0.5)
    prim("plane", "bed", bed, None, size=160)
    metal, tip = mat("metal", (0.42, 0.42, 0.44), 1.0, 0.34), mat("tip", (0.95, 0.45, 0.06), 0.2, 0.4, ((1.0, 0.42, 0.04), 0.9))
    tip.cycles.emission_sampling = "NONE"
    shapes = []
    for k in range(6):                                 # a broken crystal, a little longer one way; one end carries the colour
        o = prim("ico_sphere", "crystal", metal, None, radius=0.19, subdivisions=2)
        for v in o.data.vertices:
            v.co *= rng.uniform(0.86, 1.10)
            v.co.z *= 1.5
        o.data.materials.append(tip)
        for q in o.data.polygons:
            q.use_smooth = False
            q.material_index = 1 if q.center.z > 0.15 else 0
        shapes.append(o.data)
        bpy.data.objects.remove(o)
    kera = mat("hair", (0.05, 0.022, 0.012), 0.0, 0.34, None, 0.4)
    nt = kera.node_tree
    tc, wv, bp = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeTexWave"), nt.nodes.new("ShaderNodeBump")
    wv.bands_direction, wv.wave_profile = "Z", "SAW"
    wv.inputs["Scale"].default_value, wv.inputs["Distortion"].default_value, wv.inputs["Detail"].default_value = 0.55, 4.0, 3
    nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.55, 0.12
    nt.links.new(wv.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], nt.nodes["Principled BSDF"].inputs["Normal"])
    prim("cylinder", "hair", kera, None, radius=3.5, depth=150, vertices=128, location=(0, 0, 3.5), rotation=(math.pi / 2, 0, 0))
    G = []
    for k in range(10):                                # the ten, in a row over the hair's back: 4 against 7
        x = (k - 4.5) * 0.4
        G.append((x, 0.0, math.sqrt(3.5 ** 2 - x * x) + 3.5 + 0.16, 0.95))
    while len(G) < 3400:
        x, y = rng.uniform(5.2, 26), rng.uniform(-14, 16)
        G.append((x, y, rng.choice((0.24, 0.24, 0.62, 1.0)) + rng.uniform(-.05, .05), rng.uniform(0.85, 1.35)))
    want = V((0.30, -1.0, 0.45)).to_track_quat("Z", "Y")
    obs = []
    for k, (x, y, z, s) in enumerate(G):
        o = add(bpy.data.objects.new("g", shapes[k % 6]))
        o.location, o.scale, o.rotation_mode = (x, y, z), (s, s, s), "QUATERNION"
        q0 = Quaternion(V((rng.gauss(0, 1), rng.gauss(0, 1), rng.gauss(0, 1))).normalized(), rng.uniform(0, math.tau))
        obs.append((o, q0, want @ Quaternion((0, 0, 1), rng.uniform(0, 6)), rng.uniform(0, 0.3)))
    lamp("AREA", "key", (16, -16, 20), (8, 0, 1), 9000, 9, (1.0, 0.86, 0.68))
    lamp("AREA", "rim", (-14, 18, 13), (6, 0, 2), 7000, 8, (0.55, 0.75, 1.0))

    def state(f):
        s = f / 60
        for k, (o, q0, q1, d) in enumerate(obs):
            e = seg(s, 10.4 + d, 11.1 + d)
            over = 0.10 * math.exp(-4 * max(0, s - 11.1 - d)) * math.sin(9 * max(0, s - 11.1 - d))
            q = q0.slerp(q1, e)
            o.rotation_quaternion = q @ Quaternion((1, 0, 0), over) if e >= 1 else q
        cam = keys(f, (0, V((2.2, -7.5, 11.5))), (390, V((1.4, -5.6, 10.6))), (590, V((9.0, -11.0, 6.4))), (920, V((10.5, -8.2, 4.6))))
        look = keys(f, (0, V((0.1, 0.6, 6.6))), (390, V((0.0, 0.1, 6.9))), (590, V((12.6, -1.0, 0.6))), (920, V((13.4, -0.4, 0.5))))
        camera(sc, cam, look, lens=36, fstop=0.18, focus=(look - cam).length)
        sc.camera.data.clip_end = 400
    frames(a, sc, state)


# ---------------------------------------------------------------- the vacuum furnace
def run_furnace(a, sc):
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value, bg.inputs[1].default_value = (0.5, 0.62, 0.8, 1), 0.22
    shield, tray = brushed("shield", (0.40, 0.38, 0.36), 0.36, (3, 60, 3), 0.05), brushed("tray", (0.20, 0.20, 0.21), 0.55, (4, 50, 4), 0.1)
    scribe = mat("scribe", (0.9, 0.9, 0.88), 0, 0.6, ((1, 0.95, 0.85), 0.35))
    rod = mat("rod", (0.1, 0.1, 0.1), 0.3, 0.6, ((1.0, 0.22, 0.03), 0.0))
    W, H, D = 1.3, 0.86, 1.7                            # the chamber, open towards the camera (-y)
    for nm, loc, sc3 in (("fl", (0, D / 2, -0.02), (W, D, 0.04)), ("cl", (0, D / 2, H), (W, D, 0.04)), ("l", (-W / 2, D / 2, H / 2), (0.04, D, H)), ("r", (W / 2, D / 2, H / 2), (0.04, D, H)), ("bk", (0, D, H / 2), (W, 0.04, H))):
        prim("cube", nm, shield, None, size=1, location=loc, scale=sc3)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for sg in (-1, 1):
        for k in range(6):
            prim("cylinder", "rod", rod, None, radius=0.013, depth=H - 0.16, vertices=24, location=(sg * (W / 2 - 0.07), 0.25 + k * 0.25, H / 2))
    prim("cube", "tray", tray, None, size=1, location=(0, 0.62, 0.16), scale=(0.98, 0.92, 0.024))
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for x in (-0.4, 0.4):
        prim("cube", "foot", tray, None, size=1, location=(x, 0.62, 0.075), scale=(0.05, 0.8, 0.15))
    rng, blocks = random.Random(3), []
    for j in range(3):
        for i in range(4):
            m = mat(f"green{i}{j}", (0.10, 0.095, 0.09), 0.5, 0.75, ((1.0, 0.17, 0.015), 0.0))
            nt = m.node_tree                            # pressed grain on the skin, and a glow that is hotter in the middle than at the edges
            bs, tc, nz, bp = nt.nodes["Principled BSDF"], nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeTexNoise"), nt.nodes.new("ShaderNodeBump")
            nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 60, 6
            bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.35, 0.002
            nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
            nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
            nt.links.new(bp.outputs[0], bs.inputs["Normal"])
            lw, ra = nt.nodes.new("ShaderNodeTexNoise"), nt.nodes.new("ShaderNodeValToRGB")
            lw.inputs["Scale"].default_value, lw.inputs["Detail"].default_value = 9, 3
            nt.links.new(tc.outputs["Object"], lw.inputs["Vector"])
            nt.links.new(lw.outputs["Fac"], ra.inputs[0])
            ra.color_ramp.elements[0].position, ra.color_ramp.elements[1].position = 0.32, 0.68
            ra.color_ramp.elements[0].color, ra.color_ramp.elements[1].color = (0.42, 0.045, 0.004, 1), (1.0, 0.20, 0.02, 1)
            nt.links.new(ra.outputs[0], bs.inputs["Emission Color"])
            o = prim("cube", "blk", m, None, size=1)
            o.scale = (0.105, 0.20, 0.075)
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            bv = o.modifiers.new("b", "BEVEL")
            bv.width, bv.segments = 0.004, 2
            x, y = (i - 1.5) * 0.225, 0.34 + j * 0.27
            sx, sy, sz = rng.uniform(.84, .90), (0.75 if (i, j) == (2, 0) else rng.uniform(.77, .86)), rng.uniform(.84, .90)
            blocks.append((o, m.node_tree.nodes["Principled BSDF"], x, y, (sx, sy, sz), rng.uniform(-1, 1)))
            for e in (-1, 1):                           # where it ended before
                prim("cube", "scr", scribe, None, size=1, location=(x, y + e * 0.1005, 0.1724), scale=(0.125, 0.0018, 0.0006))
    heat = lamp("AREA", "heat", (0, 0.7, H - 0.06), (0, 0.7, 0), 0, 0.9, (1.0, 0.24, 0.04))
    day = lamp("AREA", "day", (-0.7, -1.7, 1.7), (0, 0.4, 0.15), 130, 1.1, (1.0, 0.93, 0.84))
    rb, col = rod.node_tree.nodes["Principled BSDF"], (V((0.10, 0.095, 0.09)), V((0.74, 0.74, 0.75)))

    def state(f):
        s = f / 60
        hot = seg(s, 0.9, 3.4) * (1 - seg(s, 5.2, 7.6))
        gone = seg(s, 2.6, 5.4)                         # it shrinks while it is hot
        clean = seg(s, 5.4, 7.6)
        rb.inputs["Emission Strength"].default_value = 2.6 * hot
        heat.data.energy = 12 * hot
        day.data.energy = 130 * (1 - 0.85 * seg(s, 0.4, 1.4) * (1 - seg(s, 5.8, 7.4)))
        for o, b, x, y, (sx, sy, sz), tw in blocks:
            o.scale = (lerp(1, sx, gone), lerp(1, sy, gone), lerp(1, sz, gone))
            o.location = (x, y, 0.1722 + 0.0375 * o.scale.z)
            o.rotation_euler.z = 0.035 * tw * gone
            b.inputs["Emission Strength"].default_value = 0.42 * hot
            b.inputs["Base Color"].default_value = (*(col[0].lerp(col[1], clean)), 1)
            b.inputs["Metallic"].default_value, b.inputs["Roughness"].default_value = lerp(0.5, 1.0, clean), lerp(0.75, 0.33, clean)
        cam = keys(f, (0, V((-0.10, -0.92, 0.74))), (330, V((-0.02, -0.62, 0.66))), (600, V((0.02, -0.30, 0.56))), (990, V((0.05, -0.12, 0.50))))
        look = keys(f, (0, V((0.0, 0.60, 0.20))), (330, V((0.02, 0.50, 0.19))), (600, V((0.10, 0.36, 0.18))), (990, V((0.115, 0.345, 0.18))))
        camera(sc, cam, look, lens=32, fstop=5.6, focus=(look - cam).length)
    frames(a, sc, state)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--shot", required=True, choices=["line", "pour", "empty", "grain", "furnace"])
    p.add_argument("--out", required=True)
    p.add_argument("--frames", default="0-0")
    p.add_argument("--step", type=int, default=1)
    p.add_argument("--w", type=int, default=1920)
    p.add_argument("--h", type=int, default=1080)
    p.add_argument("--samples", type=int, default=64)
    p.add_argument("--noise", type=float, default=0.03)
    p.add_argument("--bounces", type=int, default=6)
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--threads", type=int, default=0)
    p.add_argument("--depth", default="16")
    a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    globals()["run_" + a.shot](a, base(a))


if __name__ == "__main__":
    main()
