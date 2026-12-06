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
  h1a   (0-239)  the deck: an open launcher cell, a gas burst, the missile out of the canister and up on a small
                 flame; the camera tilts up after it and lets it climb out of frame. Noon, clear sky (the 18 DEC 2008 launch was at about noon).
  h1b   (0-399)  in the air: the missile climbs into frame vertical, the cap's side jets pitch it flat (90-230), the cap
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
import catapult_hero2 as ch2  # noqa: E402
from catapult_hero2 import (  # noqa: E402
    aim_cam, args, box, cyl, finish, flame_mat, keys, light, loft, mat, parent, pbr, render, setup, smooth,
    sphere, torus, track_cam, track_obj, world_hdri)

L, R = bh.L, bh.R
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DECK_Z = 8.0                    # deck height above the sea, m (drawn)


# ---------------------------------------------------------------- the missile as one flying assembly
# ---------------------------------------------------------------- film clips (--clip, scripts/brahmos_edl.py)
CLIP = {}       # the edit-list clip being rendered; builders read its variant and its film-frame schedules
ANCHORS = {}    # label name -> a function giving its world point now; projected every frame for Remotion's labels
TRACK = {}


def monotone(pts):
    """a smooth, never-reversing curve through (x, y) points (Fritsch-Carlson), straight beyond the ends: a scene's
    own time as a function of the film's frame, so a shot slows into the word that names its moment"""
    xs = [float(x) for x, _ in pts]
    ys = [float(y) for _, y in pts]
    n = len(xs)
    d = [(ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) for i in range(n - 1)]
    m = [d[0]] + [0.0 if d[i - 1] * d[i] <= 0 else (d[i - 1] + d[i]) / 2 for i in range(1, n - 1)] + [d[-1]]
    for i in range(n - 1):
        if d[i] == 0:
            m[i] = m[i + 1] = 0.0
            continue
        a_, b_ = m[i] / d[i], m[i + 1] / d[i]
        h = a_ * a_ + b_ * b_
        if h > 9:
            t = 3 / math.sqrt(h)
            m[i], m[i + 1] = t * a_ * d[i], t * b_ * d[i]

    def f(x):
        if x <= xs[0]:
            return ys[0] + m[0] * (x - xs[0])
        if x >= xs[-1]:
            return ys[-1] + m[-1] * (x - xs[-1])
        i = max(k for k in range(n - 1) if xs[k] <= x)
        hh = xs[i + 1] - xs[i]
        t = (x - xs[i]) / hh
        return (ys[i] * (2 * t ** 3 - 3 * t * t + 1) + hh * m[i] * (t ** 3 - 2 * t * t + t)
                + ys[i + 1] * (-2 * t ** 3 + 3 * t * t) + hh * m[i + 1] * (t ** 3 - t * t))
    return f


def anchor(name, fn):
    if CLIP:
        ANCHORS[name] = fn


def ob(name):
    return bpy.data.objects[name]


def wpos(name, off=(0, 0, 0)):
    return lambda: ob(name).matrix_world @ Vector(off)


def wcentre(name):
    """the middle of an object's bounds, in the world, now"""
    def f():
        o = ob(name)
        c = sum((Vector(b) for b in o.bound_box), Vector()) / 8
        return o.matrix_world @ c
    return f


def fixed(*co):
    return lambda: Vector(co)


def on_frame(f):
    from bpy_extras.object_utils import world_to_camera_view
    sc = bpy.context.scene
    bpy.context.view_layer.update()      # the camera was just moved: its matrix_world is stale until the update
    for k, fn in ANCHORS.items():
        c = world_to_camera_view(sc, sc.camera, fn())
        TRACK.setdefault(k, {})[f] = [round(c.x, 4), round(1 - c.y, 4), 1 if c.z > 0 else 0]


def cam_path(f, ks):
    """camera keys [(film frame, loc, aim, lens)] in the edit list; eased between keys"""
    loc = keys(f, [(k[0], tuple(k[1])) for k in ks])
    aim = keys(f, [(k[0], tuple(k[2])) for k in ks])
    return loc, aim, keys(f, [(k[0], k[3]) for k in ks])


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
    """a short, hot rocket jet leaving `at` along `direction`: brightest at the motor, fading along its length and
    towards its edges, so it reads as gas, not a solid blade"""
    m, k = flame_mat(name, (1.0, 0.80, 0.55), 0.0)
    fade_along(m, 1.7)
    bpy.ops.mesh.primitive_cone_add(radius1=r * 0.5, radius2=r * 1.8, depth=length, vertices=24,
                                    location=at + direction.normalized() * (length / 2))
    o = bpy.context.object
    o.name = name
    o.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()
    o.data.materials.append(m)
    o.visible_shadow = False
    return o, k


def fade_along(m, power):
    """a flame cone's light: brightest at its base (the nozzle), fading along its length and towards its edges"""
    nt = m.node_tree
    mx = next(n for n in nt.nodes if n.type == "MIX_SHADER")
    lw = next(n for n in nt.nodes if n.type == "LAYER_WEIGHT")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    fade = bh._math(nt, "POWER", bh._math(nt, "SUBTRACT", 1.0, sep.outputs[2], clamp=True), power)
    core = bh._math(nt, "SUBTRACT", 1.0, lw.outputs["Facing"], clamp=True)
    nt.links.new(bh._math(nt, "SUBTRACT", 1.0, bh._math(nt, "MULTIPLY", core, fade), clamp=True), mx.inputs["Fac"])


def set_jet(ms, i, strength, full=90.0):
    """a cap jet's light and size together: at zero it is gone, not a dark stick"""
    ms["cap_jet_k"][i].default_value = strength
    sz = min(1.0, strength / full) ** 0.5
    ms["cap_jets"][i].scale = (max(sz, 1e-4),) * 3


def plume(name, color, strength, r0, length):
    """the rocket plume behind the nozzle: a long soft cone of light along -x, its length scaled per frame"""
    m, k = flame_mat(name, color, strength)
    fade_along(m, 0.8)
    # open ends: a capped cone shows its end as a glowing disc ("a bulb") when seen from ahead or behind
    bpy.ops.mesh.primitive_cone_add(radius1=r0, radius2=r0 * 2.6, depth=1.0, vertices=48, end_fill_type="NOTHING")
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
    # parented with the parent inverse kept, so the plume's own coordinates are the drawn missile's: nozzle at x = 0
    p.location = (-f_len / 2, 0, 0)
    ms["plume_k"].default_value = f_str
    for i, (o, k) in enumerate(zip(ms["shock"], ms["shock_k"])):
        o.location = (-0.45 - 0.62 * i, 0, 0)
        k.default_value = f_str * 0.6 * min(1.0, f_len / 7.0) * (1 if f_len > 1.5 + 0.6 * i else 0)


def pose(root, at, pitch):
    """missile middle at `at` (world), pitch in radians: -pi/2 nose straight up, 0 level heading +x"""
    root.location = at
    root.rotation_euler = (0, pitch, 0)


# ---------------------------------------------------------------- sea, sky, smoke
def sea(near=True, colour=(0.008, 0.030, 0.042), size=200.0, rough=0.04):
    """the sea: a near patch from Blender's ocean simulation (deterministic in time) and a far plane with a fine
    rippled bump out to the horizon"""
    m = mat("water", colour, rough)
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


