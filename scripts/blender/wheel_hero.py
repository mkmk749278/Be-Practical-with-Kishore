"""Railway wheel hero shots (2 JAN 2027). All OUR ILLUSTRATION: general shapes, never a real plant's drawing.

  python -I scripts/blender/wheel_hero.py --shot coin --out out --frames 0-599 [--w 1920 --h 1080] [--gpu]

Shots (60 fps, every frame a pure function of its number):
  coin   10 s   down the face of a standing wheel to the rail; from 3.7 s the wheel lifts and the patch it stood on glows beside a coin; at 8.3 s it comes down again
  spin   13.3 s   the wheel turns at speed beside the camera (slowed on screen: the voice says the true rate); from 7.3 s a small crack near the rim glows once a turn
  crack  15 s   two steel plates with the same notch, pulled apart: the left one runs through at 3.0 s, the right one tears slowly from 4.7 s to 14 s
Sizes: wheel 952 mm across the tread, rail head 72 mm, coin 25 mm. Helpers from tejas_kaveri_hero.py and minesweeper_hero.py.
"""
import argparse
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ph_assets  # noqa: E402
from magnet_hero import brushed  # noqa: E402
from minesweeper_hero import base, keys, lamp, lerp, mesh, seg  # noqa: E402
from tejas_kaveri_hero import V, add, camera, frames, mat, prim  # noqa: E402
from tejas_kaveri_hero import lathe as _lathe  # noqa: E402

R = 0.476
# shipped with the scene: the Modal image has no system fonts (run 53232819852, 2 JAN). DejaVu Sans Bold, digits and the rupee sign only
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "dejavu-bold-rupee.ttf")


def lathe(*a):
    """the shared lathe thickens every skin by 8 mm, which buries a coin and a paint mark: exact sizes here"""
    o = _lathe(*a)
    o.modifiers.clear()
    return o


def extrude_x(name, prof, x0, x1, m):
    """a closed (y, z) profile pushed along x"""
    n = len(prof)
    vs = [(x0, y, z) for y, z in prof] + [(x1, y, z) for y, z in prof]
    fs = [(k, (k + 1) % n, n + (k + 1) % n, n + k) for k in range(n)]
    o = mesh(name, vs, fs, m, None, smooth=False)
    o.modifiers.new("b", "BEVEL").width = 0.002
    return o


def rail(M):
    """a flat-footed rail, its top at z = 0, with the bright band the wheels leave"""
    h = [(0.036, -0.014), (0.034, -0.006), (0.027, -0.0015), (0.014, 0.0), (-0.014, 0.0), (-0.027, -0.0015), (-0.034, -0.006), (-0.036, -0.014)]
    low = [(-0.035, -0.037), (-0.009, -0.050), (-0.009, -0.140), (-0.075, -0.160), (-0.075, -0.172), (0.075, -0.172), (0.075, -0.160), (0.009, -0.140), (0.009, -0.050), (0.035, -0.037)]
    extrude_x("rail", h + low, -6, 6, M["rust"])
    vs = [(x, y, z + 0.0004) for x in (-6, 6) for y, z in h[1:7]]
    mesh("band", vs, [(k, k + 1, k + 7, k + 6) for k in range(5)], M["shine"], None)


def track(M):
    rail(M)
    for k in range(-8, 9):
        o = prim("cube", "sleeper", M["concrete"], None, size=1, scale=(0.25, 2.4, 0.2), location=(k * 0.6 + 0.3, 0.75, -0.282))
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        o.modifiers.new("b", "BEVEL").width = 0.02
        for s in (-1, 1):
            c = prim("cube", "clip", M["clip"], None, size=1, scale=(0.09, 0.05, 0.022), location=(k * 0.6 + 0.3, s * 0.085, -0.158))
            c.modifiers.new("b", "BEVEL").width = 0.008
    rng = random.Random(5)
    stones = []
    for k in range(5):
        o = prim("ico_sphere", f"st{k}", M["stone"], None, subdivisions=2, radius=0.03, location=(0, 0, -50))
        for v in o.data.vertices:
            v.co *= rng.uniform(0.72, 1.18)
        stones.append(o.data)
    for k in range(5200):
        x, y = rng.uniform(-3.2, 3.2), rng.uniform(-1.5, 1.9)
        o = add(bpy.data.objects.new("s", stones[k % 5]))
        o.location = (x, y, -0.225 + rng.uniform(-0.02, 0.02) - 0.10 * max(0, abs(y) - 0.9))
        o.rotation_euler = [rng.uniform(0, 6.3) for _ in range(3)]
        o.scale = [rng.uniform(0.7, 1.25)] * 3
    prim("plane", "bed", M["stone"], None, size=14, location=(0, 0, -0.255))


