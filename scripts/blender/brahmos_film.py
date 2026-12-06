"""brahmos-3d film shots (projects/brahmos-3d/plan.md, the owner's spec of 6 DEC 2026). Every shot carries the
3D ILLUSTRATION label in Remotion; nothing here is a blueprint of the real missile.

  .venv-blender/bin/python scripts/blender/brahmos_film.py --shot h1a --out DIR --frames 0-299 --step 2 \
      --w 1280 --h 720 --samples 32

The missile is the drawn one of scripts/blender/brahmos_hero.py (8.4 m by 0.6 m, nose at +x in its own frame),
parented to an empty at its middle so it can climb, turn and fly. What the shots show, from the record
(projects/brahmos-3d/claims.csv): the nose cap turns the missile after a vertical launch and is thrown off (B01, B04),
two stages (B05), cruise near Mach 2.8 (B06), as low as 5 m at the end (B17). Drawn, not measured: the deck, the
launcher cells, the ship, the cap's small motors, the plume sizes.

Shots (frames at 60 fps; lengths are set again once the owner's take fixes the words):
  h1a   (0-359)  the deck: an open launcher cell, a gas burst, the missile out of the canister and up on a small
                 flame; the camera tilts up after it. Noon, clear sky (the 18 DEC 2008 launch was at about noon).
  h1b   (0-539)  in the air: the missile climbs into frame vertical, the cap's side jets pitch it flat (90-230), the cap
                 is thrown off (250) and tumbles behind, the booster lights full (262) and it goes.
  h2    (0-479)  the cutaway in a 3/4 hero view: nose cone and tail nozzle in frame with the opened hull; a monotonic
                 push-in while the cut sweeps nose to tail; the key eased 20% so the spine never clips.
  thumb_flip (0) the main thumbnail base: mid-turn, cap jets glowing, dark ocean at dusk, bottom-right quiet.
No camera ever oscillates: every move is a monotonic eased key between fixed poses.
"""
import math
import os
import sys

import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import brahmos_hero as bh  # noqa: E402
from catapult_hero2 import (  # noqa: E402
    aim_cam, args, box, cyl, finish, flame_mat, keys, light, loft, mat, parent, pbr, render, setup, smooth,
    sphere, torus, track_cam, track_obj, world_hdri)

L, R = bh.L, bh.R
DECK_Z = 8.0                    # deck height above the sea, m (drawn)


# ---------------------------------------------------------------- the missile as one flying assembly
def missile(inside=False, cap=True, paint=(0.34, 0.355, 0.365)):
    """the pilot's drawn missile under one empty at its middle; returns a dict of the moving parts"""
    m_skin = bh.hull_paint("skin", paint)
    m_wing = bh.hull_paint("wingpaint", paint, seams=False)
    m_dark = mat("primer", (0.045, 0.05, 0.045), 0.55, metal=0.3)
    m_lip = mat("lip", (0.30, 0.31, 0.32), 0.3, metal=0.8)
    m_cone = mat("cone", (0.40, 0.41, 0.42), 0.32, metal=0.6)
    m_steel = mat("steel", (0.55, 0.56, 0.58), 0.3, metal=0.9)
    skin, trims = bh.airframe(m_skin, m_dark, m_lip)
    sp = bh.spike(m_cone, m_dark)
    surfaces = bh.lifting_surfaces(m_wing)
    inner = bh.insides(m_steel, m_dark) if inside else [
        cyl("nozzle", (0.06, 0, 0), R * 0.55, 0.14, m_dark, rot=(0, math.pi / 2, 0), verts=64, bevel=0.01)]
    root = bpy.data.objects.new("missile", None)
    bpy.context.collection.objects.link(root)
    root.location = (L / 2, 0, 0)
    bpy.context.view_layer.update()
    parts = [skin, sp] + trims + surfaces + inner
    out = {"root": root, "skin": skin, "spike": sp, "trims": trims, "surfaces": surfaces, "inner": inner,
           "m_skin": m_skin}
    if cap:
        out.update(nose_cap(paint))
        parts += [out["cap"]]
    # the booster plume and the small climb flame, behind the nozzle along local -x
    out["plume"], out["plume_k"] = plume("plume", (1.0, 0.62, 0.28), 60.0, 0.17, 3.2)
    out["shock"], out["shock_k"] = shock_diamonds()
    parts += [out["plume"]] + out["shock"]
    for o in parts:
        if o.parent is None:
            parent(o, root)
    return out


