"""Hero shots for grid-7pm (plan §8, word_map.md). Every shot is labelled ILLUSTRATION in Remotion (the runner also
SIMPLIFIED); heat shimmer and labels are added in Remotion, never baked here.

  .venv-blender/bin/python scripts/blender/grid_hero.py --shot NAME --out DIR --frames a-b --step 2 [--w --h]

Shots (frames at 60 fps):
  header  (0-599)  H1: a thick boiler header on its saddles over a plant-floor grating under a caged work lamp, two rows
                   of stub tubes rising from it into the dark. The camera dollies along it; the steel climbs from cool
                   blue-grey (0-90) to a dull orange glow (90-480) as the evening load climbs, then holds.
                   Played forwards for "the 6 PM climb", backwards for "shrinks when it cools" (word map S63-70).
  weld    (0-479)  H1 macro: a slow push into one stub-to-header weld, hot; fine bright lines open at the weld toe one
                   after another (120-330): where fatigue cracks start (S79-93).
  runner  (0-719)  H2: a reversible Francis runner in its pit: it turns one way, pumping, under cool light (0-240),
                   slows and stops (240-360), holds (360-420), then turns the other way, generating, as the light goes
                   warm (420-600) (S146-148, S184).
H3 (the split horizon) is built in Remotion from two real shots (footage_index.md), not here: real before made (§9.1).
Sizes are drawn, not measured (a 500 MW-class header is drawn at about 0.6 m across); no plant is copied.
Deterministic: fixed seeds, no simulation; labels come from Remotion.
"""
import math
import os
import random
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catapult_hero2 import (  # noqa: E402
    aim_cam, args, box, crack_curve, cyl, emit_socket, haze, keys, light, mat, pbr, render, setup, smooth,
    sphere, torus, track_cam, track_obj, world_hdri)
import ph_assets  # noqa: E402

HOT = (0.9, 0.20, 0.035)     # dull red-orange glow of hot steel (linear)


def _steel_heat(m):
    """add a heat glow to a pbr steel: emission colour HOT broken up by a noise (hot steel glows unevenly), strength
    driven per frame (0 = cold)"""
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 3.0
    nz.inputs["Detail"].default_value = 4
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[1].position = 0.35, 0.7
    ramp.color_ramp.elements[0].color = (HOT[0] * 0.35, HOT[1] * 0.25, HOT[2] * 0.2, 1)
    ramp.color_ramp.elements[1].color = (*HOT, 1)
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], p.inputs["Emission Color"])
    p.inputs["Emission Strength"].default_value = 0.0
    return p.inputs["Emission Strength"]


def _bend_tube(name, p0, p1, h0, h1, r, m):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 3
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(1)
    a, b = sp.bezier_points
    a.co, b.co = p0, p1
    a.handle_left = tuple(p0[i] - (h0[i] - p0[i]) for i in range(3))
    a.handle_right = h0
    b.handle_left = h1
    b.handle_right = tuple(p1[i] + (p1[i] - h1[i]) for i in range(3))
    o = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(m)
    return o


# ================================================================ H1: the boiler header
R_H, L_H, Z_H = 0.31, 7.0, 1.35          # header radius, length, axis height (m)
STUB_X = [-3.0 + 0.2 * k for k in range(31)]
WELD_X = 0.4                               # the stub the weld shot pushes into (front row)


