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
  xray  (0-479)  H2: the camera slides along the flank; a cut sweeps nose to tail (60-360) and lifts away the upper
                 near quarter of the skin, showing the four zones in their colours; each zone's ring lights as the cut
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
    skin.data.materials.append(m_dark)           # the cut face of the wall reads dark, like a section drawing
    from catapult_hero2 import torus
    ring = torus("lip_ring", (X_LIP, 0, 0), R * 0.93, 0.018, m_lip, rot=(0, math.pi / 2, 0))
    # panel joints: thin dark rings at the section breaks (where the zones meet)
    joints = [torus(f"joint_{i}", (x, 0, 0), R + 0.0015, 0.0025, m_dark, rot=(0, math.pi / 2, 0))
              for i, x in enumerate((Z_WAR[1], Z_FUEL[1], Z_CHAM[1], 0.35))]
    return skin, [ring] + joints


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


def insides(m_steel, m_dark):
    rr = R - SKIN_T - 0.004
    parts = []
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
    parts.append(cyl("warhead", ((x0 + x1) / 2, 0, 0), rr * 0.97, (x1 - x0) - 0.06, m_war, rot=(0, math.pi / 2, 0),
                     bevel=0.01))
    for i in range(6):
        from catapult_hero2 import torus
        parts.append(torus(f"war_rib_{i}", (x0 + 0.1 + i * (x1 - x0 - 0.2) / 5, 0, 0), rr * 0.97, 0.008, m_steel,
                           rot=(0, math.pi / 2, 0)))
    # fuel tank: the annulus between the duct and the skin
    m_fuel = mat("fuel", c["fuel"], 0.3, metal=0.1, coat=0.4)
    x0, x1 = Z_FUEL
    tank = cyl("fuel_tank", ((x0 + x1) / 2, 0, 0), rr * 0.98, (x1 - x0) - 0.08, m_fuel, rot=(0, math.pi / 2, 0),
               verts=96, bevel=0.012)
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
def studio(sc):
    world_hdri(sc, "studio_small_09", strength=0.22, bg_strength=0.0)
    m_floor = mat("floor", (0.022, 0.023, 0.025), 0.42, coat=0.15)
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
    mx.inputs[6].default_value = (0.022, 0.023, 0.025, 1)
    nt.links.new(mr.outputs["Result"], mx.inputs[7])
    nt.links.new(mx.outputs[2], bsdf.inputs["Base Color"])
    # far away the floor becomes plain black (no grazing-angle reflection either)
    blk, ms = nt.nodes.new("ShaderNodeEmission"), nt.nodes.new("ShaderNodeMixShader")
    blk.inputs["Strength"].default_value = 0.0
    nt.links.new(mr.outputs["Result"], ms.inputs["Fac"])
    nt.links.new(blk.outputs["Emission"], ms.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], ms.inputs[2])
    nt.links.new(ms.outputs["Shader"], nt.nodes["Material Output"].inputs["Surface"])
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
    light("AREA", (L / 2 + 1.5, 4.0, 3.2), (L / 2, 0, 0), 420, (1.0, 0.93, 0.85), size=4.0)      # warm key
    light("AREA", (L / 2 - 2.0, -4.0, 2.5), (L / 2, 0, 0.2), 380, (0.75, 0.85, 1.0), size=5.0)   # cool rim
    light("AREA", (L / 2, 0.0, 5.0), (L / 2, 0, 0), 110, (1, 1, 1), size=8.0)                     # top fill


def build(a):
    sc, cam = setup(a)
    studio(sc)
    m_skin = mat("skin", (0.46, 0.48, 0.50), 0.42, metal=0.15, coat=0.25)
    m_dark = mat("section", (0.025, 0.026, 0.028), 0.6)
    m_lip = mat("lip", (0.30, 0.31, 0.32), 0.3, metal=0.8)
    m_cone = mat("cone", (0.40, 0.41, 0.42), 0.32, metal=0.6)
    m_steel = mat("steel", (0.55, 0.56, 0.58), 0.3, metal=0.9)
    skin, trims = airframe(m_skin, m_dark, m_lip)
    sp = spike(m_cone, m_dark)
    surfaces = lifting_surfaces(m_skin)
    inner = insides(m_steel, m_dark) if a.shot == "xray" else []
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


def build_xray(a):
    sc, cam, skin, sp, surfaces, trims, inner = build(a)
    # the cutter: a box over the upper near quarter (y > 0, z > 0), its rear face sweeping nose to tail
    bpy.ops.mesh.primitive_cube_add(size=1)
    cut = bpy.context.object
    cut.name = "cutter"
    cut.hide_render = True
    cut.display_type = "WIRE"
    span = L + 1.0
    cut.scale = (span, 2.0, 2.0)
    enclosing = [o for o in inner if o.name in ("duct", "fuel_tank", "chamber", "booster_grain")]
    for o in [skin, sp] + trims + surfaces + enclosing:
        b = o.modifiers.new("cut", "BOOLEAN")
        b.object, b.operation, b.solver = cut, "DIFFERENCE", "EXACT"
    rings = [(zone_ring(k, z[1] - 0.03, ZONE_COL[k])) for k, z in
             (("seek", Z_SEEK), ("war", Z_WAR), ("fuel", Z_FUEL), ("cham", Z_CHAM))]
    edge = {"seek": Z_SEEK[1], "war": Z_WAR[1], "fuel": Z_FUEL[1], "cham": Z_CHAM[1]}

    def cut_x(f):
        """the x of the cut's rear face: above the nose before 60, at the tail by 360 (eased, monotonic)"""
        return keys(f, [(CUT_START, L + 0.05), (CUT_END, -0.05)])

    def frame(f):
        x = cut_x(f)
        cut.location = (x + span / 2, 1.0, 1.0)
        for (ring, m), k in zip(rings, edge):
            # light for the 0.6 s after the cut passes the zone's front face, settling to a low glow
            passed = (edge[k] - x) / (L / (CUT_END - CUT_START)) if x < edge[k] else -1
            g = 0.0 if passed < 0 else 6.0 * (1 - smooth(passed / 36)) + 1.2 * smooth(passed / 12)
            from catapult_hero2 import emit_socket
            emit_socket(m).default_value = g
        cx = keys(f, [(0, L - 0.6), (CUT_START, L - 0.8), (CUT_END, 0.9), (380, L / 2), (479, L / 2)])
        dist = keys(f, [(0, 3.2), (CUT_END, 3.6), (380, 7.6), (479, 7.2)])
        hgt = keys(f, [(0, 1.5), (CUT_END, 1.7), (380, 3.2), (479, 3.1)])
        yaw = keys(f, [(0, 0.35), (CUT_END, -0.15), (380, 0.10), (479, 0.16)])
        loc = (cx + dist * math.sin(yaw), dist * math.cos(yaw), hgt)
        aim_cam(cam, loc, (cx, 0, 0.0), keys(f, [(0, 30), (CUT_END, 30), (380, 32), (479, 32)]))

    tracked = track_cam(cam) + track_obj(cut, props=("location",))
    tracked += [(m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"], "default_value") for _, m in rings]
    render(sc, a, frame, tracked)


SHOTS = {"orbit": build_orbit, "xray": build_xray}


def main():
    a = args()
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