def nose_cap(paint):
    """an ogive lid over the intake and the spike, with two small motors and four attitude jets near its tip"""
    st = [(bh.X_LIP - 0.04, R * 0.965), (bh.X_LIP + 0.25, R * 0.92), (bh.X_LIP + 0.60, R * 0.74),
          (bh.X_LIP + 0.95, R * 0.45), (bh.X_LIP + 1.20, R * 0.16), (bh.X_LIP + 1.30, 0.01)]
    m_cap = bh.hull_paint("cappaint", (paint[0] * 0.9, paint[1] * 0.9, paint[2] * 0.92), seams=False)
    cap = loft("nose_cap", [(x, r, r, 0.0) for x, r in st], m_cap, segs=64)
    m_dark = mat("cap_motor", (0.05, 0.05, 0.055), 0.4, metal=0.7)
    jets, ks = [], []
    for k, ang in enumerate((math.pi / 2, -math.pi / 2)):   # the two small motors, flush pods on the cap's flanks
        y, z = 0.20 * math.cos(ang + math.pi / 2), 0.20 * math.sin(ang + math.pi / 2)
        pod = cyl(f"cap_pod_{k}", (bh.X_LIP + 0.45, y * 1.05, z * 1.05), 0.035, 0.22, m_dark,
                  rot=(0, math.pi / 2, 0), verts=16, bevel=0.006)
        parent(pod, cap)
    # attitude jets: short white-hot cones pointing out of the cap; which ones fire sets the pitch direction
    for k, (dy, dz) in enumerate(((0, 1), (0, -1), (1, 0), (-1, 0))):
        j, s = jet(f"cap_jet_{k}", Vector((bh.X_LIP + 0.82, dy * R * 0.62, dz * R * 0.62)), Vector((0, dy, dz)))
        j["base_scale"] = 1.0
        parent(j, cap)
        jets.append(j)
        ks.append(s)
    return {"cap": cap, "cap_jets": jets, "cap_jet_k": ks}


def jet(name, at, direction, length=0.9, r=0.05):
    """a short, hot rocket jet (white core, orange edge) leaving `at` along `direction`"""
    m, k = flame_mat(name, (1.0, 0.80, 0.55), 0.0)
    bpy.ops.mesh.primitive_cone_add(radius1=r * 0.5, radius2=r * 1.8, depth=length, vertices=24,
                                    location=at + direction.normalized() * (length / 2))
    o = bpy.context.object
    o.name = name
    o.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()
    o.data.materials.append(m)
    o.visible_shadow = False
    return o, k


def set_jet(ms, i, strength, full=90.0):
    """a cap jet's light and size together: at zero it is gone, not a dark stick"""
    ms["cap_jet_k"][i].default_value = strength
    sz = min(1.0, strength / full) ** 0.5
    ms["cap_jets"][i].scale = (max(sz, 1e-4),) * 3


def plume(name, color, strength, r0, length):
    """the rocket plume behind the nozzle: a long soft cone of light along -x, its length scaled per frame"""
    m, k = flame_mat(name, color, strength)
    bpy.ops.mesh.primitive_cone_add(radius1=r0, radius2=r0 * 2.6, depth=1.0, vertices=48)
    o = bpy.context.object
    o.name = name
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=False)
    # base at the nozzle (x = 0), opening towards -x
    o.rotation_euler = (0, -math.pi / 2, 0)
    o.location = (-0.5, 0, 0)
    o.data.materials.append(m)
    o.visible_shadow = False
    o.scale = (1, 1, length)
    o.location = (-length / 2, 0, 0)
    return o, k


def shock_diamonds():
    """three bright ellipsoids in the plume (the shock diamonds a rocket draws)"""
    out = []
    for i in range(3):
        m, k = flame_mat(f"diamond_{i}", (1.0, 0.92, 0.75), 0.0)
        o = sphere(f"diamond_{i}", (-0.55 - 0.62 * i, 0, 0), 0.11 - 0.02 * i, m, scale=(2.4, 1, 1), seg=24)
        o.visible_shadow = False
        out.append((o, k))
    return [o for o, _ in out], [k for _, k in out]


def set_plume(ms, f_len, f_str):
    """plume length (m) and strength for this frame; the diamonds follow the plume"""
    p = ms["plume"]
    p.scale = (1, 1, max(f_len, 0.001))
    p.location = (-f_len / 2 - L / 2, 0, 0)     # parented at the missile's middle: the nozzle is at local -L/2
    ms["plume_k"].default_value = f_str
    for i, (o, k) in enumerate(zip(ms["shock"], ms["shock_k"])):
        o.location = (-L / 2 - 0.45 - 0.62 * i, 0, 0)
        k.default_value = f_str * 0.6 * (1 if f_len > 1.5 + 0.6 * i else 0)


