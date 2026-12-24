"""Tejas radar hero shots (22 DEC 2026): a Tejas in a warm evening hangar, its nose cone swung open on the radar's flat plate.

  python -I scripts/blender/tejas_radar_hero.py --shot nose --out out --frames 0-719 [--step 2] [--w 1920 --h 1080] [--gpu]

Shots (60 fps, every frame a pure function of its number; all OUR ILLUSTRATION):
  nose   12 s  front 3/4: the cone is already swinging (frame 0 = the thumbnail's subject); push in to the plate
  two    12 s  the second plate (amber: India's) rolls into the light beside the open nose
  beam   16 s  close on the plate: the radios light one after another, the beam swings, the plate never moves
  desk   10 s  the two plates on their stands, side by side, the open nose waiting behind
  wait   10 s  the amber plate rolls to the nose and stops an arm's length short
The plates are a general flat-plate radar, never Uttam's or ELTA's real layout (plan.md, Honesty).
Model: "HAL Tejas - LA-5017" by mgg8, CC0. HDRI and concrete: Poly Haven (CC0). Helpers from tejas_kaveri_hero.py.
"""
import argparse
import math
import os
import sys

import bpy
import bmesh  # noqa: E402  (registered by bpy)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tejas_kaveri_hero import (MODEL, V, add, backface_to_bay, camera, ease, frames, hide_serial, lathe, lerp, mat,  # noqa: E402
                               materials, prim, stage)

CUT = -4.95                   # where the cone meets the body (nose at -Y)
CX, CZ, RAD = 0.0, 1.575, 0.375   # the nose's centre and radius at the cut
R = 0.285                     # the plate's radius


def seg(t, a, b):
    return ease((t - a) / (b - a))


def bake(o, box, op):
    m = o.modifiers.new("cut", "BOOLEAN")
    m.operation, m.object, m.solver = op, box, "EXACT"
    m.use_hole_tolerant, m.use_self = True, False
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    o.modifiers.clear()
    o.data = me
    # the boolean closes the cut with flat caps: take off every face lying in the cut plane, so both halves are open
    mw, bm = o.matrix_world, bmesh.new()
    bm.from_mesh(me)
    caps = [f for f in bm.faces if all(abs((mw @ v.co).y - CUT) < 2e-3 for v in f.verts)]
    bmesh.ops.delete(bm, geom=caps, context="FACES")
    bm.to_mesh(me)
    bm.free()
    print(o.name, op, len(caps), "caps off")


