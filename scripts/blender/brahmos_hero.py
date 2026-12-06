"""BrahMos 3D cutaway pilot (second track, projects/brahmos/brief.md). Every shot is labelled ILLUSTRATION in Remotion.

  .venv-blender/bin/python scripts/blender/brahmos_hero.py --shot orbit --out DIR --frames 0-299 --step 30 \
      --w 960 --h 540 --samples 16            # preview mode (the spec's --mode preview)
  modal run tools/modal/blender.py --script brahmos_hero --shot xray --frames 0-479 ...   # final, on an L4

The missile is built here from primitives, not downloaded: the one detailed Sketchfab BrahMos (11c2fead, CC BY)
failed the polish bar on 6 DEC (misspelt "BRAHMOOS" texture, warped decals, a melted tail cap; it looks generated,
which our no-AI-imagery rule cannot carry). A drawn model has clean edges and real insides to cut away.

Drawn, not measured: 8.4 m long, 0.6 m across (the commonly cited figures; any number the narration speaks comes from
claims.csv with its primary source). Nose at +x, tail at x = 0. The inside layout is a simplified illustration of a
two-stage ramjet missile, front to back: seeker and guidance in the intake's centre body, the warhead, the liquid
fuel tank wrapped round the air duct, and the ramjet chamber with the solid booster inside it (BrahMos Aerospace:
"a two-stage missile with a solid propellant booster engine as its first stage ... then the liquid ramjet").

Shots (frames at 60 fps):
  orbit (0-299)  the pipeline test: the missile on two trestles in a dark studio; a monotonic eased half-orbit from
                 nose three-quarter to tail three-quarter with a slow rise. No oscillation anywhere.
  xray  (0-479)  H2: the camera slides along the flank; a cut sweeps nose to tail (60-360) and lifts away a 70-degree
                 wedge of skin facing the camera, between the X wings (so no wing is cut), showing the four zones in their colours; each zone's ring lights as the cut
                 passes it, then settles. Holds wide on the whole open missile from 380.
Deterministic: fixed seeds, every motion a pure function of the frame, no simulation; labels come from Remotion.
"""
import math
import os
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catapult_hero2 import (  # noqa: E402
    aim_cam, args, box, cyl, finish, keys, light, loft, mat, render, setup, smooth, track_cam, track_obj, wing,
    world_hdri)

L, R = 8.4, 0.30                 # drawn length and body radius, m
SKIN_T = 0.012                   # drawn skin thickness, so the cut shows a wall
X_LIP = L - 0.55                 # the intake lip; the centre-body spike stands out ahead of it to x = L
# zone boundaries (x, m from the tail), front to back
Z_SEEK, Z_WAR, Z_FUEL, Z_CHAM = (X_LIP - 1.10, X_LIP), (X_LIP - 2.05, X_LIP - 1.10), (2.55, X_LIP - 2.05), (0.0, 2.55)
ZONE_COL = {"seek": (0.10, 0.42, 0.95), "war": (0.95, 0.42, 0.06), "fuel": (0.05, 0.62, 0.55),
            "cham": (0.85, 0.10, 0.08)}
CUT_START, CUT_END = 60, 360


# ---------------------------------------------------------------- the hull paint (6 DEC v2, owner: "less plastic CAD")
CUT_LO, CUT_HI = math.radians(-30), math.radians(40)   # the cut wedge, facing the camera, between the X wings (45°)
RING_SEAMS = (0.35, 1.25, Z_CHAM[1], 3.45, 4.35, 5.25, Z_FUEL[1], Z_WAR[1], Z_SEEK[0] + 0.55)
LONG_SEAMS = 4                                          # longitudinal seams at 0, 90, 180, 270 degrees
BANDS = [((Z_WAR[0] + 0.14, Z_WAR[0] + 0.24), (0.80, 0.56, 0.05)),    # yellow band on the warhead section
         ((0.55, 0.65), (0.42, 0.10, 0.06)),                           # brown-red band on the motor section
         ((X_LIP - 0.12, X_LIP - 0.04), (0.06, 0.065, 0.07))]          # dark ring behind the lip
HATCHES = [(1.75, math.radians(-62), 0.22, 0.10), (4.85, math.radians(-58), 0.30, 0.12),
           (6.25, math.radians(118), 0.20, 0.09), (2.95, math.radians(-120), 0.25, 0.10)]