def pose(root, at, pitch):
    """missile middle at `at` (world), pitch in radians: -pi/2 nose straight up, 0 level heading +x"""
    root.location = at
    root.rotation_euler = (0, pitch, 0)


# ---------------------------------------------------------------- sea, sky, smoke
def sea(near=True, colour=(0.008, 0.030, 0.042), size=200.0):
    """the sea: a near patch from Blender's ocean simulation (deterministic in time) and a far plane with a fine
    rippled bump out to the horizon"""
    m = mat("water", colour, 0.04)
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["IOR"].default_value = 1.333
    p.inputs["Specular IOR Level"].default_value = 0.6
    nt = m.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.noise_dimensions = "4D"
    nz.inputs["Scale"].default_value = 0.35
    nz.inputs["Detail"].default_value = 8
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.35
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    far = cyl("sea_far", (0, 0, -0.05), 30000.0, 0.01, m, verts=128)
    out = {"far": far, "w": nz.inputs["W"], "ocean": None}
    if near:
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
        o = bpy.context.object
        o.name = "sea_near"
        oc = o.modifiers.new("ocean", "OCEAN")
        oc.resolution = 10
        oc.spatial_size = 60
        oc.repeat_x = oc.repeat_y = max(1, int(size / 60))
        oc.wave_scale = 0.9
        oc.choppiness = 1.1
        oc.wind_velocity = 9.0
        oc.random_seed = 7
        o.data.materials.append(m)
        for poly in o.data.polygons:
            poly.use_smooth = True
        out["ocean"] = o
    return out


def sea_frame(s, f):
    s["w"].default_value = f / 60 * 0.15
    if s["ocean"] is not None:
        s["ocean"].modifiers["ocean"].time = 1.0 + f / 60


def sea_tracked(s):
    t = [(s["w"], "default_value")]
    if s["ocean"] is not None:
        t.append((s["ocean"].modifiers["ocean"], "time"))
    return t


def smoke(name, density=0.5, color=(0.86, 0.86, 0.84)):
    """launch smoke: a unit cylinder of volume (noise-broken density, soft radial edge), placed and scaled per frame"""
    bpy.ops.mesh.primitive_cylinder_add(radius=1.0, depth=1.0, vertices=32)
    o = bpy.context.object
    o.name = name
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    v = nt.nodes.new("ShaderNodeVolumePrincipled")
    v.inputs["Color"].default_value = (*color, 1)
    v.inputs["Anisotropy"].default_value = 0.2
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.noise_dimensions = "4D"
    nz.inputs["Scale"].default_value = 2.2
    nz.inputs["Detail"].default_value = 6
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    rr = bh._math(nt, "SQRT", bh._math(nt, "ADD", bh._math(nt, "MULTIPLY", sep.outputs[0], sep.outputs[0]),
                                       bh._math(nt, "MULTIPLY", sep.outputs[1], sep.outputs[1])))
    edge = bh._math(nt, "SUBTRACT", 1.0, rr, clamp=True)
    lumpy = bh._math(nt, "MULTIPLY", bh._math(nt, "SUBTRACT", nz.outputs["Fac"], 0.35, clamp=True), 2.4)
    dens = bh._math(nt, "MULTIPLY", bh._math(nt, "MULTIPLY", edge, lumpy), density)
    nt.links.new(dens, v.inputs["Density"])
    nt.links.new(v.outputs["Volume"], nt.nodes["Material Output"].inputs["Volume"])
    o.data.materials.append(m)
    o.visible_shadow = True
    return o, nz.inputs["W"], v.inputs["Density"]