def aerial_sea(s, haze=(0.70, 0.77, 0.85), radius=200000.0):
    """the far sea seen from kilometres up (h4): swells and wind streaks big enough to read from height, and a haze
    that thickens with distance into the sky's colour, so the sea meets the sky at a soft horizon, not a flat edge"""
    far = s["far"]
    far.scale = (radius / 30000.0, radius / 30000.0, 1.0)
    nt = far.data.materials[0].node_tree
    p = nt.nodes["Principled BSDF"]
    out = nt.nodes["Material Output"]
    small = p.inputs["Normal"].links[0].from_node            # the near ripple bump
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.0, 3.5, 1.0)       # swells stretched across the wind
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    big = nt.nodes.new("ShaderNodeTexNoise")
    big.noise_dimensions = "4D"
    big.inputs["Scale"].default_value = 0.012 * (30000.0 / radius) * 6.6
    big.inputs["Detail"].default_value = 10
    big.inputs["Roughness"].default_value = 0.62
    nt.links.new(mp.outputs["Vector"], big.inputs["Vector"])
    b2 = nt.nodes.new("ShaderNodeBump")
    b2.inputs["Strength"].default_value = 1.0
    nt.links.new(big.outputs["Fac"], b2.inputs["Height"])
    nt.links.new(small.outputs["Normal"], b2.inputs["Normal"])
    nt.links.new(b2.outputs["Normal"], p.inputs["Normal"])
    p.inputs["Roughness"].default_value = 0.12               # a broad sun glitter from height
    p.inputs["Specular IOR Level"].default_value = 0.35      # the bright sky's sheen washed the swells out
    tint = nt.nodes.new("ShaderNodeMapRange")                # wind patches: darker and lighter water
    nt.links.new(big.outputs["Fac"], tint.inputs["Value"])
    tint.inputs["From Min"].default_value, tint.inputs["From Max"].default_value = 0.35, 0.65
    ramp = nt.nodes.new("ShaderNodeMix")
    ramp.data_type = "RGBA"
    ramp.inputs["A"].default_value = (0.004, 0.018, 0.030, 1)
    ramp.inputs["B"].default_value = (0.014, 0.046, 0.066, 1)
    nt.links.new(tint.outputs["Result"], ramp.inputs["Factor"])
    nt.links.new(ramp.outputs["Result"], p.inputs["Base Color"])
    cd = nt.nodes.new("ShaderNodeCameraData")
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 3500.0, 140000.0
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = 0.0, 1.0
    mr.interpolation_type = "SMOOTHSTEP"
    nt.links.new(cd.outputs["View Distance"], mr.inputs["Value"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*haze, 1)
    em.inputs["Strength"].default_value = 1.0
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(mr.outputs["Result"], mx.inputs["Fac"])
    nt.links.new(p.outputs["BSDF"], mx.inputs[1])
    nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    s["w_big"] = big.inputs["W"]


def sea_frame(s, f):
    s["w"].default_value = f / 60 * 0.15
    if s["ocean"] is not None:
        s["ocean"].modifiers["ocean"].time = 1.0 + f / 60


def sea_tracked(s):
    t = [(s["w"], "default_value")]
    if s["ocean"] is not None:
        t.append((s["ocean"].modifiers["ocean"], "time"))
    return t


def smoke(name, density=0.5, color=(0.86, 0.86, 0.84), per_object=False):
    """launch smoke: a unit cylinder of volume (noise-broken density, soft radial edge), placed and scaled per frame;
    per_object: the density is also multiplied by the object's colour (red), so copies can fade one by one"""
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
    if per_object:
        oi = nt.nodes.new("ShaderNodeObjectInfo")
        sc_ = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(oi.outputs["Color"], sc_.inputs[0])
        dens = bh._math(nt, "MULTIPLY", dens, sc_.outputs[0])
    nt.links.new(dens, v.inputs["Density"])
    nt.links.new(v.outputs["Volume"], nt.nodes["Material Output"].inputs["Volume"])
    o.data.materials.append(m)
    o.visible_shadow = True
    return o, nz.inputs["W"], v.inputs["Density"]


def smoke_skin(name, density=0.8, color=(0.90, 0.90, 0.88), world=False):
    """a smoke trail drawn as a soft surface, not a volume (a volume trail cost minutes a frame): an open tube whose
    opacity falls off towards its silhouette and is broken by moving noise; the object colour (red) fades it"""
    bpy.ops.mesh.primitive_cylinder_add(radius=1.0, depth=1.0, vertices=24, end_fill_type="NOTHING")
    o = bpy.context.object
    o.name = name
    for poly in o.data.polygons:
        poly.use_smooth = True
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = 1.0
    bsdf.inputs["Specular IOR Level"].default_value = 0.0
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.5
    core = bh._math(nt, "POWER", bh._math(nt, "SUBTRACT", 1.0, lw.outputs["Facing"], clamp=True), 1.8)
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.noise_dimensions = "4D"
    nz.inputs["Detail"].default_value = 5
    if world:   # a trail of sliding segments: the smoke stays where it was made (object coords stretched each frame)
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        nz.inputs["Scale"].default_value = 1.6
        nt.links.new(geo.outputs["Position"], nz.inputs["Vector"])
    else:
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nz.inputs["Scale"].default_value = 2.5
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    lumpy = bh._math(nt, "MULTIPLY", bh._math(nt, "SUBTRACT", nz.outputs["Fac"], 0.25, clamp=True), 1.9)
    oi = nt.nodes.new("ShaderNodeObjectInfo")
    sep = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(oi.outputs["Color"], sep.inputs[0])
    alpha = bh._math(nt, "MULTIPLY", bh._math(nt, "MULTIPLY", bh._math(nt, "MULTIPLY", core, lumpy), density),
                     sep.outputs[0], clamp=True)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(alpha, mx.inputs["Fac"])
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], mx.inputs[2])
    nt.links.new(mx.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
    o.data.materials.append(m)
    o.visible_shadow = False
    return o, nz.inputs["W"]


def trail(name, n, density=0.8):
    """a smoke trail as n short soft segments sharing one material, each placed along the missile's past path"""
    o0, w = smoke_skin(f"{name}_0", density, world=True)
    segs = [o0]
    for k in range(1, n):
        o = o0.copy()
        o.name = f"{name}_{k}"
        bpy.context.scene.collection.objects.link(o)
        segs.append(o)
    return segs, w


def place_seg(o, p0, p1, r, k):
    d = p1 - p0
    o.location = (p0 + p1) / 2
    # the shortest turn from +z, kept compatible with last frame's angles: rotations are keyed every frame for motion
    # blur, and to_track_quat is degenerate straight up (its angles jumped, and the blur smeared a segment into a ribbon)
    q = Vector((0, 0, 1)).rotation_difference(d if d.length > 1e-4 else Vector((0, 0, 1)))
    o.rotation_euler = q.to_euler("XYZ", o.rotation_euler)
    o.scale = (r, r, max(d.length * 1.25, 0.05))
    o.color = (k, k, k, 1)


SUN_DIR = Vector((0.44, -0.58, 0.68)).normalized()   # noon sun, behind the cameras of H1 (matches the HDRI's sun)
SUN_HDRI_ROT = math.radians(17)                        # puts kloofendal_43d's sun disc on SUN_DIR


def noon(sc):
    world_hdri(sc, "kloofendal_43d_clear_puresky", strength=1.0, rot=SUN_HDRI_ROT)
    loc = Vector((0, 0, 50))
    light("SUN", tuple(loc), tuple(loc - SUN_DIR), 4.2, (1.0, 0.96, 0.9), size=0.01)


# ---------------------------------------------------------------- the ship's launcher deck (drawn, no one ship)
def deck(sc):
    m_deck = pbr("deck", "metal_plate_02", scale=1.6, tint=(0.46, 0.55, 0.68), rough=(0.45, 0.75), metal=0.25,
                 nor=0.5, grime=0.25)
    m_grey = mat("ship_grey", (0.30, 0.32, 0.34), 0.5, metal=0.2)
    m_dark = mat("cell_dark", (0.015, 0.015, 0.016), 0.7)
    m_rim = mat("cell_rim", (0.22, 0.23, 0.24), 0.35, metal=0.8)
    m_glass = mat("bridge_glass", (0.02, 0.03, 0.035), 0.05, metal=0.0)
    m_rail = mat("rail", (0.55, 0.56, 0.57), 0.35, metal=0.9)
    # the cell lids: worn deck-grey plate (not flat white tiles), each with a yellow-and-black hazard border
    m_lid = pbr("cell_lid", "metal_plate_02", scale=0.9, tint=(0.40, 0.46, 0.54), rough=(0.4, 0.7), metal=0.3,
                nor=0.7, grime=0.3)
    m_haz = mat("hazard", (0.80, 0.56, 0.04), 0.5)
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
                lid = box("cell_lid_open", (x, y, DECK_Z), (0.92, 0.92, 0.06), m_lid, bevel=0.01)
                lid.location = (x - 0.46, y, DECK_Z + 0.46)
                lid.rotation_euler = (0, math.radians(-100), 0)
                lids.append(lid)
                fire_xy = (x, y)
            else:
                box(f"cell_lid_{i}{j}", (x, y, DECK_Z + 0.09), (0.92, 0.92, 0.04), m_lid, bevel=0.008)
                for k, (dx, dy, sx, sy) in enumerate(((0, 0.43, 0.86, 0.04), (0, -0.43, 0.86, 0.04),
                                                      (0.43, 0, 0.04, 0.86), (-0.43, 0, 0.04, 0.86))):
                    box(f"haz_{i}{j}_{k}", (x + dx, y + dy, DECK_Z + 0.112), (sx, sy, 0.004), m_haz)
    # the cut-out in the deck for the open cell (the well shows through)
    # railings along the deck edge and a drawn superstructure behind
    for side in (-1, 1):
        for k in range(18):
            cyl(f"stanchion_{side}_{k}", (-16 + k * 1.9, side * 7.35, DECK_Z + 0.5), 0.02, 1.0, m_rail, verts=8)
        for h in (0.55, 1.0):
            cyl(f"rail_{side}_{h}", (0, side * 7.35, DECK_Z + h), 0.018, 34, m_rail, rot=(0, math.pi / 2, 0), verts=8)
    m_sup = pbr("ship_side", "metal_plate_02", scale=0.8, tint=(0.50, 0.62, 0.80), rough=(0.45, 0.7), metal=0.2,
                nor=0.6, grime=0.25)
    m_door = mat("door", (0.16, 0.17, 0.18), 0.45, metal=0.3)
    box("superstructure", (-11.5, 0, DECK_Z + 3.2), (7.0, 10.0, 6.4), m_sup, bevel=0.05)
    box("bridge", (-10.8, 0, DECK_Z + 7.2), (4.6, 8.6, 1.8), m_sup, bevel=0.04)
    box("bridge_windows", (-8.48, 0, DECK_Z + 7.35), (0.04, 7.8, 0.6), m_glass)
    # what a ship's front face carries: two watertight doors with frames, a row of portholes on each deck level,
    # horizontal stiffener lips, a ladder and the side windows of the bridge
    for k, y in enumerate((-2.6, 2.6)):
        box(f"door_{k}", (-7.99, y, DECK_Z + 1.0), (0.04, 0.8, 1.8), m_door, bevel=0.06)
        box(f"door_frame_{k}", (-7.985, y, DECK_Z + 1.0), (0.03, 0.95, 1.95), m_sup, bevel=0.03)
    for lvl, z in enumerate((DECK_Z + 2.4, DECK_Z + 4.6)):
        for k in range(7):
            y = -4.2 + k * 1.4
            cyl(f"port_{lvl}_{k}", (-7.98, y, z), 0.16, 0.05, m_glass, rot=(0, math.pi / 2, 0), verts=24)
            torus(f"port_rim_{lvl}_{k}", (-7.96, y, z), 0.17, 0.02, m_rail, rot=(0, math.pi / 2, 0))
        for k in range(5):
            x = -14.5 + k * 1.5
            cyl(f"sport_{lvl}_{k}", (x, -5.02, z), 0.16, 0.05, m_glass, rot=(math.pi / 2, 0, 0), verts=24)
            torus(f"sport_rim_{lvl}_{k}", (x, -5.04, z), 0.17, 0.02, m_rail, rot=(math.pi / 2, 0, 0))
    for z in (DECK_Z + 3.4, DECK_Z + 5.9):
        box(f"lip_f_{z}", (-7.96, 0, z), (0.10, 10.0, 0.06), m_sup)
        box(f"lip_s_{z}", (-11.5, -5.03, z), (7.0, 0.10, 0.06), m_sup)
    for k in range(12):
        cyl(f"ladder_rung_{k}", (-7.92, 4.3, DECK_Z + 0.3 + k * 0.3), 0.015, 0.45, m_rail, rot=(math.pi / 2, 0, 0),
            verts=8)
    for side in (-1, 1):
        cyl(f"ladder_rail_{side}", (-7.92, 4.3 + side * 0.22, DECK_Z + 2.0), 0.02, 4.0, m_rail, verts=8)
    box("bridge_side_windows", (-10.8, -4.32, DECK_Z + 7.35), (3.8, 0.04, 0.6), m_glass)
    cyl("mast", (-11.5, 0, DECK_Z + 11.5), 0.25, 7.0, m_grey, verts=16)
    box("mast_yard", (-11.5, 0, DECK_Z + 13.2), (0.25, 4.0, 0.2), m_grey)
    box("radar_panel", (-11.5, 0, DECK_Z + 14.4), (0.2, 1.8, 1.2), m_grey, bevel=0.02)
    return fire_xy


# ---------------------------------------------------------------- H1a: out of the cell, from the deck
def build_h1a(a):
    sc, cam = setup(a, exposure=-0.3)
    noon(sc)
    s = sea(near=False)
    fx, fy = deck(sc)
    ms = missile()
    gas, gas_w, gas_d = smoke("eject_gas", 1.2)
    trail, trail_w, trail_d = smoke("climb_smoke", 0.6)
    lo_z = DECK_Z - L / 2 - 1.2           # the missile's middle while it sits in the canister

    def mid_z(f):
        """the middle's height: still in the cell to 60; thrown clear by the gas (60-96, slowing as it rises 10 m);
        the motor lights at 92 and carries it up from 96 at about 15 m/s^2 (drawn)"""
        if f < 60:
            return lo_z
        if f < 96:
            u = (f - 60) / 36
            return lo_z + 10.0 * (1 - (1 - u) ** 2) * 0.85 + 1.5 * u
        t = (f - 96) / 60
        return lo_z + 10.0 + 3.0 * t + 7.5 * t * t

    def frame(f):
        z = mid_z(f)
        pose(ms["root"], (fx, fy, z), -math.pi / 2)
        lit = smooth((f - 90) / 8)
        set_plume(ms, 0.2 + 2.6 * lit, 14.0 * lit)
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
        trail_d.default_value = 0.0 if f < 92 else 0.22 * smooth((f - 92) / 20)
        trail_w.default_value = f / 60 * 0.3
        sea_frame(s, f)
        # camera: forward of the cell by the port rail, 35 mm, looking aft across it (the bridge and mast behind, the
        # sea to the side); holds on the hatch, then tilts up after the missile to about 58 degrees and lets it climb
        # out of the top of the frame (the cut to h1b); a slow creep in, monotonic
        cx, cy, cz = fx + 7.0 - 0.8 * smooth(f / 239), -6.6 + 0.3 * smooth(f / 239), DECK_Z + 1.7
        dist = math.hypot(fx - cx, fy - cy)
        want = math.atan2(max(z + 2.0 - cz, 0.0), dist)
        follow = smooth((f - 64) / 40)
        el = min(keys(f, [(0, math.radians(-2)), (60, math.radians(1))]) * (1 - follow) + want * follow,
                 math.radians(58))
        aim_cam(cam, (cx, cy, cz), (fx, fy, cz + dist * math.tan(el)), 35)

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
    sc, cam = setup(a, exposure=-0.2 if not thumb else -0.1)
    if thumb:
        world_hdri(sc, "belfast_sunset_puresky", strength=0.28, rot=math.radians(200))
        light("SUN", (0, 0, 50), (-0.4, 0.5, 0), 2.6, (1.0, 0.55, 0.32), size=0.02)
        s = sea(near=False, colour=(0.002, 0.006, 0.010), rough=0.18)
    else:
        noon(sc)
        s = sea(near=False)
    ms = missile()
    segs, trail_w = trail("trail", 48, 0.8)
    cap = ms["cap"]
    anchor("cap", wcentre(cap.name))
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
        # the smoke behind: segments along the past path of the tail, widening and thinning with age
        def tail_at(g):
            p, pt = flight_h1b(g)
            return p - Vector((math.cos(pt), 0, -math.sin(pt))) * (L / 2 + 0.6)
        step = 5
        for k, o in enumerate(segs):
            g0, g1 = f - k * step, f - (k + 1) * step
            q0, q1 = tail_at(g0), tail_at(g1)
            age = k * step
            emit = 0.55 + 0.45 * smooth((g0 - H1B["boost"]) / 12)
            fade = max(0.0, 1 - age / (len(segs) * step)) ** 1.3
            place_seg(o, q0, q1, 0.32 + 0.016 * age, emit * fade * smooth((q1.z - 20.0) / 8.0))
        trail_w.default_value = f / 60 * 0.25
        sea_frame(s, f)
        if CLIP.get("variant") == "close":
            # the nose close: from the side and a little below the climb, the cap and its jets large in frame
            fwd = Vector((math.cos(pitch), 0, -math.sin(pitch)))
            nose = at + fwd * (L / 2)
            aim_cam(cam, tuple(at + Vector((1.5, -14.0, 1.0))), tuple(nose - fwd * 1.3), 55)
            return
        if thumb:
            set_jet(ms, 0, 60.0)
            ms["cap_jets"][0].scale = (1.6, 1.6, 1.9)
            aim_cam(cam, (at.x + 2.0, at.y - 21.0, at.z + 13.0), (at.x + 1.8, at.y, at.z + 0.6), 45)
            return
        # camera: a crane rising beside the climb (the horizon low, the sea below), settling as the turn starts; then
        # a tracking long lens that pans and zooms with the missile as it goes (each move monotonic and eased)
        cam_loc = Vector((-18.0 + 10.0 * smooth((f - 120) / 300), -34.0 - 6.0 * smooth((f - 150) / 340),
                          keys(f, [(0, 132.0), (115, 206.0), (330, 296.0)])))   # level with the path, a touch above
        look = at + Vector((0, 0, 1.5)) * (1 - smooth((f - p0) / 80)) + Vector((4.0, 0, 0)) * smooth((f - p1) / 60)
        aim_cam(cam, tuple(cam_loc), tuple(look), keys(f, [(0, 38), (230, 42), (399, 110)]))

    tracked = track_cam(cam) + track_obj(ms["root"], cap, *segs, props=("location", "rotation_euler", "scale"))
    tracked += [(o, "color") for o in segs] + [(j, "scale") for j in ms["cap_jets"]]
    tracked += track_obj(ms["plume"], props=("location", "scale")) + track_obj(*ms["shock"], props=("location",))
    tracked += [(ms["plume_k"], "default_value"), (trail_w, "default_value")]
    tracked += [(k, "default_value") for k in ms["cap_jet_k"] + ms["shock_k"]] + sea_tracked(s)
    if thumb:
        a.frames = "160-160"
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- H2: the cutaway, 3/4 hero view
ROOMS = {"seeker": (bh.Z_SEEK, "seek"), "warhead": (bh.Z_WAR, "war"), "fuel": (bh.Z_FUEL, "fuel"),
         "chamber": (bh.Z_CHAM, "cham"), "booster": ((0.25, 2.3), "boost")}
ROOM_COL = {"seek": (0.15, 0.55, 1.0), "war": (1.0, 0.45, 0.05), "fuel": (0.10, 0.95, 0.45),
            "cham": (1.0, 0.15, 0.10), "boost": (1.0, 0.85, 0.10)}


def room_glow():
    """the Telly way of naming a part: the room the voice names lights up in its own colour, a translucent glowing
    sleeve inside the hull, on from its label's word to the end of its window (CLIP["labels"], film frames)"""
    sleeves = []
    for key, text, f0, f1 in CLIP.get("labels", []):
        (xa, xb), z = ROOMS[key]
        r = R - 0.035 if z != "boost" else 0.17
        m_, k_, a_ = glow_mat(f"room_{key}", ROOM_COL[z], 2.2, 0.0)
        o = cyl(f"room_{key}", ((xa + xb) / 2, 0, 0), r, (xb - xa) - 0.04, m_, rot=(0, math.pi / 2, 0), verts=96)
        o.visible_shadow = False
        sleeves.append((f0, f1, k_, a_))

    def frame(f):
        for f0, f1, k_, a_ in sleeves:
            on = smooth((f - f0) / 14) * (1 - smooth((f - f1 + 20) / 20))
            a_.default_value = 0.55 * on
            k_.default_value = 2.2 * on

    tracked = [(k_, "default_value") for *_, k_, a_ in sleeves] + [(a_, "default_value") for *_, a_ in sleeves]
    return frame, tracked


def build_h2(a):
    """bh.build_xray with the hero camera and the key eased 20% (the owner's two v2 upgrades)"""
    bh_cam = {}

    def hero_cam(cam, f):
        # from ahead and to the side, high: the nose cone, the open hull and the tail nozzle all in frame; one
        # monotonic push-in while the cut runs, settling as it reaches the tail
        u = smooth(f / 479)
        loc = Vector((L + 2.3 - 0.4 * u, 5.2 - 0.5 * u, 2.2 - 0.2 * u))
        aim = Vector((L * 0.52 - 0.2 * u, 0, -0.2))
        aim_cam(cam, tuple(loc), tuple(aim), 30)

    bh_cam["fn"] = hero_cam
    if CLIP.get("variant") in ("walk", "hero"):
        # the film's walk along the missile: camera and cut on the edit list's film-frame schedule (its words)
        cams, cuts = CLIP["cam"], CLIP["cut"]
        for k, zone in (("seeker", bh.Z_SEEK), ("warhead", bh.Z_WAR), ("fuel", bh.Z_FUEL), ("chamber", bh.Z_CHAM)):
            anchor(k, fixed((zone[0] + zone[1]) / 2, 0, 0.0))
        anchor("booster", fixed(1.1, 0, 0.0))
        anchor("nose", fixed(L, 0, -0.30))
        anchor("tail", fixed(0.0, 0, -0.30))

        def walk_cam(cam, f):
            loc, aim, lens = cam_path(f, cams)
            aim_cam(cam, loc, aim, lens)

        bh.build_xray(a, cam_fn=walk_cam, key_scale=0.8, hdri=0.04, cut_fn=lambda f: keys(f, [tuple(c) for c in cuts]),
                      extra=room_glow)
        return
    bh.build_xray(a, cam_fn=hero_cam, key_scale=0.8, hdri=0.04)


# ---------------------------------------------------------------- thumbnails from the film's own shots
# shot: (frame, camera, aim, lens). The bottom-right quarter stays quiet for the words; no photo, no AI image.
THUMBS = {"thumb_inside": (700, (L + 0.6, 3.3, 1.7), (L * 0.42, 0, -0.25), 30),     # H3, the ramjet lit
          "thumb_engines": (200, (7.4, 5.6, 2.3), (3.2, 0, -0.7), 30)}            # H4, the booster burning in the ramjet


def thumb_cam(a, cam):
    if a.shot in THUMBS:
        _, loc, aim, lens = THUMBS[a.shot]
        aim_cam(cam, loc, aim, lens)


def thumb_shot(build):
    def run(a):
        f = THUMBS[a.shot][0]
        a.frames = f"{f}-{f}"
        build(a)
    return run


# ---------------------------------------------------------------- H3: the ramjet, air as the compressor
H3 = {"len": 900, "ignite": 570}
TAN_SHOCK = 0.30 / (L - bh.X_LIP + 0.02)          # the drawn shock cone: from the spike tip to just outside the lip


def ghost(o, name="ghost"):
    """an x-ray ghost of a part the air path runs past: mostly transparent, a faint cool edge"""
    m = bpy.data.materials.get(name)
    if m is None:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Color"].default_value = (0.35, 0.55, 0.85, 1)
        em.inputs["Strength"].default_value = 0.35
        tr = nt.nodes.new("ShaderNodeBsdfTransparent")
        lw = nt.nodes.new("ShaderNodeLayerWeight")
        lw.inputs["Blend"].default_value = 0.25
        mx = nt.nodes.new("ShaderNodeMixShader")
        nt.links.new(bh._math(nt, "SUBTRACT", 1.0, lw.outputs["Facing"]), mx.inputs["Fac"])
        nt.links.new(em.outputs[0], mx.inputs[1])
        nt.links.new(tr.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], out.inputs["Surface"])
    o.data.materials.clear()
    o.data.materials.append(m)
    o.visible_shadow = False