def build_header_scene(a, exposure=0.0):
    sc, cam = setup(a, exposure=exposure)
    world_hdri(sc, "industrial_pipe_and_valve_01", 0.25, rot=1.2, bg_strength=0.0)
    grate = pbr("grate", "metal_grate_rusty", 1.0, tint=(0.42, 0.4, 0.38), rough=(0.4, 0.9), metal=0.9)
    bpy.ops.mesh.primitive_plane_add(size=40)
    bpy.context.object.data.materials.append(grate)
    # cold boiler steel: dark blue-grey mill scale, not rust (the orange must come from heat alone)
    steel = pbr("header", "metal_plate_02", 0.9, tint=(0.17, 0.19, 0.22), rough=(0.35, 0.75), metal=0.85, nor=0.5,
                grime=0.5)
    heat_h = _steel_heat(steel)
    tube = pbr("stubs", "metal_plate_02", 0.4, tint=(0.32, 0.32, 0.34), rough=(0.3, 0.7), metal=1.0, nor=0.3,
               grime=0.4)
    heat_t = _steel_heat(tube)
    # weld metal: darker and rougher than the plate, so the bead reads as a fillet, not a ring
    weld = pbr("weld", "rusty_metal_02", 0.05, tint=(0.10, 0.10, 0.11), rough=(0.5, 0.9), metal=0.7, nor=1.0)
    heat_w = _steel_heat(weld)
    paint = pbr("saddle", "concrete_wall_006", 1.5, tint=(0.4, 0.4, 0.42), rough=(0.6, 0.95), nor=0.6, grime=0.4)
    cyl("header", (0, 0, Z_H), R_H, L_H, steel, rot=(0, math.pi / 2, 0), verts=128)
    for s in (-1, 1):
        sphere(f"cap{s}", (s * L_H / 2, 0, Z_H), R_H, steel, scale=(0.5, 1, 1), seg=64)
        box(f"saddle{s}", (s * 2.6, 0, (Z_H - R_H) / 2), (0.5, 0.9, Z_H - R_H + 0.05), paint, bevel=0.02)
    # two rows of stub tubes leaving the top of the header, each with its weld bead, rising and bending away
    random.seed(11)
    for row, ang in enumerate((math.radians(68), math.radians(112))):
        for k, x in enumerate(STUB_X):
            xx = x + (0.1 if row else 0.0)
            y0, z0 = R_H * math.cos(ang), Z_H + R_H * math.sin(ang)
            # the weld bead: a ring round the stub's foot, its axis along the stub (Z turned about X onto the radius)
            torus(f"weld{row}_{k}", (xx, y0 * 1.01, z0 + 0.004), 0.038, 0.007, weld,
                  rot=(-(math.pi / 2 - ang), 0, 0), seg=24)
            # each stub rises a hand's width, then bends away from the camera into the dark
            top = (xx, (2.9 if row else 2.3) + random.uniform(-0.1, 0.1), 4.4 + random.uniform(-0.2, 0.2))
            _bend_tube(f"stub{row}_{k}", (xx, y0, z0), top,
                       (xx, y0 + 0.12 * math.cos(ang), z0 + 0.45), (xx, top[1] - 1.4, top[2] - 0.3), 0.032, tube)
    # the weld toe cracks on three front-row stubs around WELD_X: hairlines that glow when they open
    crack_m = [mat(f"crack{k}", (0.04, 0.02, 0.01), 0.5, emit=(1.0, 0.85, 0.55), strength=0.0) for k in range(5)]
    ang = math.radians(112)                 # the row that faces the camera
    random.seed(3)
    for k in range(5):
        cx = WELD_X + 0.1 + (k - 2) * 0.2
        t0 = random.uniform(0.2, 2.6)
        pts = []
        rr = 0.052
        for s in range(16):
            t = t0 + s * 0.05 + random.uniform(-0.015, 0.015)
            rr = max(0.047, min(0.060, rr + random.uniform(-0.0025, 0.0025)))
            # around the stub's foot, on the header surface just outside the bead
            lx = cx + rr * math.cos(t)
            ly_off = rr * math.sin(t)
            a2 = ang + ly_off / R_H
            pts.append((lx, (R_H + 0.002) * math.cos(a2), Z_H + (R_H + 0.002) * math.sin(a2)))
        crack_curve(f"crack{k}", crack_m[k], pts, r=0.0009)
    # light: a caged work lamp above the header (warm, hard), a cool fill, a warm bounce from below, haze
    light("SPOT", (-0.8, -2.2, 3.9), (0.3, 0, Z_H), 1500, (1.0, 0.86, 0.68), size=0.12, spot=55)
    light("AREA", (4.0, -3.2, 2.0), (0, 0, Z_H), 320, (0.55, 0.7, 1.0), size=3)
    light("AREA", (0, 3.5, 4.0), (0, 0, Z_H), 160, (0.9, 0.7, 0.5), size=5)
    glow = light("POINT", (WELD_X + 0.1, -0.55, Z_H + 0.4), None, 0.0, HOT, size=0.4)
    haze((0, 0, 3), (14, 10, 7), 0.018)
    return sc, cam, (heat_h, heat_t, heat_w), crack_m, glow