# ---------------------------------------------------------------- the ship's launcher deck (drawn, no one ship)
def deck(sc):
    m_deck = pbr("deck", "metal_plate_02", scale=1.6, tint=(0.36, 0.38, 0.40), rough=(0.45, 0.75), metal=0.25,
                 nor=0.5, grime=0.25)
    m_grey = mat("ship_grey", (0.30, 0.32, 0.34), 0.5, metal=0.2)
    m_dark = mat("cell_dark", (0.015, 0.015, 0.016), 0.7)
    m_rim = mat("cell_rim", (0.22, 0.23, 0.24), 0.35, metal=0.8)
    m_glass = mat("bridge_glass", (0.02, 0.03, 0.035), 0.05, metal=0.0)
    m_rail = mat("rail", (0.55, 0.56, 0.57), 0.35, metal=0.9)
    # the deck slab with a hull below; the launcher block of 2 x 4 cells set into it
    box("deck", (0, 0, DECK_Z - 0.15), (34, 15, 0.3), m_deck)
    hull = box("hull", (0, 0, DECK_Z / 2 - 0.3), (34, 14.6, DECK_Z - 0.4), m_grey)
    cells, lids = [], []
    for i in range(4):
        for j in range(2):
            x, y = -1.65 + i * 1.1, -0.55 + j * 1.1
            frame = box(f"cell_frame_{i}{j}", (x, y, DECK_Z + 0.04), (1.0, 1.0, 0.08), m_rim, bevel=0.01)
            cells.append(frame)
            if (i, j) == (1, 1):           # the cell that fires: open, a dark well with the canister's round mouth
                well = box("cell_well", (x, y, DECK_Z - 3.0), (0.86, 0.86, 6.0), m_dark)
                torus("canister_mouth", (x, y, DECK_Z + 0.02), 0.34, 0.025, m_rim)
                lid = box("cell_lid_open", (x, y, DECK_Z), (0.92, 0.92, 0.06), m_grey, bevel=0.01)
                lid.location = (x - 0.46, y, DECK_Z + 0.46)
                lid.rotation_euler = (0, math.radians(-100), 0)
                lids.append(lid)
                fire_xy = (x, y)
            else:
                box(f"cell_lid_{i}{j}", (x, y, DECK_Z + 0.09), (0.92, 0.92, 0.04), m_grey, bevel=0.008)
    # the cut-out in the deck for the open cell (the well shows through)
    # railings along the deck edge and a drawn superstructure behind
    for side in (-1, 1):
        for k in range(18):
            cyl(f"stanchion_{side}_{k}", (-16 + k * 1.9, side * 7.35, DECK_Z + 0.5), 0.02, 1.0, m_rail, verts=8)
        for h in (0.55, 1.0):
            cyl(f"rail_{side}_{h}", (0, side * 7.35, DECK_Z + h), 0.018, 34, m_rail, rot=(0, math.pi / 2, 0), verts=8)
    sup = box("superstructure", (-11.5, 0, DECK_Z + 3.2), (7.0, 10.0, 6.4), m_grey, bevel=0.05)
    box("bridge", (-10.8, 0, DECK_Z + 7.2), (4.6, 8.6, 1.8), m_grey, bevel=0.04)
    box("bridge_windows", (-8.48, 0, DECK_Z + 7.35), (0.04, 7.8, 0.6), m_glass)
    cyl("mast", (-11.5, 0, DECK_Z + 11.5), 0.25, 7.0, m_grey, verts=16)
    box("mast_yard", (-11.5, 0, DECK_Z + 13.2), (0.25, 4.0, 0.2), m_grey)
    box("radar_panel", (-11.5, 0, DECK_Z + 14.4), (0.2, 1.8, 1.2), m_grey, bevel=0.02)
    return fire_xy