def stream_path(q, ang, x_end=-1.6):
    """one streamline of the drawn air path, as (x, r) samples: from ahead of the nose, through the shock cone, into
    the annular intake, down the central duct, into the chamber and out of the nozzle. q in 0..1 picks the line's
    place across the stream tube; the speeds are relative (1 = flight speed), for the dash motion only."""
    r_far = 0.05 + q * 0.24
    x_s = L - r_far / TAN_SHOCK
    r_ann = 0.185 + q * 0.08
    r_duct = 0.025 + q * 0.085
    r_ch = 0.04 + q * 0.17
    r_noz = 0.03 + q * 0.11
    pts = []

    def ease(a, b, u):
        return a + (b - a) * smooth(u)
    xs = [L + 3.2 - i * 0.02 for i in range(int((L + 3.2 - x_end) / 0.02) + 1)]
    for x in xs:
        if x >= x_s:
            r, v = r_far, 1.0
        elif x >= bh.X_LIP - 0.05:
            u = (x_s - x) / max(x_s - (bh.X_LIP - 0.05), 1e-3)
            r, v = ease(r_far, r_ann, u), ease(0.62, 0.5, u)
        elif x >= bh.X_LIP - 0.5:
            r, v = r_ann, 0.5
        elif x >= bh.Z_FUEL[1] + 0.1:
            u = (bh.X_LIP - 0.5 - x) / (bh.X_LIP - 0.5 - bh.Z_FUEL[1] - 0.1)
            r, v = ease(r_ann, r_duct, u), ease(0.5, 0.36, u)
        elif x >= bh.Z_CHAM[1] + 0.05:
            r, v = r_duct, 0.34
        elif x >= 1.9:
            u = (bh.Z_CHAM[1] + 0.05 - x) / (bh.Z_CHAM[1] + 0.05 - 1.9)
            r, v = ease(r_duct, r_ch, u), ease(0.34, 0.3, u)
        elif x >= 0.5:
            r, v = r_ch, 0.3
        elif x >= 0.06:
            u = (0.5 - x) / 0.44
            r, v = ease(r_ch, r_noz, u), ease(0.3, 0.9, u)
        else:
            u = min(1.0, -x / 1.0)
            r, v = r_noz * (1 + 0.5 * u), ease(0.9, 1.4, u)
        pts.append((x, r, v))
    return pts


def stream_tube(name, q, ang, mat_, radius=0.0045, travel=8.4):
    """a thin tube along stream_path with two UV maps: flow = (tau, temperature), zone = (behind the injectors, q);
    tau is the time of flight in seconds of screen time, scaled so the front reaches the nozzle in `travel` s"""
    import bmesh
    pts = stream_path(q, ang)
    # time of flight: sum of ds / v, normalised
    tau = [0.0]
    for (x0, r0, v0), (x1, r1, v1) in zip(pts, pts[1:]):
        ds = math.hypot(x1 - x0, r1 - r0)
        tau.append(tau[-1] + ds / (0.5 * (v0 + v1)))
    i_noz = next(i for i, (x, _, _) in enumerate(pts) if x < 0.06)
    k = travel / tau[i_noz]
    tau = [t * k for t in tau]
    temp = []
    for x, r, v in pts:
        temp.append(min(1.0, max(0.0, (1.0 - v) / 0.7)))      # slower = more squeezed = warmer, in this drawing
    bm = bmesh.new()
    uv_f = bm.loops.layers.uv.new("flow")
    uv_z = bm.loops.layers.uv.new("zone")
    ca, sa = math.cos(ang), math.sin(ang)
    n = 6
    rings = []
    for i, (x, r, v) in enumerate(pts):
        c = Vector((x, r * ca, r * sa))
        if i + 1 < len(pts):
            x2, r2, _ = pts[i + 1]
            t = (Vector((x2, r2 * ca, r2 * sa)) - c).normalized()
        a_ = t.orthogonal().normalized()
        b_ = t.cross(a_)
        rings.append([bm.verts.new(c + radius * (math.cos(j / n * math.tau) * a_ + math.sin(j / n * math.tau) * b_))
                      for j in range(n)])
    for i in range(len(rings) - 1):
        for j in range(n):
            f = bm.faces.new((rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]))
            f.smooth = True
            for lp in f.loops:
                ii = i if lp.vert in rings[i] else i + 1
                lp[uv_f].uv = (tau[ii], temp[ii])
                lp[uv_z].uv = (1.0 if pts[ii][0] < bh.Z_CHAM[1] - 0.12 else 0.0, q)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(mat_)
    o.visible_shadow = False
    return o