def wheel(M):
    """tread over the rail (y = 0), flange on the far side (+y); spins about y"""
    root = add(bpy.data.objects.new("wheel", None))
    root.location = (0, 0, R)
    t = add(bpy.data.objects.new("tilt", None), root)
    t.rotation_euler = (-math.pi / 2, 0, 0)          # lathe z -> world +y
    rim = [(-0.066, R - 0.062), (-0.068, R - 0.006), (-0.062, R - 0.001), (-0.030, R), (0.020, R), (0.034, R + 0.004), (0.041, R + 0.014), (0.048, R + 0.025), (0.056, R + 0.028), (0.063, R + 0.022), (0.067, R + 0.004), (0.067, R - 0.062)]
    lathe("rim", rim[1:5], M["tread"], t, 256)
    lathe("rimside", [rim[0], rim[1]], M["face"], t, 256)
    lathe("flange", rim[4:], M["face"], t, 256)
    plate = [(0.067, R - 0.062), (0.040, R - 0.075), (0.012, R - 0.10), (0.018, 0.24), (0.046, 0.17), (0.085, 0.135), (0.085, 0.092)]
    front = [(-0.066, R - 0.062), (-0.040, R - 0.075), (-0.012, R - 0.10), (-0.006, 0.24), (-0.030, 0.17), (-0.085, 0.135), (-0.085, 0.092)]
    lathe("back", plate, M["face"], t, 256)
    lathe("front", front, M["face"], t, 256)
    lathe("axle", [(-0.092, 0.0), (-0.092, 0.080), (-0.086, 0.092), (1.6, 0.092)], M["axle"], t, 128)
    for q0, dq, m, r0, r1 in ((20, 9, "paint", R - 0.056, R - 0.012), (140, 3, "paint", R - 0.056, R - 0.012), (260, 3, "paint", R - 0.056, R - 0.012)):   # inspector's paint on the rim, so the eye follows the turning
        n = 12
        vs = []
        for k in range(n + 1):
            q = math.radians(q0 + dq * (k / n - 0.5))
            vs += [(math.cos(q) * r0, math.sin(q) * r0, -0.0692), (math.cos(q) * r1, math.sin(q) * r1, -0.0692)]
        mesh("mark", vs, [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(n)], M[m], t)
    return root, t


def coin(M, loc, rot):
    root = add(bpy.data.objects.new("coin", None))
    root.location, root.rotation_euler = loc, rot
    r = 0.0125
    lathe("edge", [(0.0, 0.0), (0.0, r), (0.0018, r), (0.0018, r * 0.90), (0.0015, r * 0.88), (0.0015, 0.0)], M["coin"], root, 96)
    c = bpy.data.curves.new("n", "FONT")
    c.font = bpy.data.fonts.load(FONT)
    c.body, c.align_x, c.align_y, c.size, c.extrude = "₹5", "CENTER", "CENTER", 0.0105, 0.0002
    t = add(bpy.data.objects.new("n", c), root)
    t.data.materials.append(M["coin"])
    t.location = (0, 0, 0.0016)
    return root


def world(strength=0.75, rot=0.0):
    w = bpy.context.scene.world or bpy.data.worlds.new("w")
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    nt.nodes.clear()
    out, bg = nt.nodes.new("ShaderNodeOutputWorld"), nt.nodes.new("ShaderNodeBackground")
    env, mp, tc = nt.nodes.new("ShaderNodeTexEnvironment"), nt.nodes.new("ShaderNodeMapping"), nt.nodes.new("ShaderNodeTexCoord")
    env.image = bpy.data.images.load(ph_assets.hdri("industrial_sunset_puresky", "2k"))
    mp.inputs["Rotation"].default_value = (0, 0, rot)
    nt.links.new(tc.outputs["Generated"], mp.inputs[0])
    nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs[0], bg.inputs[0])
    bg.inputs[1].default_value = strength
    nt.links.new(bg.outputs[0], out.inputs[0])


