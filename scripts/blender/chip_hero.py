"""Hero shots for india-chip-fab-wall (plan §8). Every shot is labelled ILLUSTRATION in Remotion; the violet light is
labelled as our depiction of a light the eye cannot see (plan §5).

  .venv-blender/bin/python scripts/blender/chip_hero.py --shot NAME --out DIR --frames a-b --step 2 [--w --h]

Sizes from the record where one exists: the wafer is 300 mm across (Tata: "300mm (12-inch) Fab", C53) and drawn
1 mm thick; dies are drawn 12 x 10 mm with 0.3 mm scribe lines (illustrative). The EUV droplet is enlarged (the real
one is tens of micrometres), so H2 is SIMPLIFIED as well as an ILLUSTRATION. The DUV lens and its water film are drawn
from the immersion principle (ASML NXT:2050i, C59), not from any one lens.

Shots (frames at 60 fps; every camera move is one way, eased, never returning: owner, zero ping-pong):
  wafer (0-239)  H1, the cold open: a patterned 300 mm wafer on a vacuum chuck in an amber lithography bay; the
                 camera cranes down from 35 to 12 degrees and pushes in, ending on the die grid's rainbow sheen.
  thumb (0)      the thumbnail plate: the wafer upright in an edge-grip stand on the steel bench, warm key from the
                 left, a sheer wall of violet light rising on the right; the bottom-right kept plain.
  euv   (0-269)  H2: inside an EUV source vessel (cutaway): a tin drop falls; the pre-pulse (110) spreads it into a
                 disc; the main pulse (150) bursts it into white-violet plasma that lights the collector mirror; the
                 next drop enters. The camera tracks left to right across the vessel.
  duv   (0-209)  H3: the last element of a 193 nm projection lens, a film of water under it, the wafer stage stepping
                 die to die beneath (steps at 40, 90, 140, 190: the tick); the camera pushes in along the axis.
Deterministic: fixed seeds, no simulation; labels and text come from Remotion.
"""
import math
import os
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catapult_hero2 import (  # noqa: E402
    _bsdf, aim_cam, args, box, cyl, finish, glass, haze, keys, light, mat, mesh_obj, pbr, render, setup, sphere,
    torus, track_cam, track_obj, world_hdri)

AMBER = (1.0, 0.58, 0.14)      # lithography-bay amber light (linear)
AMBER_SOFT = (1.0, 0.68, 0.24)
VIOLET = (0.38, 0.10, 1.0)     # our depiction of ultraviolet
R_WAFER, T_WAFER = 0.150, 0.001
DIE_X, DIE_Y = 0.012, 0.010


# ---------------------------------------------------------------- shader helpers
def _math(nt, op, a=None, b=None):
    n = nt.nodes.new("ShaderNodeMath")
    n.operation = op
    if a is not None:
        if isinstance(a, (int, float)):
            n.inputs[0].default_value = a
        else:
            nt.links.new(a, n.inputs[0])
    if b is not None:
        if isinstance(b, (int, float)):
            n.inputs[1].default_value = b
        else:
            nt.links.new(b, n.inputs[1])
    return n.outputs[0]


def _vmath(nt, op, a=None, b=None):
    n = nt.nodes.new("ShaderNodeVectorMath")
    n.operation = op
    if a is not None:
        nt.links.new(a, n.inputs[0])
    if b is not None:
        nt.links.new(b, n.inputs[1])
    return n


def _mix_rgba(nt, fac, a, b, blend="MIX"):
    n = nt.nodes.new("ShaderNodeMix")
    n.data_type = "RGBA"
    n.blend_type = blend
    if isinstance(fac, (int, float)):
        n.inputs["Factor"].default_value = fac
    else:
        nt.links.new(fac, n.inputs["Factor"])
    if isinstance(a, tuple):
        n.inputs[6].default_value = (*a, 1) if len(a) == 3 else a
    else:
        nt.links.new(a, n.inputs[6])
    if isinstance(b, tuple):
        n.inputs[7].default_value = (*b, 1) if len(b) == 3 else b
    else:
        nt.links.new(b, n.inputs[7])
    return n.outputs[2]


def _mix_float(nt, fac, a, b):
    n = nt.nodes.new("ShaderNodeMix")
    n.data_type = "FLOAT"
    if isinstance(fac, (int, float)):
        n.inputs["Factor"].default_value = fac
    else:
        nt.links.new(fac, n.inputs["Factor"])
    if isinstance(a, (int, float)):
        n.inputs[2].default_value = a
    else:
        nt.links.new(a, n.inputs[2])
    if isinstance(b, (int, float)):
        n.inputs[3].default_value = b
    else:
        nt.links.new(b, n.inputs[3])
    return n.outputs[0]