def stream_mat():
    """the streamlines' light: dashes that move at the local air speed (they bunch up where the air is squeezed),
    revealed from the front as the air arrives; cool blue ahead, warm when squeezed, flame-hot behind the injectors
    once lit. Two driven values: T (screen seconds) and burn (0..1)."""
    m = bpy.data.materials.new("streams")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    uvf, uvz = nt.nodes.new("ShaderNodeUVMap"), nt.nodes.new("ShaderNodeUVMap")
    uvf.uv_map, uvz.uv_map = "flow", "zone"
    sf, sz = nt.nodes.new("ShaderNodeSeparateXYZ"), nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(uvf.outputs[0], sf.inputs[0])
    nt.links.new(uvz.outputs[0], sz.inputs[0])
    T = nt.nodes.new("ShaderNodeValue")
    T.name = "T"
    burn = nt.nodes.new("ShaderNodeValue")
    burn.name = "burn"
    tau, temp, behind = sf.outputs[0], sf.outputs[1], sz.outputs[0]
    # dashes: 4 a second of flight, 40% lit, soft ends
    ph = bh._math(nt, "FRACT", bh._math(nt, "MULTIPLY", bh._math(nt, "SUBTRACT", tau, T.outputs[0]), 4.0))
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 0.55, 0.75
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = 0.0, 1.0
    nt.links.new(ph, mr.inputs["Value"])
    dash = bh._math(nt, "ADD", 0.18, bh._math(nt, "MULTIPLY", mr.outputs[0], 0.82))
    # reveal: the line exists where the air has already reached
    rv = nt.nodes.new("ShaderNodeMapRange")
    rv.inputs["From Min"].default_value, rv.inputs["From Max"].default_value = 0.0, 0.25
    nt.links.new(bh._math(nt, "SUBTRACT", T.outputs[0], tau), rv.inputs["Value"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.elements[0].color = (0.25, 0.62, 1.0, 1)
    cr.elements[1].color = (1.0, 0.70, 0.30, 1)
    e = cr.elements.new(0.45)
    e.color = (0.75, 0.92, 1.0, 1)
    nt.links.new(temp, ramp.inputs[0])
    hot = bh._math(nt, "MULTIPLY", behind, burn.outputs[0])
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    nt.links.new(hot, mx.inputs["Factor"])
    nt.links.new(ramp.outputs[0], mx.inputs[6])
    mx.inputs[7].default_value = (1.0, 0.42, 0.10, 1)
    em = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(mx.outputs[2], em.inputs["Color"])
    k = bh._math(nt, "MULTIPLY", dash, bh._math(nt, "ADD", 2.2, bh._math(nt, "MULTIPLY", hot, 3.0)))
    nt.links.new(k, em.inputs["Strength"])
    # where the air hasn't arrived the line is not there at all (transparent, not a dark tube)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    ms = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(rv.outputs[0], ms.inputs["Fac"])
    nt.links.new(tr.outputs[0], ms.inputs[1])
    nt.links.new(em.outputs[0], ms.inputs[2])
    nt.links.new(ms.outputs[0], out.inputs["Surface"])
    return m, T.outputs[0], burn.outputs[0]


def shock_cone():
    """the drawn oblique shock: a faint glowing cone from the spike tip to just outside the lip, its edge brightest"""
    m = bpy.data.materials.new("shock")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.55, 0.85, 1.0, 1)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.4
    mx = nt.nodes.new("ShaderNodeMixShader")
    k = nt.nodes.new("ShaderNodeValue")
    k.name = "k"
    nt.links.new(bh._math(nt, "SUBTRACT", 1.0, bh._math(nt, "MULTIPLY", lw.outputs["Facing"], k.outputs[0]),
                          clamp=True), mx.inputs["Fac"])
    em.inputs["Strength"].default_value = 1.2
    nt.links.new(em.outputs[0], mx.inputs[1])
    nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    depth = 0.30 / TAN_SHOCK
    bpy.ops.mesh.primitive_cone_add(radius1=0.30, radius2=0.0, depth=depth, vertices=96, end_fill_type="NOTHING",
                                    location=(L - depth / 2, 0, 0), rotation=(0, math.pi / 2, 0))
    o = bpy.context.object
    o.name = "shock_cone"
    for poly in o.data.polygons:
        poly.use_smooth = True
    o.data.materials.append(m)
    o.visible_shadow = False
    return o, k.outputs[0]


def build_h3(a):
    """the ramjet: the open missile in the studio of H2, booster gone; the air arrives from ahead, crosses the shock
    cone, is squeezed down the duct, meets the fuel at the injectors and burns; no fan anywhere"""
    sc, cam, skin, sp, surfaces, trims, inner = bh.build(a, 0.6, inside=True, hdri=0.04)
    sc.view_settings.exposure = -0.35
    sc.cycles.transparent_max_bounces = 64
    cut = bh.make_cutter(skin, sp, trims, inner)
    cut.location = (-0.05, 0, 0)
    for o in inner:
        nm = o.name
        if nm.startswith(("booster_grain", "star")):
            o.hide_render = True
        elif nm.startswith(("seek_", "warhead", "war_", "fuel_f", "fuel_r")) and o.type == "MESH":
            ghost(o)
    for k, xl in enumerate((bh.Z_SEEK[0] + 0.5, (bh.Z_WAR[0] + bh.Z_WAR[1]) / 2, 3.2, 4.6, 1.2)):
        lamp = light("POINT", (xl, 0.10, 0.20), None, 6.0, (1.0, 0.66, 0.36), size=0.05)
        lamp.visible_glossy = False
    m_s, T, burn = stream_mat()
    lines = []
    for ring, q in enumerate((0.25, 0.75)):
        for j in range(9):
            ang = math.radians(-24 + j * 40 + ring * 20)
            lines.append(stream_tube(f"stream_{ring}_{j}", q, ang, m_s, radius=0.0035))
    shock, shock_k = shock_cone()
    # the fuel spray at the injectors and the flame in the chamber, lit at H3["ignite"]
    xi = bh.Z_CHAM[1] - 0.09
    sprays = []
    for k in range(12):
        t = k / 12 * math.tau
        j, s = jet(f"spray_{k}", Vector((xi - 0.06, 0.19 * math.cos(t), 0.19 * math.sin(t))), Vector((-1, 0, 0)),
                   length=0.35, r=0.03)
        sprays.append((j, s))
    flame, flame_k = flame_mat("chamber_flame", (1.0, 0.55, 0.20), 0.0)
    bpy.ops.mesh.primitive_cone_add(radius1=0.24, radius2=0.12, depth=xi - 0.3, vertices=64,
                                    location=((xi - 0.3) / 2 + 0.2, 0, 0), rotation=(0, math.pi / 2, 0))
    fl = bpy.context.object
    fl.name = "chamber_flame"
    fl.data.materials.append(flame)
    fl.visible_shadow = False
    pl, pl_k = plume("exhaust", (1.0, 0.60, 0.30), 0.0, 0.15, 2.4)
    pl.location = (-1.2, 0, 0)
    glow = light("POINT", (1.2, 0.0, 0.0), None, 0.0, (1.0, 0.55, 0.25), size=0.15)
    ig = H3["ignite"]
    var = CLIP.get("variant", "")
    span = max(1, CLIP.get("end", 1) - CLIP.get("start", 0))
    anchor("cone", fixed(L - 0.12, 0, 0))
    anchor("inject", fixed(xi, 0, 0.19))
    anchor("chamber", fixed(1.2, 0, 0))

    def frame(f0):
        f = 0 if var == "still" else f0      # still: the same missile standing, no air and no fire
        t = f / 60
        m_s.node_tree.nodes["T"].outputs[0].default_value = -2.0 if var == "still" else t + 0.25
        b = smooth((f - ig - 20) / 50)
        m_s.node_tree.nodes["burn"].outputs[0].default_value = b
        shock.material_slots[0].material.node_tree.nodes["k"].outputs[0].default_value = 0.14 * smooth((f - 30) / 60)
        for j, s in sprays:
            on = smooth((f - ig) / 15)
            s.default_value = 8.0 * on
            j.scale = (max(on, 1e-4),) * 3
        flame_k.default_value = 3.2 * b
        pl_k.default_value = 4.0 * b
        on_b = max(b, 1e-4)
        pl.scale = (on_b, on_b, 2.4 * on_b)
        pl.location = (-1.2 * on_b, 0, 0)
        fl.scale = (on_b, on_b, 1)
        glow.data.energy = 22.0 * b
        cam_keys = [(0, ((L + 2.3, 2.1, 0.75), (L - 0.4, 0, 0), 35)),
                    (200, ((L - 0.4, 2.3, 0.95), (bh.X_LIP - 1.1, 0, 0), 35)),
                    (ig - 40, ((3.3, 2.3, 0.95), (2.3, 0, 0), 35)),
                    (ig + 90, ((2.4, 2.5, 1.0), (1.2, 0, 0), 35)),
                    (H3["len"] - 1, ((L / 2 + 0.9, 6.6, 2.0), (L / 2 - 0.5, 0, -0.05), 32))]
        loc = keys(f, [(k_, v[0]) for k_, v in cam_keys])
        aim = keys(f, [(k_, v[1]) for k_, v in cam_keys])
        lens = keys(f, [(k_, v[2]) for k_, v in cam_keys])
        aim_cam(cam, loc, aim, lens)
        thumb_cam(a, cam)
        if var == "still":
            u = smooth(f0 / span)
            aim_cam(cam, (L / 2 + 0.9 - 0.5 * u, 6.6 - 0.6 * u, 2.0 - 0.2 * u), (L / 2 - 0.5 + 0.1 * u, 0, -0.05), 32)
        elif var == "thumbcam":
            # the main thumbnail's own view, pushing in slowly as the film closes on it
            _, tl, ta, tlens = THUMBS["thumb_inside"]
            u = smooth((f0 - 640) / 120)
            k = 1.22 - 0.22 * u
            aim_cam(cam, tuple(Vector(ta) + (Vector(tl) - Vector(ta)) * k), ta, tlens)

    nodes = m_s.node_tree.nodes
    tracked = track_cam(cam) + [(nodes["T"].outputs[0], "default_value"), (nodes["burn"].outputs[0], "default_value"),
                                (shock.material_slots[0].material.node_tree.nodes["k"].outputs[0], "default_value"),
                                (flame_k, "default_value"), (pl_k, "default_value"), (glow.data, "energy")]
    tracked += track_obj(pl, fl, props=("location", "scale"))
    tracked += [(s, "default_value") for _, s in sprays] + [(j, "scale") for j, _ in sprays]
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- H4: the handover, booster out, ramjet lit
H4 = {"len": 780, "burnout": 300, "eject": 340, "air": 352, "spray": 430, "light": 455}


def build_h4(a):
    """in flight, high over the sea, the missile still cut open: the solid booster burns inside the chamber (its
    star bore widening), burns out, its nozzle drops out of the tail, air comes down the duct, the injectors spray
    and the same chamber lights as a ramjet. The camera rides alongside (the missile holds still in frame)."""
    sc, cam, skin, sp, surfaces, trims, inner = bh.build(a, 0.6, inside=True, room=False)
    sc.cycles.transparent_max_bounces = 64      # many stacked streamlines: never run out of transparent bounces
    noon(sc)
    s = sea(near=False)
    s["far"].location.z = -4000.0
    aerial_sea(s)
    cut = bh.make_cutter(skin, sp, trims, inner)
    cut.location = (-0.05, 0, 0)
    by = {o.name: o for o in inner}
    grain, star = by["booster_grain"], bpy.data.objects["star"]
    for k, xl in enumerate((bh.Z_SEEK[0] + 0.5, (bh.Z_WAR[0] + bh.Z_WAR[1]) / 2, 3.2, 4.6, 1.2)):
        lamp = light("POINT", (xl, 0.10, 0.20), None, 5.0, (1.0, 0.66, 0.36), size=0.05)
        lamp.visible_glossy = False
    # the booster's fire inside its star bore: a glowing core the same shape, growing with the bore
    core_m, core_k = flame_mat("bore_fire", (1.0, 0.50, 0.16), 0.0)
    xc = (bh.Z_CHAM[0] + bh.Z_CHAM[1]) / 2 + 0.12
    core = cyl("bore_fire", (xc, 0, 0), 0.075, bh.Z_CHAM[1] - bh.Z_CHAM[0] - 0.35, core_m, rot=(0, math.pi / 2, 0),
               verts=48)
    core.visible_shadow = False
    # the booster's own nozzle, set in the tail; dropped out after burnout
    m_noz = mat("boost_nozzle", (0.08, 0.075, 0.07), 0.45, metal=0.6)
    bpy.ops.mesh.primitive_cone_add(radius1=0.175, radius2=0.10, depth=0.42, vertices=64, end_fill_type="NOTHING",
                                    location=(0.05, 0, 0), rotation=(0, math.pi / 2, 0))
    noz = bpy.context.object
    noz.name = "boost_nozzle"
    noz.data.materials.append(m_noz)
    so = noz.modifiers.new("wall", "SOLIDIFY")
    so.thickness = 0.015
    noz_home = noz.matrix_basis.copy()
    # plumes: the booster's (big, smoky orange with diamonds) and the ramjet's (cleaner, longer, a hotter core)
    rocket, rocket_k = plume("rocket_plume", (1.0, 0.60, 0.28), 0.0, 0.16, 6.0)
    rocket.location = (-3.0, 0, 0)
    diamonds, diamond_k = shock_diamonds()
    ram, ram_k = plume("ram_plume", (1.0, 0.52, 0.22), 0.0, 0.15, 7.5)
    ram.location = (-3.75, 0, 0)
    ram_core, ram_core_k = plume("ram_core", (0.70, 0.80, 1.0), 0.0, 0.06, 2.2)
    ram_core.location = (-1.1, 0, 0)
    smoke_o, smoke_w = smoke_skin("boost_smoke", 0.7, color=(0.92, 0.92, 0.90))
    smoke_o.rotation_euler = (0, math.pi / 2, 0)
    smoke_o.location = (-39.0, 0, 0)          # starts behind the bright end of the plume, so its open end is hidden
    smoke_o.scale = (0.7, 0.7, 60.0)
    # the air path and the ramjet's fire, as in H3
    m_s, T, burn = stream_mat()
    for ring, q in enumerate((0.25, 0.75)):
        for j in range(9):
            ang = math.radians(-24 + j * 40 + ring * 20)
            stream_tube(f"stream_{ring}_{j}", q, ang, m_s, radius=0.0035, travel=3.0)
    xi = bh.Z_CHAM[1] - 0.09
    sprays = []
    for k in range(12):
        t = k / 12 * math.tau
        j, sk = jet(f"spray_{k}", Vector((xi - 0.06, 0.19 * math.cos(t), 0.19 * math.sin(t))), Vector((-1, 0, 0)),
                    length=0.35, r=0.03)
        sprays.append((j, sk))
    flame, flame_k = flame_mat("chamber_flame", (1.0, 0.55, 0.20), 0.0)
    bpy.ops.mesh.primitive_cone_add(radius1=0.24, radius2=0.12, depth=xi - 0.3, vertices=64,
                                    location=((xi - 0.3) / 2 + 0.2, 0, 0), rotation=(0, math.pi / 2, 0))
    fl = bpy.context.object
    fl.name = "chamber_flame"
    fl.data.materials.append(flame)
    fl.visible_shadow = False
    glow = light("POINT", (1.2, 0.0, 0.0), None, 0.0, (1.0, 0.55, 0.25), size=0.15)
    h = H4
    anchor("chamber", fixed(1.2, 0, 0))
    anchor("nozzle", fixed(0.0, 0, 0))
    anchor("inject", fixed(xi, 0, 0.19))

    def frame(f):
        boost = 1 - smooth((f - h["burnout"]) / 24)
        # the bore widens as the grain burns: the star's points grow from 0.13 m towards the case (0.25 m)
        w = 1.0 + 0.85 * smooth(f / h["burnout"])
        star.scale = (1, w, w)
        cr = w * 1.1 * max(boost, 1e-4)          # the core lies along x (rotated): its local x and y are the radius
        core.scale = (cr, cr, 1)
        core_k.default_value = 2.5 * boost
        grain.hide_render = f >= h["burnout"] + 20
        rocket_k.default_value = 26.0 * boost
        on_r = max(boost, 1e-4)                  # off means gone: an unlit flame cone renders as a dark disc
        rocket.scale = (on_r, on_r, 6.0 * on_r)
        rocket.location = (-3.0 * max(boost, 0.02), 0, 0)
        for i, k in enumerate(diamond_k):
            k.default_value = 14.0 * boost
        smoke_w.default_value = f / 60 * 0.6
        smoke_o.color = (boost, boost, boost, 1)
        # the nozzle: out of the tail, falling behind fast, tumbling slowly
        if f >= h["eject"]:
            t = (f - h["eject"]) / 60
            noz.matrix_basis = Matrix.Translation((-0.6 * t - 14.0 * t * t, 0.15 * t, -0.9 * t * t)) @ noz_home
            noz.rotation_euler = (0.0, math.pi / 2 + 1.6 * t * t, 0.7 * t)
        else:
            noz.matrix_basis = noz_home
        # air: the front leaves the intake as the chamber opens and reaches the chamber about 1 s later
        m_s.node_tree.nodes["T"].outputs[0].default_value = (f - h["air"]) / 60
        b = smooth((f - h["light"]) / 30)
        m_s.node_tree.nodes["burn"].outputs[0].default_value = b
        for j, sk in sprays:
            on = smooth((f - h["spray"]) / 15)
            sk.default_value = 8.0 * on
            j.scale = (max(on, 1e-4),) * 3
        flame_k.default_value = 3.2 * b
        fl.scale = (max(b, 1e-4), max(b, 1e-4), 1)
        glow.data.energy = 22.0 * b + 30.0 * boost
        ram_k.default_value = 14.0 * b
        on_b = max(b, 1e-4)
        ram.scale = (on_b, on_b, 7.5 * on_b)
        ram.location = (-3.75 * max(b, 0.02), 0, 0)
        ram_core_k.default_value = 30.0 * b
        ram_core.scale = (max(b, 1e-4), max(b, 1e-4), 2.2 * max(b, 1e-4))
        for o in diamonds:
            o.scale = (2.4 * max(boost, 1e-4), max(boost, 1e-4), max(boost, 1e-4))
        sea_frame(s, f)
        s["far"].location.x = -600.0 * f / 60   # the sea slides past: the missile flies along +x (about Mach 2)
        cam_keys = [(0, ((2.6, 3.0, 0.85), (1.5, 0, 0), 35)),
                    (h["burnout"] - 20, ((1.6, 3.2, 0.95), (0.6, 0, 0), 35)),
                    (h["eject"] + 60, ((0.4, 4.2, 1.2), (-0.7, 0, -0.1), 35)),
                    (h["light"] + 120, ((-2.6, 5.4, 1.9), (2.0, 0, 0), 32)),
                    (h["len"] - 1, ((-3.0, 5.6, 2.0), (2.3, 0, 0), 32))]
        aim_cam(cam, keys(f, [(k_, v[0]) for k_, v in cam_keys]), keys(f, [(k_, v[1]) for k_, v in cam_keys]),
                keys(f, [(k_, v[2]) for k_, v in cam_keys]))
        thumb_cam(a, cam)

    nodes = m_s.node_tree.nodes
    tracked = track_cam(cam) + track_obj(star, core, noz, rocket, ram, ram_core, *diamonds)
    tracked += [(grain, "hide_render"), (smoke_o, "color")] + track_obj(fl, props=("scale",))
    tracked += [(core_k, "default_value"), (rocket_k, "default_value"), (ram_k, "default_value"),
                (ram_core_k, "default_value"), (flame_k, "default_value"), (glow.data, "energy"),
                (smoke_w, "default_value"), (nodes["T"].outputs[0], "default_value"),
                (nodes["burn"].outputs[0], "default_value")] + [(k, "default_value") for k in diamond_k]
    tracked += [(sk, "default_value") for _, sk in sprays] + [(j, "scale") for j, _ in sprays] + sea_tracked(s)
    tracked += track_obj(s["far"], props=("location",))
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- H5a: low over the sea at dusk
H5A = {"len": 480, "speed": 950.0}                 # m/s: Mach 2.8 at sea level (B06; our 1 km/s rounding is B14)


def build_h5a(a):
    """the missile skimming the sea at 5 m (B17) at dusk. The missile and the camera really fly at flight speed, so
    the motion blur on the water is true; the ocean patch hops forward a whole wave tile at a time between frames
    (the simulation repeats every tile, so a hop changes nothing on screen)"""
    sc, cam = setup(a, exposure=-0.15)
    sc.render.motion_blur_shutter = 0.2
    sun_az, sun_el = math.radians(25), math.radians(3.5)
    world_hdri(sc, "belfast_sunset_puresky", strength=0.75, rot=math.radians(324) - sun_az)
    S = Vector((math.cos(sun_az) * math.cos(sun_el), math.sin(sun_az) * math.cos(sun_el), math.sin(sun_el)))
    loc = Vector((0, 0, 50))
    light("SUN", tuple(loc), tuple(loc - S), 5.0, (1.0, 0.62, 0.36), size=0.02)
    s = sea(near=True, colour=(0.006, 0.020, 0.030), size=720.0)
    s["ocean"].modifiers["ocean"].wave_scale = 1.1
    s["far"].scale = (8.0, 8.0, 1.0)          # 240 km: the edit list flies some clips 25 km down range
    ms = missile(cap=False)
    set_plume(ms, 1.8, 6.0)
    for k in ms["shock_k"]:
        k.default_value = 0.0
    for o in ms["shock"]:
        o.scale = (1e-4,) * 3
    v = H5A["speed"]
    tile = 60.0

    def x_at(f):
        return v * f / 60

    rt = ms["root"]
    anchor("belly", lambda: rt.matrix_world.translation + Vector((0, 0, -0.30)))
    anchor("sea", lambda: Vector((rt.matrix_world.translation.x, 0, 0)))
    anchor("missile", lambda: rt.matrix_world.translation.copy())

    def frame(f):
        x = x_at(f)
        pose(ms["root"], (x, 0, 5.0), 0.0)
        sea_frame(s, f)
        cam_keys = [(0, ((10.0, -7.5, 2.4), (0.5, 0, 4.6), 32)),
                    (240, ((2.0, -10.5, 2.8), (0.0, 0, 4.4), 35)),
                    (H5A["len"] - 1, ((-15.0, -10.0, 3.4), (3.0, 0, 4.3), 36))]
        c = keys(f, [(k, c_[0]) for k, c_ in cam_keys])
        t_ = keys(f, [(k, c_[1]) for k, c_ in cam_keys])
        aim_cam(cam, (c[0] + x, c[1], c[2]), (t_[0] + x, t_[1], t_[2]), keys(f, [(k, c_[2]) for k, c_ in cam_keys]))

    tracked = track_cam(cam) + track_obj(ms["root"], props=("location",)) + sea_tracked(s)
    # the ocean's hops: keyed half-way between frames with constant interpolation, outside every shutter window
    lo, hi = map(int, a.frames.split("-"))
    oc = s["ocean"]
    for f in range(lo - 3, hi + 3):
        g = ch2.REMAP(f + 0.5) if ch2.REMAP else f + 0.5      # the scene's own time in a film clip
        oc.location = (tile * math.floor(x_at(g) / tile), 0, 0)
        oc.keyframe_insert("location", frame=f + 0.5)
    for fc in _fcurves(oc):
        for kp in fc.keyframe_points:
            kp.interpolation = "CONSTANT"
    render(sc, a, frame, tracked)


def _fcurves(o):
    """the object's location F-curves (Blender 5 keeps them in a layered action's channelbag)"""
    act = o.animation_data.action
    if hasattr(act, "fcurves"):
        return list(act.fcurves)
    out = []
    for layer in act.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                out += list(bag.fcurves)
    return out


# ---------------------------------------------------------------- H5b: the curve of the Earth hides it (a diagram)
# Drawn, curve exaggerated (Remotion labels it): an Earth of radius 100 units, the radar 4 units up, the missile at
# the height that keeps the true ratio of the two horizon distances (B18: 20.6 km for a 25 m mast, 9.2 km for 5 m,
# 4/3 Earth), so the point where it comes into view sits where the real numbers put it.
RS, HM = 100.0, 4.0
YF = -30.0                                         # the slab's front face; everything stands just behind it
D1 = RS * math.acos(RS / (RS + HM))               # the radar's horizon along the curve
D2 = D1 * (math.sqrt(5.0) / math.sqrt(25.0))      # the missile's: horizon distance goes with sqrt(height)
HT = RS / math.cos(D2 / RS) - RS
H5B = {"len": 720, "start": 75.0, "speed": 0.106, "go": 60}


def on_earth(d, h=0.0):
    """the point d units along the curve from the ship, h above the surface; and the local slope angle"""
    ph = d / RS
    return Vector(((RS + h) * math.sin(ph), YF + 0.6, (RS + h) * math.cos(ph) - RS)), ph


def flat_mesh(name, pts, m_):
    from catapult_hero2 import mesh_obj
    o = mesh_obj(name, [(x, 0.0, z) for x, z in pts], [tuple(range(len(pts)))], m_)
    o.visible_shadow = False
    return o


def glow_mat(name, color, strength, alpha):
    """an emissive film that is partly see-through (the beam, the radar's field)"""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    em.inputs["Strength"].default_value = strength
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    mx.inputs["Fac"].default_value = alpha
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    return m, em.inputs["Strength"], mx.inputs["Fac"]


def build_h5b(a):
    sc, cam = setup(a, exposure=0.0)
    world_hdri(sc, "belfast_sunset_puresky", strength=0.22, rot=math.radians(110))
    light("SUN", (0, 0, 50), (0.3, 0.6, 0), 1.2, (1.0, 0.72, 0.5), size=0.03)
    m_sea = mat("earth_sea", (0.010, 0.034, 0.055), 0.28, coat=0.3)
    # a slab of the curve, not a whole globe: its front face is the cross-section the story happens on (y = YF)
    earth = cyl("earth", (0, YF + 4.0, -RS), RS, 8.0, m_sea, rot=(math.pi / 2, 0, 0), verts=2048)
    for poly in earth.data.polygons:
        poly.use_smooth = abs(poly.normal.y) < 0.5
    # the sea's surface on the cut face: a thin bright line, so the curve reads at a glance
    from catapult_hero2 import torus
    m_line, _, _ = glow_mat("sea_line", (0.55, 0.80, 1.0), 2.5, 1.0)
    torus("sea_line", (0, YF - 0.02, -RS), RS, 0.07, m_line, rot=(math.pi / 2, 0, 0), seg=2048)
    # a soft key from the camera's side for the ship and the missile
    key = light("AREA", (30.0, YF - 60.0, 25.0), (25.0, YF, 0.0), 9000.0, (1.0, 0.9, 0.8), size=30.0)
    # the ship, drawn small and simple; its mast puts the radar HM up
    m_ship = mat("ship", (0.42, 0.44, 0.46), 0.5, metal=0.2)
    y0 = YF + 0.9
    box("d_hull", (-1.0, y0, 0.25), (9.0, 1.2, 0.9), m_ship, bevel=0.1)
    box("d_super", (-2.2, y0, 1.15), (2.6, 0.9, 1.0), m_ship, bevel=0.06)
    cyl("d_mast", (-2.2, y0, 2.8), 0.10, 2.6, m_ship, verts=12)
    box("d_radar", (-2.2, y0, HM), (0.16, 0.9, 0.45), m_ship, bevel=0.03)
    src = Vector((-2.2, y0, HM))
    # the radar's line of sight: from the radar, touching the curve at D1, and on into the sky
    tp, _ = on_earth(D1)
    tp.y = src.y
    dirv = (tp - src).normalized()
    far = src + dirv * 140.0
    m_beam, beam_k, _ = glow_mat("beam", (0.45, 0.95, 1.0), 6.0, 0.9)
    beam = cyl("beam", (0, 0, 0), 0.06, 1.0, m_beam, verts=12)
    beam.visible_shadow = False
    # what the radar can see: the region above the line, out to the ray 10 degrees above it
    up = Vector((dirv.x * math.cos(0.17) - dirv.z * math.sin(0.17), 0, dirv.x * math.sin(0.17) + dirv.z * math.cos(0.17)))
    m_field, field_k, field_a = glow_mat("field", (0.35, 0.85, 1.0), 0.6, 0.0)
    field = flat_mesh("field", [(src.x, src.z), (far.x, far.z), ((src + up * 140).x, (src + up * 140).z)], m_field)
    field.location.y = YF + 1.2
    # the missile: the film's own, small, flying the curve at HT toward the ship
    ms = missile(cap=False)
    k_s = 0.8
    ms["root"].scale = (k_s, k_s, k_s)
    set_plume(ms, 2.0, 10.0)
    m_ring, ring_k, ring_a = glow_mat("seen_ring", (1.0, 0.85, 0.35), 8.0, 0.0)
    from catapult_hero2 import torus
    ring = torus("seen_ring", (0, 0, 0), 1.0, 0.03, m_ring, rot=(math.pi / 2, 0, 0))
    ring.visible_shadow = False
    h = H5B
    seen_at = h["go"] + (h["start"] - (D1 + D2)) / h["speed"]
    anchor("radar", fixed(src.x, src.y, src.z))
    anchor("ship", fixed(-1.0, y0, 0.5))
    anchor("missile", lambda: ms["root"].matrix_world.translation.copy())

    def frame(f):
        d = h["start"] - h["speed"] * max(0, f - h["go"])
        at, ph = on_earth(d, HT)
        ms["root"].location = at
        ms["root"].rotation_euler = (0, -ph, math.pi)
        # the beam draws out from the radar (30-120)
        u = smooth((f - 30) / 90)
        ln = max(140.0 * u, 0.01)
        beam.location = src + dirv * (ln / 2)
        beam.rotation_euler = dirv.to_track_quat("Z", "Y").to_euler()
        beam.scale = (1, 1, ln)
        field_a.default_value = 0.10 * smooth((f - 100) / 40)
        # the moment it comes over the line: a ring opens round it and the beam flares
        t = (f - seen_at) / 60
        ring.location = at + Vector((0, -0.3, 0))
        rr = 1.0 + 4.0 * smooth(t / 0.8) if t >= 0 else 1.0
        ring.scale = (rr, rr, rr)
        ring_a.default_value = 0.0 if t < 0 else 0.9 * (1 - smooth((t - 0.4) / 0.8))
        beam_k.default_value = 6.0 + (10.0 * (1 - smooth(t / 1.2)) if t >= 0 else 0.0)
        cam_keys = [(0, ((36.0, YF - 105.0, 6.0), (36.0, YF, -9.0), 40)),
                    (int(seen_at) - 30, ((30.0, YF - 82.0, 5.0), (30.0, YF, -5.5), 40)),
                    (h["len"] - 1, ((17.0, YF - 58.0, 4.0), (16.0, YF, -2.4), 40))]
        aim_cam(cam, keys(f, [(k, c[0]) for k, c in cam_keys]), keys(f, [(k, c[1]) for k, c in cam_keys]),
                keys(f, [(k, c[2]) for k, c in cam_keys]))

    tracked = track_cam(cam) + track_obj(ms["root"], beam, ring)
    tracked += [(beam_k, "default_value"), (field_a, "default_value"), (ring_a, "default_value")]
    render(sc, a, frame, tracked)



# ---------------------------------------------------------------- H5c: thick air, the trade (a diagram)
# Drawn, heights exaggerated: a flatter Earth (radius 400 units); 1 unit of path = 10/3 km, so the published figures
# for the Russian parent missile (B20, attributed) draw as 90 units high-then-low and 36 units low all the way; the
# air's glow falls with height as real air thins (scale height about 8.5 km drawn as 5 units; 15 km cruise as 9).
RS2, KM = 400.0, 3.0 / 10.0
H5C = {"len": 780, "go": 90, "speed": 0.15}   # the high path ends at about 700, its ring held to 780


def path_points(total, high):
    """(x, z) along the curve every 0.1 unit: low = 0.5 up all the way; high = climb to 9, cruise, dive to 0.5"""
    out = []
    n = int(total / 0.1) + 1
    for i in range(n):
        d = i * 0.1
        if high:
            h = 0.5 + 8.5 * smooth(d / 10.0) * (1 - smooth((d - (total - 12.0)) / 10.0))
        else:
            h = 0.5
        ph = d / RS2
        out.append(Vector(((RS2 + h) * math.sin(ph), YF + 0.6, (RS2 + h) * math.cos(ph) - RS2)))
    return out


def path_tube(name, pts, radius, m_):
    """a thin tube along pts with UV u = distance along it (units), for a reveal driven by one value"""
    import bmesh
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    n = 8
    rings, dist = [], [0.0]
    for a_, b_ in zip(pts, pts[1:]):
        dist.append(dist[-1] + (b_ - a_).length)
    for i, c in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        a_ = t.orthogonal().normalized()
        b_ = t.cross(a_)
        rings.append([bm.verts.new(c + radius * (math.cos(j / n * math.tau) * a_ + math.sin(j / n * math.tau) * b_))
                      for j in range(n)])
    for i in range(len(rings) - 1):
        for j in range(n):
            f = bm.faces.new((rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]))
            for lp in f.loops:
                ii = i if lp.vert in rings[i] else i + 1
                lp[uv].uv = (dist[ii], 0.0)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(m_)
    o.visible_shadow = False
    return o, dist[-1]