def line_scene():
    M = dict(
        tread=brushed("tread", (0.66, 0.66, 0.67), 0.24, (160, 160, 2), 0.03), face=brushed("face", (0.20, 0.195, 0.19), 0.50, (40, 40, 40), 0.06),
        axle=brushed("axle", (0.33, 0.33, 0.34), 0.42), shine=brushed("shine", (0.72, 0.72, 0.73), 0.2, (2, 260, 2), 0.02),
        rust=mat("rust", (0.15, 0.075, 0.042), 0.25, 0.78), concrete=mat("concrete", (0.40, 0.385, 0.36), 0.0, 0.9), clip=mat("clip", (0.07, 0.055, 0.045), 0.7, 0.55),
        stone=mat("stone", (0.20, 0.185, 0.17), 0.0, 0.95), coin=mat("coin", (0.80, 0.58, 0.26), 1.0, 0.22), paint=mat("paint", (0.85, 0.62, 0.06), 0.0, 0.55), dark=mat("dark", (0.02, 0.02, 0.02), 0.2, 0.7))
    world()
    lamp("SUN", "sun", (-3, -4, 4), (0, 0, 0.2), 3.2, 0.02, (1.0, 0.80, 0.58))
    track(M)
    return M


def run_coin(a, sc):
    M = line_scene()
    wh, _ = wheel(M)
    coin(M, (-0.044, -0.004, 0.0006), (0, 0, -1.05))
    hot = mat("hot", (1, 0.45, 0.1), 0.0, 0.5, ((1.0, 0.42, 0.10), 0.0))
    p = prim("uv_sphere", "patch", hot, None, radius=1, location=(0, 0, 0.0003), segments=48, ring_count=24)
    p.scale = (0.0085, 0.0070, 0.0006)
    gl = lamp("POINT", "glow", (0, 0, 0.010), (0, 0, 0), 0.0, 0.004, (1.0, 0.45, 0.12))
    lamp("AREA", "fill", (-0.9, -0.5, 0.45), (-0.1, 0, 0.03), 5, 0.4, (1.0, 0.86, 0.70))
    em = hot.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]

    def state(f):
        g = seg(f, 225, 265) * (1 - seg(f, 560, 580))
        wh.location.z = R + 0.30 * (seg(f, 215, 325) - seg(f, 500, 585))        # the wheel lifts: what it stood on, beside the coin
        em.default_value = 1.5 * g
        (gl.data if hasattr(gl, "data") else gl).energy = 0.0
        p.hide_render = g <= 0
        t = seg(f, 0, 320)
        cam = lerp(V((-1.05, -1.55, 0.62)), V((-0.330, -0.190, 0.150)), t) + V((0.045, 0.022, -0.020)) * seg(f, 260, 600)
        look = lerp(V((0.0, 0.0, 0.40)), V((-0.030, 0.0, 0.010)), seg(f, 0, 240))
        camera(sc, cam, look, lens=lerp(36, 78, t), fstop=lerp(5.6, 11.0, t), focus=(look - cam).length)
    frames(a, sc, state)