def _n(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        setattr(n, k, v)
    return n


def _math(nt, op, a, b=None, c=None, clamp=False):
    n = _n(nt, "ShaderNodeMath", operation=op, use_clamp=clamp)
    for i, v in enumerate((a, b, c)):
        if v is None:
            continue
        if isinstance(v, (int, float)):
            n.inputs[i].default_value = v
        else:
            nt.links.new(v, n.inputs[i])
    return n.outputs[0]


def _line(nt, d, w):
    """1 on a groove of half-width w around d = 0, soft edge; 0 elsewhere"""
    return _math(nt, "SUBTRACT", 1.0, _math(nt, "DIVIDE", _math(nt, "ABSOLUTE", d), w), clamp=True)


def hull_paint(name, paint, seams=True):
    """light-grey paint over Poly Haven metal_plate_02 roughness and bump; on the body also recessed panel seams with
    grime in them, a rivet row each side of every ring seam, access hatches and coloured bands (all in the shader, so
    they are crisp at 4K and cost no geometry)"""
    import ph_assets
    files = ph_assets.texture("metal_plate_02")
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Metallic"].default_value = 0.0
    p.inputs["Coat Weight"].default_value = 0.12
    p.inputs["Coat Roughness"].default_value = 0.25
    tc = _n(nt, "ShaderNodeTexCoord")
    mp = _n(nt, "ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / 0.9, 1 / 0.9, 1 / 0.9)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])

    def img(key):
        t = _n(nt, "ShaderNodeTexImage", projection="BOX", projection_blend=0.3)
        t.image = bpy.data.images.load(files[key], check_existing=True)
        t.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], t.inputs["Vector"])
        return t.outputs["Color"]

    rough = _n(nt, "ShaderNodeMapRange")
    rough.inputs["To Min"].default_value, rough.inputs["To Max"].default_value = 0.30, 0.55
    nt.links.new(img("rough"), rough.inputs["Value"])
    nt.links.new(rough.outputs["Result"], p.inputs["Roughness"])
    nm = _n(nt, "ShaderNodeNormalMap")
    nm.inputs["Strength"].default_value = 0.35
    nt.links.new(img("nor"), nm.inputs["Color"])
    # paint wear: the plate's own roughness map darkens the paint a touch where it is rough
    wear = _math(nt, "MULTIPLY_ADD", rough.outputs["Result"], -0.35, 1.12)
    col = _n(nt, "ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY")
    col.inputs["Factor"].default_value = 1.0
    col.inputs[6].default_value = (*paint, 1)
    cc = _n(nt, "ShaderNodeCombineColor")
    for k in ("Red", "Green", "Blue"):
        nt.links.new(wear, cc.inputs[k])
    nt.links.new(cc.outputs["Color"], col.inputs[7])
    colour = col.outputs[2]
    if not seams:
        nt.links.new(colour, p.inputs["Base Color"])
        nt.links.new(nm.outputs["Normal"], p.inputs["Normal"])
        return m
    sep = _n(nt, "ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    x, y, z = sep.outputs
    theta = _math(nt, "ARCTAN2", z, y)
    arc = _math(nt, "MULTIPLY", theta, R)                       # metres round the hull
    # nearest ring seam
    dmin = None
    for xs in RING_SEAMS:
        d = _math(nt, "ABSOLUTE", _math(nt, "SUBTRACT", x, xs))
        dmin = d if dmin is None else _math(nt, "MINIMUM", dmin, d)
    ring = _line(nt, dmin, 0.0022)
    # longitudinal seams: distance (m) to the nearest multiple of 90 degrees
    q = _math(nt, "MULTIPLY", theta, LONG_SEAMS / math.tau)
    fr = _math(nt, "SUBTRACT", _math(nt, "FRACT", _math(nt, "ADD", q, 0.5)), 0.5)
    dl = _math(nt, "MULTIPLY", fr, math.tau * R / LONG_SEAMS)
    long_ = _line(nt, dl, 0.0018)
    # rivets: domes 3.5 mm across, 22 mm either side of each ring seam, every 38 mm round the hull
    a = _math(nt, "SUBTRACT", dmin, 0.022)
    sp_ = 0.038
    b = _math(nt, "MULTIPLY", _math(nt, "SUBTRACT", _math(nt, "FRACT", _math(nt, "ADD", _math(nt, "DIVIDE", arc, sp_),
                                                                                 0.5)), 0.5), sp_)
    rd = _math(nt, "SQRT", _math(nt, "ADD", _math(nt, "MULTIPLY", a, a), _math(nt, "MULTIPLY", b, b)))
    rivet = _math(nt, "POWER", _math(nt, "SUBTRACT", 1.0, _math(nt, "DIVIDE", rd, 0.0035), clamp=True), 0.5)
    # access hatches: rectangular outline grooves (q = max(|dx| - hx, |ds| - hs) on 0)
    hatch = None
    for xc, tc_, hx, hs in HATCHES:
        dx = _math(nt, "SUBTRACT", _math(nt, "ABSOLUTE", _math(nt, "SUBTRACT", x, xc)), hx)
        ds = _math(nt, "SUBTRACT", _math(nt, "ABSOLUTE", _math(nt, "SUBTRACT", arc, tc_ * R)), hs)
        hq = _line(nt, _math(nt, "MAXIMUM", dx, ds), 0.0018)
        hatch = hq if hatch is None else _math(nt, "MAXIMUM", hatch, hq)
    groove = _math(nt, "MAXIMUM", _math(nt, "MAXIMUM", ring, long_), hatch)
    # bands
    for (x0, x1), bc in BANDS:
        inside = _math(nt, "MULTIPLY", _math(nt, "GREATER_THAN", x, x0), _math(nt, "LESS_THAN", x, x1))
        mb = _n(nt, "ShaderNodeMix", data_type="RGBA")
        nt.links.new(inside, mb.inputs["Factor"])
        nt.links.new(colour, mb.inputs[6])
        mb.inputs[7].default_value = (*bc, 1)
        colour = mb.outputs[2]
    # grime in the grooves
    gd = _n(nt, "ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY")
    nt.links.new(_math(nt, "MULTIPLY", groove, 0.75), gd.inputs["Factor"])
    nt.links.new(colour, gd.inputs[6])
    gd.inputs[7].default_value = (0.05, 0.05, 0.05, 1)
    nt.links.new(gd.outputs[2], p.inputs["Base Color"])
    height = _math(nt, "SUBTRACT", _math(nt, "MULTIPLY", rivet, 0.6), groove)
    bump = _n(nt, "ShaderNodeBump")
    bump.inputs["Strength"].default_value = 1.0
    bump.inputs["Distance"].default_value = 0.0012
    nt.links.new(height, bump.inputs["Height"])
    nt.links.new(nm.outputs["Normal"], bump.inputs["Normal"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


# ---------------------------------------------------------------- the airframe
def airframe(m_skin, m_dark, m_lip):
    """the outer skin as one shell: body, intake lip, boat-tail; wings and fins separate (they stay whole)"""
    st = [(0.00, R * 0.86), (0.10, R * 0.90), (0.35, R), (X_LIP - 0.25, R), (X_LIP - 0.05, R * 0.985),
          (X_LIP, R * 0.95)]
    skin = loft("skin", [(x, r, r, 0.0) for x, r in st], m_skin, segs=96)
    # open both ends: drop the cap faces so the shell is a tube, then give it a wall
    bpy.context.view_layer.objects.active = skin
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(skin.data)
    caps = [v for v in bm.verts if abs(v.co.y) < 1e-6 and abs(v.co.z) < 1e-6]
    bmesh.ops.delete(bm, geom=caps, context="VERTS")
    bm.to_mesh(skin.data)
    bm.free()
    so = skin.modifiers.new("wall", "SOLIDIFY")
    so.thickness = SKIN_T
    so.offset = -1
    so.material_offset = 1
    so.material_offset_rim = 2
    skin.data.materials.append(m_dark)           # index 1: the inside of the skin (primer)
    skin.data.materials.append(m_dark)           # index 2: the open ends
    from catapult_hero2 import torus
    ring = torus("lip_ring", (X_LIP, 0, 0), R * 0.93, 0.018, m_lip, rot=(0, math.pi / 2, 0))
    return skin, [ring]


def spike(m_cone, m_dark):
    """the intake centre body: an ogive spike standing out of the lip, its shoulder hidden inside the intake"""
    st = [(L, 0.004), (L - 0.12, 0.045), (L - 0.30, 0.105), (X_LIP - 0.05, 0.165), (X_LIP - 0.30, 0.17),
          (X_LIP - 0.40, 0.16)]
    s = loft("spike", [(x, r, r, 0.0) for x, r in st], m_cone, segs=64)
    return s


def lifting_surfaces(m_skin):
    """four mid-body wings and four tail fins in X (45 degrees), drawn planforms"""
    parts = []
    wing_pf = [(0.0, 0.0), (1.05, 0.0), (0.80, 0.48), (0.30, 0.48)]       # root chord 1.05 m, span 0.48 m out
    fin_pf = [(0.0, 0.0), (0.85, 0.0), (0.45, 0.42), (0.10, 0.42)]
    for name, pf, x0, th in (("wing", wing_pf, 3.95, 0.022), ("fin", fin_pf, 0.40, 0.020)):
        for k in range(4):
            ang = math.pi / 4 + k * math.pi / 2
            o = wing(f"{name}_{k}", [(x, y + R * 0.96) for x, y in pf], th, m_skin)
            o.location = (x0, 0, 0)
            o.rotation_euler = (ang, 0, 0)
            parts.append(o)
    return parts


# ---------------------------------------------------------------- the insides
def zone_ring(name, x, col):
    """a thin glowing ring at a zone's front face: lights when the cut passes, then settles"""
    m = mat(f"ring_{name}", col, 0.4, emit=col, strength=0.0)
    from catapult_hero2 import torus
    return torus(f"zring_{name}", (x, 0, 0), R - SKIN_T - 0.012, 0.006, m, rot=(0, math.pi / 2, 0)), m


def pipe(name, xa, xb, r_at, ang, r, m, m_clip, clips=5):
    """a straight line along the bay at radius r_at, angle ang, with flanged ends and clips to the frames"""
    y, z = r_at * math.cos(ang), r_at * math.sin(ang)
    out = [cyl(name, ((xa + xb) / 2, y, z), r, xb - xa, m, rot=(0, math.pi / 2, 0), verts=20)]
    for k, xe in enumerate((xa + 0.02, xb - 0.02)):
        out.append(cyl(f"{name}_flange_{k}", (xe, y, z), r * 1.8, 0.018, m_clip, rot=(0, math.pi / 2, 0), verts=20,
                       bevel=0.002))
    for k in range(clips):
        xc = xa + (k + 0.5) * (xb - xa) / clips
        out.append(cyl(f"{name}_clip_{k}", (xc, y, z), r * 1.35, 0.012, m_clip, rot=(0, math.pi / 2, 0), verts=16))
    return out


def bulkhead(name, x, rr, m, m_bolt, bolts=24):
    """a frame ring at a bay's end with a bolt circle"""
    from catapult_hero2 import torus
    out = [torus(f"{name}_frame", (x, 0, 0), rr * 0.95, 0.011, m, rot=(0, math.pi / 2, 0))]
    for k in range(bolts):
        t = k / bolts * math.tau
        out.append(cyl(f"{name}_bolt_{k}", (x + 0.012, rr * 0.95 * math.cos(t), rr * 0.95 * math.sin(t)), 0.0045, 0.012,
                       m_bolt, rot=(0, math.pi / 2, 0), verts=6))
    return out


def insides(m_steel, m_dark):
    rr = R - SKIN_T - 0.004
    parts = []
    m_pipe = mat("pipe", (0.62, 0.63, 0.65), 0.22, metal=1.0)
    m_bolt = mat("bolt", (0.35, 0.36, 0.37), 0.35, metal=1.0)
    c = ZONE_COL
    # seeker and guidance: behind the spike, a radar antenna disc and stacked electronics
    m_seek = mat("seek", c["seek"], 0.35, metal=0.3)
    x0, x1 = Z_SEEK
    parts.append(cyl("seek_disc", (x1 - 0.42, 0, 0), 0.15, 0.03, m_steel, rot=(0, math.pi / 2, 0), bevel=0.004))
    for i in range(5):
        parts.append(cyl(f"seek_box_{i}", (x0 + 0.12 + i * 0.11, 0, 0), 0.155, 0.075, m_seek, rot=(0, math.pi / 2, 0),
                         verts=48, bevel=0.006))
    # the annular air duct round the centre body: a dark inner tube from the lip to the chamber
    duct = cyl("duct", ((Z_CHAM[1] + X_LIP) / 2, 0, 0), 0.13, X_LIP - Z_CHAM[1] - 0.05, m_dark,
               rot=(0, math.pi / 2, 0), verts=64)
    so = duct.modifiers.new("wall", "SOLIDIFY")
    so.thickness = 0.008
    parts.append(duct)
    # warhead: a ribbed steel casing in its colour band
    m_war = mat("war", c["war"], 0.45, metal=0.2)
    x0, x1 = Z_WAR
    parts.append(cyl("warhead", ((x0 + x1) / 2, 0, 0), rr * 0.80, (x1 - x0) - 0.16, m_war, rot=(0, math.pi / 2, 0),
                     bevel=0.012))
    from catapult_hero2 import torus
    for i in range(6):
        parts.append(torus(f"war_rib_{i}", (x0 + 0.14 + i * (x1 - x0 - 0.28) / 5, 0, 0), rr * 0.80, 0.007, m_steel,
                           rot=(0, math.pi / 2, 0)))
    parts += bulkhead("war_f", x1 - 0.03, rr, m_steel, m_bolt) + bulkhead("war_r", x0 + 0.03, rr, m_steel, m_bolt)
    # cable conduits and a pressure line along the bay, in clips (the cut looks straight at them)
    for k, (ang, r_) in enumerate(((math.radians(5), 0.016), (math.radians(25), 0.011), (math.radians(-15), 0.013))):
        parts += pipe(f"war_line_{k}", x0 - 0.05, x1 + 0.05, rr * 0.89, ang, r_, m_pipe, m_steel)
    # fuel tank: the annulus between the duct and the skin
    m_fuel = mat("fuel", c["fuel"], 0.3, metal=0.1, coat=0.4)
    x0, x1 = Z_FUEL
    tank = cyl("fuel_tank", ((x0 + x1) / 2, 0, 0), rr * 0.84, (x1 - x0) - 0.16, m_fuel, rot=(0, math.pi / 2, 0),
               verts=96, bevel=0.014)
    for k in range(7):                                    # tank stiffening hoops
        parts.append(torus(f"tank_hoop_{k}", (x0 + 0.25 + k * (x1 - x0 - 0.5) / 6, 0, 0), rr * 0.84, 0.006, m_steel,
                           rot=(0, math.pi / 2, 0)))
    parts += bulkhead("fuel_f", x1 - 0.04, rr, m_steel, m_bolt) + bulkhead("fuel_r", x0 + 0.04, rr, m_steel, m_bolt)
    # two fuel feed lines from the tank's rear to the injector ring at the chamber head
    for k, ang in enumerate((math.radians(12), math.radians(-12))):
        parts += pipe(f"feed_{k}", x0 - 0.12, x1 - 0.30, rr * 0.92, ang, 0.014, m_pipe, m_steel, clips=9)
    hole = cyl("fuel_hole", ((x0 + x1) / 2, 0, 0), 0.142, (x1 - x0) + 0.2, m_fuel, rot=(0, math.pi / 2, 0), verts=64)
    hole.hide_render = True
    hole.hide_viewport = True
    b = tank.modifiers.new("annulus", "BOOLEAN")
    b.object, b.operation, b.solver = hole, "DIFFERENCE", "EXACT"
    tank.modifiers.move(len(tank.modifiers) - 1, 0)
    parts.append(tank)
    # ramjet chamber with the solid booster inside: a liner and a star-grain propellant
    m_cham = mat("cham", c["cham"], 0.5, metal=0.1)
    m_grain = mat("grain", (0.32, 0.30, 0.27), 0.9)
    x0, x1 = Z_CHAM
    liner = cyl("chamber", ((x0 + x1) / 2 + 0.1, 0, 0), rr * 0.97, (x1 - x0) - 0.25, m_cham, rot=(0, math.pi / 2, 0),
                verts=96)
    so = liner.modifiers.new("wall", "SOLIDIFY")
    so.thickness = 0.02
    parts.append(liner)
    grain = cyl("booster_grain", ((x0 + x1) / 2 + 0.12, 0, 0), rr * 0.86, (x1 - x0) - 0.45, m_grain,
                rot=(0, math.pi / 2, 0), verts=96)
    star = star_core("star", ((x0 + x1) / 2 + 0.12), (x1 - x0) - 0.3)
    b = grain.modifiers.new("star", "BOOLEAN")
    b.object, b.operation, b.solver = star, "DIFFERENCE", "EXACT"
    parts.append(grain)
    # the fuel injector ring at the chamber head: a manifold torus with twelve nozzles pointing aft
    m_inj = mat("injector", (0.75, 0.60, 0.38), 0.25, metal=1.0)
    xi = x1 - 0.09
    parts.append(torus("inj_ring", (xi, 0, 0), 0.19, 0.016, m_inj, rot=(0, math.pi / 2, 0)))
    for k in range(12):
        t = k / 12 * math.tau
        parts.append(cyl(f"inj_{k}", (xi - 0.03, 0.19 * math.cos(t), 0.19 * math.sin(t)), 0.008, 0.05, m_inj,
                         rot=(0, math.pi / 2, 0), verts=12))
    for k, ang in enumerate((math.radians(12), math.radians(-12))):
        parts.append(cyl(f"inj_feed_{k}", (xi + 0.11, 0.24 * math.cos(ang), 0.24 * math.sin(ang)), 0.014, 0.2, m_pipe,
                         rot=(0, math.pi / 2, 0), verts=16))
    parts.append(cyl("nozzle", (0.06, 0, 0), R * 0.55, 0.14, m_dark, rot=(0, math.pi / 2, 0), verts=64, bevel=0.01))
    return parts


def star_core(name, xc, length, points=6, r_in=0.06, r_out=0.13):
    """a star-shaped bore through the booster grain (the classic solid-motor section)"""
    verts, faces = [], []
    n = points * 2
    for side in (-1, 1):
        for k in range(n):
            t = k / n * math.tau
            r = r_out if k % 2 == 0 else r_in
            verts.append((xc + side * length / 2, r * math.cos(t), r * math.sin(t)))
    faces.append(tuple(range(n - 1, -1, -1)))
    faces.append(tuple(range(n, 2 * n)))
    faces += [(k, (k + 1) % n, n + (k + 1) % n, n + k) for k in range(n)]
    from catapult_hero2 import mesh_obj
    o = mesh_obj(name, verts, faces, bpy.data.materials[0])
    o.hide_render = True
    o.hide_viewport = True
    return o


# ---------------------------------------------------------------- the studio
# The explaining shots' bright studio (owner, 6 DEC 2026: "make this film like" the Telly films, mixed with our real
# flight shots): one plain bright colour behind everything, the same colour on the floor with a faint metre grid that
# melts into it far off, high-key soft light. Set by the film script per clip: STYLE["bg"] = (r, g, b), sRGB 0-1.
STYLE = {}


def srgb_lin(c):
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def bright_world(sc, bg, hdri=0.8):
    """the camera sees the flat colour; reflections and light come from the studio HDRI"""
    sc.view_settings.view_transform, sc.view_settings.look = "Standard", "None"
    world_hdri(sc, "studio_small_09", strength=hdri)
    nt = sc.world.node_tree
    out = nt.nodes["World Output"]
    hd = out.inputs["Surface"].links[0].from_node
    flat = nt.nodes.new("ShaderNodeBackground")
    flat.inputs["Color"].default_value = (*srgb_lin(bg), 1)
    lp, mx = nt.nodes.new("ShaderNodeLightPath"), nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(lp.outputs["Is Camera Ray"], mx.inputs["Fac"])
    nt.links.new(hd.outputs["Background"], mx.inputs[1])
    nt.links.new(flat.outputs["Background"], mx.inputs[2])
    nt.links.new(mx.outputs["Shader"], out.inputs["Surface"])


def bright_floor(name, bg, z, centre=(0.0, 0.0), size=400.0, near=9.0, far=40.0, step=1.0, albedo=0.86):
    """the floor in the background's own colour: lit near the subject (so it takes soft shadows), a faint grid every
    `step` metres, both melting into the flat colour between `near` and `far` metres from the centre"""
    col = srgb_lin(bg)
    m = mat(name, tuple(c * albedo for c in col), 0.75)
    nt = m.node_tree
    N = lambda kind: nt.nodes.new(kind)   # noqa: E731
    tc, sep = N("ShaderNodeTexCoord"), N("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    # the grid: distance to the nearest line in x or y, a line 1.6 cm wide
    lines = []
    for ax in ("X", "Y"):
        d1 = N("ShaderNodeMath"); d1.operation = "DIVIDE"; d1.inputs[1].default_value = step
        nt.links.new(sep.outputs[ax], d1.inputs[0])
        fr = N("ShaderNodeMath"); fr.operation = "PINGPONG"; fr.inputs[1].default_value = 0.5
        nt.links.new(d1.outputs[0], fr.inputs[0])
        st = N("ShaderNodeMath"); st.operation = "LESS_THAN"; st.inputs[1].default_value = 0.008 / step
        nt.links.new(fr.outputs[0], st.inputs[0])
        lines.append(st)
    mxl = N("ShaderNodeMath"); mxl.operation = "MAXIMUM"
    nt.links.new(lines[0].outputs[0], mxl.inputs[0]); nt.links.new(lines[1].outputs[0], mxl.inputs[1])
    # fade with distance from the centre
    ln = N("ShaderNodeVectorMath"); ln.operation = "LENGTH"
    nt.links.new(tc.outputs["Object"], ln.inputs[0])
    fade = N("ShaderNodeMapRange")
    fade.inputs["From Min"].default_value, fade.inputs["From Max"].default_value = near, far
    fade.inputs["To Min"].default_value, fade.inputs["To Max"].default_value = 0.0, 1.0
    fade.interpolation_type = "SMOOTHSTEP"
    nt.links.new(ln.outputs["Value"], fade.inputs["Value"])
    gfade = N("ShaderNodeMapRange")
    gfade.inputs["From Min"].default_value, gfade.inputs["From Max"].default_value = near * 0.6, far * 0.8
    gfade.inputs["To Min"].default_value, gfade.inputs["To Max"].default_value = 0.30, 0.0
    nt.links.new(ln.outputs["Value"], gfade.inputs["Value"])
    gw = N("ShaderNodeMath"); gw.operation = "MULTIPLY"
    nt.links.new(mxl.outputs[0], gw.inputs[0]); nt.links.new(gfade.outputs["Result"], gw.inputs[1])
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Specular IOR Level"].default_value = 0.0   # a white sheen from the studio map washed the colour out
    cm = N("ShaderNodeMix"); cm.data_type = "RGBA"
    cm.inputs[6].default_value = (*[c * albedo for c in col], 1)
    cm.inputs[7].default_value = (*[min(1.0, c * 1.5 + 0.08) for c in col], 1)
    nt.links.new(gw.outputs[0], cm.inputs["Factor"])
    nt.links.new(cm.outputs[2], bsdf.inputs["Base Color"])
    flat = N("ShaderNodeEmission"); flat.inputs["Color"].default_value = (*col, 1)
    ms = N("ShaderNodeMixShader")
    nt.links.new(fade.outputs["Result"], ms.inputs["Fac"])
    nt.links.new(bsdf.outputs["BSDF"], ms.inputs[1]); nt.links.new(flat.outputs["Emission"], ms.inputs[2])
    nt.links.new(ms.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
    fl = cyl(name, (centre[0], centre[1], z), size, 0.02, m, verts=128)
    return fl


def studio(sc, key_scale=1.0, hdri=0.10):
    if STYLE.get("bg"):
        bright_world(sc, STYLE["bg"])
        bright_floor("floor", STYLE["bg"], -0.91, centre=(L / 2, 0))
        _trestles_and_lights(key_scale * STYLE.get("key", 1.25), bright=True)
        return
    world_hdri(sc, "studio_small_09", strength=hdri, bg_strength=0.0)
    # no clear coat: a sharp coat mirrored the studio map's ceiling grid as a dotted pattern at full resolution
    m_floor = mat("floor", (0.012, 0.0125, 0.014), 0.55, coat=0.0)
    cyl("floor", (L / 2, 0, -0.91), 120.0, 0.02, m_floor, verts=128)
    # the floor fades to black with distance, so there is no horizon line behind the missile
    nt = m_floor.node_tree
    tc, ln, mr = nt.nodes.new("ShaderNodeTexCoord"), nt.nodes.new("ShaderNodeVectorMath"), nt.nodes.new(
        "ShaderNodeMapRange")
    ln.operation = "LENGTH"
    mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = 7.0, 22.0
    mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = 1.0, 0.0
    nt.links.new(tc.outputs["Object"], ln.inputs[0])
    nt.links.new(ln.outputs["Value"], mr.inputs["Value"])
    bsdf = nt.nodes["Principled BSDF"]
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type, mx.blend_type = "RGBA", "MULTIPLY"
    mx.inputs["Factor"].default_value = 1.0
    mx.inputs[6].default_value = (0.012, 0.0125, 0.014, 1)
    nt.links.new(mr.outputs["Result"], mx.inputs[7])
    nt.links.new(mx.outputs[2], bsdf.inputs["Base Color"])
    # far away the floor becomes plain black (no grazing-angle reflection either)
    blk, ms = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeMixShader")
    blk.inputs["Strength"].default_value = 0.0
    nt.links.new(mr.outputs["Result"], ms.inputs["Fac"])
    nt.links.new(blk.outputs["Emission"], ms.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], ms.inputs[2])
    nt.links.new(ms.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
    _trestles_and_lights(key_scale)


def _trestles_and_lights(key_scale, bright=False):
    m_tres = mat("trestle", (0.10, 0.105, 0.11), 0.45, metal=0.7)
    m_pad = mat("pad", (0.03, 0.03, 0.03), 0.85)
    for x in (2.0, 6.0):
        box(f"tres_leg_{x}", (x, 0, -0.66), (0.12, 0.56, 0.48), m_tres, bevel=0.01)
        box(f"tres_foot_{x}", (x, 0, -0.885), (0.5, 0.9, 0.03), m_tres, bevel=0.005)
        # a saddle whose top follows the hull: a block with the hull's circle cut out, felt-lined
        sad = box(f"tres_saddle_{x}", (x, 0, -0.36), (0.16, 0.62, 0.20), m_tres, bevel=0.008)
        hull = cyl(f"tres_hole_{x}", (x, 0, 0), R + 0.004, 0.4, m_tres, rot=(0, math.pi / 2, 0), verts=96)
        hull.hide_render = hull.hide_viewport = True
        b = sad.modifiers.new("hull", "BOOLEAN")
        b.object, b.operation, b.solver = hull, "DIFFERENCE", "EXACT"
        sad.modifiers.move(len(sad.modifiers) - 1, 0)
        felt = cyl(f"tres_felt_{x}", (x, 0, 0), R + 0.006, 0.17, m_pad, rot=(0, math.pi / 2, 0), verts=96)
        keep = box(f"tres_felt_keep_{x}", (x, 0, -0.30), (0.3, 0.62, 0.22), m_pad)
        keep.hide_render = keep.hide_viewport = True
        b = felt.modifiers.new("keep", "BOOLEAN")
        b.object, b.operation, b.solver = keep, "INTERSECT", "EXACT"
        so = felt.modifiers.new("wall", "SOLIDIFY")
        so.thickness = 0.006
    # three-point, dramatic: a strong cool rim from behind and above traces the silhouette; a warm key from the
    # camera's side, low and close, falls into the open bays; a faint top fill keeps the shadow side readable
    rim = light("AREA", (L / 2, -3.2, 1.25), (L / 2, 0, 0.30), 1800 * key_scale, (0.50, 0.68, 1.0), size=1.0)
    rim.data.shape, rim.data.size, rim.data.size_y = "RECTANGLE", 11.0, 0.35
    rim.data.spread = math.radians(30)          # a beam, so the rim traces the hull without washing the floor
    key = light("AREA", (L / 2 + 0.6, 2.2, 2.6), (L / 2, 0, 0.0), 220 * key_scale, (1.0, 0.86, 0.70), size=1.0)
    key.data.shape, key.data.size, key.data.size_y = "RECTANGLE", 8.0, 1.0
    light("AREA", (L / 2, 0.5, 5.0), (L / 2, 0, 0), 25 * key_scale, (0.9, 0.93, 1.0), size=8.0)              # top fill
    if bright:
        # the rim and key are beams for the missile: on the bright floor they made hot slabs of light, so the floor
        # takes only the soft fills and the studio HDRI (light linking)
        fl = bpy.data.objects.get("floor")
        if fl is not None:
            coll = bpy.data.collections.new("not_floor")
            coll.objects.link(fl)
            for lt in (rim, key):
                lt.light_linking.receiver_collection = coll
            for co in coll.collection_objects:
                co.light_linking.link_state = "EXCLUDE"
        # high key: a big soft white front fill, so nothing falls to black against the bright colour
        light("AREA", (L / 2 + 1.0, 6.0, 3.0), (L / 2, 0, 0), 900 * key_scale / 2.2, (1.0, 1.0, 1.0), size=6.0)


def build(a, key_scale=1.0, inside=None, hdri=0.10, room=True):
    sc, cam = setup(a)
    if room:
        studio(sc, key_scale, hdri)
    m_skin = hull_paint("skin", (0.34, 0.355, 0.365))
    m_wing = hull_paint("wingpaint", (0.34, 0.355, 0.365), seams=False)
    m_dark = mat("primer", (0.045, 0.05, 0.045), 0.55, metal=0.3)   # dark inner skin, so the zone colours lead
    m_lip = mat("lip", (0.30, 0.31, 0.32), 0.3, metal=0.8)
    m_cone = mat("cone", (0.40, 0.41, 0.42), 0.32, metal=0.6)
    m_steel = mat("steel", (0.55, 0.56, 0.58), 0.3, metal=0.9)
    skin, trims = airframe(m_skin, m_dark, m_lip)
    sp = spike(m_cone, m_dark)
    surfaces = lifting_surfaces(m_wing)
    inner = insides(m_steel, m_dark) if (a.shot == "xray" if inside is None else inside) else []
    return sc, cam, skin, sp, surfaces, trims, inner


def build_orbit(a):
    sc, cam, *_ = build(a)
    centre = Vector((L / 2, 0, 0))

    def frame(f):
        t = smooth(f / 299)
        ang = math.radians(35 + 110 * t)            # monotonic: nose three-quarter to tail three-quarter
        d = keys(f, [(0, 7.5), (299, 6.8)])
        h = keys(f, [(0, 0.6), (299, 1.5)])
        loc = centre + Vector((d * math.cos(ang), d * math.sin(ang), h))
        aim_cam(cam, tuple(loc), tuple(centre + Vector((0, 0, -0.1))), 35)

    render(sc, a, frame, track_cam(cam))


def make_cutter(skin, sp, trims, inner):
    """the cutaway wedge (see build_xray), applied to the shell and the enclosing inner parts; returns the cutter,
    whose x sets how far the cut has run (L + 0.05: closed, -0.05: open nose to tail)"""
    # the cutter: a wedge between the X wings facing the camera (CUT_LO..CUT_HI round the axis); its rear face
    # sweeps nose to tail. Faces the cut makes take the cutter's material: a bright machined-metal rim.
    span, rb = L + 1.0, 2.0
    tri = [(0.0, 0.0)] + [(rb * math.cos(t), rb * math.sin(t)) for t in (CUT_LO, (CUT_LO + CUT_HI) / 2, CUT_HI)]
    tri[0] = (-0.02 * math.cos((CUT_LO + CUT_HI) / 2), -0.02 * math.sin((CUT_LO + CUT_HI) / 2))  # past the axis
    verts = [(x, y, z) for x in (0.0, span) for (y, z) in tri]
    n = len(tri)
    faces = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))] + [(k, (k + 1) % n, n + (k + 1) % n, n + k)
                                                                       for k in range(n)]
    from catapult_hero2 import mesh_obj
    m_rim = mat("cut_rim", (0.80, 0.80, 0.82), 0.18, metal=1.0)
    cut = mesh_obj("cutter", verts, faces, m_rim)
    cut.hide_render = True
    cut.display_type = "WIRE"
    enclosing = [o for o in inner if o.name in ("duct", "fuel_tank", "chamber", "booster_grain")]
    for o in [skin, sp] + trims + enclosing:
        b = o.modifiers.new("cut", "BOOLEAN")
        b.object, b.operation, b.solver = cut, "DIFFERENCE", "EXACT"
        if o is skin or o is sp or o in trims:    # the outer shell's cut edge is bright metal; inner parts
            b.material_mode = "TRANSFER"            # keep their own colour on their cut faces
        if o is skin:     # a chamfer on the cut edge catches the light like a machined rim
            bv = o.modifiers.new("rim", "BEVEL")
            bv.width, bv.segments, bv.limit_method, bv.angle_limit = 0.003, 2, "ANGLE", math.radians(50)
            bv.harden_normals = False
    return cut


def build_xray(a, cam_fn=None, key_scale=1.0, hdri=0.10, cut_fn=None, extra=None):
    """extra: a function called once the missile is built, returning (per-frame function, tracked properties)"""
    sc, cam, skin, sp, surfaces, trims, inner = build(a, key_scale, inside=True, hdri=hdri)
    x_frame, x_tracked = extra() if extra else (None, [])
    cut = make_cutter(skin, sp, trims, inner)
    for k, xl in enumerate((Z_SEEK[0] + 0.5, (Z_WAR[0] + Z_WAR[1]) / 2, 3.2, 4.6, (Z_CHAM[0] + Z_CHAM[1]) / 2)):
        lamp = light("POINT", (xl, 0.10, 0.20), None, 9.0, (1.0, 0.66, 0.36), size=0.05)
        lamp.name = f"interior_key_{k}"
        lamp.visible_glossy = False          # light only: never a hot dot reflected in the floor
    rings = [(zone_ring(k, z[1] - 0.03, ZONE_COL[k])) for k, z in
             (("seek", Z_SEEK), ("war", Z_WAR), ("fuel", Z_FUEL), ("cham", Z_CHAM))]
    edge = {"seek": Z_SEEK[1], "war": Z_WAR[1], "fuel": Z_FUEL[1], "cham": Z_CHAM[1]}

    def cut_x(f):
        """the x of the cut's rear face: above the nose before 60, at the tail by 360 (eased, monotonic)"""
        return keys(f, [(CUT_START, L + 0.05), (CUT_END, -0.05)])

    def frame(f):
        x = cut_fn(f) if cut_fn else cut_x(f)
        cut.location = (x, 0.0, 0.0)
        for (ring, m), k in zip(rings, edge):
            # light for the 0.6 s after the cut passes the zone's front face, settling to a low glow
            passed = (edge[k] - x) / (L / (CUT_END - CUT_START)) if x < edge[k] else -1
            g = 0.0 if passed < 0 else 6.0 * (1 - smooth(passed / 36)) + 1.2 * smooth(passed / 12)
            from catapult_hero2 import emit_socket
            emit_socket(m).default_value = g
        if x_frame:
            x_frame(f)
        if cam_fn:
            cam_fn(cam, f)
            return
        cx = keys(f, [(0, L - 0.6), (CUT_START, L - 0.8), (CUT_END, 0.9), (380, L / 2), (479, L / 2)])
        dist = keys(f, [(0, 3.2), (CUT_END, 3.6), (380, 7.6), (479, 7.2)])
        hgt = keys(f, [(0, 1.5), (CUT_END, 1.7), (380, 3.2), (479, 3.1)])
        yaw = keys(f, [(0, 0.35), (CUT_END, -0.15), (380, 0.10), (479, 0.16)])
        loc = (cx + dist * math.sin(yaw), dist * math.cos(yaw), hgt)
        aim_cam(cam, loc, (cx, 0, 0.0), keys(f, [(0, 30), (CUT_END, 30), (380, 32), (479, 32)]))

    tracked = track_cam(cam) + track_obj(cut, props=("location",))
    tracked += [(m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"], "default_value") for _, m in rings]
    render(sc, a, frame, tracked + x_tracked)


SHOTS = {"orbit": build_orbit, "xray": build_xray}


def main():
    a = args()
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