def at_dist(pts, dd):
    """the point dd units along the polyline pts (the same measure path_tube writes into u)"""
    for a_, b_ in zip(pts, pts[1:]):
        seg = (b_ - a_).length
        if dd <= seg:
            return a_.lerp(b_, dd / seg if seg > 0 else 0.0)
        dd -= seg
    return pts[-1].copy()


def reveal_mat(name, color, strength):
    """emission where u < P (a driven value), transparent beyond: a path that draws itself"""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    uvn = nt.nodes.new("ShaderNodeUVMap")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(uvn.outputs[0], sep.inputs[0])
    P = nt.nodes.new("ShaderNodeValue")
    P.name = "P"
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 0.0, 0.3
    nt.links.new(bh._math(nt, "SUBTRACT", P.outputs[0], sep.outputs[0]), mr.inputs["Value"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    em.inputs["Strength"].default_value = strength
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(mr.outputs[0], mx.inputs["Fac"])
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    return m, P.outputs[0]


def air_glow():
    """the air as a glow over the curve, brightest at the sea and fading upward as real air thins"""
    import bmesh
    bm = bmesh.new()
    seg, top = 720, 16.0
    inner = [bm.verts.new((RS2 * math.sin(t), 0, RS2 * math.cos(t))) for t in
             (i / seg * 0.5 - 0.1 for i in range(seg + 1))]
    outer = [bm.verts.new(((RS2 + top) * math.sin(t), 0, (RS2 + top) * math.cos(t))) for t in
             (i / seg * 0.5 - 0.1 for i in range(seg + 1))]
    for i in range(seg):
        bm.faces.new((inner[i], inner[i + 1], outer[i + 1], outer[i]))
    me = bpy.data.meshes.new("air")
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("air", me)
    bpy.context.collection.objects.link(o)
    o.location = (0, YF + 3.0, -RS2)
    m = bpy.data.materials.new("air")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    ln = nt.nodes.new("ShaderNodeVectorMath")
    ln.operation = "LENGTH"
    nt.links.new(tc.outputs["Object"], ln.inputs[0])
    hgt = bh._math(nt, "SUBTRACT", ln.outputs["Value"], RS2)
    dens = bh._math(nt, "EXPONENT", bh._math(nt, "MULTIPLY", hgt, -1.0 / 5.0))
    k = nt.nodes.new("ShaderNodeValue")
    k.name = "k"
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.45, 0.70, 1.0, 1)
    nt.links.new(bh._math(nt, "MULTIPLY", dens, 1.6), em.inputs["Strength"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(bh._math(nt, "MULTIPLY", dens, k.outputs[0], clamp=True), mx.inputs["Fac"])
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    o.data.materials.append(m)
    o.visible_shadow = False
    return o, k.outputs[0]


def build_h5c(a):
    sc, cam = setup(a, exposure=0.0)
    world_hdri(sc, "belfast_sunset_puresky", strength=0.18, rot=math.radians(110))
    m_sea = mat("earth_sea", (0.010, 0.034, 0.055), 0.28, coat=0.3)
    earth = cyl("earth", (0, YF + 4.0, -RS2), RS2, 8.0, m_sea, rot=(math.pi / 2, 0, 0), verts=8192)
    for poly in earth.data.polygons:
        poly.use_smooth = abs(poly.normal.y) < 0.5
    from catapult_hero2 import torus
    m_line, _, _ = glow_mat("sea_line", (0.55, 0.80, 1.0), 2.5, 1.0)
    torus("sea_line", (0, YF - 0.02, -RS2), RS2, 0.07, m_line, rot=(math.pi / 2, 0, 0), seg=8192)
    air, air_k = air_glow()
    m_hi, P_hi = reveal_mat("path_high", (1.0, 0.72, 0.30), 6.0)
    m_lo, P_lo = reveal_mat("path_low", (0.40, 0.90, 1.0), 6.0)
    hi, len_hi = path_tube("path_high", path_points(300 * KM, True), 0.16, m_hi)
    lo, len_lo = path_tube("path_low", path_points(120 * KM, False), 0.16, m_lo)
    pts_hi, pts_lo = path_points(300 * KM, True), path_points(120 * KM, False)
    heads = []
    for name, col in (("head_hi", (1.0, 0.80, 0.45)), ("head_lo", (0.55, 0.95, 1.0))):
        m_, k_, _ = glow_mat(name, col, 30.0, 1.0)
        heads.append((sphere(name, (0, 0, 0), 0.45, m_), k_))
    ends = []
    for name, col in (("end_hi", (1.0, 0.80, 0.45)), ("end_lo", (0.55, 0.95, 1.0))):
        m_, k_, a_ = glow_mat(name, col, 8.0, 0.0)
        ends.append((torus(name, (0, 0, 0), 1.0, 0.06, m_, rot=(math.pi / 2, 0, 0)), a_))
    h = H5C
    var = CLIP.get("variant", "")
    span_c = max(1, CLIP.get("end", 1) - CLIP.get("start", 0))
    for nm in ("end_hi", "end_lo", "head_hi", "head_lo"):
        anchor(nm, wpos(nm))
    anchor("sea", lambda: Vector((22.0, YF, 0.0)))
    anchor("high", lambda: Vector((22.0, YF, 9.0)))

    def frame(f):
        travelled = h["speed"] * max(0, f - h["go"])
        air_k.default_value = 0.85 * smooth(f / 60)
        for (P, total, pts, (head, hk), (ring, ra)) in (
                (P_hi, len_hi, pts_hi, heads[0], ends[0]), (P_lo, len_lo, pts_lo, heads[1], ends[1])):
            # both fly at the same pace along the drawing; each stops where its published range ends
            dd = min(travelled, total)
            P.default_value = dd
            head.location = at_dist(pts, dd)   # by distance, like the reveal (by point count it ran ahead in the climb)
            done = travelled >= total
            hk.default_value = 30.0 if not done else 30.0 * (1 - smooth((travelled - total) / (h["speed"] * 40)))
            sz = max(1e-4, 1.0 - (smooth((travelled - total) / (h["speed"] * 40)) if done else 0.0))
            head.scale = (sz, sz, sz)
            t = (travelled - total) / h["speed"] / 60 if done else -1
            ring.location = head.location + Vector((0, -0.3, 0))
            r_ = 0.6 + 1.6 * smooth(t / 0.6) if t >= 0 else 0.6
            ring.scale = (r_, r_, r_)
            ra.default_value = 0.0 if t < 0 else 0.9
        span = keys(f, [(0, 0.0), (h["go"] + int(len_lo / h["speed"]), 0.0), (h["len"] - 60, 1.0)])
        cx = 22.0 + 25.0 * span
        dist = 62.0 + 50.0 * span
        aim_cam(cam, (cx, YF - dist, 5.0 + 1.0 * span), (cx, YF, -1.5 - 3.5 * span), 40)
        if var == "air":
            # only the air: no paths yet, the camera easing down over the glow at the sea
            for P in (P_hi, P_lo):
                P.default_value = 0.0
            for (hd, hk) in heads:
                hd.scale = (1e-4,) * 3
            for (_, ra) in ends:
                ra.default_value = 0.0
            u = smooth(f / span_c)
            aim_cam(cam, (18.0 + 4.0 * u, YF - 70.0 + 14.0 * u, 7.0 - 2.0 * u), (18.0 + 4.0 * u, YF, 1.0 - 2.0 * u), 40)

    tracked = track_cam(cam) + [(P_hi, "default_value"), (P_lo, "default_value"), (air_k, "default_value")]
    for (hd, hk), (rg, ra) in zip(heads, ends):
        tracked += track_obj(hd, rg, props=("location", "scale")) + [(hk, "default_value"), (ra, "default_value")]
    render(sc, a, frame, tracked)



# ---------------------------------------------------------------- thick air (S72-76), the Telly way (r01 review, 6 DEC)
# A tall glass column of air standing in a bright sky-blue studio, sea level at its foot and 15 km at its top. Its
# molecules thin out with height the way the real air does: the density falls six-fold from the foot to the top
# (B21: more than six times thicker at sea level than 15 km up), so the dots crowd at the bottom. Two equal boxes, one
# at each end, light up on "sea level" and "fifteen" so the count can be seen. Then two missiles cross at the same pace,
# one low through the crowd, one high through the thin top: the low one shoulders the dots aside and burns a bigger
# flame to keep its pace (S75-76). All drawn: 3D ILLUSTRATION; heights not to scale.
AIR_W, AIR_H, AIR_D = 15.0, 9.0, 0.9          # the column, m (drawn)
AIR_N = 560                                    # molecules in all
AIR_HS = AIR_H / math.log(6.3)                 # scale height: the top is 6.3 times thinner than the foot


def build_air(a):
    import random
    sc, cam = setup(a)
    bg = CLIP.get("bg", (0.30, 0.62, 0.90))
    bh.bright_world(sc, bg, hdri=0.9)
    bh.bright_floor("floor", bg, 0.0, centre=(0.0, 0.0), near=12.0, far=40.0, albedo=0.56)
    k1 = light("AREA", (-6.0, -12.0, 12.0), (0.0, 0, 3.0), 5200, (1.0, 0.95, 0.88), size=16.0)
    k2 = light("AREA", (8.0, -10.0, 4.0), (0.0, 0, 3.0), 1600, (1.0, 1.0, 1.0), size=16.0)
    fl = bpy.data.objects["floor"]
    coll = bpy.data.collections.new("not_floor")
    coll.objects.link(fl)
    for lt in (k1, k2):
        lt.light_linking.receiver_collection = coll
    for co in coll.collection_objects:
        co.light_linking.link_state = "EXCLUDE"
    sun = light("SUN", (0, 0, 10), (0.4, 0.3, 0), 2.6, (1.0, 0.97, 0.92))
    sun.data.angle = math.radians(14)
    x0, z0 = -AIR_W / 2, 0.35
    # the glass: a pale back panel and twelve bright edges
    m_edge = mat("air_edge", (0.95, 0.97, 1.0), 0.3, emit=(0.85, 0.92, 1.0), strength=0.6)
    m_back, _, _ = glow_mat("air_back", (0.80, 0.90, 1.0), 0.35, 0.18)
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, AIR_D / 2 + 0.01, z0 + AIR_H / 2), rotation=(math.pi / 2, 0, 0))
    back = bpy.context.object
    back.name = "air_back"
    back.scale = (AIR_W, AIR_H, 1)
    back.data.materials.append(m_back)
    back.visible_shadow = False
    ex, ey, ez_ = AIR_W / 2, AIR_D / 2, AIR_H
    corners = [Vector((sx * ex, sy * ey, z0 + sz * ez_)) for sx in (-1, 1) for sy in (-1, 1) for sz in (0, 1)]
    for i, p in enumerate(corners):
        for q in corners[i + 1:]:
            d = q - p
            if sum(1 for c in d if abs(c) > 1e-6) != 1:
                continue
            o = cyl(f"air_edge_{i}_{len(bpy.data.objects)}", tuple((p + q) / 2), 0.035, d.length, m_edge,
                    rot=d.to_track_quat("Z", "Y").to_euler(), verts=12)
            o.visible_shadow = False
    # the plinth the column stands on (every object on a base)
    box("air_plinth", (0, 0, z0 / 2), (AIR_W + 0.6, AIR_D + 0.6, z0), mat("plinth", (0.16, 0.20, 0.27), 0.5))
    # height ticks on the left edge: five steps of 3 km
    for k in range(1, 5):
        cyl(f"air_tick_{k}", (x0 - 0.18, -ey, z0 + AIR_H * k / 5), 0.03, 0.36, m_edge, rot=(0, math.pi / 2, 0), verts=8)
    # the molecules: heights drawn from the falling density (inverse of its cumulative), seeded
    rnd = random.Random(29)
    m_mol = mat("molecule", (0.95, 0.97, 1.0), 0.32, emit=(0.80, 0.90, 1.0), strength=0.25)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.10)
    proto = bpy.context.object
    proto.data.materials.append(m_mol)
    for poly in proto.data.polygons:
        poly.use_smooth = True
    top = 1 - math.exp(-AIR_H / AIR_HS)
    mols = []
    for i in range(AIR_N):
        z = -AIR_HS * math.log(1 - rnd.random() * top)
        home = Vector((x0 + 0.15 + rnd.random() * (AIR_W - 0.3), -ey + 0.12 + rnd.random() * (AIR_D - 0.24), z0 + 0.12 + min(z, AIR_H - 0.24)))
        o = proto.copy()
        o.name = f"mol_{i}"
        sc.collection.objects.link(o)
        o.visible_shadow = False
        mols.append((o, home, rnd.random() * 6.28, rnd.random() * 6.28, 0.6 + 0.8 * rnd.random()))
    bpy.data.objects.remove(proto)
    # the two sample boxes (equal size): the bottom and the top 1.2 m of the column
    m_box, box_k, box_a = glow_mat("sample", (1.0, 0.62, 0.12), 2.2, 0.0)
    samples = []
    BXC = -3.0
    for nm, zc in (("sample_lo", z0 + 0.75), ("sample_hi", z0 + AIR_H - 0.75)):
        parts = []
        bx, bz = 1.8, 1.5
        for sx in (-1, 1):
            for sz_ in (-1, 1):
                parts.append(cyl(f"{nm}_v{sx}{sz_}", (BXC + sx * bx / 2, -ey - 0.02, zc + sz_ * 0.0), 0.03, bz, m_box, verts=8))
        for sz_ in (-1, 1):
            parts.append(cyl(f"{nm}_h{sz_}", (BXC, -ey - 0.02, zc + sz_ * bz / 2), 0.03, bx, m_box, rot=(0, math.pi / 2, 0), verts=8))
        for p_ in parts:
            p_.visible_shadow = False
        samples.append(parts)
    # the two missiles, a third of full size, crossing at the same pace
    lo, hi = missile(cap=False), missile(cap=False)
    for ms in (lo, hi):
        ms["root"].scale = (0.5, 0.5, 0.5)
        for k in ms["shock_k"]:
            k.default_value = 0.0
        for o in ms["shock"]:
            o.scale = (1e-4,) * 3
    y_m = 0.0
    z_lo, z_hi = z0 + 0.9, z0 + AIR_H - 0.9
    f_sea, f_15, f_back, f_fuel = CLIP["sea"], CLIP["fifteen"], CLIP["back"], CLIP["fuel"]
    f_go = f_back - 40
    speed = 0.055                                 # m a frame, steady: far off-frame in the wide shots, mid-column on "burns"
    anchor("sea", fixed(BXC - 0.7, -ey, z0 + 0.75))
    anchor("high", fixed(BXC - 0.7, -ey, z0 + AIR_H - 0.75))
    anchor("low_m", lambda: lo["root"].matrix_world.translation + Vector((-0.4, 0, 0.0)))
    anchor("high_m", lambda: hi["root"].matrix_world.translation.copy())

    def frame(f):
        t = f / 60
        xm = speed * (f - f_fuel)
        lo["root"].location = (xm, y_m, z_lo)
        hi["root"].location = (xm, y_m, z_hi)
        # the flames: the same pace, but the low one burns harder (S76 "fighting it burns fuel")
        burn = smooth((f - f_fuel + 10) / 30)
        set_plume(lo, 3.0 + 4.0 * burn, 10.0 + 16.0 * burn)
        set_plume(hi, 3.0, 10.0)
        for (o, home, p1, p2, amp) in mols:
            # a gentle jiggle (air is never still), then the low missile's bow wave pushing the crowd aside
            j = Vector((math.sin(t * 1.7 * amp + p1), 0.4 * math.sin(t * 1.3 + p2), math.cos(t * 1.9 * amp + p2))) * 0.06
            d = home + j - Vector((xm + 2.1, y_m, z_lo))
            if abs(home.z - z_lo) < 2.2:
                ahead = d.x
                w = math.exp(-(d.y * d.y + d.z * d.z) / 1.1) * (1 / (1 + math.exp(-ahead * 3)))
                push = math.exp(-max(0, ahead) / 1.6) * w
                rad = Vector((0, d.y, d.z))
                if rad.length < 1e-3:
                    rad = Vector((0, 0, 1))
                j += rad.normalized() * 1.1 * push + Vector((0.9 * push, 0, 0))
            o.location = home + j
        for parts, f0 in ((samples[0], f_sea), (samples[1], f_15)):
            on = smooth((f - f0) / 18) * (1 - smooth((f - f_go) / 30))
            for p_ in parts:
                p_.scale = (1.0, 1.0, max(1e-3, on))
        box_a.default_value = 1.0
        # the camera: close on the crowded foot ("thick air, the kind you breathe"), up to the whole column on "fifteen",
        # then wide and a little lower for the two missiles
        u1 = keys(f, [(CLIP["start"], 0.0), (f_sea, 0.35), (f_15 + 30, 1.0)])
        u2 = keys(f, [(f_go - 20, 0.0), (CLIP["end"], 1.0)])
        zc = 1.6 + 3.4 * u1 - 0.3 * u2
        dist = 8.5 + 9.5 * u1 + 1.0 * u2
        cx = -2.5 + 2.5 * u1 + 0.8 * u2
        loc_w = Vector((cx + 1.5, -dist, zc + 0.6 + 0.8 * (1 - u1)))
        aim_w = Vector((cx, 0, zc))
        # from "pulls you back": alongside the low missile, close, so the crowd it shoulders aside is plain
        u3 = keys(f, [(f_go - 10, 0.0), (f_go + 50, 1.0)])
        loc_f = Vector((xm - 1.2, -7.0, z_lo + 1.4))
        aim_f = Vector((xm - 0.4, 0, z_lo + 0.1))
        aim_cam(cam, tuple(loc_w.lerp(loc_f, u3)), tuple(aim_w.lerp(aim_f, u3)), 35)

    tracked = track_cam(cam) + track_obj(lo["root"], hi["root"], props=("location",))
    tracked += track_obj(*[m[0] for m in mols], props=("location",))
    tracked += track_obj(*[p_ for ps in samples for p_ in ps], props=("scale",))
    for ms in (lo, hi):
        tracked += track_obj(ms["plume"], props=("location", "scale")) + [(ms["plume_k"], "default_value")]
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- the scooter (S43-44): push-starting an old Chetak
# A photo-scan of a real old Bajaj Chetak ("Scooter_Chetak_Old" by Amal.Kumar, Sketchfab, CC BY 4.0; credited in
# projects/brahmos-3d/credits.md). The scan's floor patch and the stone under it are cut away, the wheels are cut out
# of the scan so they can turn. Its schedule is in film frames (no keys): still, pushed from "push-starting", fires on
# "fires" (a jolt and a puff of two-stroke smoke), then rides off on "rolling".
CHETAK = os.path.join(ROOT_DIR, "library", "_cache", "model", "chetak_amalkumar.glb")
SCOOT_W = {"front": (-0.69, -0.335, 0.212, 0.058), "rear": (0.50, -0.26, 0.232, 0.075)}  # (x, y, cut radius, half width)
# in the scan the front (basket, fender) is at -x; the film turns it round so it rides to +x
SCOOT_R = 0.22