def jet(M):
    """the model with its nose cut at CUT; returns the hinge the cone hangs on (rotate about Z)"""
    bpy.ops.import_scene.gltf(filepath=MODEL)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH" and o.name.startswith("Object_")]
    hide_serial()
    backface_to_bay(meshes, M["inner"])
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, CUT - 1.5, 1.4))
    box = bpy.context.object
    box.scale = (1.4, 3.0, 1.36)        # up to z 2.08: the refuelling probe above stays whole
    box.hide_render = True
    bpy.context.view_layer.update()
    cone = []
    for o in meshes:
        ys = [(o.matrix_world @ V(c)).y for c in o.bound_box]
        if min(ys) > CUT:
            continue
        c = o.copy()
        c.data = o.data.copy()
        add(c)
        bpy.context.view_layer.update()
        bake(c, box, "INTERSECT")
        bake(o, box, "DIFFERENCE")
        cone.append(c)
    hinge = add(bpy.data.objects.new("hinge", None))
    hinge.location = (CX + RAD + 0.03, CUT, CZ)
    bpy.context.view_layer.update()
    for c in cone:
        w = c.matrix_world.copy()
        c.parent = hinge
        c.matrix_parent_inverse = hinge.matrix_world.inverted()
        c.matrix_world = w
    # frames: a bolted ring on the body, one on the cone, the dark bay behind the plate
    for par, y, r in ((None, CUT + 0.012, RAD), (hinge, CUT - 0.012, RAD)):
        o = prim("torus", "ring", M["steel"], None, major_radius=r + 0.005, minor_radius=0.017, major_segments=96, location=(CX, y, CZ), rotation=(math.pi / 2, 0, 0))
        flat = prim("torus", "ring2", M["alu"], None, major_radius=r - 0.022, minor_radius=0.014, major_segments=96, location=(CX, y, CZ), rotation=(math.pi / 2, 0, 0))
        obs = [o, flat]
        for k in range(28):
            a = k / 28 * math.tau
            obs.append(prim("cylinder", "bolt", M["brass"], None, radius=0.0065, depth=0.034, vertices=10, location=(CX + math.cos(a) * (r - .012), y, CZ + math.sin(a) * (r - .012)), rotation=(math.pi / 2, 0, 0)))
        if par:
            bpy.context.view_layer.update()
            for q in obs:
                w = q.matrix_world.copy()
                q.parent = par
                q.matrix_world = w
    prim("cylinder", "bulkhead", M["dark"], None, radius=RAD, depth=0.02, vertices=64, location=(CX, CUT + 0.42, CZ), rotation=(math.pi / 2, 0, 0))
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=64, radius1=RAD - .01, radius2=RAD - .01, depth=0.42)
    me = bpy.data.meshes.new("tube")
    bm.to_mesh(me)
    bm.free()
    tube = add(bpy.data.objects.new("tube", me))
    tube.location, tube.rotation_euler = (CX, CUT + 0.21, CZ), (math.pi / 2, 0, 0)
    tube.data.materials.append(M["inner"])
    for k, (sx, sz) in enumerate(((.33, .1), (.32, -.12), (-.33, .08), (-.32, -.1))):   # hinge arms and boxes round the bay
        prim("cube", f"lru{k}", M["dark"] if k % 2 else M["alu"], None, size=1, location=(CX + sx, CUT + .16, CZ + sz), scale=(.05, .2, .09))
    for z in (-0.1, 0.1):
        prim("cylinder", "knuckle", M["steel"], None, radius=0.018, depth=0.07, vertices=20, location=(CX + RAD + 0.03, CUT, CZ + z))
    return hinge


def radio_mat(name, base, glow):
    """a radio's face; its light follows a wave across the plate: S = strength, P = phase, K = tilt (radians per plate radius)"""
    m = mat(name, base, 0.85, 0.32)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    at = nt.nodes.new("ShaderNodeAttribute")
    at.attribute_name = "u"
    val = {}
    for k in "SPK":
        val[k] = nt.nodes.new("ShaderNodeValue")
        val[k].name = k
        val[k].outputs[0].default_value = 0

    def mth(op, x, y=None, v=None):
        n = nt.nodes.new("ShaderNodeMath")
        n.operation = op
        nt.links.new(x, n.inputs[0])
        if y is not None:
            nt.links.new(y, n.inputs[1])
        if v is not None:
            n.inputs[1].default_value = v
        return n.outputs[0]
    ph = mth("ADD", mth("MULTIPLY", at.outputs["Fac"], val["K"].outputs[0]), val["P"].outputs[0])
    w = mth("POWER", mth("MULTIPLY", mth("ADD", mth("SINE", ph), v=1.0), v=0.5), v=5.0)
    e = mth("MULTIPLY", mth("ADD", w, v=0.03), val["S"].outputs[0])
    b.inputs["Emission Color"].default_value = (*glow, 1)
    nt.links.new(e, b.inputs["Emission Strength"])
    m.cycles.emission_sampling = "NONE"   # 695 glowing faces sampled as lamps made a frame 115 s on an L4 (bench, 22 DEC)
    return m, {k: v.outputs[0] for k, v in val.items()}