# ---------------------------------------------------------------- H1a: out of the cell, from the deck
def build_h1a(a):
    sc, cam = setup(a, exposure=-0.3)
    world_hdri(sc, "kloofendal_43d_clear_puresky", strength=1.0, rot=math.radians(320))
    light("SUN", (0, 0, 50), (-0.55, 0.35, 0), 4.2, (1.0, 0.96, 0.9), size=0.01)
    s = sea(near=True)
    fx, fy = deck(sc)
    ms = missile()
    gas, gas_w, gas_d = smoke("eject_gas", 1.2)
    trail, trail_w, trail_d = smoke("climb_smoke", 0.6)
    lo_z = DECK_Z - L / 2 - 0.4           # the missile's middle while it sits in the canister

    def mid_z(f):
        """the middle's height: still in the cell to 60; thrown out by gas (60-84, about 30 m/s); a small motor
        carries it up from 84, gathering speed"""
        if f < 60:
            return lo_z
        t = (f - 60) / 60
        if f < 84:
            return lo_z + 30 * t - 3 * t * t
        t2 = (f - 84) / 60
        return lo_z + 30 * 0.4 - 3 * 0.16 + 18 * t2 + 22 * t2 * t2

    def frame(f):
        z = mid_z(f)
        pose(ms["root"], (fx, fy, z), -math.pi / 2)
        lit = smooth((f - 82) / 8)
        set_plume(ms, 0.2 + 2.6 * lit, 30.0 * lit)
        for i in range(4):
            set_jet(ms, i, 0.0)
        # the ejection gas: a burst out of the cell at 60, spreading and thinning
        g = smooth((f - 56) / 20)
        gas.location = (fx, fy, DECK_Z + 0.2 + 2.2 * g)
        gas.scale = (0.5 + 3.5 * g, 0.5 + 3.5 * g, 0.4 + 4.0 * g)
        gas_d.default_value = 0.0 if f < 56 else 1.2 * (1 - 0.75 * smooth((f - 70) / 200))
        gas_w.default_value = f / 60 * 0.4
        # the climb smoke: a column from the deck to the tail, widening and fading low down
        tail = z - L / 2
        h = max(tail - DECK_Z, 0.01)
        trail.location = (fx, fy, DECK_Z + h / 2)
        wide = 0.22 + 0.006 * h + 0.5 * smooth((f - 90) / 260)
        trail.scale = (wide, wide, h)
        trail_d.default_value = 0.0 if f < 84 else 0.22 * smooth((f - 84) / 20)
        trail_w.default_value = f / 60 * 0.3
        sea_frame(s, f)
        # camera: low on the deck by the next cell, 22 mm; holds on the hatch, then tilts up after the missile
        follow = smooth((f - 70) / 160)
        tz = keys(f, [(0, DECK_Z + 0.6), (60, DECK_Z + 0.9)]) * (1 - follow) + (z + 1.0) * follow
        aim_cam(cam, (fx - 4.6 + 0.7 * smooth(f / 359), fy - 3.4 + 0.5 * smooth(f / 359), DECK_Z + 1.05),
                (fx + 0.6, fy + 0.4, tz), 24)

    tracked = track_cam(cam) + track_obj(ms["root"], gas, trail, props=("location", "rotation_euler", "scale"))
    tracked += track_obj(ms["plume"], props=("location", "scale")) + track_obj(*ms["shock"], props=("location",))
    tracked += [(ms["plume_k"], "default_value"), (gas_w, "default_value"), (gas_d, "default_value"),
                (trail_w, "default_value"), (trail_d, "default_value")] + [(k, "default_value") for k in ms["shock_k"]]
    tracked += sea_tracked(s)
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- H1b: the turn in the air
H1B = {"pitch": (95, 225), "cap_off": 250, "boost": 262}


def flight_h1b(f):
    """the missile's middle and pitch in world metres: climbs vertically at about 55 m/s, pitches over by 225,
    then flies level along +x, the booster making it gain speed fast"""
    p0, p1 = H1B["pitch"]
    climb_v = 55.0
    if f <= p0:
        z = 210 + climb_v * (f - p0) / 60
        x = 0.0
    else:
        # during the pitch, speed swings from up to along +x; integrate a smooth blend (closed form, monotonic)
        t = min(f, p1) - p0
        span = p1 - p0
        u = t / span
        # path of a quarter turn of radius r = v * span / 60 / (pi/2)
        rr = climb_v * span / 60 / (math.pi / 2)
        ang = (math.pi / 2) * smooth(u)
        z = 210 + rr * math.sin(ang)
        x = rr * (1 - math.cos(ang))
        if f > p1:
            dt = (f - p1) / 60
            # level flight, accelerating once the booster lights (262): about 120 m/s^2 drawn, monotonic
            boost = max(0.0, (f - H1B["boost"]) / 60)
            x += climb_v * dt + 0.5 * 120 * boost * boost
    pitch = -math.pi / 2 + (math.pi / 2) * smooth((f - p0) / (p1 - p0))
    return Vector((x, 0, z)), pitch