def chetak():
    """the scan, cleaned, standing on z = 0, front to +x; returns (root, front wheel, rear wheel)"""
    import bmesh
    bpy.ops.import_scene.gltf(filepath=CHETAK)
    imported = [o.name for o in bpy.context.selected_objects if o.type == "EMPTY"]
    ms = [o for o in bpy.context.selected_objects if o.type == "MESH"]     # the import's own meshes only
    bpy.ops.object.select_all(action="DESELECT")
    for o in ms:
        o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.parent = None
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for n in imported:
        if n in bpy.data.objects:
            bpy.data.objects.remove(bpy.data.objects[n])
    bm = bmesh.new()
    bm.from_mesh(o.data)
    z0 = min(v.co.z for v in bm.verts)

    def cut(f):
        c = f.calc_center_median()
        return (c.z < z0 + 0.034                                     # the scanned floor
                or (-0.32 < c.x < 0.10 and c.z < z0 + 0.235)         # the stone and the main stand (it rolls)
                or ((c.x > 0.76 or c.x < -0.92) and c.z < z0 + 0.12))  # loose floor edges
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if cut(f)], context="FACES")
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    bmesh.ops.translate(bm, vec=Vector((0, 0.27, -z0 + 0.0)), verts=bm.verts)   # centred on y = 0, tyres on z = 0
    bm.to_mesh(o.data)
    bm.free()
    o.name = "chetak"
    root = bpy.data.objects.new("scooter", None)
    bpy.context.scene.collection.objects.link(root)
    o.parent = root
    wheels = {}
    for k, (xc, yc, rc, hw) in SCOOT_W.items():
        yc += 0.27
        zc = 0.03 + SCOOT_R
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="DESELECT")
        bpy.ops.object.mode_set(mode="OBJECT")
        for v in o.data.vertices:
            v.select = math.hypot(v.co.x - xc, v.co.z - zc) < rc and abs(v.co.y - yc) < hw
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.separate(type="SELECTED")
        bpy.ops.object.mode_set(mode="OBJECT")
        w = [x for x in bpy.context.selected_objects if x is not o][0]
        w.name = f"wheel_{k}"
        bpy.context.scene.cursor.location = (xc, yc, zc)
        bpy.ops.object.select_all(action="DESELECT")
        w.select_set(True)
        bpy.context.view_layer.objects.active = w
        bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
        w.parent = root
        w.matrix_parent_inverse.identity()
        w.location = (xc, yc, zc)
        wheels[k] = w
    # the scan sits a little proud of the floor after the tyre bottoms went with it
    root.location.z = -0.03
    return root, wheels["front"], wheels["rear"], o