def build_header(a):
    sc, cam, heats, crack_m, glow = build_header_scene(a, exposure=0.3)

    def frame(f):
        h = keys(f, [(0, 0.0), (90, 0.0), (480, 1.0)])
        heats[0].default_value = 0.28 * h * h
        heats[1].default_value = 0.12 * h * h
        heats[2].default_value = 0.12 * h * h
        glow.data.energy = 25 * h * h
        x = keys(f, [(0, -2.6), (599, 1.4)])
        aim_cam(cam, (x, -2.7, 2.5), (x + 0.5, 0.1, Z_H), 40, fstop=3.5)

    tracked = track_cam(cam) + [(s, "default_value") for s in heats] + [(glow.data, "energy")]
    render(sc, a, frame, tracked)


def build_weld(a):
    sc, cam, heats, crack_m, glow = build_header_scene(a, exposure=-0.1)
    ang = math.radians(112)
    foot = Vector((WELD_X + 0.1, R_H * math.cos(ang), Z_H + R_H * math.sin(ang)))

    def frame(f):
        heats[0].default_value = 0.22
        heats[1].default_value = 0.12
        heats[2].default_value = 0.12
        glow.data.energy = 25
        for k, m in enumerate(crack_m):
            order = (2, 1, 3, 0, 4)[k]
            e = smooth((f - 120 - 45 * order) / 30)
            emit_socket(m).default_value = 9.0 * e * (1 + 0.08 * math.sin(f * 0.5 + k))
        d = keys(f, [(0, 1.7), (479, 0.85)])
        loc = foot + Vector((-0.3, -0.75, 0.55)).normalized() * d
        aim_cam(cam, tuple(loc), tuple(foot + Vector((0, -0.02, -0.01))), 85, fstop=2.8)

    tracked = track_cam(cam) + [(s, "default_value") for s in heats] + [(glow.data, "energy")]
    tracked += [(emit_socket(m), "default_value") for m in crack_m]
    render(sc, a, frame, tracked)