def glow_mat(name, color, strength, blend=0.75, power=2.2):
    """Additive transparent emission that fades smoothly to zero at grazing angles (never opaque black at 0)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    em.inputs["Strength"].default_value = strength
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = blend
    inv = _math(nt, "SUBTRACT", 1.0, lw.outputs["Facing"])
    pw = _math(nt, "POWER", inv, power)
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(pw, mx.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mx.inputs[1])
    nt.links.new(em.outputs["Emission"], mx.inputs[2])
    nt.links.new(mx.outputs["Shader"], out.inputs["Surface"])
    return m, em.inputs["Strength"]


def lathe(name, profile_rz, m, segs=128, smooth_angle=60):
    """Revolve a closed/open (r, z) profile around the Z axis cleanly (no overlapping glass shells)."""
    verts, faces = [], []
    for r, z in profile_rz:
        for k in range(segs):
            a = k / segs * math.tau
            verts.append((r * math.cos(a), r * math.sin(a), z))
    n = len(profile_rz)
    for i in range(n - 1):
        if profile_rz[i][0] == 0.0 or profile_rz[i + 1][0] == 0.0:
            continue
        for k in range(segs):
            a, b = i * segs + k, i * segs + (k + 1) % segs
            faces.append((a, b, b + segs, a + segs))
    # cap if first or last point has r > 0 and meets an axis point
    for idx, rev in ((0, True), (-1, False)):
        if profile_rz[idx][0] == 0.0:
            c = len(verts)
            verts.append((0.0, 0.0, profile_rz[idx][1]))
            ring_i = 1 if idx == 0 else n - 2
            base = ring_i * segs
            for k in range(segs):
                k1 = (k + 1) % segs
                faces.append((c, base + k1, base + k) if rev else (c, base + k, base + k1))
    o = mesh_obj(name, verts, faces, m)
    return finish(o, 0, smooth_angle)


def half_cyl_shell(name, r_in, r_out, x0, x1, z_c, y_c, ang0, ang1, m, segs=64):
    """Thick cutaway cylindrical shell along X around (y_c, z_c) from ang0 to ang1 radians (0 = +Y back)."""
    verts, faces = [], []
    for x in (x0, x1):
        for i in range(segs + 1):
            a = ang0 + (ang1 - ang0) * i / segs
            verts.append((x, y_c + r_out * math.cos(a), z_c + r_out * math.sin(a)))
        for i in range(segs + 1):
            a = ang0 + (ang1 - ang0) * i / segs
            verts.append((x, y_c + r_in * math.cos(a), z_c + r_in * math.sin(a)))
    stride = 2 * (segs + 1)
    n_arc = segs + 1
    # Outer wall, inner wall, and two axial cut faces
    for i in range(segs):
        faces.append((i, i + 1, stride + i + 1, stride + i))
        faces.append((n_arc + i + 1, n_arc + i, stride + n_arc + i, stride + n_arc + i + 1))
    faces.append((0, n_arc, stride + n_arc, stride))
    faces.append((segs, stride + segs, stride + n_arc + segs, n_arc + segs))
    # End caps at x0 and x1 bridged cleanly as quads (no concave N-gon artifacts)
    for i in range(segs):
        faces.append((i + 1, i, n_arc + i, n_arc + i + 1))
        faces.append((stride + i, stride + i + 1, stride + n_arc + i + 1, stride + n_arc + i))
    o = mesh_obj(name, verts, faces, m)
    return finish(o, 0.004, 38)


# ---------------------------------------------------------------- the patterned wafer
def wafer_material(irid_boost=1.0):
    """300 mm patterned silicon: mirror-dark specular base, crisp die grid with internal circuit sub-blocks,
    and view-dependent diffraction rainbow sheen across the die array."""
    m = bpy.data.materials.new("wafer")
    m.use_nodes = True
    nt, p = m.node_tree, _bsdf(m)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    # Edge exclusion zone: mask dies cleanly inside r < R_WAFER - 0.0045
    rad = _math(nt, "SQRT", _math(nt, "ADD",
                                  _math(nt, "MULTIPLY", sep.outputs["X"], sep.outputs["X"]),
                                  _math(nt, "MULTIPLY", sep.outputs["Y"], sep.outputs["Y"])))
    in_dies = _math(nt, "LESS_THAN", rad, R_WAFER - 0.0045)
    # Only top face gets dies (z > 0.0001 in local object space)
    top_face = _math(nt, "GREATER_THAN", sep.outputs["Z"], 0.0001)
    die_zone = _math(nt, "MULTIPLY", in_dies, top_face)

    def grid_uv(axis, pitch):
        div = _math(nt, "DIVIDE", sep.outputs[axis], pitch)
        fr = _math(nt, "FRACT", div)
        cell = _math(nt, "FLOOR", div)
        dist = _math(nt, "ABSOLUTE", _math(nt, "SUBTRACT", fr, 0.5))
        is_line = _math(nt, "GREATER_THAN", dist, 0.5 - 0.00028 / pitch)
        return fr, cell, is_line

    u, cx, lx = grid_uv("X", DIE_X)
    v, cy, ly = grid_uv("Y", DIE_Y)
    scribe = _math(nt, "MAXIMUM", lx, ly)
    active_die = _math(nt, "MULTIPLY", die_zone, _math(nt, "SUBTRACT", 1.0, scribe))

    # Sub-blocks inside each 12x10 mm die: 4 functional zones (logic, SRAM stripes, I/O bus, core array)
    bx = _math(nt, "GREATER_THAN", u, 0.44)
    by = _math(nt, "GREATER_THAN", v, 0.52)
    block_id = _math(nt, "ADD", _math(nt, "MULTIPLY", bx, 0.37), _math(nt, "MULTIPLY", by, 0.61))

    # Fine circuit gratings inside sub-blocks (horizontal in top blocks, vertical in bottom blocks)
    stripe_x = _math(nt, "GREATER_THAN", _math(nt, "FRACT", _math(nt, "MULTIPLY", u, 28.0)), 0.45)
    stripe_y = _math(nt, "GREATER_THAN", _math(nt, "FRACT", _math(nt, "MULTIPLY", v, 36.0)), 0.42)
    bus = _math(nt, "LESS_THAN", _math(nt, "ABSOLUTE", _math(nt, "SUBTRACT", v, 0.52)), 0.035)
    grating = _math(nt, "MAXIMUM", bus, _mix_float(nt, by, stripe_x, stripe_y))

    # Per-die hash so neighbouring dies read subtly distinct like real wafer die variation
    die_hash = _math(nt, "FRACT", _math(nt, "MULTIPLY",
                                        _math(nt, "SINE", _math(nt, "ADD",
                                                                _math(nt, "MULTIPLY", cx, 12.9898),
                                                                _math(nt, "MULTIPLY", cy, 78.233))),
                                        43758.5453))

    # Optical diffraction phase: depends on view angle (Incoming.X / Incoming.Y), wafer position, and block_id
    sep_inc = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geo.outputs["Incoming"], sep_inc.inputs["Vector"])
    view_term = _math(nt, "ADD",
                      _math(nt, "MULTIPLY", sep_inc.outputs["X"], 1.35),
                      _math(nt, "MULTIPLY", sep_inc.outputs["Y"], 1.15))
    pos_term = _math(nt, "ADD",
                     _math(nt, "MULTIPLY", sep.outputs["X"], 2.1),
                     _math(nt, "MULTIPLY", sep.outputs["Y"], 1.6))
    # Smooth block_id weight so diffraction sweeps organically across the wafer without checkerboard tiles
    diff_raw = _math(nt, "ADD", _math(nt, "ADD", view_term, pos_term),
                     _math(nt, "ADD", _math(nt, "MULTIPLY", block_id, 0.08),
                           _math(nt, "MULTIPLY", die_hash, 0.05)))
    diff_phase = _math(nt, "FRACT", diff_raw)

    # Warm rainbow diffraction palette (warm gold -> amber-copper -> rose-violet -> sapphire-cyan -> warm gold)
    rain = nt.nodes.new("ShaderNodeValToRGB")
    cr = rain.color_ramp
    cr.interpolation = "B_SPLINE"
    stops = [
        (0.00, (1.00, 0.72, 0.18, 1)),
        (0.24, (0.94, 0.46, 0.12, 1)),
        (0.45, (0.76, 0.24, 0.46, 1)),
        (0.64, (0.18, 0.48, 0.88, 1)),
        (0.80, (0.95, 0.68, 0.16, 1)),
        (1.00, (1.00, 0.72, 0.18, 1)),
    ]
    cr.elements[0].position, cr.elements[0].color = stops[0]
    cr.elements[1].position, cr.elements[1].color = stops[-1]
    for pos, col in stops[1:-1]:
        e = cr.elements.new(pos)
        e.color = col
    nt.links.new(diff_phase, rain.inputs["Fac"])

    # Grazing factor: diffraction sheen peaks at low/mid grazing angles while dead-on stays mirror-dark silicon
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.40
    sheen_mask = _math(nt, "MULTIPLY", active_die,
                       _math(nt, "MULTIPLY",
                             _math(nt, "ADD", 0.36, _math(nt, "MULTIPLY", lw.outputs["Facing"], 0.64)),
                             _math(nt, "ADD", 0.55, _math(nt, "MULTIPLY", grating, 0.45))))

    # Base color: mirror-dark obsidian silicon, dark matte scribe streets, restrained diffraction tint
    si_dark = (0.008, 0.010, 0.014)
    si_edge = (0.07, 0.075, 0.09)
    scribe_col = (0.004, 0.005, 0.007)
    die_tinted = _mix_rgba(nt, _math(nt, "MULTIPLY", sheen_mask, 0.16 * irid_boost),
                           si_dark, rain.outputs["Color"])
    surf_col = _mix_rgba(nt, scribe, die_tinted, scribe_col)
    final_col = _mix_rgba(nt, die_zone, si_edge, surf_col)
    nt.links.new(final_col, p.inputs["Base Color"])

    # Metallic & roughness: mirror-smooth silicon (0.045-0.13) vs dull scribe lines (0.52) vs patterned grating
    die_rough = _mix_float(nt, grating, 0.045, 0.13)
    zone_rough = _mix_float(nt, scribe, die_rough, 0.52)
    nt.links.new(_mix_float(nt, die_zone, 0.04, zone_rough), p.inputs["Roughness"])
    nt.links.new(_mix_float(nt, _math(nt, "MULTIPLY", die_zone, scribe), 0.90, 0.25), p.inputs["Metallic"])

    # Specular tint carries the rainbow diffraction sheen cleanly on dark mirror silicon
    if "Specular Tint" in p.inputs:
        nt.links.new(_mix_rgba(nt, _math(nt, "MULTIPLY", sheen_mask, 0.92),
                               (1.0, 1.0, 1.0), rain.outputs["Color"]),
                     p.inputs["Specular Tint"])

    # Anisotropic highlights along circuit orientation
    if "Anisotropic" in p.inputs:
        nt.links.new(_math(nt, "MULTIPLY", active_die, 0.65), p.inputs["Anisotropic"])
        nt.links.new(_mix_float(nt, by, 0.0, 0.25), p.inputs["Anisotropic Rotation"])

    # Subtle oxide/resist coat with thin-film interference (180-360 nm: warm gold -> copper -> sapphire)
    if "Coat Weight" in p.inputs:
        nt.links.new(_math(nt, "MULTIPLY", active_die, 0.14), p.inputs["Coat Weight"])
        p.inputs["Coat Roughness"].default_value = 0.06
        p.inputs["Coat IOR"].default_value = 1.60
        nt.links.new(_mix_rgba(nt, _math(nt, "MULTIPLY", sheen_mask, 0.92),
                               (1.0, 1.0, 1.0), rain.outputs["Color"]),
                     p.inputs["Coat Tint"])

    if "Thin Film Thickness" in p.inputs:
        film_t = _math(nt, "ADD", 175.0, _math(nt, "MULTIPLY", diff_phase, 185.0))
        nt.links.new(film_t, p.inputs["Thin Film Thickness"])
        p.inputs["Thin Film IOR"].default_value = 1.38

    # Subtle micro-relief bump from scribe streets + circuit grating
    bump_h = _math(nt, "ADD", _math(nt, "MULTIPLY", grating, 0.25),
                   _math(nt, "MULTIPLY", scribe, -0.75))
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.12
    bump.inputs["Distance"].default_value = 0.0005
    nt.links.new(_math(nt, "MULTIPLY", bump_h, die_zone), bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def wafer(loc=(0, 0, 0), rot=(0, 0, 0), irid_boost=1.0):
    w = cyl("wafer", loc, R_WAFER, T_WAFER, wafer_material(irid_boost=irid_boost), rot=rot, verts=256, bevel=0.0003)
    return (w,)


def bay(sc, cam, chuck=True):
    """The amber lithography bay: brushed stainless cleanroom bench, vacuum chuck, overhead amber light strips
    for wafer reflection, cleanroom bulkhead background, cool steel rim fill, thin haze."""
    world_hdri(sc, "machine_shop_02", 0.11, rot=0.7, color=AMBER_SOFT, bg_strength=0.04)
    # one large brushed plate (3 m a tile, so no panel seams cross the frame; 30 NOV: at 0.75 m the seams and grime
    # read as stained floor tiles under the amber light)
    bench_m = pbr("bench", "metal_plate_02", 3.0, tint=(0.46, 0.47, 0.50), rough=(0.22, 0.40), metal=0.92,
                  nor=0.15, grime=0.05)
    bench = box("bench", (0, 0.15, -0.045), (2.4, 1.8, 0.06), bench_m, bevel=0.004)
    steel_m = pbr("bay_steel", "metal_plate_02", 1.2, tint=(0.30, 0.31, 0.35), rough=(0.28, 0.55), metal=0.88,
                  nor=0.35, grime=0.25)

    # Cleanroom bay background equipment & amber light panels (so low-angle shots see a bay, not black void)
    box("back_wall", (0, 1.35, 0.45), (3.2, 0.12, 1.4), steel_m, bevel=0.008)
    for x in (-0.95, -0.35, 0.35, 0.95):
        box(f"bay_col{x}", (x, 1.15, 0.42), (0.12, 0.18, 1.2), steel_m, bevel=0.006)
    bar_m = mat("amber_panel", (1.0, 0.54, 0.12), 0.2, emit=(1.0, 0.48, 0.08), strength=2.6)
    for i, (x, y, z) in enumerate(((-0.42, 0.78, 0.46), (0.0, 0.92, 0.50), (0.48, 0.78, 0.46),
                                   (-0.28, 0.45, 0.68), (0.30, 0.52, 0.68))):
        box(f"light_strip{i}", (x, y, z), (0.36, 0.06, 0.02), bar_m, rot=(0.15, 0, 0), bevel=0.004)

    if chuck:
        chuck_m = mat("chuck", (0.42, 0.43, 0.46), 0.22, metal=1.0)
        ped_m = mat("chuck_ped", (0.24, 0.25, 0.28), 0.32, metal=1.0)
        cyl("chuck_ped", (0, 0, -0.011), 0.168, 0.010, ped_m, verts=192, bevel=0.002)
        cyl("chuck", (0, 0, -0.0035), 0.156, 0.007, chuck_m, verts=192, bevel=0.0012)
        for i, r in enumerate((0.04, 0.08, 0.12)):   # vacuum grooves
            torus(f"groove{i}", (0, 0, 0.0001), r, 0.0006, mat(f"groove{i}", (0.03, 0.03, 0.04), 0.5, metal=1.0),
                  seg=192)
        for ang in (0, 120, 240):
            a_rad = math.radians(ang + 25)
            cyl(f"pin{ang}", (0.153 * math.cos(a_rad), 0.153 * math.sin(a_rad), 0.0008), 0.0022, 0.0018,
                mat(f"pin_m{ang}", (0.65, 0.61, 0.54), 0.20, metal=1.0), verts=24)

    # Lighting: narrower cleanroom light-bar bounce so frame 0 AND frame 239 keep mirror-dark silicon contrast
    l_refl = light("AREA", (-0.25, 0.78, 0.54), (0, 0.02, 0), 16, AMBER, size=0.85)
    l_refl.data.shape = "RECTANGLE"
    l_refl.data.size_y = 0.14
    l_refl2 = light("AREA", (0.28, 0.88, 0.48), (0, 0.02, 0), 14, AMBER, size=0.70)
    l_refl2.data.shape = "RECTANGLE"
    l_refl2.data.size_y = 0.14
    light("AREA", (-0.70, -0.25, 0.62), (0, 0, 0), 22, AMBER, size=0.45)
    light("AREA", (0.72, 0.35, 0.40), (0, 0, 0), 18, (0.70, 0.84, 1.0), size=0.75)
    haze((0, 0.25, 0.28), (2.2, 2.0, 0.75), float(os.environ.get("CHIP_HAZE", "0.02")), color=(1.0, 0.82, 0.58))
    return bench


def build_wafer(a):
    sc, cam = setup(a, exposure=-0.35)
    if a.shot == "thumb":
        return build_thumb(a, sc, cam)
    bay(sc, cam, chuck=True)
    wafer((0, 0, T_WAFER / 2 + 0.0002), irid_boost=1.15)

    # crane down 35 -> 12 degrees while pushing from 0.62 m to 0.26 m from the wafer's centre-front, one way
    def frame(f):
        t = keys(f, [(0, 0.0), (239, 1.0)])
        el = math.radians(35 - 23 * t)
        d = 0.62 - 0.36 * t
        az = math.radians(-62 + 10 * t)
        tgt = (0.018 * t, 0.022 * t, 0.0008)
        loc = (tgt[0] + d * math.cos(el) * math.cos(az), tgt[1] + d * math.cos(el) * math.sin(az),
               tgt[2] + d * math.sin(el))
        aim_cam(cam, loc, tgt, 50 + 15 * t, fstop=14.0)

    render(sc, a, frame, track_cam(cam))


def build_thumb(a, sc, cam):
    sc.view_settings.exposure = 0.05
    world_hdri(sc, "machine_shop_02", 0.24, rot=0.9, color=AMBER_SOFT, bg_strength=0.14)
    # Brushed cleanroom stainless bench (no warehouse diamond plate), plain and calm in bottom-right
    bench_m = pbr("bench", "metal_plate_02", 0.85, tint=(0.68, 0.70, 0.74), rough=(0.24, 0.44), metal=0.90,
                  nor=0.22, grime=0.06)
    box("bench", (0.15, 0.15, -0.03), (2.6, 2.0, 0.06), bench_m, bevel=0.004)
    # Warm cleanroom stainless bulkhead behind left/center (subtle grain, bright warm amber-steel)
    wall_bg_m = pbr("bay_bg", "metal_plate_02", 2.4, tint=(0.62, 0.56, 0.48), rough=(0.35, 0.55), metal=0.82,
                    nor=0.18)
    box("bay_bg", (-0.35, 0.85, 0.38), (1.8, 0.06, 1.0), wall_bg_m, rot=(0, 0, math.radians(-12)), bevel=0.005)

    # Wafer upright in an edge-grip stand on the steel bench, rotated (-15 deg) to catch rich warm gold & rainbow sheen
    rot_z = math.radians(-15)
    wafer((0.0, 0.0, R_WAFER + 0.015), rot=(math.pi / 2, 0, rot_z), irid_boost=0.5)
    grip = mat("grip", (0.08, 0.08, 0.09), 0.35)
    for x in (-0.068, 0.068):
        box(f"finger{x}", (x * math.cos(rot_z), x * math.sin(rot_z), 0.015),
            (0.028, 0.026, 0.028), grip, rot=(0, 0, rot_z), bevel=0.003)
    box("stand", (0, 0, 0.004), (0.21, 0.065, 0.008), mat("stand", (0.72, 0.73, 0.76), 0.22, metal=1.0),
        rot=(0, 0, rot_z), bevel=0.002)

    # Sheer wall of violet light on the right, extending cleanly past right & top frame edges, plain bench below
    m_v = bpy.data.materials.new("violet_wall")
    m_v.use_nodes = True
    nt = m_v.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Generated"], sep.inputs["Vector"])
    rx = nt.nodes.new("ShaderNodeMapRange")
    rx.inputs["From Min"].default_value, rx.inputs["From Max"].default_value = 0.0, 0.06
    nt.links.new(sep.outputs["X"], rx.inputs["Value"])
    rz = nt.nodes.new("ShaderNodeMapRange")
    rz.inputs["From Min"].default_value, rz.inputs["From Max"].default_value = 0.0, 0.22
    nt.links.new(sep.outputs["Z"], rz.inputs["Value"])
    mp_v = nt.nodes.new("ShaderNodeMapping")
    mp_v.inputs["Scale"].default_value = (18.0, 1.0, 1.5)
    nt.links.new(tc.outputs["Generated"], mp_v.inputs["Vector"])
    nz_v = nt.nodes.new("ShaderNodeTexNoise")
    nz_v.inputs["Scale"].default_value = 2.0
    nt.links.new(mp_v.outputs["Vector"], nz_v.inputs["Vector"])
    edge_boost = nt.nodes.new("ShaderNodeMapRange")
    edge_boost.inputs["From Min"].default_value, edge_boost.inputs["From Max"].default_value = 0.01, 0.22
    edge_boost.inputs["To Min"].default_value, edge_boost.inputs["To Max"].default_value = 6.0, 2.6
    nt.links.new(sep.outputs["X"], edge_boost.inputs["Value"])
    streak_str = _math(nt, "MULTIPLY", edge_boost.outputs["Result"],
                       _math(nt, "ADD", 0.72, _math(nt, "MULTIPLY", nz_v.outputs["Fac"], 0.45)))
    alpha = _math(nt, "MULTIPLY", rx.outputs["Result"], rz.outputs["Result"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.22, 0.02, 1.0, 1)
    nt.links.new(_math(nt, "MULTIPLY", streak_str, 0.55), em.inputs["Strength"])  # r04: dimmer = deeper violet (AgX washes bright violet to lavender)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(_math(nt, "MULTIPLY", alpha, 0.88), mx.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mx.inputs[1])
    nt.links.new(em.outputs["Emission"], mx.inputs[2])
    nt.links.new(mx.outputs["Shader"], out.inputs["Surface"])

    # Violet light wall spans from behind wafer's right side all the way out past the right/top frame edges
    vwall = box("wall", (0.56, 0.20, 0.56), (0.88, 0.015, 0.98), m_v, rot=(0, 0, math.radians(-10)))
    vwall.visible_diffuse = False
    vwall.visible_glossy = False

    # Lighting: broad warm amber-gold softbox in the wafer's (-X, -Y) mirror cone (rich gold sheen on dark silicon)
    light("AREA", (-0.68, -0.35, 0.34), (0.0, 0.0, 0.16), 60, (1.0, 0.70, 0.24), size=0.55)
    l_spec = light("AREA", (-0.28, -0.85, 0.24), (0.0, 0.0, 0.16), 38, (1.0, 0.70, 0.22), size=1.10)  # r04: gold face
    l_spec.data.shape = "RECTANGLE"
    l_spec.data.size_y = 0.95
    l_spec.visible_diffuse = False
    # Overhead warm cleanroom light keeping >=60% of frame bright and bottom-right bench clean brushed steel
    light("AREA", (0.20, -0.10, 0.80), (0.12, 0.02, 0.0), 75, (1.0, 0.88, 0.70), size=1.15)
    # Focused violet rim onto the wafer's right edge (does not spill onto the bottom-right bench)
    light("SPOT", (0.36, 0.02, 0.24), (0.12, 0.0, 0.16), 18, VIOLET, size=0.06, spot=28)
    haze((0.05, 0.1, 0.26), (1.8, 1.4, 0.8), float(os.environ.get("CHIP_HAZE", "0.02")), color=(1.0, 0.88, 0.72))

    aim_cam(cam, (-0.28, -0.74, 0.21), (0.04, 0.0, 0.165), 42, fstop=9.0)
    render(sc, a, lambda f: None, [])


# ---------------------------------------------------------------- H2: the EUV light source (cutaway)
def build_euv(a):
    # r04 (1 DEC): the r03 vessel read as a black porthole on a TV; brighter base exposure and fills so the chamber,
    # the collector and the drop read before the flash, and the flash then lights the whole vessel
    sc, cam = setup(a, exposure=0.35)
    world_hdri(sc, "industrial_pipe_and_valve_01", 0.22, rot=0.8, bg_strength=0.0)
    steel = pbr("vessel", "metal_plate_02", 1.4, tint=(0.48, 0.50, 0.55), rough=(0.24, 0.52), metal=0.92,
                nor=0.35, grime=0.22)
    dark_steel = mat("vessel_dark", (0.22, 0.23, 0.26), 0.40, metal=0.92)
    port_dark = mat("port_dark", (0.05, 0.055, 0.065), 0.35, metal=0.85)

    # Cutaway cylindrical vacuum chamber (wraps around +Y back, open toward -Y camera)
    ang0, ang1 = -math.pi * 0.56, math.pi * 0.56
    half_cyl_shell("chamber_shell", 0.74, 0.80, -1.35, 1.35, 0.18, 0.20, ang0, ang1, steel, segs=64)
    for i, x in enumerate((-1.25, -0.48, 0.48, 1.25)):
        w = 0.07 if abs(x) > 1.0 else 0.035
        half_cyl_shell(f"rib{i}", 0.70, 0.85, x - w / 2, x + w / 2, 0.18, 0.20, ang0, ang1, dark_steel, segs=64)
    box("floor", (0, 0.25, -0.64), (3.2, 1.8, 0.05), dark_steel, bevel=0.01)

    # Collector: dished multilayer mirror behind the drop with machined optical rim & dark central laser aperture
    coll_m = mat("coll", (0.86, 0.72, 0.48), 0.13, metal=1.0)  # Mo/Si multilayer: a warm gold sheen
    pc = _bsdf(coll_m)
    if "Thin Film Thickness" in pc.inputs:
        pc.inputs["Thin Film Thickness"].default_value = 310.0
        pc.inputs["Thin Film IOR"].default_value = 1.48
    sphere("collector", (0, 0.72, 0.15), 0.54, coll_m, scale=(1, 0.30, 1), seg=96)
    torus("coll_rim", (0, 0.60, 0.15), 0.52, 0.022, dark_steel, rot=(math.pi / 2, 0, 0), seg=96)
    torus("coll_bezel", (0, 0.56, 0.15), 0.054, 0.010, dark_steel, rot=(math.pi / 2, 0, 0), seg=64)
    cyl("coll_port", (0, 0.57, 0.15), 0.048, 0.05, port_dark, rot=(math.pi / 2, 0, 0), verts=48, bevel=0.004)

    # Droplet generator nozzle above, catcher funnel below, and left laser port
    cyl("nozzle", (0, 0.1, 0.86), 0.045, 0.34, dark_steel, verts=48, bevel=0.005)
    cyl("nozzle_tip", (0, 0.1, 0.67), 0.022, 0.06, dark_steel, verts=32, bevel=0.003)
    cyl("catcher", (0, 0.1, -0.46), 0.085, 0.18, dark_steel, verts=48, bevel=0.005)
    cyl("laser_port", (-0.72, 0.1, 0.15), 0.048, 0.12, dark_steel, rot=(0, math.pi / 2, 0), verts=32, bevel=0.004)

    tin = mat("tin", (0.88, 0.89, 0.92), 0.05, metal=1.0)
    drop = sphere("drop", (0, 0.1, 0.8), 0.036, tin, seg=48)   # enlarged (SIMPLIFIED label)
    drop2 = sphere("drop2", (0, 0.1, 1.2), 0.036, tin, seg=48)

    # Plasma burst: blazing hot white-violet core + organic ionized corona
    core_m = bpy.data.materials.new("plasma_core")
    core_m.use_nodes = True
    nt_c = core_m.node_tree
    nt_c.nodes.clear()
    out_c = nt_c.nodes.new("ShaderNodeOutputMaterial")
    em_c = nt_c.nodes.new("ShaderNodeEmission")
    em_c.inputs["Color"].default_value = (0.95, 0.88, 1.0, 1)
    core_s = em_c.inputs["Strength"]
    tr_c = nt_c.nodes.new("ShaderNodeBsdfTransparent")
    lw_c = nt_c.nodes.new("ShaderNodeLayerWeight")
    lw_c.inputs["Blend"].default_value = 0.55
    mx_c = nt_c.nodes.new("ShaderNodeMixShader")
    nt_c.links.new(_math(nt_c, "POWER", _math(nt_c, "SUBTRACT", 1.0, lw_c.outputs["Facing"]), 1.6), mx_c.inputs["Fac"])
    nt_c.links.new(tr_c.outputs["BSDF"], mx_c.inputs[1])
    nt_c.links.new(em_c.outputs["Emission"], mx_c.inputs[2])
    nt_c.links.new(mx_c.outputs["Shader"], out_c.inputs["Surface"])

    halo_m = bpy.data.materials.new("plasma_halo")
    halo_m.use_nodes = True
    nt_h = halo_m.node_tree
    nt_h.nodes.clear()
    out_h = nt_h.nodes.new("ShaderNodeOutputMaterial")
    tc_h = nt_h.nodes.new("ShaderNodeTexCoord")
    nz_h = nt_h.nodes.new("ShaderNodeTexNoise")
    nz_h.inputs["Scale"].default_value = 18.0
    nz_h.inputs["Detail"].default_value = 6.0
    nt_h.links.new(tc_h.outputs["Object"], nz_h.inputs["Vector"])
    lw_h = nt_h.nodes.new("ShaderNodeLayerWeight")
    lw_h.inputs["Blend"].default_value = 0.68
    falloff = _math(nt_h, "POWER", _math(nt_h, "SUBTRACT", 1.0, lw_h.outputs["Facing"]), 4.2)
    mr_h = nt_h.nodes.new("ShaderNodeMapRange")
    mr_h.inputs["From Min"].default_value, mr_h.inputs["From Max"].default_value = 0.35, 0.72
    nt_h.links.new(nz_h.outputs["Fac"], mr_h.inputs["Value"])
    corona = _math(nt_h, "MULTIPLY", falloff, _math(nt_h, "ADD", 0.22, _math(nt_h, "MULTIPLY", mr_h.outputs["Result"], 0.78)))
    em_h = nt_h.nodes.new("ShaderNodeEmission")
    em_h.inputs["Color"].default_value = (0.38, 0.12, 1.0, 1)
    halo_s = em_h.inputs["Strength"]
    tr_h = nt_h.nodes.new("ShaderNodeBsdfTransparent")
    mx_h = nt_h.nodes.new("ShaderNodeMixShader")
    nt_h.links.new(corona, mx_h.inputs["Fac"])
    nt_h.links.new(tr_h.outputs["BSDF"], mx_h.inputs[1])
    nt_h.links.new(em_h.outputs["Emission"], mx_h.inputs[2])
    nt_h.links.new(mx_h.outputs["Shader"], out_h.inputs["Surface"])

    core = sphere("plasma_core", (0, 0.1, 0.15), 0.026, core_m, seg=48)
    halo = sphere("plasma_halo", (0, 0.1, 0.15), 0.11, halo_m, seg=48)

    beam_m, beam_s = glow_mat("laser", (1.0, 0.09, 0.04), 0.0, blend=0.72, power=2.6)
    beam = cyl("beam", (-0.36, 0.1, 0.15), 0.008, 0.72, beam_m, rot=(0, math.pi / 2, 0), verts=24)

    bpy.ops.object.light_add(type="POINT", location=(0, 0.1, 0.15))
    flash = bpy.context.object
    flash.data.color = (0.68, 0.52, 1.0)
    flash.data.shadow_soft_size = 0.035

    # Chamber lighting: crisp rim on nozzle/catcher/ribs, no flat square reflections on collector mirror
    l_fill = light("AREA", (-1.15, -1.1, 1.05), (0, 0.25, 0.15), 140, (0.72, 0.84, 1.0), size=1.4)
    l_fill.visible_glossy = False
    l_warm = light("AREA", (1.05, -0.75, 0.65), (0, 0.2, 0.15), 110, (1.0, 0.74, 0.44), size=0.8)
    l_warm.visible_glossy = False
    # one broad soft light the collector may reflect: its dish reads as a curved gold mirror, not a black disc
    l_dish = light("AREA", (1.1, -0.9, 1.7), (0, 0.72, 0.15), 150, (1.0, 0.80, 0.52), size=4.0)
    l_dish.data.shape = "DISK"  # a big round soft source: a gold gradient across the dish, no hard rectangle
    l_spot = light("SPOT", (-0.40, -0.75, 0.55), (0, 0.1, 0.15), 120, (0.88, 0.92, 1.0), size=0.06, spot=35)
    l_spot.visible_glossy = False
    # Near-vacuum inside the EUV source chamber
    haze((0, 0.2, 0.2), (2.2, 1.4, 1.4), min(0.005, float(os.environ.get("CHIP_HAZE", "0.004"))),
         color=(0.82, 0.82, 1.0))

    PRE, MAIN, Z0 = 110, 150, 0.15

    def frame(f):
        z = keys(f, [(0, 0.85), (PRE, Z0)]) if f < PRE else Z0
        drop.location = (0, 0.1, z)
        sp = keys(f, [(PRE, 0.0), (MAIN, 1.0)]) if f >= PRE else 0.0
        drop.scale = (1 + 2.2 * sp, 1 + 2.2 * sp, 1 - 0.8 * sp)
        drop.hide_render = f >= MAIN

        beam_on = (PRE - 2 <= f < PRE + 6) or (MAIN - 2 <= f < MAIN + 6)
        beam.hide_render = not beam_on
        beam_s.default_value = 9.0 if beam_on else 0.0

        g = 0.0 if f < MAIN else math.exp(-(f - MAIN) / 40.0)
        core.hide_render = f < MAIN
        halo.hide_render = f < MAIN
        core_s.default_value = 160.0 * g
        halo_s.default_value = 22.0 * g
        s_core = 0.7 + 1.0 * (1 - g) if f >= MAIN else 0.01
        s_halo = 0.75 + 1.3 * (1 - g) if f >= MAIN else 0.01
        core.scale = (s_core, s_core, s_core)
        halo.scale = (s_halo, s_halo, s_halo)
        flash.data.energy = 1400.0 * g

        drop2.location = (0, 0.1, keys(f, [(0, 1.3), (MAIN, 1.3), (269, 0.62)]))
        t = keys(f, [(0, 0.0), (269, 1.0)])
        # tracks left to right and pushes in toward the plasma (one way, eased)
        aim_cam(cam, (-0.70 + 1.05 * t, -1.45 + 0.42 * t, 0.36 - 0.10 * t), (-0.05 + 0.10 * t, 0.2, 0.15), 38, fstop=6.3)

    render(sc, a, frame, track_cam(cam)
           + track_obj(drop, drop2, core, halo, props=("location", "scale", "hide_render"))
           + [(beam, "hide_render"), (flash.data, "energy"),
              (core_s, "default_value"), (halo_s, "default_value"), (beam_s, "default_value")])


# ---------------------------------------------------------------- H3: the 193 nm lens and its water film
def build_duv(a):
    sc, cam = setup(a, exposure=-0.30)
    world_hdri(sc, "machine_shop_02", 0.18, rot=0.6, color=AMBER_SOFT, bg_strength=0.04)

    # Single clean fused-silica last lens element (bottom at z=0.0042, touching water film top)
    g = glass("fused_silica")
    _bsdf(g).inputs["IOR"].default_value = 1.56
    _bsdf(g).inputs["Roughness"].default_value = 0.015
    lens_prof = [
        (0.0, 0.0040),
        (0.052, 0.0042),
        (0.058, 0.0062),
        (0.060, 0.0100),
        (0.060, 0.0450),
        (0.0, 0.0450),
    ]
    lathe("lens", lens_prof, g, segs=128)

    # Brushed stainless immersion barrel & stepped housing around the lens element (open below z=0.017)
    barrel_m = mat("barrel", (0.38, 0.39, 0.42), 0.22, metal=1.0)
    hood_m = mat("hood", (0.18, 0.19, 0.22), 0.30, metal=1.0)
    barrel_prof = [
        (0.0605, 0.017),
        (0.070, 0.017),
        (0.074, 0.022),
        (0.074, 0.032),
        (0.080, 0.036),
        (0.080, 0.220),
        (0.0605, 0.220),
    ]
    lathe("barrel", barrel_prof, barrel_m, segs=128)
    torus("retainer", (0, 0, 0.0175), 0.063, 0.003, hood_m, seg=128)
    for z_ring in (0.034, 0.046, 0.058):
        torus(f"collar_{z_ring}", (0, 0, z_ring), 0.0805, 0.0022, hood_m, seg=128)
    for sx in (-1, 1):
        cyl(f"port{sx}", (sx * 0.080, 0, 0.027), 0.0045, 0.022, hood_m, rot=(0, math.pi / 2, 0), verts=24, bevel=0.001)

    # Ultrapure water film between lens bottom (z=0.0042) and wafer top (z=0.0012) with smooth concave meniscus
    water = glass("water")
    _bsdf(water).inputs["Base Color"].default_value = (0.93, 0.98, 1.0, 1)
    _bsdf(water).inputs["IOR"].default_value = 1.333
    _bsdf(water).inputs["Roughness"].default_value = 0.0
    water_prof = [
        (0.0, 0.00125),
        (0.065, 0.00125),
        (0.063, 0.0020),
        (0.0615, 0.0027),
        (0.0625, 0.0035),
        (0.0635, 0.00425),
        (0.0, 0.00425),
    ]
    lathe("water_film", water_prof, water, segs=128)

    # Soft translucent violet 193 nm beam inside the lens + glowing violet exposure footprint on the wafer beneath
    bm, _ = glow_mat("beam193", (0.24, 0.04, 1.0), 0.32, blend=0.80, power=2.4)
    bpy.ops.mesh.primitive_cone_add(radius1=0.008, radius2=0.036, depth=0.036, location=(0, 0, 0.023),
                                    vertices=64, end_fill_type="NOTHING")
    cone = bpy.context.object
    cone.name = "beam193"
    cone.data.materials.append(bm)
    cone.visible_shadow = False

    exp_m, _ = glow_mat("exposure_patch", (0.26, 0.04, 1.0), 0.42, blend=0.72, power=2.0)
    bpy.ops.mesh.primitive_cone_add(radius1=0.006, radius2=0.008, depth=0.0028, location=(0, 0, 0.0027),
                                    vertices=48, end_fill_type="NOTHING")
    exp_beam = bpy.context.object
    exp_beam.name = "beam_water"
    exp_beam.data.materials.append(exp_m)
    exp_beam.visible_shadow = False

    # Wafer stage below, stepping die to die in one direction (clean brushed stainless chuck stage)
    stage_m = pbr("stage", "metal_plate_02", 0.65, tint=(0.45, 0.46, 0.50), rough=(0.24, 0.48), metal=0.92, nor=0.25)
    stage = box("stage", (0, 0, -0.03), (0.9, 0.9, 0.05), stage_m, bevel=0.003)
    w_objs = wafer((0, 0, T_WAFER / 2 + 0.0002), irid_boost=1.0)
    for o in w_objs:
        o.parent = stage
        o.location.z += 0.03

    # Amber lithography bay lighting + reflection card on back-left so wafer die grid and water meniscus gleam
    l_refl = light("AREA", (-0.25, 0.42, 0.28), (0, 0, 0.005), 14, AMBER_SOFT, size=0.45)
    l_refl.data.shape = "RECTANGLE"
    l_refl.data.size_y = 0.22
    light("AREA", (-0.48, -0.35, 0.36), (0, 0, 0.01), 24, AMBER, size=0.45)
    light("AREA", (0.45, 0.28, 0.25), (0, 0, 0.01), 16, (0.72, 0.84, 1.0), size=0.55)
    l_uv = light("POINT", (0, 0, 0.003), None, 0.08, VIOLET, size=0.006)
    l_uv.visible_glossy = False
    haze((0, 0, 0.12), (0.9, 0.9, 0.35), float(os.environ.get("CHIP_HAZE", "0.02")), color=(1.0, 0.85, 0.65))

    STEPS = (40, 90, 140, 190)

    def frame(f):
        n = sum(1 for s in STEPS if f >= s + 8)
        k = next((s for s in STEPS if s <= f < s + 8), None)
        x = -DIE_X * (n + (0 if k is None else keys(f, [(k, 0.0), (k + 8, 1.0)])))
        stage.location = (x, 0, -0.03)
        t = keys(f, [(0, 0.0), (209, 1.0)])
        aim_cam(cam, (0.0, -0.40 + 0.15 * t, 0.092 - 0.038 * t), (0, 0, 0.011), 48 + 18 * t, fstop=11.0)

    render(sc, a, frame, track_cam(cam) + track_obj(stage, props=("location",)))


SHOTS = {"wafer": build_wafer, "thumb": build_wafer, "euv": build_euv, "duv": build_duv}


def main():
    a = args()
    a.out = os.path.abspath(a.out)
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