def puff_mat(name):
    """two-stroke smoke: a soft blue-grey ball, see-through at its edge; the object colour's red fades it"""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.30, 0.32, 0.36, 1)
    bsdf.inputs["Roughness"].default_value = 1.0
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.45
    core = bh._math(nt, "POWER", bh._math(nt, "SUBTRACT", 1.0, lw.outputs["Facing"], clamp=True), 2.6)
    oi = nt.nodes.new("ShaderNodeObjectInfo")
    sep = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(oi.outputs["Color"], sep.inputs[0])
    alpha = bh._math(nt, "MULTIPLY", core, sep.outputs[0], clamp=True)
    tr, mx = nt.nodes.new("ShaderNodeBsdfTransparent"), nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(alpha, mx.inputs["Fac"])
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], mx.inputs[2])
    nt.links.new(mx.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
    return m


def build_scooter(a):
    sc, cam = setup(a)
    bg = CLIP.get("bg", (0.96, 0.56, 0.20))
    bh.bright_world(sc, bg, hdri=0.9)
    root, fw, rw, body = chetak()
    bh.bright_floor("floor", bg, 0.0, centre=(8.0, 0.0), near=9.0, far=34.0, albedo=0.56)
    # light: a soft warm key from the front-left and above, a white fill from the camera side, a cool rim behind;
    # big enough to cover the whole ride
    k1 = light("AREA", (6.0, -7.0, 6.0), (6.0, 0, 0.4), 2600, (1.0, 0.93, 0.84), size=14.0)
    k2 = light("AREA", (8.0, 6.0, 4.0), (8.0, 0, 0.4), 700, (1.0, 1.0, 1.0), size=16.0)
    # the floor takes only a high sun (a soft contact shadow under the scooter all along its ride) and the studio map,
    # so it stays the background's colour; the two big areas light the scooter alone
    fl = bpy.data.objects["floor"]
    coll = bpy.data.collections.new("not_floor")
    coll.objects.link(fl)
    for lt in (k1, k2):
        lt.light_linking.receiver_collection = coll
    for co in coll.collection_objects:
        co.light_linking.link_state = "EXCLUDE"
    sun = light("SUN", (0, 0, 10), (0.6, 0.4, 0), 3.2, (1.0, 0.97, 0.92))
    sun.data.angle = math.radians(14)
    # a soft contact shadow under the scooter (the studio's light is too soft to draw one): a dark oval that fades
    # to nothing at its edge, riding with the scooter
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 0, 0.012))
    sh = bpy.context.object
    sh.name = "contact_shadow"
    sh.scale = (2.3, 0.95, 1)
    m_sh = bpy.data.materials.new("contact_shadow")
    m_sh.use_nodes = True
    nt = m_sh.node_tree
    nt.nodes.clear()
    tc, ln = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeVectorMath")
    ln.operation = "LENGTH"
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Location"].default_value = (-1.0, -1.0, 0)   # scale then move: uv 0..1 to -1..1
    mp.inputs["Scale"].default_value = (2.0, 2.0, 0)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], ln.inputs[0])
    fall = nt.nodes.new("ShaderNodeMapRange")
    fall.interpolation_type = "SMOOTHSTEP"
    fall.inputs["From Min"].default_value, fall.inputs["From Max"].default_value = 0.15, 1.0
    fall.inputs["To Min"].default_value, fall.inputs["To Max"].default_value = 0.42, 0.0
    nt.links.new(ln.outputs["Value"], fall.inputs["Value"])
    tr, em, mx = nt.nodes.new("ShaderNodeBsdfTransparent"), nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeMixShader")
    em.inputs["Color"].default_value = (0.0, 0.0, 0.0, 1)
    nt.links.new(fall.outputs["Result"], mx.inputs["Fac"])
    nt.links.new(tr.outputs[0], mx.inputs[1])
    nt.links.new(em.outputs[0], mx.inputs[2])
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    sh.data.materials.append(m_sh)
    sh.visible_shadow = False
    f_push, f_fire, f_roll = CLIP["push"], CLIP["fires"], CLIP["rolling"]
    a1, a2 = 1.0, 3.2                              # m/s^2: pushed by hand, then on its own engine
    t1 = (f_fire - f_push) / 60

    def dist(f):
        t = (f - f_push) / 60
        if t <= 0:
            return 0.0
        if t <= t1:
            return 0.5 * a1 * t * t
        u = t - t1
        return 0.5 * a1 * t1 * t1 + a1 * t1 * u + 0.5 * a2 * u * u
    # the puff: eight soft balls out of the exhaust (behind the engine, low on the right) from "fires", left where
    # they were made as the scooter goes; each grows and fades over about 1.2 s
    m_p = puff_mat("puff")
    puffs = []
    for i in range(8):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1.0)
        b = bpy.context.object
        b.name = f"puff_{i}"
        for poly in b.data.polygons:
            poly.use_smooth = True
        b.data.materials.append(m_p)
        b.visible_shadow = False
        puffs.append(b)
    seeds = [(0.13 * i, 0.6 + 0.15 * ((i * 37) % 5), ((i * 53) % 7 - 3) * 0.05) for i in range(8)]
    emit_at = {}
    anchor("scooter", lambda: root.matrix_world @ Vector((0.0, 0.0, 0.75)))
    anchor("exhaust", lambda: root.matrix_world @ Vector((0.80, -0.10, 0.25)))

    def frame(f):
        d = dist(f)
        root.location.x = d
        sh.location.x = d - 0.10
        ang = d / SCOOT_R
        fw.rotation_euler = (0, -ang, 0)      # turned round: forward is the scan's -x
        rw.rotation_euler = (0, -ang, 0)
        # the jolt when it fires: the body dips at the back and settles (a damped 4 Hz shake over 0.6 s)
        t = (f - f_fire) / 60
        jol = math.exp(-t / 0.18) * math.sin(2 * math.pi * 4 * t) if t > 0 else 0.0
        root.rotation_euler = (0, math.radians(1.2) * jol, math.pi)
        root.location.z = -0.03 + 0.012 * max(jol, 0)
        for i, (b, (dt, size, dy)) in enumerate(zip(puffs, seeds)):
            fe = f_fire + dt * 60
            age = (f - fe) / 60
            if age < 0:
                b.scale = (0.001, 0.001, 0.001)
                b.color = (0, 0, 0, 1)
                b.location = (-5, 0, -5)
                continue
            if i not in emit_at:
                emit_at[i] = None
            x0 = dist(fe) - 0.85
            k = 1 - math.exp(-age / 0.35)
            b.location = (x0 - 0.9 * k, -0.05 + dy - 0.25 * k, 0.22 + 0.35 * k)
            r = 0.06 + size * 0.32 * k
            b.scale = (r * 1.3, r, r)
            b.color = (0.45 * (1 - smooth(age / 1.3)), 0, 0, 1)
        # the camera: low, at the scooter's side and a little ahead, close on the old scooter; it trails as the
        # scooter rides off, so the scooter pulls ahead and the grid streams past
        cx = 0.85 * d + keys(f, [(CLIP["start"], 0.0), (f_fire, 0.2), (CLIP["end"], 1.2)])
        loc = (cx + 2.0, -2.9 + keys(f, [(CLIP["start"], 0.35), (f_fire, 0.0)]), 0.95)
        aim = (cx + 0.05, 0.0, 0.50)
        aim_cam(cam, loc, aim, keys(f, [(CLIP["start"], 36), (f_fire, 33), (CLIP["end"], 30)]))

    tracked = track_cam(cam) + track_obj(root, fw, rw, props=("location", "rotation_euler")) + track_obj(sh, props=("location",))
    tracked += track_obj(*puffs, props=("location", "scale", "color"))
    render(sc, a, frame, tracked)


