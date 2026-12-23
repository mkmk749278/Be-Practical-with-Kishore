"""Minesweeper hero shots (23 DEC 2026): under the sea, in the hall, on the kitchen table. All OUR ILLUSTRATION.

  python -I scripts/blender/minesweeper_hero.py --shot mine --out out --frames 0-851 [--step 2] [--w 1920 --h 1080] [--gpu]

Shots (60 fps, every frame a pure function of its number):
  mine     14.2 s  a horned mine under a hull (frame 0 = the thumbnail), down the chain to a mine with no horns, a ship passes over
  hall     12 s    a big shipbuilding hall wakes up lamp by lamp round an empty cradle
  kadhai   11.4 s  a compass on a table; an iron kadhai comes near and the needle turns
  layers   8.6 s   sheets of glass cloth settle one by one into a hull mould
  outline  9 s     the 60 m outline sits in the cradle, then an 87 m one that does not fit
General shapes only: no real mine, no real ship, never Goa's own hall (we have no picture from inside it).
Textures: Poly Haven (CC0). Helpers from tejas_kaveri_hero.py.
"""
import argparse
import math
import os
import random
import sys

import bpy
import bmesh  # noqa: E402

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ph_assets  # noqa: E402
from tejas_kaveri_hero import V, add, camera, ease, frames, lathe, mat, prim, tex_mat, use_gpu  # noqa: E402

DEEP, SURF = (0.002, 0.035, 0.055), (0.02, 0.36, 0.46)


def lerp(a, b, t):
    return a + (b - a) * t


def seg(t, a, b):
    return ease(max(0.0, min(1.0, (t - a) / (b - a))))


def keys(f, *ks):
    """a smooth path through (frame, value) keys, eased between each pair"""
    if f <= ks[0][0]:
        return ks[0][1]
    for (a, va), (b, vb) in zip(ks, ks[1:]):
        if f <= b:
            return lerp(va, vb, ease((f - a) / (b - a)))
    return ks[-1][1]


def base(a, exposure=0.2):
    import warnings
    warnings.filterwarnings("ignore", category=DeprecationWarning)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples, sc.cycles.adaptive_threshold = a.samples, a.noise
    sc.cycles.use_denoising, sc.cycles.max_bounces = True, a.bounces
    if a.gpu:
        use_gpu(sc)
    sc.render.resolution_x, sc.render.resolution_y = a.w, a.h
    sc.render.image_settings.file_format, sc.render.image_settings.color_depth = "PNG", a.depth
    if a.threads:
        sc.render.threads_mode, sc.render.threads = "FIXED", a.threads
    sc.view_settings.view_transform, sc.view_settings.look = "AgX", "AgX - Medium High Contrast"
    sc.view_settings.exposure = exposure
    sc.world = bpy.data.worlds.new("w")
    sc.world.use_nodes = True
    return sc