def plate(name, body, base, glow, stepped=False):
    """a round flat plate of small radios facing -Y, on an empty at its centre"""
    root = add(bpy.data.objects.new(name, None))
    disc = prim("cylinder", name + "_disc", body, root, radius=R + 0.018, depth=0.05, vertices=96, location=(0, 0.03, 0), rotation=(math.pi / 2, 0, 0))
    disc.modifiers.new("b", "BEVEL").width = 0.006
    prim("cylinder", name + "_back", body, root, radius=R * 0.82, depth=0.12, vertices=64, location=(0, 0.11, 0), rotation=(math.pi / 2, 0, 0))
    m, ctl = radio_mat(name + "_radio", base, glow)
    bm = bmesh.new()
    lay = bm.verts.layers.float.new("u")
    px, pz, n = 0.0185, 0.0185, 0
    for j in range(-16, 17):
        for i in range(-16, 17):
            x, z = (i + (0.5 if j % 2 else 0)) * px, j * pz
            lim = R - 0.008
            if stepped:                 # a stepped edge, so the two plates never look like one part
                ok = abs(x) + abs(round(z / 0.056)) * 0.056 * 0.55 < lim * 1.12 and math.hypot(x, z) < lim + .004
            else:
                ok = math.hypot(x, z) < lim
            if not ok:
                continue
            n += 1
            hx, hz = 0.0062, 0.0074
            vs = [bm.verts.new((x + sx * hx * k, y, z + sz * hz * k)) for y, k in ((0.004, 1.0), (-0.007, 0.82)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            for v in vs:
                v[lay] = x / R
            bm.faces.new(vs[4:])
            for q in range(4):
                bm.faces.new((vs[q], vs[(q + 1) % 4], vs[4 + (q + 1) % 4], vs[4 + q]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name + "_radios")
    bm.to_mesh(me)
    bm.free()
    o = add(bpy.data.objects.new(name + "_radios", me), root)
    me.materials.append(m)
    print(name, n, "radios")
    return root, ctl


def stand(name, M):
    root = add(bpy.data.objects.new(name, None))
    prim("cube", name + "_b", M["yellow"], root, size=1, location=(0, 0.12, 0.16), scale=(0.62, 0.7, 0.05))
    for x in (-0.2, 0.2):
        prim("cube", name + "_p", M["yellow"], root, size=1, location=(x, 0.16, 0.72), scale=(0.05, 0.06, 1.1))
    prim("cube", name + "_c", M["steel"], root, size=1, location=(0, 0.17, 1.27), scale=(0.5, 0.06, 0.05))
    prim("cylinder", name + "_h", M["steel"], root, radius=0.05, depth=0.26, vertices=32, location=(0, 0.2, CZ), rotation=(math.pi / 2, 0, 0))
    prim("cube", name + "_v", M["steel"], root, size=1, location=(0, 0.24, 1.42), scale=(0.07, 0.05, 0.34))
    for x in (-0.25, 0.25):
        for y in (-0.16, 0.4):
            prim("cylinder", name + "_w", M["rubber"], root, radius=0.075, depth=0.045, vertices=32, location=(x, y, 0.08), rotation=(0, math.pi / 2, 0))
    return root


def beam_cone(length=9.0, r0=R * 0.9, r1=0.75):
    """a soft shaft of light leaving the plate; rotate its empty to swing it"""
    root = add(bpy.data.objects.new("beam", None))
    m = bpy.data.materials.new("beam")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em, tr, mix = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeBsdfTransparent"), nt.nodes.new("ShaderNodeMixShader")
    em.inputs[0].default_value, em.inputs[1].default_value = (1.0, 0.72, 0.32, 1), 1.6
    at, lw = nt.nodes.new("ShaderNodeAttribute"), nt.nodes.new("ShaderNodeLayerWeight")
    at.attribute_name = "a"
    lw.inputs[0].default_value = 0.35
    inv, mul, amt = (nt.nodes.new("ShaderNodeMath") for _ in range(3))
    inv.operation, mul.operation, amt.operation = "SUBTRACT", "MULTIPLY", "MULTIPLY"
    inv.inputs[0].default_value = 1.0
    amt.name = "amt"
    nt.links.new(lw.outputs["Facing"], inv.inputs[1])
    nt.links.new(inv.outputs[0], mul.inputs[0])
    nt.links.new(at.outputs["Fac"], mul.inputs[1])
    nt.links.new(mul.outputs[0], amt.inputs[0])
    nt.links.new(amt.outputs[0], mix.inputs[0])
    nt.links.new(tr.outputs[0], mix.inputs[1])
    nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0])
    m.cycles.emission_sampling = "NONE"
    bm = bmesh.new()
    lay = bm.verts.layers.float.new("a")
    rows = []
    for j in range(25):
        t = j / 24
        rows.append([])
        for k in range(64):
            a = k / 64 * math.tau
            v = bm.verts.new((math.cos(a) * (r0 + (r1 - r0) * t), -0.02 - length * t, math.sin(a) * (r0 + (r1 - r0) * t)))
            v[lay] = (1 - t) ** 1.6
            rows[-1].append(v)
    for j in range(24):
        for k in range(64):
            bm.faces.new((rows[j][k], rows[j][(k + 1) % 64], rows[j + 1][(k + 1) % 64], rows[j + 1][k])).smooth = True
    me = bpy.data.meshes.new("beam")
    bm.to_mesh(me)
    bm.free()
    o = add(bpy.data.objects.new("beam_m", me), root)
    me.materials.append(m)
    o.visible_shadow = False
    return root, amt.inputs[1]


def light(name, loc, look, watts, size, col):
    ld = bpy.data.lights.new(name, "AREA")
    ld.energy, ld.size, ld.color = watts, size, col
    o = add(bpy.data.objects.new(name, ld))
    o.location = loc
    o.rotation_euler = (V(look) - V(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def run(a):
    sc = stage(a)
    # evening: the workshop goes low, warm lamps pick out the nose
    sc.world.node_tree.nodes["Background"].inputs[1].default_value = 0.16
    for o in list(sc.objects):
        if o.type == "LIGHT":
            o.data.energy = 0.12
            o.data.color = (1.0, 0.8, 0.6)
    M = materials()
    M["inner"] = mat("inner", (0.42, 0.33, 0.2), 0.3, 0.5)
    M["alu"] = mat("alu", (0.72, 0.7, 0.66), 1.0, 0.35)
    M["plate_s"] = mat("plate_s", (0.5, 0.52, 0.55), 1.0, 0.3)
    M["plate_a"] = mat("plate_a", (0.42, 0.2, 0.04), 1.0, 0.36)
    nose = (CX, CUT, CZ)
    light("key", (-3.2, -9.5, 4.2), nose, 330, 1.6, (1.0, 0.82, 0.6))
    light("rim", (3.8, -3.0, 4.0), nose, 230, 1.2, (0.75, 0.86, 1.0))
    light("face", (-0.6, -8.4, 1.0), nose, 26, 0.8, (1.0, 0.78, 0.52))
    hinge = jet(M)
    il, ci = plate("israel", M["plate_s"], (0.4, 0.42, 0.46), (0.55, 0.8, 1.0))
    il.location = (CX, CUT + 0.05, CZ)
    s = a.shot
    OPEN = math.radians(118)
    if s != "nose":
        hinge.rotation_euler.z = OPEN
    if s in ("two", "desk", "wait"):
        ut, cu = plate("uttam", M["plate_a"], (0.62, 0.28, 0.05), (1.0, 0.5, 0.1), stepped=True)
        su = stand("su", M)
        cu["S"].default_value = 0.5

    if s == "nose":
        def state(f):
            t = f / 720
            hinge.rotation_euler.z = math.radians(52) + (OPEN - math.radians(52)) * ease((t + 0.12) / 0.5)
            ci["S"].default_value = 2.2 * seg(t, 0.32, 0.6)
            ci["K"].default_value, ci["P"].default_value = 5.0, -f * 0.05
            camera(sc, lerp((-2.5, -9.6, 1.55), (-0.62, -6.5, 1.62), ease(t * 0.96 + 0.02)), lerp((0.35, -4.7, 1.6), (0.02, -4.95, 1.575), ease(t)),
                   lens=lerp([42], [50], ease(t))[0], fstop=5.6)
    elif s == "two":
        def state(f):
            t = f / 720
            x = -2.9 + 1.75 * seg(t, 0.02, 0.5)
            su.location = (x, CUT - 0.75, 0)
            ut.location = (x, CUT - 0.75, CZ)
            su.rotation_euler.z = ut.rotation_euler.z = -0.18
            cu["S"].default_value = 0.2 + 2.0 * seg(t, 0.35, 0.6)
            cu["K"].default_value, cu["P"].default_value = 5.0, -f * 0.05
            camera(sc, lerp((-1.0, -9.3, 1.5), (-0.95, -8.6, 1.62), ease(t)), lerp((-0.35, -5.2, 1.5), (-0.55, -5.3, 1.5), ease(t)), lens=38, fstop=5.6)
    elif s == "beam":
        hinge.rotation_euler.z = math.radians(150)     # the cone folds right back, clear of the beam
        bm, amt = beam_cone()
        bm.location = (CX, CUT + 0.03, CZ)

        def state(f):
            t = f / 960
            sw = math.sin(math.tau * max(0.0, t - 0.2) * 1.7) * seg(t, 0.2, 0.32)      # -1..1, left and right
            ang = math.radians(32) * sw
            ci["S"].default_value = 0.6 + 5.0 * seg(t, 0.1, 0.22)
            ci["K"].default_value, ci["P"].default_value = 9.0 * math.sin(ang) / math.sin(math.radians(32)), -f * 0.09
            amt.default_value = 0.34 * seg(t, 0.14, 0.26)
            bm.rotation_euler.z = ang
            camera(sc, lerp((-3.0, -8.3, 2.5), (-3.7, -8.9, 3.1), ease(t)), lerp((0.0, -5.5, 1.5), (0.1, -6.0, 1.4), ease(t)), lens=36, fstop=5.6)
    elif s == "desk":
        si = stand("si", M)

        def state(f):
            t = f / 600
            for st, p, x, c in ((si, il, 0.46, ci), (su, ut, -0.46, cu)):
                st.location, p.location = (x, CUT - 1.5, 0), (x, CUT - 1.5, CZ)
                st.rotation_euler.z = p.rotation_euler.z = math.radians(8 if x > 0 else -8)
                c["S"].default_value, c["K"].default_value, c["P"].default_value = 1.6, 5.0, -f * 0.05
            camera(sc, lerp((0.35, -9.4, 1.72), (-0.1, -8.7, 1.62), ease(t)), lerp((0, -6.4, 1.52), (0, -6.4, 1.56), ease(t)), lens=44, fstop=4.0)
    elif s == "wait":
        il.location.z = -5                      # the nose stands empty for ours

        def state(f):
            t = f / 600
            y = CUT - 2.6 + 1.75 * seg(t, 0.02, 0.62)
            su.location, ut.location = (0, y, 0), (0, y, CZ)
            cu["S"].default_value, cu["K"].default_value, cu["P"].default_value = 1.8, 5.0, -f * 0.05
            camera(sc, lerp((-3.4, -8.0, 1.75), (-2.9, -7.1, 1.7), ease(t)), lerp((0.0, -5.9, 1.45), (0.0, -5.4, 1.52), ease(t)), lens=40, fstop=5.6)
    else:
        raise SystemExit(f"no shot {s}")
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
    p.add_argument("--bounces", type=int, default=8)
    p.add_argument("--hdri_rot", type=float, default=120.0)
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--threads", type=int, default=0)
    p.add_argument("--depth", default="16")
    a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    run(a)


if __name__ == "__main__":
    main()