# ---------------------------------------------------------------- the globe (S59-61 INS Ranvir; S83 the Philippines)
# The Earth from space, the Telly way: a real-texture Earth (Solar System Scope, CC BY 4.0, from NASA data; it has no
# borders) with India's official boundary drawn on it by us (Natural Earth's India point-of-view file, public domain),
# lit by the Sun as it stood at noon IST on 18 DEC 2008 (declination about -23.4 deg, over about 82.5 deg E). The pin is
# "the Bay of Bengal", not the ship's exact position (the record gives only the bay, B15).
EARTH_TEX = os.path.join(ROOT_DIR, "library", "_cache", "tex", "earth_daymap_8k.jpg")
INDIA_RINGS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "india_ind_rings.json")
RE = 10.0                                       # the globe's radius (1 unit = 637 km)
LL_BAY, LL_INDIA, LL_PHL = (85.6, 16.2), (79.0, 22.5), (120.2, 15.0)


def ll_xyz(lon, lat, r=RE):
    """lon/lat to the globe, matching the Image Texture node's sphere projection of an equirectangular map"""
    lo, la = math.radians(lon), math.radians(lat)
    # east is counter-clockwise seen from above the north pole; the Earth material maps the texture by the same rule
    return Vector((math.cos(lo) * math.cos(la), math.sin(lo) * math.cos(la), math.sin(la))) * r


def gc_points(a, b, n=64, lift=0.0):
    """a great-circle arc from lon/lat a to b, lifted off the surface by up to `lift` in the middle"""
    pa, pb = ll_xyz(*a, 1.0).normalized(), ll_xyz(*b, 1.0).normalized()
    om = math.acos(max(-1.0, min(1.0, pa.dot(pb))))
    pts = []
    for i in range(n + 1):
        t = i / n
        v = (math.sin((1 - t) * om) * pa + math.sin(t * om) * pb) / math.sin(om)
        pts.append(v.normalized() * (RE * 1.004 + lift * math.sin(math.pi * t)))
    return pts


def curve_obj(name, polylines, depth, m_, closed=False):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = depth
    cu.bevel_resolution = 2
    cu.use_fill_caps = True
    cu.bevel_factor_mapping_end = "SPLINE"
    for pts in polylines:
        sp = cu.splines.new("POLY")
        sp.points.add(len(pts) - 1)
        for p_, v in zip(sp.points, pts):
            p_.co = (v.x, v.y, v.z, 1.0)
        sp.use_cyclic_u = closed
    o = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(m_)
    return o


def build_globe(a):
    import json
    sc, cam = setup(a)
    sc.view_settings.view_transform, sc.view_settings.look = "Standard", "None"
    # space: deep navy with a fine star field (Voronoi points on the view direction)
    nt = sc.world.node_tree
    bg = nt.nodes["Background"]
    tc, vo = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeTexVoronoi")
    vo.inputs["Scale"].default_value = 260.0
    vo.inputs["Randomness"].default_value = 1.0
    nt.links.new(tc.outputs["Generated"], vo.inputs["Vector"])
    st = bh._math(nt, "LESS_THAN", vo.outputs["Distance"], 0.045)
    br = bh._math(nt, "MULTIPLY", st, bh._math(nt, "POWER", vo.outputs["Color"], 3.0) if False else 0.55)
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    mx.inputs[6].default_value = (0.006, 0.010, 0.026, 1)
    mx.inputs[7].default_value = (0.85, 0.88, 1.0, 1)
    nt.links.new(br, mx.inputs["Factor"])
    nt.links.new(mx.outputs[2], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 1.0
    # the Earth
    bpy.ops.mesh.primitive_uv_sphere_add(segments=256, ring_count=128, radius=RE)
    earth = bpy.context.object
    earth.name = "earth"
    for poly in earth.data.polygons:
        poly.use_smooth = True
    m_e = bpy.data.materials.new("earth")
    m_e.use_nodes = True
    ne = m_e.node_tree
    bs = ne.nodes["Principled BSDF"]
    tx = ne.nodes.new("ShaderNodeTexImage")
    tx.image = bpy.data.images.load(EARTH_TEX, check_existing=True)
    tx.interpolation = "Cubic"
    tx.extension = "REPEAT"
    # u = 0.5 + lon / 2pi, v = 0.5 + lat / pi, from the point's own direction (the inverse of ll_xyz)
    tc2 = ne.nodes.new("ShaderNodeTexCoord")
    sp_ = ne.nodes.new("ShaderNodeSeparateXYZ")
    ne.links.new(tc2.outputs["Object"], sp_.inputs[0])
    lon_ = bh._math(ne, "ARCTAN2", sp_.outputs["Y"], sp_.outputs["X"])
    ln_ = ne.nodes.new("ShaderNodeVectorMath")
    ln_.operation = "LENGTH"
    ne.links.new(tc2.outputs["Object"], ln_.inputs[0])
    lat_ = bh._math(ne, "ARCSINE", bh._math(ne, "DIVIDE", sp_.outputs["Z"], ln_.outputs["Value"]))
    u_ = bh._math(ne, "ADD", bh._math(ne, "DIVIDE", lon_, 2 * math.pi), 0.5)
    v_ = bh._math(ne, "ADD", bh._math(ne, "DIVIDE", lat_, math.pi), 0.5)
    cmb = ne.nodes.new("ShaderNodeCombineXYZ")
    ne.links.new(u_, cmb.inputs["X"])
    ne.links.new(v_, cmb.inputs["Y"])
    ne.links.new(cmb.outputs[0], tx.inputs["Vector"])
    ne.links.new(tx.outputs["Color"], bs.inputs["Base Color"])
    bs.inputs["Roughness"].default_value = 0.62
    bs.inputs["Specular IOR Level"].default_value = 0.2
    earth.data.materials.append(m_e)
    # the air: a thin blue rim that glows towards the limb
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=RE * 1.028)
    air = bpy.context.object
    air.name = "atmosphere"
    for poly in air.data.polygons:
        poly.use_smooth = True
    m_a = bpy.data.materials.new("atmosphere")
    m_a.use_nodes = True
    na = m_a.node_tree
    na.nodes.clear()
    lw = na.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.35
    rim = bh._math(na, "POWER", lw.outputs["Facing"], 4.0)
    em, tr, mxs = na.nodes.new("ShaderNodeEmission"), na.nodes.new("ShaderNodeBsdfTransparent"), na.nodes.new("ShaderNodeMixShader")
    em.inputs["Color"].default_value = (0.30, 0.58, 1.0, 1)
    em.inputs["Strength"].default_value = 1.2
    na.links.new(rim, mxs.inputs["Fac"])
    na.links.new(tr.outputs[0], mxs.inputs[1])
    na.links.new(em.outputs[0], mxs.inputs[2])
    out = na.nodes.new("ShaderNodeOutputMaterial")
    na.links.new(mxs.outputs[0], out.inputs["Surface"])
    air.data.materials.append(m_a)
    air.visible_shadow = False
    # the Sun at noon IST, 18 DEC 2008, and a faint fill so the night side is not void
    sun_dir = ll_xyz(82.5, -23.4, 1.0)
    sun = light("SUN", tuple(sun_dir * 50), (0, 0, 0), 4.2, (1.0, 0.97, 0.92))
    sun.data.angle = math.radians(0.6)
    light("SUN", tuple(-sun_dir * 50), (0, 0, 0), 0.25, (0.55, 0.65, 1.0))
    # India's official boundary, drawn on from the first word
    rings = json.load(open(INDIA_RINGS))["rings"]
    m_b, b_k, _ = glow_mat("india_line", (1.0, 0.70, 0.30), 5.0, 1.0)
    india = curve_obj("india", [[ll_xyz(lo, la, RE * 1.002) for lo, la in r] for r in rings], 0.011, m_b, closed=True)
    india.visible_shadow = False
    # the pin in the bay: a glowing stem and a ring that opens
    m_pin, pin_k, pin_a = glow_mat("pin", (1.0, 0.85, 0.35), 8.0, 0.0)
    pin = cyl("pin", (0, 0, 0), 0.025, 0.5, m_pin, verts=16)
    from catapult_hero2 import torus
    pring = torus("pin_ring", (0, 0, 0), 1.0, 0.012, m_pin)
    for o in (pin, pring):
        o.visible_shadow = False
    up_bay = ll_xyz(*LL_BAY, 1.0).normalized()
    v = CLIP.get("variant", "ranvir")
    arc = None
    if v == "philippines":
        m_arc, arc_k, _ = glow_mat("arc", (1.0, 0.85, 0.40), 6.0, 1.0)
        arc = curve_obj("arc", [gc_points(LL_INDIA, LL_PHL, 96, lift=0.9)], 0.02, m_arc)
        arc.visible_shadow = False
        tgt = LL_PHL
    else:
        tgt = LL_BAY
    up_t = ll_xyz(*tgt, 1.0).normalized()
    anchor("india", fixed(*ll_xyz(*LL_INDIA, RE)))
    anchor("bay", fixed(*ll_xyz(*LL_BAY, RE)))
    anchor("philippines", fixed(*ll_xyz(*LL_PHL, RE)))
    st0, st1 = CLIP["start"], CLIP["end"]

    def look(lon, lat, dist, tilt):
        """a camera over (lon, lat) at `dist` from the centre, tilted `tilt` degrees to the south, aimed at the
        surface point, north up"""
        tgt_ = ll_xyz(lon, lat, RE)
        pos = ll_xyz(lon, lat - tilt, dist)
        return pos, tgt_

    def frame(f):
        if v == "philippines":
            # from over India out to the Philippines; the arc draws on and the pin lands on "coast"
            lon = keys(f, [(st0, 86.0), (st1, 108.0)])
            lat = keys(f, [(st0, 14.0), (st1, 11.0)])
            dist = keys(f, [(st0, 24.0), (st1, 23.0)])
            arc.data.bevel_factor_end = max(0.0, min(1.0, smooth((f - st0 - 6) / 100)))
            arc_k.default_value = 6.0
            pin_at, pll = CLIP["coast"] - 20, LL_PHL
        else:
            # wide on India as the boundary draws; in to the bay on "Ranvir", the pin on "Bay of Bengal", a slow
            # push to the end
            lon = keys(f, [(st0, 72.0), (CLIP["ranvir"], 80.0), (CLIP["bay"] + 30, 85.0), (st1, 85.5)])
            lat = keys(f, [(st0, 14.0), (CLIP["ranvir"], 16.0), (CLIP["bay"] + 30, 14.5), (st1, 15.0)])
            dist = keys(f, [(st0, 34.0), (CLIP["ranvir"], 29.0), (CLIP["bay"] + 30, 17.5), (st1, 15.8)])
            pin_at, pll = CLIP["bay"], LL_BAY
        india.data.bevel_factor_end = max(0.001, min(1.0, smooth((f - st0) / 70)))
        u = smooth((f - pin_at) / 18)
        base = ll_xyz(*pll, RE * 1.0)
        nrm = base.normalized()
        h = 0.5 * u
        pin.location = base + nrm * (h / 2)
        pin.scale = (1, 1, max(u, 0.001))
        pin.rotation_euler = nrm.to_track_quat("Z", "Y").to_euler()
        rr = 0.05 + 0.55 * smooth((f - pin_at) / 40)
        pring.location = base + nrm * 0.01
        pring.rotation_euler = nrm.to_track_quat("Z", "Y").to_euler()
        pring.scale = (rr, rr, 1)
        pin_a.default_value = 0.95 * u
        pos, aim = look(lon, lat, dist, 14.0)
        prev = cam.rotation_euler.copy()
        aim_cam(cam, tuple(pos), tuple(aim), 35)
        # north up, and an Euler compatible with the last frame's, so the keyed rotation never wraps a full turn
        # between frames (a wrap smeared a whole frame with motion blur)
        cam.rotation_euler = (aim - pos).to_track_quat("-Z", "Y").to_euler("XYZ", prev)

    tracked = track_cam(cam) + track_obj(pin, pring, props=("location", "rotation_euler", "scale"))
    tracked += [(india.data, "bevel_factor_end"), (pin_a, "default_value")]
    if arc:
        tracked += [(arc.data, "bevel_factor_end")]
    render(sc, a, frame, tracked)

SHOTS = {"h1a": build_h1a, "h1b": build_h1b, "h2": build_h2, "h3": build_h3, "h4": build_h4, "h5a": build_h5a, "h5b": build_h5b, "h5c": build_h5c,
         "scooter": build_scooter, "globe": build_globe, "air": build_air, "thumb_flip": lambda a: build_h1b(a, thumb=True),
         "thumb_inside": thumb_shot(build_h3), "thumb_engines": thumb_shot(build_h4)}


EDL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "brahmos_edl.json")


def run_clip(a):
    """one clip of the edit list: output frames 0..n-1 of the clip, each set from the scene's own time (the clip's
    keys, or the film frame itself for schedules written in film frames); the label anchors go next to the frames"""
    import json
    c = next((k for k in json.load(open(EDL))["clips"] if k["name"] == a.clip), None)
    if c is None or c["kind"] != "blender":
        sys.exit(f"no Blender clip {a.clip}")
    CLIP.update(c)
    bh.STYLE.clear()
    if c.get("bg"):
        bh.STYLE["bg"] = tuple(c["bg"])
    n = c["end"] - c["start"]
    if a.frames == "0-0":
        a.frames = f"0-{n - 1}"
    if c["keys"]:
        ch2.REMAP = monotone([(f - c["start"], v) for f, v in c["keys"]])
    else:
        ch2.REMAP = lambda f: f + c["start"]
    ch2.NAME = c["name"]
    ch2.ON_FRAME = on_frame
    a.shot = c["shot"]
    SHOTS[c["shot"]](a)
    os.makedirs(a.out, exist_ok=True)
    lo, hi = map(int, a.frames.split("-"))
    with open(os.path.join(a.out, f"{c['name']}_anchors_{lo:04d}.json"), "w") as fh:
        json.dump({k: {str(f): v for f, v in t.items() if lo <= f <= hi} for k, t in TRACK.items()}, fh)


def main():
    a = args()
    if a.clip:
        run_clip(a)
        return
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