# ================================================================ H2: the reversible runner
def _blade(name, m, r0, r1, z_top, z_bot, sweep, thick=0.05):
    """one runner blade: a twisted strip from the crown (r0, z_top) to the band (r1, z_bot), swept by `sweep` rad"""
    n = 10
    verts, faces = [], []
    for i in range(n + 1):
        t = i / n
        r = r0 + (r1 - r0) * t
        z = z_top + (z_bot - z_top) * (t ** 0.8)
        th = sweep * t
        for side in (-1, 1):
            off = side * thick / 2
            verts.append(((r) * math.cos(th + off / r), (r) * math.sin(th + off / r), z))
            verts.append(((r - 0.35) * math.cos(th + 0.5 + off / r), (r - 0.35) * math.sin(th + 0.5 + off / r), z + 0.25))
    for i in range(n):
        b = i * 4
        faces += [(b, b + 4, b + 6, b + 2), (b + 1, b + 3, b + 7, b + 5), (b, b + 1, b + 5, b + 4),
                  (b + 2, b + 6, b + 7, b + 3)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(m)
    for p in o.data.polygons:
        p.use_smooth = True
    md = o.modifiers.new("sub", "SUBSURF")
    md.levels = md.render_levels = 1
    return o


def build_runner(a):
    sc, cam = setup(a, exposure=0.0)
    world_hdri(sc, "industrial_pipe_and_valve_02", 0.2, rot=0.3, bg_strength=0.0)
    steel = pbr("runner", "metal_plate_02", 0.6, tint=(0.62, 0.60, 0.56), rough=(0.18, 0.45), metal=1.0, nor=0.2)
    conc = pbr("pit", "concrete_wall_006", 2.0, tint=(0.45, 0.45, 0.47), rough=(0.6, 0.95), nor=0.8, grime=0.4)
    # the pit: a concrete floor ring and wall, the spiral casing cut away at the front (drawn: a half torus behind)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -1.4))
    bpy.context.object.data.materials.append(conc)
    wall = cyl("pitwall", (0, 0, 1.0), 4.6, 6.0, conc, verts=128)
    inner = cyl("pitcut", (0, 0, 1.0), 4.4, 6.2, conc, verts=128)
    inner.hide_render = True
    from catapult_hero2 import boolean, parent  # noqa: E402
    boolean(wall, inner)
    front = box("frontcut", (0, -6, 1.0), (14, 12, 9), conc)
    front.hide_render = True
    boolean(wall, front)
    hub = bpy.data.objects.new("hub", None)
    bpy.context.collection.objects.link(hub)
    crown = cyl("crown", (0, 0, 0.55), 0.9, 0.16, steel, verts=128, bevel=0.03)
    band = cyl("band", (0, 0, -0.55), 1.55, 0.32, steel, verts=128, bevel=0.02)
    bandcut = cyl("bandcut", (0, 0, -0.55), 1.47, 0.4, steel, verts=128)
    bandcut.hide_render = True
    boolean(band, bandcut)
    shaft = cyl("shaft", (0, 0, 2.4), 0.32, 3.6, steel, verts=64, bevel=0.01)
    cone = sphere("cone", (0, 0, 0.2), 0.42, steel, scale=(1, 1, 1.3), seg=48)
    for o in (crown, band, bandcut, shaft, cone):
        parent(o, hub)
    for k in range(13):
        b = _blade(f"blade{k}", steel, 0.45, 1.5, 0.48, -0.6, 1.0)
        b.rotation_euler.z = k * math.tau / 13
        parent(b, hub)
    # light: a cool key (pumping), a warm key (generating), a rim, haze that catches both
    cool = light("AREA", (2.5, -3.5, 3.5), (0, 0, 0), 900, (0.45, 0.75, 1.0), size=2.5)
    warm = light("AREA", (-2.8, -3.2, 3.0), (0, 0, 0), 0, (1.0, 0.62, 0.3), size=2.5)
    light("SPOT", (0, 1.5, 6.5), (0, 0, 0), 1500, (1.0, 0.92, 0.85), size=0.2, spot=40)
    flow_c = light("POINT", (0, 0, -1.0), None, 300, (0.45, 0.75, 1.0), size=0.8)
    flow_w = light("POINT", (0, 0, -1.0), None, 0, (1.0, 0.55, 0.25), size=0.8)
    haze((0, 0, 1.0), (10, 10, 7), 0.014)
    W = math.tau / 2.4                      # one turn in 2.4 s while running (drawn, not the real speed)

    def omega(f):
        return W * (keys(f, [(0, 1.0), (240, 1.0), (360, 0.0), (420, 0.0), (600, -1.0)]))

    ang = {}
    acc = 0.0
    for f in range(-4, 730):
        ang[f] = acc
        acc += omega(f) / 60

    def frame(f):
        hub.rotation_euler.z = ang.get(f, 0.0)
        w = smooth((f - 400) / 160)
        cool.data.energy = 900 * (1 - w)
        warm.data.energy = 650 * w
        flow_c.data.energy = 300 * (1 - smooth((f - 240) / 100))
        flow_w.data.energy = 300 * smooth((f - 440) / 140)
        th = keys(f, [(0, -0.9), (719, -0.25)])
        aim_cam(cam, (5.0 * math.sin(th), -5.0 * math.cos(th), 2.8), (0, 0, -0.25), 30, fstop=5.6)

    tracked = track_cam(cam) + track_obj(hub, props=("rotation_euler",))
    tracked += [(l.data, "energy") for l in (cool, warm, flow_c, flow_w)]
    render(sc, a, frame, tracked)


SHOTS = {"header": build_header, "weld": build_weld, "runner": build_runner}


def main():
    a = args()
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