def run_spin(a, sc):
    M = line_scene()
    root, t = wheel(M)
    hot = mat("ck", (1, 0.3, 0.08), 0.0, 0.5, ((1.0, 0.28, 0.06), 0.0))
    rng, pts = random.Random(3), []
    for k in range(9):
        pts.append(((k - 4) * 0.011, rng.uniform(-0.004, 0.004)))
    vs, fs = [], []
    for k, (u, d) in enumerate(pts):
        w = 0.0022 * (1 - abs(k - 4) / 4.4)
        q, r = math.radians(-90) + u / 0.43, 0.437 + d
        vs += [(math.cos(q) * (r - w), math.sin(q) * (r - w), -0.0695), (math.cos(q) * (r + w), math.sin(q) * (r + w), -0.0695)]
    fs = [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(8)]
    ck = mesh("crack", vs, fs, hot, t)
    em = hot.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
    sc.render.use_motion_blur, sc.render.motion_blur_shutter = True, 0.5

    def spin(f):
        # one turn in 0.45 s until the crack is named, then slower so it can be seen coming round
        fast, slow = math.tau / 27, math.tau / 170
        d = max(0.0, min(1.0, (f - 430) / 70))
        return fast * f - (fast - slow) * (max(0, f - 500) + 70 * (d ** 3 - d ** 4 / 2))

    for f in range(-1, 902):
        root.rotation_euler = (0, spin(f), 0)
        root.keyframe_insert("rotation_euler", index=1, frame=f)
    act = root.animation_data.action
    for c in (act.layers[0].strips[0].channelbags[0].fcurves if hasattr(act, "layers") and act.layers else act.fcurves):
        for k in c.keyframe_points:
            k.interpolation = "LINEAR"

    def state(f):
        sc.frame_set(f)
        g = seg(f, 440, 480)
        em.default_value, ck.hide_render = 9 * g, g <= 0
        t2 = seg(f, 0, 800)
        cam = lerp(V((-0.92, -1.02, 0.17)), V((-0.42, -1.00, 0.24)), t2)
        look = lerp(V((0.05, 0, 0.36)), V((0.0, 0, 0.27)), t2)
        camera(sc, cam, look, lens=33, fstop=8, focus=(look - cam).length)
    frames(a, sc, state)


class Plate:
    """a thick steel plate with a notch, in two halves that part along a fixed jagged line"""
    N = 150
    L, W, H = 0.30, 0.14, 0.028

    def __init__(self, x, m, inner, seed, rough, jag):
        rng = random.Random(seed)
        self.x, self.jag = x, jag
        self.ys = [(-0.5 + k / self.N) * self.L for k in range(self.N + 1)]
        p, self.path = 0.0, []
        for k in range(self.N + 1):
            p = p * 0.90 + rng.uniform(-rough, rough)
            self.path.append(p if k > 22 else p * 0.15)
        self.tear = [rng.uniform(0.35, 1.0) for _ in self.ys]
        self.halves = []
        for s in (-1, 1):
            vs = []
            for y in self.ys:
                for z in (0.0, self.H):
                    vs += [(x + s * self.W, y, z), (x, y, z)]
            fs = []
            for k in range(self.N):
                b, c = 4 * k, 4 * (k + 1)
                fs += [(b + 2, b + 3, c + 3, c + 2), (b, b + 1, c + 1, c), (b, b + 2, c + 2, c), (b + 1, b + 3, c + 3, c + 1)]
            e = 4 * self.N
            fs += [(0, 1, 3, 2), (e, e + 1, e + 3, e + 2)]
            o = mesh("half", vs, fs, m, None, smooth=False)
            o.data.materials.append(inner)
            for j, q in enumerate(o.data.polygons):
                if j % 4 == 3 and j < 4 * self.N:
                    q.material_index = 1
            self.halves.append((s, o))

    def set(self, front, wide, apart=0.0, skew=0.0):
        """front: how far the crack has come (0-1); wide: opening at the mouth; apart: whole halves moved; skew: turned"""
        for s, o in self.halves:
            for k, y in enumerate(self.ys):
                u = k / self.N
                notch = 0.006 * max(0.0, 1 - u / 0.15)
                g = wide * max(0.0, front - u) * (1 + self.jag * (self.tear[k] - 0.5)) + notch
                for j in (1, 3):
                    lip = 0.35 if j == 1 else 0.0
                    o.data.vertices[4 * k + j].co.x = self.x + self.path[k] + s * (g + lip * self.jag * 0.004 * (1 if g > 0.0008 else 0) * self.tear[k])
            o.data.update()
            o.location = (s * apart, 0, 0)
            o.rotation_euler = (0, 0, -s * skew)