def build_h1b(a, thumb=False):
    sc, cam = setup(a, exposure=-0.2 if not thumb else 0.2)
    if thumb:
        world_hdri(sc, "belfast_sunset_puresky", strength=0.6, rot=math.radians(200))
        light("SUN", (0, 0, 50), (-0.4, 0.5, 0), 1.6, (1.0, 0.55, 0.32), size=0.02)
        s = sea(near=False, colour=(0.004, 0.012, 0.02))
    else:
        world_hdri(sc, "kloofendal_43d_clear_puresky", strength=1.0, rot=math.radians(140))
        light("SUN", (0, 0, 50), (0.3, -0.2, 0), 4.2, (1.0, 0.96, 0.9), size=0.01)
        s = sea(near=False)
    ms = missile()
    trail, trail_w, trail_d = smoke("trail", 0.35)
    cap = ms["cap"]
    cap_home = cap.matrix_basis.copy()

    def frame(f):
        at, pitch = flight_h1b(f)
        pose(ms["root"], at, pitch)
        p0, p1 = H1B["pitch"]
        # small climb flame, then the full booster after the cap is gone
        full = smooth((f - H1B["boost"]) / 10)
        set_plume(ms, 1.8 + 9.0 * full, 26.0 + 70.0 * full)
        # the cap's jets: the upward-facing pair (local +z) push the nose over; on for the turn, fading at its end
        on = smooth((f - p0 + 6) / 8) * (1 - smooth((f - p1 + 12) / 14))
        for i in range(4):
            set_jet(ms, i, (90.0 if i == 0 else 0.0) * on)
        # the cap: fired off at 250, along local +x and up, tumbling; the missile then outruns it
        if f >= H1B["cap_off"]:
            t = (f - H1B["cap_off"]) / 60
            boost = max(0.0, (f - H1B["boost"]) / 60)
            dx = 6.0 * t - 0.5 * 120 * boost * boost - 4.0 * t * t
            cap.matrix_basis = Matrix.Translation((dx, 0.0, 3.2 * t - 1.5 * t * t)) @ cap_home
            cap.rotation_euler = (0.6 * t, 2.4 * t, 0.3 * t)
            set_jet(ms, 2, 140.0 * (1 - smooth(t / 0.12)), 140.0)   # the two motors' flash
            set_jet(ms, 3, 140.0 * (1 - smooth(t / 0.12)), 140.0)
        else:
            cap.matrix_basis = cap_home
        # the smoke behind: a column below the climb, bending into the level path (drawn as one stretched volume)
        tail = at - Vector((math.cos(pitch), 0, -math.sin(pitch))) * (L / 2)
        trail.location = (tail.x - 30 * smooth((f - p0) / 200), 0, (tail.z + 160) / 2)
        trail.scale = (1.4 + 3.0 * smooth(f / 539), 1.4 + 3.0 * smooth(f / 539), max(tail.z - 160, 0.5))
        trail_d.default_value = 0.35
        trail_w.default_value = f / 60 * 0.25
        sea_frame(s, f)
        if thumb:
            aim_cam(cam, (at.x + 5.5, at.y - 15.5, at.z + 7.5), (at.x + 2.2, at.y, at.z - 0.6), 45)
            return
        # camera: holds a fixed point beside the climb (the missile rises into it), pans with the turn, then lets it
        # go: monotonic eased pan and a slow pull back
        cam_loc = Vector((-26.0 + 14.0 * smooth((f - 200) / 300), -42.0 - 10.0 * smooth((f - 180) / 340),
                          214.0 + 4.0 * smooth(f / 539)))
        look = at + Vector((0, 0, 3.0)) * (1 - smooth((f - p0) / 80))
        aim_cam(cam, tuple(cam_loc), tuple(look), keys(f, [(0, 50), (230, 50), (539, 40)]))

    tracked = track_cam(cam) + track_obj(ms["root"], cap, trail)
    tracked += track_obj(ms["plume"], props=("location", "scale")) + track_obj(*ms["shock"], props=("location",))
    tracked += [(ms["plume_k"], "default_value"), (trail_w, "default_value"), (trail_d, "default_value")]
    tracked += [(k, "default_value") for k in ms["cap_jet_k"] + ms["shock_k"]] + sea_tracked(s)
    if thumb:
        a.frames = "160-160"
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- H2: the cutaway, 3/4 hero view
def build_h2(a):
    """bh.build_xray with the hero camera and the key eased 20% (the owner's two v2 upgrades)"""
    bh_cam = {}

    def hero_cam(cam, f):
        # from ahead and to the side, high: the nose cone, the open hull and the tail nozzle all in frame; one
        # monotonic push-in while the cut runs, settling as it reaches the tail
        u = smooth(f / 479)
        loc = Vector((L + 2.4 - 0.8 * u, 4.6 - 0.9 * u, 2.3 - 0.4 * u))
        aim = Vector((L * 0.50 - 0.4 * u, 0, -0.05))
        aim_cam(cam, tuple(loc), tuple(aim), 26 + 3 * u)

    bh_cam["fn"] = hero_cam
    bh.build_xray(a, cam_fn=hero_cam, key_scale=0.8, hdri=0.04)


SHOTS = {"h1a": build_h1a, "h1b": build_h1b, "h2": build_h2,
         "thumb_flip": lambda a: build_h1b(a, thumb=True)}


def main():
    a = args()
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