def lamp(kind, name, loc, look, watts, size, col, spread=None):
    ld = bpy.data.lights.new(name, kind)
    ld.energy, ld.color = watts, col
    if kind == "AREA":
        ld.size = size
        if spread:
            ld.spread = spread
    elif kind == "SUN":
        ld.angle = size
    o = add(bpy.data.objects.new(name, ld))
    o.location = loc
    o.rotation_euler = (V(look) - V(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def mesh(name, verts, faces, m, parent=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.materials.append(m)
    for p in me.polygons:
        p.use_smooth = smooth
    return add(bpy.data.objects.new(name, me), parent)


def grid(name, nu, nv, fn, m, parent=None, smooth=True):
    vs = [fn(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    fs = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    return mesh(name, vs, fs, m, parent, smooth)


def hull(u, v, L=60.0, B=10.0, D=6.5):
    """a point on a displacement hull: u along the ship (0 stern, 1 bow), v round the section (-1..1), keel at z=0"""
    full = min(1.0, (1 - u) / 0.42) ** 0.62 * (0.86 + 0.14 * min(1.0, u / 0.25))
    a = abs(v)
    y = math.sin(min(1.0, a * 1.25) * math.pi / 2) ** 0.9 * (1 if a < 0.8 else 1 + (a - 0.8) * 0.35)
    z = D * (max(0.0, (a - 0.12) / 0.88)) ** (1.5 + 0.0 * u)
    fine = 1 - (1 - min(1.0, (1 - u) / 0.3)) * 0.35 * (1 - a)
    rake = (u - 0.8) / 0.2 * 5.0 * (z / D) if u > 0.8 else 0.0
    return ((u - 0.5) * L + rake, math.copysign(B / 2 * full * y * fine, v), z + max(0.0, u - 0.9) * 10 * a + (0.12 - min(u, 0.12)) * 18 * (1 - a))


# ---------------------------------------------------------------- under the sea
def water_dir(nt):
    """colour of the water in the looking direction: bright towards the surface, dark along the bottom"""
    g = nt.nodes.new("ShaderNodeNewGeometry")
    s = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(g.outputs["Incoming"], s.inputs[0])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 0.35, -0.75   # incoming points at the camera
    nt.links.new(s.outputs["Z"], mr.inputs["Value"])
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    mx.inputs["A"].default_value, mx.inputs["B"].default_value = (*DEEP, 1), (*SURF, 1)
    nt.links.new(mr.outputs[0], mx.inputs["Factor"])
    return mx.outputs["Result"]


def fog(m, density=0.085):
    """the sea between the camera and the thing: noise-free, on camera rays only"""
    nt = m.node_tree
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    src = out.inputs["Surface"].links[0].from_socket
    cd, lp = nt.nodes.new("ShaderNodeCameraData"), nt.nodes.new("ShaderNodeLightPath")

    def mth(op, x, y):
        n = nt.nodes.new("ShaderNodeMath")
        n.operation = op
        for i, q in enumerate((x, y)):
            if isinstance(q, (int, float)):
                n.inputs[i].default_value = q
            else:
                nt.links.new(q, n.inputs[i])
        return n.outputs[0]
    k = mth("SUBTRACT", 1.0, mth("POWER", math.e, mth("MULTIPLY", cd.outputs["View Distance"], -density)))
    k = mth("MULTIPLY", k, lp.outputs["Is Camera Ray"])
    em = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(water_dir(nt), em.inputs[0])
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(k, mix.inputs[0])
    nt.links.new(src, mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    m.cycles.emission_sampling = "NONE"
    return m


def rusty(name, base_col, rust=(0.16, 0.06, 0.025), scale=3.0, amount=0.5, metal=0.35):
    m = mat(name, base_col, metal, 0.6)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value, n.inputs["Detail"].default_value, n.inputs["Roughness"].default_value = scale, 9, 0.68
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = 0.62 - amount * 0.2, 0.76 - amount * 0.1
    r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (*base_col, 1), (*rust, 1)
    nt.links.new(n.outputs["Fac"], r.inputs[0])
    nt.links.new(r.outputs[0], b.inputs["Base Color"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value, bp.inputs["Distance"].default_value = 0.35, 0.02
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs[0], b.inputs["Normal"])
    return m


def caustics(m, scale, strength):
    """dancing light on whatever faces up; returns the time socket"""
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    g = nt.nodes.new("ShaderNodeNewGeometry")
    sp = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(g.outputs["Normal"], sp.inputs[0])
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.noise_dimensions = "4D"
    n.inputs["Scale"].default_value, n.inputs["Detail"].default_value, n.inputs["Distortion"].default_value = scale, 1.0, 0.7
    nt.links.new(g.outputs["Position"], n.inputs["Vector"])

    def mth(op, x, y):
        q = nt.nodes.new("ShaderNodeMath")
        q.operation = op
        for i, k in enumerate((x, y)):
            if isinstance(k, (int, float)):
                q.inputs[i].default_value = k
            else:
                nt.links.new(k, q.inputs[i])
        return q.outputs[0]
    ridge = mth("POWER", mth("SUBTRACT", 1.0, mth("MULTIPLY", mth("ABSOLUTE", mth("SUBTRACT", n.outputs["Fac"], 0.5), 0), 5.5)), 9.0)
    ridge = mth("MULTIPLY", mth("MAXIMUM", ridge, 0.0), mth("MAXIMUM", sp.outputs["Z"], 0.0))
    amt = nt.nodes.new("ShaderNodeValue")
    amt.outputs[0].default_value = strength
    b.inputs["Emission Color"].default_value = (0.35, 0.85, 0.9, 1)
    nt.links.new(mth("MULTIPLY", ridge, amt.outputs[0]), b.inputs["Emission Strength"])
    m.cycles.emission_sampling = "NONE"
    return n.inputs["W"], amt.outputs[0]


def sea(sc):
    nt = sc.world.node_tree
    bg = nt.nodes["Background"]
    nt.links.new(water_dir(nt), bg.inputs[0])
    bg.inputs[1].default_value = 1.0
    sun = lamp("SUN", "sun", (0, 0, 30), (3.0, 2.0, 0), 3.4, math.radians(3), (0.55, 0.95, 1.0))
    sun.data.use_shadow = True


def run_mine(a, sc):
    sea(sc)
    rng = random.Random(7)
    # the bottom: sand with dunes and ripples
    sand = tex_mat("sand", "aerial_beach_01", 1.0, 0.95, (0.75, 0.72, 0.6))
    nt = sand.node_tree
    tw, ts = caustics(sand, 2.6, 0.34)

    def bed(u, v):
        x, y = (u - 0.5) * 70, (v - 0.5) * 70
        z = 0.10 * math.sin(x * 0.55 + math.sin(y * 0.3) * 1.4) + 0.12 * math.sin(y * 0.4 + 1) + 0.022 * math.sin(x * 5.2 + 1.3 * math.sin(y * 0.9))
        return x, y, z - 0.12 * math.exp(-((x - 1.0) ** 2 + (y - 2.4) ** 2) / 3)
    fl = grid("bed", 420, 420, bed, sand)
    uv = fl.data.uv_layers.new(name="UVMap")
    for lp in fl.data.loops:
        c = fl.data.vertices[lp.vertex_index].co
        uv.data[lp.index].uv = (c.x / 9, c.y / 9)
    fog(sand)
    rock = fog(rusty("rock", (0.10, 0.10, 0.08), (0.05, 0.09, 0.06), 2.0, 0.8, 0.0))
    for k in range(46):
        ang, d = rng.uniform(0, math.tau), rng.uniform(2.4, 22)
        s = rng.uniform(0.05, 0.34)
        o = prim("ico_sphere", "rock", rock, None, radius=s, subdivisions=3, location=(1 + math.cos(ang) * d, 2.4 + math.sin(ang) * d, 0.0))
        o.scale, o.rotation_euler = (rng.uniform(.8, 1.6), rng.uniform(.8, 1.4), rng.uniform(.4, .8)), (rng.random(), rng.random(), rng.uniform(0, 6))
        dm = o.modifiers.new("d", "DISPLACE")
        tx = bpy.data.textures.new("c", "CLOUDS")
        tx.noise_scale, dm.strength = s * 1.1, s * 0.8
        dm.texture = tx
    # the surface seen from below: a sheet of broken light
    sm = bpy.data.materials.new("surface")
    sm.use_nodes = True
    n2 = sm.node_tree
    em = n2.nodes.new("ShaderNodeEmission")
    ns = n2.nodes.new("ShaderNodeTexNoise")
    ns.noise_dimensions = "4D"
    ns.inputs["Scale"].default_value, ns.inputs["Detail"].default_value, ns.inputs["Distortion"].default_value = 0.42, 5, 1.2
    ge = n2.nodes.new("ShaderNodeNewGeometry")
    n2.links.new(ge.outputs["Position"], ns.inputs["Vector"])
    cr = n2.nodes.new("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].position, cr.color_ramp.elements[1].position = 0.42, 0.68
    cr.color_ramp.elements[0].color, cr.color_ramp.elements[1].color = (0.02, 0.34, 0.46, 1), (0.75, 1.0, 1.0, 1)
    n2.links.new(ns.outputs["Fac"], cr.inputs[0])
    n2.links.new(cr.outputs[0], em.inputs[0])
    em.inputs[1].default_value = 1.5
    n2.links.new(em.outputs[0], next(n for n in n2.nodes if n.type == "OUTPUT_MATERIAL").inputs[0])
    fog(sm, 0.05)
    prim("plane", "surf", sm, None, size=260, location=(0, 0, 13.2))
    s_obj = bpy.context.object
    s_obj.visible_shadow = False
    # the hull above
    hm = fog(rusty("hullpaint", (0.022, 0.012, 0.012), (0.10, 0.03, 0.02), 0.35, 0.5, 0.0), 0.03)
    ship = add(bpy.data.objects.new("ship", None))
    grid("hull", 160, 44, lambda u, v: hull(u, v * 2 - 1, 62, 11, 6.0), hm, ship)
    for x in (-8, 8):                                   # bilge keels, so the size reads
        for sg in (-1, 1):
            prim("cube", "bk", hm, ship, size=1, location=(x, sg * 4.1, 2.3), scale=(14, 0.08, 0.45), rotation=(sg * 0.8, 0, 0))
    # the horned mine: sphere, seam, bolts, horns, chain
    iron = fog(rusty("iron", (0.028, 0.034, 0.036), (0.19, 0.07, 0.03), 2.6, 0.6, 0.5), 0.045)
    horned = add(bpy.data.objects.new("horned", None))
    prim("uv_sphere", "ball", iron, horned, radius=0.6, segments=128, ring_count=64)
    prim("torus", "seam", iron, horned, major_radius=0.605, minor_radius=0.026, major_segments=128)
    for k in range(48):
        q = k / 48 * math.tau
        prim("uv_sphere", "rivet", iron, horned, radius=0.013, segments=10, ring_count=8, location=(math.cos(q) * .598, math.sin(q) * .598, 0.052))
    horns = [(90, 0)] + [(42, k * 60) for k in range(6)] + [(4, k * 60 + 30) for k in range(6)] + [(-38, k * 60) for k in range(6)]
    for el, az in horns:
        d = V((math.cos(math.radians(el)) * math.cos(math.radians(az)), math.cos(math.radians(el)) * math.sin(math.radians(az)), math.sin(math.radians(el))))
        rot = d.to_track_quat("Z", "Y").to_euler()
        prim("cylinder", "collar", iron, horned, radius=0.085, depth=0.06, vertices=32, location=d * 0.605, rotation=rot)
        o = prim("cylinder", "horn", iron, horned, radius=0.042, depth=0.24, vertices=32, location=d * 0.73, rotation=rot)
        o.modifiers.new("b", "BEVEL").width = 0.012
    ch = fog(rusty("chain", (0.03, 0.03, 0.03), (0.14, 0.05, 0.02), 8, 0.6, 0.5))
    links = []
    for k in range(46):
        o = prim("torus", "link", ch, None, major_radius=0.062, minor_radius=0.017, major_segments=28, minor_segments=10)
        o.scale = (0.72, 1.35, 1)
        links.append(o)
    prim("cube", "anchor", iron, None, size=1, location=(-2.2, 1.2, 0.18), scale=(0.9, 0.9, 0.5))
    # the mine with no horns: a plain half-buried drum
    drab = fog(rusty("drab", (0.10, 0.12, 0.085), (0.16, 0.13, 0.08), 3.4, 0.35, 0.15))
    prof = [(-1.05, 0.0), (-1.05, 0.2), (-1.0, 0.27), (-0.9, 0.3), (0.72, 0.3), (0.95, 0.25), (1.08, 0.13), (1.1, 0.0)]
    drum = lathe("drum", prof, drab, None)
    drum.rotation_euler, drum.location = (math.radians(86), 0, math.radians(62)), (1.0, 2.4, 0.13)
    for z in (-0.72, -0.1, 0.55):
        prim("torus", "band", drab, drum, major_radius=0.302, minor_radius=0.014, major_segments=96, location=(0, 0, z))
    for z in (-0.41, 0.24):
        prim("cube", "lug", drab, drum, size=1, location=(0, 0.31, z), scale=(0.09, 0.05, 0.13))
    # specks in the water
    sp = fog(mat("speck", (0.6, 0.8, 0.8), 0, 1, ((0.3, 0.7, 0.75), 0.5)), 0.12)
    specks = [(prim("ico_sphere", "s", sp, None, radius=rng.uniform(.0015, .005), subdivisions=1), V((rng.uniform(-5, 4), rng.uniform(-5, 6), rng.uniform(0.2, 7.5))), rng.uniform(0, 6)) for _ in range(260)]
    lamp("AREA", "kick", (-4.2, -1.2, 6.2), (-2.2, 1.2, 4.7), 330, 1.2, (0.75, 0.97, 1.0))
    lamp("AREA", "kick2", (-0.4, -0.8, 4.0), (-2.2, 1.2, 4.7), 60, 0.8, (1.0, 0.86, 0.66))
    lamp("AREA", "drumkick", (-0.4, 0.2, 1.8), (1.0, 2.4, 0.2), 22, 1.0, (0.7, 0.95, 1.0))

    def state(f):
        s = f / 60
        tw.default_value, ns.inputs["W"].default_value = s * 0.22, s * 0.12
        # pass 1: the bow is over the mine at frame 0 and slides on; pass 2: over the drum at 10.6-12.9 s
        if f < 400:
            ship.location, ship.rotation_euler.z = (-2.0, 14.5 + s * 1.0, 7.4), math.radians(-90)
        else:
            ship.location, ship.rotation_euler.z = (1.6, 33.4 - (s - 10.0) * 7.6, 4.6), math.radians(-90)
        sway = 0.03 * math.sin(s * 1.1)
        horned.location = (-2.2 + sway, 1.2, 4.7 + 0.02 * math.sin(s * 0.8))
        horned.rotation_euler = (sway * 0.7, sway, 0.25 + s * 0.02)
        for k, o in enumerate(links):
            z = 4.02 - k * 0.083
            o.location = (-2.2 + sway * max(0, z / 4.7) ** 1.4, 1.2, z)
            o.rotation_euler = (math.pi / 2, 0, (k % 2) * math.pi / 2 + 0.3)
        for o, p, ph in specks:
            o.location = p + V((0.05 * math.sin(s * 0.5 + ph), 0.05 * math.cos(s * 0.4 + ph), -s * 0.015))
        cam = keys(f, (0, V((-1.62, -1.72, 4.12))), (255, V((-1.72, -1.42, 4.2))), (400, V((-0.75, -0.95, 1.0))), (610, V((-0.35, -0.2, 0.72))), (852, V((-0.15, -0.35, 0.55))))
        look = keys(f, (0, V((-1.42, 1.6, 4.98))), (255, V((-1.5, 1.5, 4.95))), (400, V((0.95, 2.4, 0.25))), (610, V((1.0, 2.5, 0.35))), (740, V((1.02, 3.2, 1.05))), (852, V((1.02, 3.2, 1.12))))
        d = (V((-2.2, 1.2, 4.7)) - cam).length if f < 320 else (V((1.0, 2.4, 0.2)) - cam).length
        camera(sc, cam, look, lens=keys(f, (0, 25.0), (255, 26.0), (400, 30.0), (610, 32.0), (740, 21.0)), fstop=11, focus=d)
    frames(a, sc, state)


# ---------------------------------------------------------------- the hall
HL, HW, HH = 96.0, 34.0, 21.0


def person(M, loc, yaw):
    """a worker far away: helmet, vest, standing with hands at the sides"""
    r = add(bpy.data.objects.new("person", None))
    r.location, r.rotation_euler.z = loc, yaw
    for sg in (-1, 1):
        prim("cylinder", "leg", M["navy"], r, radius=0.085, depth=0.84, vertices=16, location=(sg * 0.1, 0, 0.44))
        prim("cube", "shoe", M["dark"], r, size=1, location=(sg * 0.1, 0.05, 0.04), scale=(0.11, 0.28, 0.09))
        prim("cylinder", "arm", M["navy"], r, radius=0.055, depth=0.62, vertices=14, location=(sg * 0.28, 0.01, 1.14), rotation=(0, sg * -0.12, 0))
        prim("uv_sphere", "hand", M["skin"], r, radius=0.055, segments=14, ring_count=8, location=(sg * 0.32, 0.02, 0.81))
    t = prim("cylinder", "torso", M["vest"], r, radius=0.2, depth=0.6, vertices=24, location=(0, 0, 1.16))
    t.scale = (1.05, 0.68, 1)
    t.modifiers.new("b", "BEVEL").width = 0.06
    prim("cylinder", "stripe", M["white"], r, radius=0.203, depth=0.05, vertices=24, location=(0, 0, 1.08)).scale = (1.05, 0.68, 1)
    prim("cylinder", "neck", M["skin"], r, radius=0.055, depth=0.12, vertices=14, location=(0, 0, 1.5))
    prim("uv_sphere", "head", M["skin"], r, radius=0.105, segments=20, ring_count=12, location=(0, 0, 1.63))
    prim("uv_sphere", "helmet", M["helmet"], r, radius=0.135, segments=24, ring_count=12, location=(0, 0, 1.68)).scale = (1, 1.12, 0.82)
    return r


def cradle_hall(sc):
    M = dict(steel=mat("steel", (0.16, 0.18, 0.2), 0.4, 0.5), wall=mat("wall", (0.36, 0.38, 0.39), 0.1, 0.7), dark=mat("dark", (0.03, 0.03, 0.03), 0, 0.6),
             crane=mat("crane", (0.75, 0.36, 0.02), 0.1, 0.45), rust=rusty("crad", (0.17, 0.13, 0.10), (0.22, 0.09, 0.035), 1.2, 0.45, 0.3), pad=mat("pad", (0.24, 0.13, 0.06), 0, 0.8),
             navy=mat("navy", (0.02, 0.03, 0.07), 0, 0.8), vest=mat("vest", (0.55, 0.75, 0.03), 0, 0.6), white=mat("white", (0.8, 0.8, 0.8), 0, 0.5), skin=mat("skin", (0.24, 0.12, 0.07), 0, 0.6),
             helmet=mat("helmet", (0.85, 0.55, 0.02), 0, 0.35), yellow=mat("yellow", (0.75, 0.5, 0.02), 0, 0.6), sky=mat("sky", (0.1, 0.1, 0.1), 0, 1, ((0.62, 0.8, 1.0), 1.05)))
    M["sky"].cycles.emission_sampling = "NONE"
    nt = sc.world.node_tree
    nt.nodes["Background"].inputs[0].default_value, nt.nodes["Background"].inputs[1].default_value = (0.35, 0.5, 0.75, 1), 0.10
    floor = tex_mat("hfloor", "concrete_floor_02", 1, 0.32, (0.8, 0.8, 0.8))
    fl = prim("plane", "floor", floor, None, size=1)
    fl.scale = (HL + 60, HW, 1)
    for lp in fl.data.loops:
        c = fl.data.vertices[lp.vertex_index].co
        fl.data.uv_layers[0].data[lp.index].uv = (c.x * (HL + 60) / 6, c.y * HW / 6)
    for sg in (-1, 1):
        prim("cube", "wall", M["wall"], None, size=1, location=(0, sg * HW / 2, 4.2), scale=(HL, 0.2, 8.4))
        prim("cube", "wall2", M["wall"], None, size=1, location=(0, sg * HW / 2, 18.4), scale=(HL, 0.2, 5.2))
        prim("cube", "band", M["sky"], None, size=1, location=(0, sg * (HW / 2 + 0.3), 12.1), scale=(HL, 0.1, 7.4))
        prim("cube", "rail", M["crane"], None, size=1, location=(0, sg * (HW / 2 - 1.1), 14.2), scale=(HL, 0.5, 0.7))
        for k in range(17):
            x = -HL / 2 + k * HL / 16
            prim("cube", "col", M["steel"], None, size=1, location=(x, sg * (HW / 2 - 0.5), HH / 2), scale=(0.42, 0.75, HH))
            for z in (9.6, 11.4, 13.2, 15.0):
                if k < 16:
                    prim("cube", "mull", M["steel"], None, size=1, location=(x + HL / 32, sg * (HW / 2 + 0.05), z), scale=(HL / 16, 0.1, 0.1))
        prim("cube", "line", M["yellow"], None, size=1, location=(0, sg * 9.4, 0.005), scale=(HL, 0.16, 0.01))
    prim("cube", "roof", M["wall"], None, size=1, location=(0, 0, HH + 1.8), scale=(HL, HW, 0.2))
    for k in range(17):                                              # roof trusses
        x = -HL / 2 + k * HL / 16
        prim("cube", "ch1", M["steel"], None, size=1, location=(x, 0, HH), scale=(0.22, HW, 0.28))
        prim("cube", "ch2", M["steel"], None, size=1, location=(x, 0, HH + 1.5), scale=(0.22, HW, 0.22))
        for j in range(12):
            y = -HW / 2 + (j + 0.5) * HW / 12
            prim("cube", "web", M["steel"], None, size=1, location=(x, y, HH + 0.75), scale=(0.1, 0.12, 2.0), rotation=(0.98 * (1 if j % 2 else -1), 0, 0))
    prim("cube", "end", M["wall"], None, size=1, location=(HL / 2, 0, HH / 2 + 8), scale=(0.3, HW, HH - 10))
    prim("cube", "door", M["sky"], None, size=1, location=(HL / 2 + 14, 0, 7), scale=(0.2, HW, 14))
    for x in (-12.0, 22.0):                                          # bridge cranes
        for d in (-0.9, 0.9):
            prim("cube", "bridge", M["crane"], None, size=1, location=(x + d, 0, 15.3), scale=(0.6, HW - 2.2, 1.3))
        prim("cube", "trolley", M["steel"], None, size=1, location=(x, 3, 16.2), scale=(2.6, 2.2, 0.8))
        prim("cylinder", "rope", M["dark"], None, radius=0.05, depth=3.0, location=(x, 3, 13.6))
        prim("cube", "hook", M["crane"], None, size=1, location=(x, 3, 12.0), scale=(0.5, 0.4, 0.7))
    # the cradle: ribs cut to the shape of a 60 m hull that never came
    for k in range(25):
        u = 0.03 + k / 24 * 0.92
        pts = [hull(u, (j / 24) * 2 - 1, 60, 10.5, 6.5) for j in range(25)]
        x = pts[12][0]
        prof = [(p[1], p[2] + 1.5) for p in pts if p[2] < 3.0]
        t = 0.17
        vs, n = [], len(prof)
        for sx in (-t, t):
            vs += [(x + sx, y, z) for y, z in prof] + [(x + sx, y * 1.09, z - 0.62) for y, z in prof]
        fs = []
        for j in range(n - 1):
            fs += [(j, j + 1, n + j + 1, n + j), (2 * n + j + 1, 2 * n + j, 3 * n + j, 3 * n + j + 1), (j + 1, j, 2 * n + j, 2 * n + j + 1)]
        fs += [(0, n, 3 * n, 2 * n), (n - 1, 2 * n - 1 + 0, 4 * n - 1, 3 * n - 1)]
        mesh("rib", vs, fs, M["rust"], None, False)
        for yy in (-4.3, -2.2, 2.2, 4.3):                              # posts down to the floor, braces between
            zz = min((abs(p[0] - yy), p[1]) for p in prof)[1] - 0.45
            if max(q[0] for q in prof) + 0.3 > abs(yy):
                prim("cube", "post", M["rust"], None, size=1, location=(x, yy, zz / 2), scale=(0.26, 0.26, zz))
        prim("cube", "sill", M["rust"], None, size=1, location=(x, 0, 0.12), scale=(0.3, 9.4, 0.22))
        for j in (0, n - 1):
            prim("cube", "pad", M["pad"], None, size=1, location=(x, prof[j][0], prof[j][1] + 0.05), scale=(0.7, 0.5, 0.35), rotation=(0.6 if j else -0.6, 0, 0))
    for y in (-3.4, 3.4):
        prim("cube", "beam", M["rust"], None, size=1, location=(-1, y, 0.55), scale=(57, 0.35, 0.8))
    for k in range(7):                                                 # benches, crates, a ladder: something at human size
        prim("cube", "bench", M["navy"] if k % 2 else M["crane"], None, size=1, location=(-40 + k * 13, HW / 2 - 2.4, 0.6), scale=(2.6, 1.0, 1.2))
        prim("cube", "crate", M["pad"], None, size=1, location=(-36 + k * 13, -HW / 2 + 2.2, 0.5), scale=(1.3, 1.1, 1.0), rotation=(0, 0, 0.1 * k))
    person(M, (-20.5, -7.2, 0), math.radians(-20))
    # lamps, one bank per bay
    banks = []
    for k in range(8):
        x = -HL / 2 + (k + 0.5) * HL / 8
        gm = mat(f"tube{k}", (0.9, 0.9, 0.9), 0, 0.5, ((1.0, 0.86, 0.66), 0.0))
        gm.cycles.emission_sampling = "NONE"
        for y in (-8, 8):
            prim("cube", "shade", M["steel"], None, size=1, location=(x, y, HH - 0.7), scale=(1.5, 1.5, 0.3))
            prim("cube", "tube", gm, None, size=1, location=(x, y, HH - 0.9), scale=(1.25, 1.25, 0.08))
        ld = lamp("AREA", f"bank{k}", (x, 0, HH - 1.2), (x, 0, 0), 0, 9.0, (1.0, 0.84, 0.62))
        banks.append((ld, gm))
    lamp("SUN", "day", (0, 30, 26), (6, 0, 0), 2.4, math.radians(1.5), (1.0, 0.88, 0.7))

    def on(k, v):
        banks[k][0].data.energy = 5200 * v
        banks[k][1].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 9 * v
    return M, on


def run_hall(a, sc):
    _, on = cradle_hall(sc)
    sun = bpy.data.objects["day"]

    def state(f):
        for k in range(8):
            on(k, seg(f, 14 + k * 20, 14 + k * 20 + 16))
        sun.data.energy = 0.5 + 1.9 * seg(f, 60, 260)
        t = f / 720
        camera(sc, lerp(V((-43, -10.6, 5.4)), V((-36.5, -9.6, 4.4)), t * 0.6 + 0.4 * ease(t)), lerp(V((-8, 1.5, 4.2)), V((-4, 0.6, 3.6)), ease(t)), lens=24, fstop=11, focus=24)
    frames(a, sc, state)


def wire_hull(name, L, B, D, col, watts):
    """a ship drawn in light: sections, keel, deck edge"""
    m = mat(name, col, 0, 1, (col, watts))
    m.cycles.emission_sampling = "NONE"
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.bevel_depth, cu.bevel_resolution = "3D", 0.034, 2

    def line(pts):
        s = cu.splines.new("POLY")
        s.points.add(len(pts) - 1)
        for q, p in zip(s.points, pts):
            q.co = (*p, 1)
    n = round(L / 7)
    for k in range(n + 1):
        u = 0.005 + 0.985 * k / n
        line([hull(u, j / 20 - 1, L, B, D) for j in range(41)])
    for v in (-1, 0, 1):
        line([hull(j / 80 * 0.99 + 0.005, v, L, B, D) for j in range(81)])
    cu.materials.append(m)
    o = add(bpy.data.objects.new(name, cu))
    o.visible_shadow = False
    return o, m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]


def run_outline(a, sc):
    _, on = cradle_hall(sc)
    for k in range(8):
        on(k, 0.26)
    bpy.data.objects["day"].data.energy = 1.0
    old, eo = wire_hull("old", 60, 10.5, 6.5, (1.0, 0.42, 0.03), 6.0)
    new, en = wire_hull("new", 87, 14, 9.0, (0.03, 0.55, 1.0), 5.0)
    old.location = (0, 0, 1.55)

    def state(f):
        eo.default_value = 2.6 * seg(f, 0, 30) * (1 - 0.35 * seg(f, 150, 240))
        k = seg(f, 95, 270)
        new.location = (lerp(120, 3.0, k), 0, 1.9)
        new.hide_render = f < 95
        en.default_value = 2.2 * seg(f, 95, 125)
        t = f / 540
        camera(sc, lerp(V((-38, -13.0, 10.5)), V((-46.5, -14.0, 13.2)), ease(t)), lerp(V((-6, 1, 2.6)), V((-6, 0.5, 2.8)), ease(t)), lens=20, fstop=16, focus=34)
    frames(a, sc, state)


# ---------------------------------------------------------------- the kitchen table
def run_kadhai(a, sc):
    nt = sc.world.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(ph_assets.hdri("lebombo", "2k"))
    nt.links.new(env.outputs[0], nt.nodes["Background"].inputs[0])
    nt.nodes["Background"].inputs[1].default_value = 0.35
    wood = tex_mat("wood", "wood_table_001", 1, 0.42, (0.95, 1.15, 1.25))
    tb = prim("plane", "table", wood, None, size=1)
    tb.scale = (3.2, 2.2, 1)
    for lp in tb.data.loops:
        c = tb.data.vertices[lp.vertex_index].co
        tb.data.uv_layers[0].data[lp.index].uv = (c.x * 3.2 / 1.1, c.y * 2.2 / 1.1)
    prim("cube", "backwall", mat("bw", (0.30, 0.20, 0.13), 0, 0.9), None, size=1, location=(0, 2.4, 0.6), scale=(8, 0.1, 5))
    brass, card = mat("brass", (0.78, 0.5, 0.17), 1.0, 0.24), mat("card", (0.86, 0.80, 0.66), 0, 0.7)
    ink, red, blue = mat("ink", (0.02, 0.02, 0.025), 0, 0.6), mat("red", (0.65, 0.03, 0.02), 0.1, 0.35), mat("whitep", (0.82, 0.82, 0.8), 0.2, 0.35)
    co = add(bpy.data.objects.new("compass", None))
    co.location = (-0.155, 0.0, 0.0)
    R = 0.088
    lathe("case", [(0.0, 0.0), (0.0, R), (0.004, R + .004), (0.026, R + .004), (0.030, R + .001), (0.030, R - .006), (0.014, R - .007), (0.0135, 0.0)], brass, co, 128)
    prim("cylinder", "card", card, co, radius=R - .0075, depth=0.001, vertices=96, location=(0, 0, 0.0225))
    for k in range(72):
        q, big = k / 72 * math.tau, k % 6 == 0
        ln = 0.013 if big else 0.006
        r = R - .010 - ln / 2
        prim("cube", "tick", ink, co, size=1, location=(math.sin(q) * r, math.cos(q) * r, 0.0232), scale=(0.0016 if big else 0.0008, ln, 0.0004), rotation=(0, 0, -q))
    for ch, q in (("N", 0), ("E", 90), ("S", 180), ("W", 270)):
        fc = bpy.data.curves.new(ch, "FONT")
        fc.body, fc.size, fc.align_x, fc.align_y, fc.extrude = ch, 0.021, "CENTER", "CENTER", 0.0002
        o = add(bpy.data.objects.new(ch, fc), co)
        fc.materials.append(red if ch == "N" else ink)
        o.location = (math.sin(math.radians(q)) * 0.047, math.cos(math.radians(q)) * 0.047, 0.0233)
    prim("cylinder", "pin", brass, co, radius=0.0045, depth=0.012, vertices=24, location=(0, 0, 0.0275))
    nd = add(bpy.data.objects.new("needle", None), co)
    nd.location = (0, 0, 0.0305)
    for sg, m in ((1, red), (-1, blue)):
        w, l = 0.0075, 0.066
        mesh("nd", [(-w, 0, 0), (w, 0, 0), (0, sg * l, 0), (0, 0, 0.0028)], [(0, 1, 3), (1, 2, 3), (2, 0, 3), (0, 2, 1)], m, nd, False)
    # the kadhai: heavy, black, seasoned iron, two loop handles
    iron = rusty("kiron", (0.04, 0.039, 0.04), (0.075, 0.055, 0.042), 9, 0.5, 0.7)
    iron.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.42
    kd = add(bpy.data.objects.new("kadhai", None))
    K = 0.165
    prof = [(0.004 + 0.095 * (s ** 2.1), K * (0.36 + 0.64 * s) if s > 0 else 0.0) for s in [0] + [0.0001 + j / 24 for j in range(25)]]
    o = lathe("bowl", prof, iron, kd, 160)
    o.modifiers["t"].thickness, o.modifiers["t"].offset = 0.0055, 1
    prim("torus", "rim", iron, kd, major_radius=K + .001, minor_radius=0.0055, major_segments=160, location=(0, 0, 0.1))
    for sg in (-1, 1):
        prim("torus", "handle", iron, kd, major_radius=0.034, minor_radius=0.0058, major_segments=48, location=(0, sg * (K + 0.024), 0.103), rotation=(math.radians(18 * sg), 0, 0)).scale = (1.25, 0.85, 1)
        for x in (-0.03, 0.03):
            prim("uv_sphere", "rivet", iron, kd, radius=0.007, segments=16, ring_count=10, location=(x, sg * (K - 0.002), 0.088))
    lamp("AREA", "window", (-1.4, 0.9, 1.25), (0, 0, 0), 44, 0.7, (1.0, 0.86, 0.68))
    lamp("AREA", "fill", (1.5, -1.2, 1.0), (0.1, 0, 0), 12, 0.8, (0.65, 0.8, 1.0))

    def state(f):
        s = f / 60                                   # the kadhai comes near on "bring" (2.2-4.4 s); the needle turns after (5.0 s)
        k = seg(s, 2.0, 4.5)
        kd.location = (lerp(0.78, 0.162, k), 0.01, 0.0055)
        kd.rotation_euler.z = 0.35 * (1 - k)
        # the pull grows with nearness; the needle swings, overshoots a little and settles
        near = 0.10 * seg(s, 3.2, 5.0)
        ts = max(0.0, s - 5.05)
        settle = 1 - math.exp(-1.5 * ts) * math.cos(3.4 * ts) if ts > 0 else 0.0
        nd.rotation_euler.z = -math.radians(68) * (near + (1 - near) * settle) + 0.012 * math.sin(s * 2.1)
        t = f / 684
        cam = keys(f, (0, V((-0.32, -0.44, 0.34))), (250, V((-0.06, -0.62, 0.44))), (480, V((-0.05, -0.55, 0.42))), (684, V((-0.04, -0.51, 0.395))))
        look = keys(f, (0, V((-0.13, 0.0, 0.02))), (250, V((0.03, 0.01, 0.03))), (480, V((0.03, 0.01, 0.03))), (684, V((0.025, 0.01, 0.03))))
        camera(sc, cam, look, lens=36, fstop=5.6, focus=(V((-0.155, -0.03, 0.03)) - cam).length)
    frames(a, sc, state)


# ---------------------------------------------------------------- cloth and resin
def run_layers(a, sc):
    nt = sc.world.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(ph_assets.hdri("aircraft_workshop_01", "2k"))
    nt.links.new(env.outputs[0], nt.nodes["Background"].inputs[0])
    nt.nodes["Background"].inputs[1].default_value = 0.3
    fm = tex_mat("lfloor", "concrete_floor_02", 1, 0.4, (0.55, 0.55, 0.55))
    fl = prim("plane", "floor", fm, None, size=60)
    for d in fl.data.uv_layers[0].data:
        d.uv = (d.uv[0] * 10, d.uv[1] * 10)
    L, B, D = 13.0, 2.9, 1.7
    mould = mat("mould", (0.10, 0.20, 0.24), 0.0, 0.28, coat=0.6)

    def H(u, v, off=0.0):
        x, y, z = hull(u, v, L, B, D) if False else hull(u * 0.985 + 0.005, v, 60, 60 * B / L, 60 * D / L)
        q = L / 60
        x, y, z = x * q, y * q, z * q
        r = math.hypot(y, z - D) or 1.0
        return x, y * (1 - off / r), z + (D - z) / r * off + 0.55
    mo = grid("mould", 120, 40, lambda u, v: H(u, v * 2 - 1, -0.02), mould)
    mo.modifiers.new("t", "SOLIDIFY").thickness = 0.07
    st = mat("steel", (0.3, 0.33, 0.36), 0.8, 0.4)
    for k in range(9):
        x = -5.2 + k * 1.25
        for sg in (-1, 1):
            prim("cube", "leg", st, None, size=1, location=(x, sg * 0.95, 0.38), scale=(0.08, 0.08, 0.76))
        prim("cube", "tie", st, None, size=1, location=(x, 0, 0.14), scale=(0.08, 2.6, 0.08))
    cols = [(0.80, 0.82, 0.78), (0.74, 0.78, 0.62), (0.82, 0.82, 0.74), (0.66, 0.74, 0.50), (0.80, 0.80, 0.70), (0.60, 0.70, 0.42)]
    sheets = []
    nu, nv = 110, 44
    for k, c in enumerate(cols):
        m = mat(f"cloth{k}", c, 0.0, 0.55)
        n = m.node_tree
        b = n.nodes["Principled BSDF"]
        uvn = n.nodes.new("ShaderNodeUVMap")
        wv = []
        for direction, sc_ in (("X", 260.0), ("Y", 70.0)):
            w = n.nodes.new("ShaderNodeTexWave")
            w.bands_direction = direction
            w.inputs["Scale"].default_value = sc_
            n.links.new(uvn.outputs[0], w.inputs["Vector"])
            wv.append(w)
        mx = n.nodes.new("ShaderNodeMath")
        mx.operation = "MULTIPLY"
        n.links.new(wv[0].outputs["Fac"], mx.inputs[0])
        n.links.new(wv[1].outputs["Fac"], mx.inputs[1])
        bu = n.nodes.new("ShaderNodeBump")
        bu.inputs["Strength"].default_value, bu.inputs["Distance"].default_value = 0.5, 0.01
        n.links.new(mx.outputs[0], bu.inputs["Height"])
        n.links.new(bu.outputs[0], b.inputs["Normal"])
        o = grid(f"sheet{k}", nu, nv, lambda u, v: (u, v, 0), m)
        uv = o.data.uv_layers.new(name="UVMap")
        for lp in o.data.loops:
            i = lp.vertex_index
            uv.data[lp.index].uv = ((i % (nu + 1)) / nu, (i // (nu + 1)) / nv)
        o.modifiers.new("t", "SOLIDIFY").thickness = 0.012
        sheets.append((o, b))
    lamp("AREA", "key", (-5, -6, 7), (0, 0, 1), 900, 3, (1.0, 0.9, 0.74))
    lamp("AREA", "rim", (6, 6, 6), (0, 0, 1), 520, 3, (0.6, 0.82, 1.0))
    target = [[H(i / nu, j / nv * 2 - 1, 0.014 + 0.017 * k) for j in range(nv + 1) for i in range(nu + 1)] for k in range(len(cols))]

    def state(f):
        s = f / 60
        for k, (o, b) in enumerate(sheets):
            t0 = -0.35 + k * 0.92
            t = max(0.0, min(1.0, (s - t0) / 1.35))
            o.hide_render = s < t0 - 0.05
            if o.hide_render:
                continue
            co, tg = [], target[k]
            for q, (x, y, z) in enumerate(tg):
                v = (q // (nu + 1)) / nv * 2 - 1
                u = (q % (nu + 1)) / nu
                tt = ease(max(0.0, min(1.0, t * 1.5 - 0.5 * (1 - abs(v)) * 0.6 - 0.2 * u)))   # it lies down from the edges, bow last
                flat_z = 3.9 - 1.1 * ease(t) + 0.10 * math.sin(u * 9 + k + s * 2.2) * (1 - tt) + 0.12 * math.cos(v * 3 + s * 1.6 + k)
                co += [x, y + (v * 1.9 - y) * (1 - tt), z + (flat_z - z) * (1 - tt)]
            o.data.vertices.foreach_set("co", co)
            o.data.update()
            wet = seg(s, t0 + 1.25, t0 + 1.9)                   # resin soaks in: darker and glossy
            b.inputs["Roughness"].default_value = 0.55 - 0.38 * wet
            b.inputs["Coat Weight"].default_value = 0.8 * wet
        t = f / 516
        camera(sc, lerp(V((-8.4, -4.4, 5.4)), V((-6.8, -4.0, 4.8)), ease(t)), lerp(V((-0.4, 0, 1.25)), V((0.2, 0, 1.0)), ease(t)), lens=32, fstop=8, focus=7)
    frames(a, sc, state)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--shot", required=True)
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