def bench_mat():
    """a worn dark workbench: oil-stained wood boards' tone, no mirror"""
    m = mat("bench", (0.10, 0.075, 0.055), 0.0, 0.8)
    nt = m.node_tree
    b, tc, mp = nt.nodes["Principled BSDF"], nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeMapping")
    b.inputs["Specular IOR Level"].default_value = 0.25
    mp.inputs["Scale"].default_value = (2, 30, 2)
    n, r = nt.nodes.new("ShaderNodeTexNoise"), nt.nodes.new("ShaderNodeValToRGB")
    n.inputs["Scale"].default_value, n.inputs["Detail"].default_value = 4, 9
    r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (0.030, 0.021, 0.015, 1), (0.165, 0.115, 0.075, 1)
    r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = 0.3, 0.75
    nt.links.new(tc.outputs["Object"], mp.inputs[0])
    nt.links.new(mp.outputs[0], n.inputs["Vector"])
    nt.links.new(n.outputs["Fac"], r.inputs[0])
    nt.links.new(r.outputs[0], b.inputs["Base Color"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.35, 0.002
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def run_crack(a, sc):
    st = brushed("plate", (0.46, 0.46, 0.47), 0.36, (4, 120, 4), 0.05)
    grain = brushed("grain", (0.58, 0.575, 0.57), 0.55, (300, 300, 300), 0.5)
    stretch = brushed("stretch", (0.40, 0.385, 0.37), 0.68, (500, 60, 60), 0.7)
    jaw = mat("jaw", (0.055, 0.075, 0.10), 0.5, 0.45)
    world(0.35, 1.2)
    bench = prim("plane", "bench", bench_mat(), None, size=6, location=(0, 0, -0.012))
    bench.name = "bench"
    lamp("AREA", "key", (-0.7, -0.5, 1.1), (0, 0, 0), 26, 0.5, (1.0, 0.84, 0.66))
    lamp("AREA", "rim", (0.9, 0.9, 0.7), (0, 0, 0), 16, 0.5, (0.72, 0.84, 1.0))
    P = [Plate(-0.24, st, grain, 11, 0.0016, 0.0), Plate(0.24, st, stretch, 4, 0.0042, 1.0)]
    jaws = []
    for p in P:
        for s in (-1, 1):
            o = prim("cube", "jaw", jaw, None, size=1, scale=(0.045, 0.24, 0.060), location=(p.x + s * 0.145, 0, 0.014))
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            o.modifiers.new("b", "BEVEL").width = 0.006
            jaws.append((o, p, s))

    def state(f):
        sh = 0.0006 * math.sin(f * 2.4) * seg(f, 100, 178) if f < 180 else 0.0      # the pull builds
        r = seg(f, 180, 189)                                                        # 0.15 s: it runs
        ap = 0.016 * seg(f, 184, 210)
        P[0].set(0.02 + 1.0 * r, 0.004, ap, 0.03 * seg(f, 184, 220))
        q = 0.02 + 0.62 * max(0.0, min(1.0, (f - 282) / 560)) ** 0.9
        P[1].set(q, 0.034, 0.0, 0.0)
        for o, p, s in jaws:
            o.location.x = p.x + s * 0.145 + s * (ap if p is P[0] else 0.0) + (sh if p is P[0] else 0.0)
            o.rotation_euler = (0, 0, -s * (0.03 * seg(f, 184, 220) if p is P[0] else 0.0))
        cam = keys(f, (0, V((0.0, -0.80, 0.74))), (50, V((0.0, -0.80, 0.74))), (172, V((-0.17, -0.44, 0.40))), (222, V((-0.17, -0.43, 0.39))), (300, V((0.16, -0.43, 0.39))), (860, V((0.21, -0.34, 0.31))))
        look = keys(f, (0, V((0.0, -0.01, 0.0))), (50, V((0.0, -0.01, 0.0))), (172, V((-0.21, -0.02, 0.0))), (222, V((-0.21, -0.02, 0.0))), (300, V((0.21, -0.03, 0.0))), (860, V((0.24, -0.03, 0.0))))
        camera(sc, cam, look, lens=32, fstop=9, focus=(look - cam).length)
    frames(a, sc, state)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--shot", required=True, choices=["coin", "spin", "crack"])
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
