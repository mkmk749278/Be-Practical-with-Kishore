"""Hero shots for india-electronics-71-parts, "the repair bench" in Cycles (owner + Gemini cut audit, 11 DEC: the flat
2D phone, board, layer stack and capacitor "feel generic"; give the core visuals depth). Every shot is labelled OUR
ILLUSTRATION in Remotion (the stack and the capacitor also NOT TO SCALE). Text never comes from here, except the
print on the phone's own sticker.

  .venv-blender/bin/python scripts/blender/electronics_hero.py --shot NAME --out DIR --frames a-b --step 1 [--w --h]

The phone is a generic slab Android phone (no brand, no logo), 74.5 x 162.5 x 8.5 mm, lying face down on a teal ESD
mat under a warm lamp. Its board is drawn from common teardown anatomy: dark solder mask, gold pads, stamped steel
shield cans, the processor package, board-to-board connectors, and several hundred 0201/0402 capacitors (tan bodies,
silver ends) clustered round the chips, as Murata describes (800-1,000 in a phone, claims E-rows). The layout is ours.

Shots (60 fps; one-way eased moves, keyframed so Cycles blurs them):
  back_off   (0-299)  S22: three-quarter view; the back cover lifts (60), turns and slides off right (60-200),
                      showing the frame, battery and board; the camera settles on the board.
  laid_out   (0-359)  S20 (and reversed, S163): the phone splits into its layers, which glide into a row on the mat
                      (back cover, frame, battery, board: 60-300); the camera pulls back to see the row.
  board_macro(0-479)  S40-41, S105: a low dolly across the populated board at grazing angle, shallow focus, the
                      capacitors like grains of rice; rises to a three-quarter view at the end.
  board_strip(0-299)  S55, S72: top-down on the board; every part lifts off (60-200, small ones first) and leaves the
                      bare board with its gold pads.
  stack      (0-719)  S82-89: a cut-open block of a ten-layer board: layers drop in one by one (0-240); a laser drills
                      a via down through each pair (300-520) and copper fills it (330-560); at 600 one layer is laid
                      off line, its via misses and the block above it reddens (scrap).
  mlcc       (0-599)  S124-133: one capacitor on the mat (0-90); its front half slides away (90-210) showing the
                      layers of metal in ceramic; the camera pushes in (210-330); one sheet bumps (380), two metal
                      films touch and spark (430-470).
  mlcc_bake  (0-299)  S134-137: the capacitor glows in the kiln, shrinks about a tenth (40-180), and a crack runs
                      through it (200-260).
  still_*    (0)      plates for the bench: still_back (phone face down, sticker), still_frame (the bare frame),
                      still_board (board out, on the mat), still_bare (bare board), still_row (the four layers).
  sprite_*   (0)      transparent cut-outs for the tray: sprite_case, sprite_board, sprite_bare, sprite_caps.
Deterministic: fixed seeds, no simulation.
"""
import json
import math
import os
import random
import re
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import catapult_hero2 as K  # noqa: E402
from catapult_hero2 import aim_cam, args, box, keys, light, mat, render, setup, smooth, track_cam, track_obj  # noqa

PW, PL, PT = 0.0745, 0.1625, 0.0085      # phone, metres
MAT_Z = 0.0
TEAL = (0.012, 0.045, 0.042)  # the dark desk (owner, 11 DEC: one dark world); r01's teal mat was (0.035, 0.20, 0.19)


# ---------------------------------------------------------------- materials
def mats():
    M = {}
    M["mask"] = None  # board materials are made per board (they carry its pad image)
    M["alu"] = mat("alu", (0.80, 0.82, 0.84), 0.32, metal=1.0)
    M["alu_dark"] = mat("alu_dark", (0.30, 0.31, 0.33), 0.55, metal=1.0)
    M["glass_back"] = mat("glass_back", (0.016, 0.020, 0.024), 0.38, coat=0.15)
    M["glass_front"] = mat("glass_front", (0.005, 0.005, 0.006), 0.05, coat=1.0)
    M["lens"] = mat("lens", (0.01, 0.01, 0.012), 0.03, coat=1.0)
    M["lens_ring"] = mat("lens_ring", (0.6, 0.62, 0.65), 0.25, metal=1.0)
    M["steel"] = mat("steel", (0.78, 0.79, 0.80), 0.22, metal=1.0)
    M["epoxy"] = mat("epoxy", (0.025, 0.026, 0.028), 0.55)
    M["die"] = mat("die", (0.35, 0.37, 0.40), 0.18, metal=1.0)
    M["cap_body"] = mat("cap_body", (0.20, 0.13, 0.07), 0.55)
    M["cap_body2"] = mat("cap_body2", (0.14, 0.11, 0.07), 0.55)
    M["cap_end"] = mat("cap_end", (0.82, 0.82, 0.80), 0.25, metal=1.0)
    M["res_body"] = mat("res_body", (0.02, 0.02, 0.022), 0.5)
    M["conn"] = mat("conn", (0.03, 0.03, 0.035), 0.45)
    M["gold"] = mat("gold", (1.0, 0.72, 0.36), 0.22, metal=1.0)
    M["batt"] = mat("batt", (0.03, 0.035, 0.04), 0.42)
    M["batt_label"] = mat("batt_label", (0.30, 0.31, 0.33), 0.45, metal=0.5)
    M["flex"] = mat("flex", (0.55, 0.30, 0.06), 0.35)
    M["sticker"] = mat("sticker", (0.86, 0.84, 0.78), 0.55)
    M["foam"] = mat("foam", (0.02, 0.02, 0.02), 0.9)
    return M


def esd_mat():
    """the teal ESD mat: soft rubber with a faint grid of dots and handling marks"""
    m = bpy.data.materials.new("esd")
    m.use_nodes = True
    nt, p = m.node_tree, K._bsdf(m)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 40.0
    nz.inputs["Detail"].default_value = 8
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeMapRange")
    ramp.inputs["To Min"].default_value = 0.85
    ramp.inputs["To Max"].default_value = 1.12
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Value"])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 1.0
    mix.inputs[6].default_value = (*TEAL, 1)
    cr = nt.nodes.new("ShaderNodeCombineColor")
    for k in ("Red", "Green", "Blue"):
        nt.links.new(ramp.outputs["Result"], cr.inputs[k])
    nt.links.new(cr.outputs["Color"], mix.inputs[7])
    nt.links.new(mix.outputs[2], p.inputs["Base Color"])
    # rubber sheen that varies with wear
    n2 = nt.nodes.new("ShaderNodeTexNoise")
    n2.inputs["Scale"].default_value = 3.0
    nt.links.new(tc.outputs["Object"], n2.inputs["Vector"])
    r2 = nt.nodes.new("ShaderNodeMapRange")
    r2.inputs["To Min"].default_value = 0.55
    r2.inputs["To Max"].default_value = 0.8
    nt.links.new(n2.outputs["Fac"], r2.inputs["Value"])
    nt.links.new(r2.outputs["Result"], p.inputs["Roughness"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.15
    bump.inputs["Distance"].default_value = 0.0004
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def stage(sc, a, lamp=1.0, haze=False):
    """the bench: the mat, the lamp (warm key from upper left), a cool fill, the studio HDRI dimmed"""
    K.world_hdri(sc, "studio_small_09", strength=0.08, rot=1.2, bg_strength=0.0)
    bpy.ops.mesh.primitive_plane_add(size=3.0, location=(0, 0, MAT_Z))
    pl = bpy.context.object
    pl.name = "esd mat"
    pl.data.materials.append(esd_mat())
    light("AREA", (-0.35, 0.30, 0.55), (0, 0, 0), 9 * lamp, (1.0, 0.84, 0.64), size=0.22)
    light("AREA", (0.45, -0.25, 0.30), (0, 0, 0), 1.6 * lamp, (0.70, 0.85, 1.0), size=0.6)
    light("AREA", (0.10, 0.60, 0.15), (0, 0, 0.01), 1.2 * lamp, (1.0, 0.95, 0.9), size=0.4)  # rim along the edges
    sc.view_settings.look = "AgX - Medium High Contrast"
    return pl


# ---------------------------------------------------------------- geometry helpers
def rrect(name, w, l, h, r, m, loc=(0, 0, 0), segs=10):
    """a rounded-corner slab (w along x, l along y), bottom at loc z"""
    pts = []
    for cx, cy, a0 in ((w / 2 - r, l / 2 - r, 0), (-w / 2 + r, l / 2 - r, 90), (-w / 2 + r, -l / 2 + r, 180), (w / 2 - r, -l / 2 + r, 270)):
        for k in range(segs + 1):
            t = math.radians(a0 + 90 * k / segs)
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    n = len(pts)
    v = [(x, y, 0) for x, y in pts] + [(x, y, h) for x, y in pts]
    f = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    o = K.mesh_obj(name, v, f, m)
    o.location = loc
    K.finish(o, bevel=min(h, r) * 0.25, smooth_angle=40)
    return o


def ring(name, w, l, h, r, wall, m, loc=(0, 0, 0), segs=10):
    """a rounded-rectangle wall (the phone's frame), bottom at loc z"""
    def outline(w, l, r):
        pts = []
        for cx, cy, a0 in ((w / 2 - r, l / 2 - r, 0), (-w / 2 + r, l / 2 - r, 90), (-w / 2 + r, -l / 2 + r, 180), (w / 2 - r, -l / 2 + r, 270)):
            for k in range(segs + 1):
                t = math.radians(a0 + 90 * k / segs)
                pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
        return pts
    o_, i_ = outline(w, l, r), outline(w - 2 * wall, l - 2 * wall, max(r - wall, 0.0005))
    n = len(o_)
    v = [(x, y, 0) for x, y in o_] + [(x, y, h) for x, y in o_] + [(x, y, 0) for x, y in i_] + [(x, y, h) for x, y in i_]
    f = []
    for i in range(n):
        j = (i + 1) % n
        f += [(i, j, n + j, n + i), (2 * n + j, 2 * n + i, 3 * n + i, 3 * n + j), (n + i, n + j, 3 * n + j, 3 * n + i), (j, i, 2 * n + i, 2 * n + j)]
    o = K.mesh_obj(name, v, f, m)
    o.location = loc
    K.finish(o, bevel=wall * 0.3, smooth_angle=40)
    return o


# ---------------------------------------------------------------- 2.5D plates (owner, 11 DEC: "Why not 2.5D?")
# Modal was disabled; a CPU frame costs about 2 minutes, so a moving hero is out of reach here. A shot can instead be
# rendered as a few plates: the scene set by its own frame function at chosen film frames, the camera frozen at one
# pose (or each plate at its own), written as a full still or as a cut-out of chosen objects on transparency with
# their shadows (the desk a shadow catcher). Remotion moves the plates (PLATES below; remotion/src/parts/plates.tsx).
PLATE = None  # set by main(): the shot's plate list


def _roots(names):
    """objects named in `names` (or starting with a name + '.'), with all their children"""
    out = set()
    for o in bpy.data.objects:
        if any((o.name == n[1:]) if n.startswith("=") else (o.name == n or o.name.startswith(n + ".")) for n in names):
            out.add(o)
            out.update(o.children_recursive)
    return out


def _px(sc, cam, co):
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, Vector(co))
    return (round(v.x * 1920, 1), round((1 - v.y) * 1080, 1))


def render(sc, a, fn, tracked):
    if PLATE is None:
        return K.render(sc, a, fn, tracked)
    spec = plate_specs(a.shot)  # built now: the selectors read the scene's object names
    st = span(a.shot)[0]
    cam = sc.camera
    meta = {"shot": a.shot, "plates": [], "points": {}}
    fixed = None
    if spec.get("cam") is not None:
        fn(spec["cam"] - st)
        bpy.context.view_layer.update()
        fixed = (cam.matrix_world.copy(), cam.data.lens, cam.data.dof.focus_distance, cam.data.dof.aperture_fstop)
    os.makedirs(a.out, exist_ok=True)
    desk = bpy.data.objects.get("esd mat")
    every = [o for o in bpy.data.objects if o.type not in ("CAMERA", "LIGHT")]
    only = [n for n in os.environ.get("PLATES_ONLY", "").split(",") if n]  # re-render some plates, keep the rest
    jpath = os.path.join(a.out, f"{a.shot}__plates.json")
    if only and os.path.exists(jpath):
        old = json.load(open(jpath))
        meta["points"] = old["points"]
        meta["plates"] = [p for p in old["plates"] if p["name"] not in only]
    for pl in spec["plates"]:
        if only and pl["name"] not in only:
            continue
        fn(pl["F"] - st)
        if fixed:
            cam.matrix_world, cam.data.lens, cam.data.dof.focus_distance, cam.data.dof.aperture_fstop = fixed
        bpy.context.view_layer.update()
        show = _roots(pl["show"]) if pl.get("show") is not None else None
        hide = _roots(pl.get("hide", []))
        for o in every:
            o.hide_render = (o in hide) or (show is not None and o not in show and o is not desk)
        cut = pl.get("cut", False)
        sc.render.film_transparent = cut
        if desk is not None:
            desk.is_shadow_catcher = cut
            desk.hide_render = cut and pl.get("shadow") is False  # a floating part: its shadow would darken the parts below
        for name, fpt in pl.get("points", {}).items():  # named points to project, given as functions of the scene
            meta["points"][name] = _px(sc, cam, fpt())
        sc.render.filepath = os.path.join(a.out, f"{a.shot}__{pl['name']}.png")
        bpy.ops.render.render(write_still=True)
        meta["plates"].append({"name": pl["name"], "F": pl["F"], "cut": cut})
        print(f"plate {pl['name']}", flush=True)
    with open(jpath, "w") as fh:
        json.dump(meta, fh, indent=1)


def recenter(o):
    """move a baked mesh's origin to its centre (K.box bakes location into the mesh)"""
    me = o.data
    c = sum((v.co for v in me.vertices), Vector()) / max(1, len(me.vertices))
    for v in me.vertices:
        v.co -= c
    o.location = o.location + c
    return o


def link(name, mesh, loc, rot=(0, 0, 0), par=None):
    o = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = rot
    if par is not None:
        o.parent = par
    return o


def chip_mesh(name, w, l, h, body, ends, endfrac=0.22):
    """an 0201/0402 chip part as one mesh: body in the middle, metal end caps (two materials)"""
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.scale = (w, l, h)
    bpy.ops.object.transform_apply(scale=True)
    me = o.data
    me.name = name
    me.materials.append(body)
    me.materials.append(ends)
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(me)
    for cut in (-l / 2 + l * endfrac, l / 2 - l * endfrac):
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, cut, 0), plane_no=(0, 1, 0))
    for fc in bm.faces:
        c = fc.calc_center_median()
        fc.material_index = 1 if abs(c.y) > l / 2 - l * endfrac - 1e-7 else 0
    bm.to_mesh(me)
    bm.free()
    b = o.modifiers.new("bevel", "BEVEL")
    b.width = min(w, h) * 0.12
    b.segments = 2
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier="bevel")
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(40))
    bpy.data.objects.remove(o)
    return me


def box_mesh(name, w, l, h, m, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.scale = (w, l, h)
    bpy.ops.object.transform_apply(scale=True)
    me = o.data
    me.name = name
    me.materials.append(m)
    bpy.data.objects.remove(o)
    return me


# ---------------------------------------------------------------- the board
BOARD = dict(w=0.062, l=0.056, t=0.0008)


def board_layout(seed=7):
    """parts as (kind, x, y, rot, size) in board coordinates (metres, origin at the board's centre)"""
    rnd = random.Random(seed)
    W, L = BOARD["w"], BOARD["l"]
    parts = []
    big = [  # kind, x, y, w, l
        ("soc", -0.004, 0.004, 0.0125, 0.0125),
        ("shield", 0.018, 0.012, 0.020, 0.024),
        ("shield", -0.019, -0.017, 0.018, 0.016),
        ("ic", 0.012, -0.015, 0.0065, 0.0065),
        ("ic", -0.022, 0.014, 0.005, 0.004),
        ("ic", 0.003, -0.020, 0.004, 0.004),
        ("conn", -0.026, 0.0, 0.0028, 0.010),
        ("conn", 0.026, -0.006, 0.0028, 0.008),
        ("conn", 0.004, 0.024, 0.009, 0.0028),
        ("pad_row", 0.021, -0.024, 0.012, 0.002),
    ]
    rects = []
    for k, x, y, w, l in big:
        parts.append((k, x, y, 0.0, (w, l)))
        rects.append((x - w / 2 - 0.0006, y - l / 2 - 0.0006, x + w / 2 + 0.0006, y + l / 2 + 0.0006))
    holes = [(-0.028, 0.025), (0.028, 0.025), (-0.028, -0.025), (0.028, -0.025)]
    for hx, hy in holes:
        rects.append((hx - 0.0025, hy - 0.0025, hx + 0.0025, hy + 0.0025))

    def free(x0, y0, x1, y1):
        if x0 < -W / 2 + 0.0012 or x1 > W / 2 - 0.0012 or y0 < -L / 2 + 0.0012 or y1 > L / 2 - 0.0012:
            return False
        return all(x1 < a or x0 > c or y1 < b or y0 > d for a, b, c, d in rects)

    # capacitors and resistors gather round the chips, in short rows, the way a phone board packs them
    centres = [(-0.004, 0.004, 0.011), (0.012, -0.015, 0.0065), (-0.022, 0.014, 0.0045), (0.003, -0.020, 0.004), (0.018, 0.012, 0.014), (-0.019, -0.017, 0.012)]
    tries = 0
    while len(parts) < 760 and tries < 60000:
        tries += 1
        cx, cy, rad = rnd.choice(centres)
        ang = rnd.uniform(0, 2 * math.pi)
        d = rad * 0.55 + abs(rnd.gauss(0, 0.004)) + 0.001
        x, y = cx + d * math.cos(ang), cy + d * math.sin(ang)
        kind = rnd.choices(["c0201", "c0402", "r0201", "c0603"], [0.55, 0.25, 0.15, 0.05])[0]
        w, l = {"c0201": (0.0003, 0.0006), "c0402": (0.0005, 0.001), "r0201": (0.0003, 0.0006), "c0603": (0.0008, 0.0016)}[kind]
        rot = rnd.choice([0.0, math.pi / 2])
        ex, ey = (w, l) if rot == 0 else (l, w)
        g = 0.00018
        x, y = round(x / 0.0004) * 0.0004, round(y / 0.0004) * 0.0004  # placed on a grid, like a real layout
        r_ = (x - ex / 2 - g, y - ey / 2 - g, x + ex / 2 + g, y + ey / 2 + g)
        if free(*r_):
            parts.append((kind, x, y, rot, (w, l)))
            rects.append(r_)
    return parts, holes


def board_images(parts, holes, res=4096, seed=3):
    """the board's own artwork: solder mask with faint traces, gold pads under every part, silkscreen marks.
    Returns (colour image path, metal-mask image path), cached by layout."""
    from PIL import Image, ImageDraw
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "library", "_cache", "tex")
    os.makedirs(out, exist_ok=True)
    pc, pm = os.path.join(out, f"elec_board_col_{res}.png"), os.path.join(out, f"elec_board_metal_{res}.png")
    if os.path.exists(pc) and os.path.exists(pm):
        return pc, pm
    W, L = BOARD["w"], BOARD["l"]
    sx, sy = res / W, res / L
    rnd = random.Random(seed)
    col = Image.new("RGB", (res, res), (8, 26, 16))
    met = Image.new("L", (res, res), 0)
    dc, dm = ImageDraw.Draw(col), ImageDraw.Draw(met)

    def P(x, y):
        return ((x + W / 2) * sx, (L / 2 - y) * sy)

    # traces: faint raised copper under the mask, Manhattan runs with 45-degree turns
    for _ in range(900):
        x, y = rnd.uniform(-W / 2, W / 2), rnd.uniform(-L / 2, L / 2)
        pts = [P(x, y)]
        for _ in range(rnd.randint(2, 5)):
            d = rnd.uniform(0.001, 0.008)
            k = rnd.choice([(1, 0), (0, 1), (-1, 0), (0, -1), (0.707, 0.707), (-0.707, 0.707)])
            x, y = x + k[0] * d, y + k[1] * d
            pts.append(P(x, y))
        dc.line(pts, fill=(22, 52, 36), width=max(2, int(0.00012 * sx)))
    # vias: small rings
    for _ in range(1400):
        x, y = P(rnd.uniform(-W / 2, W / 2), rnd.uniform(-L / 2, L / 2))
        r = 0.00011 * sx
        dc.ellipse((x - r, y - r, x + r, y + r), fill=(30, 60, 40))
    gold = (196, 150, 70)
    for kind, x, y, rot, (w, l) in parts:
        if kind.startswith(("c", "r")):
            ew, el = (w * 1.15, l * 0.32)
            for s in (-1, 1):
                ox, oy = (0, s * l * 0.42) if rot == 0 else (s * l * 0.42, 0)
                pw, pl = (ew, el) if rot == 0 else (el, ew)
                a, b = P(x + ox - pw / 2, y + oy + pl / 2)
                c, d = P(x + ox + pw / 2, y + oy - pl / 2)
                dc.rectangle((a, b, c, d), fill=gold)
                dm.rectangle((a, b, c, d), fill=255)
        elif kind == "soc":
            for i in range(26):
                for j in range(26):
                    px, py = x - w / 2 + (i + 0.5) * w / 26, y - l / 2 + (j + 0.5) * l / 26
                    a, b = P(px, py)
                    r = 0.00014 * sx
                    dc.ellipse((a - r, b - r, a + r, b + r), fill=gold)
                    dm.ellipse((a - r, b - r, a + r, b + r), fill=255)
        elif kind in ("shield",):
            # the shield's solder fence: a gold frame
            a, b = P(x - w / 2 - 0.0003, y + l / 2 + 0.0003)
            c, d = P(x + w / 2 + 0.0003, y - l / 2 - 0.0003)
            dc.rectangle((a, b, c, d), outline=gold, width=int(0.0005 * sx))
            dm.rectangle((a, b, c, d), outline=255, width=int(0.0005 * sx))
            # what sits under the shield (visible on the bare board)
            for _ in range(60):
                px, py = rnd.uniform(x - w / 2 + 0.001, x + w / 2 - 0.001), rnd.uniform(y - l / 2 + 0.001, y + l / 2 - 0.001)
                a, b = P(px - 0.0003, py + 0.00015)
                c, d = P(px + 0.0003, py - 0.00015)
                dc.rectangle((a, b, c, d), fill=gold)
                dm.rectangle((a, b, c, d), fill=255)
        elif kind in ("ic", "conn", "pad_row"):
            n = 10 if kind != "pad_row" else 6
            horiz = w >= l
            for i in range(n):
                t = (i + 0.5) / n
                for s in (-1, 1):
                    if kind == "pad_row":
                        px, py = x - w / 2 + t * w, y
                        pw, pl = w / n * 0.7, l
                    elif horiz:
                        px, py = x - w / 2 + t * w, y + s * l * 0.45
                        pw, pl = w / n * 0.55, l * 0.25
                    else:
                        px, py = x + s * w * 0.45, y - l / 2 + t * l
                        pw, pl = w * 0.25, l / n * 0.55
                    a, b = P(px - pw / 2, py + pl / 2)
                    c, d = P(px + pw / 2, py - pl / 2)
                    dc.rectangle((a, b, c, d), fill=gold)
                    dm.rectangle((a, b, c, d), fill=255)
            # silkscreen outline
            a, b = P(x - w / 2 - 0.0005, y + l / 2 + 0.0005)
            c, d = P(x + w / 2 + 0.0005, y - l / 2 - 0.0005)
            dc.rectangle((a, b, c, d), outline=(150, 160, 150), width=3)
    for hx, hy in holes:
        a, b = P(hx, hy)
        r1, r2 = 0.0021 * sx, 0.0010 * sx
        dc.ellipse((a - r1, b - r1, a + r1, b + r1), fill=gold)
        dm.ellipse((a - r1, b - r1, a + r1, b + r1), fill=255)
        dc.ellipse((a - r2, b - r2, a + r2, b + r2), fill=(8, 8, 8))
        dm.ellipse((a - r2, b - r2, a + r2, b + r2), fill=0)
    col.save(pc)
    met.save(pm)
    return pc, pm


def board_material(pc, pm):
    m = bpy.data.materials.new("board")
    m.use_nodes = True
    nt, p = m.node_tree, K._bsdf(m)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    ic = nt.nodes.new("ShaderNodeTexImage")
    ic.image = bpy.data.images.load(pc, check_existing=True)
    im = nt.nodes.new("ShaderNodeTexImage")
    im.image = bpy.data.images.load(pm, check_existing=True)
    im.image.colorspace_settings.name = "Non-Color"
    for n in (ic, im):
        nt.links.new(tc.outputs["UV"], n.inputs["Vector"])
    nt.links.new(ic.outputs["Color"], p.inputs["Base Color"])
    nt.links.new(im.outputs["Color"], p.inputs["Metallic"])
    rr = nt.nodes.new("ShaderNodeMapRange")
    rr.inputs["To Min"].default_value = 0.38   # matte-ish mask
    rr.inputs["To Max"].default_value = 0.2    # bright pads
    nt.links.new(im.outputs["Color"], rr.inputs["Value"])
    nt.links.new(rr.outputs["Result"], p.inputs["Roughness"])
    p.inputs["Coat Weight"].default_value = 0.12
    p.inputs["Coat Roughness"].default_value = 0.25
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.25
    bump.inputs["Distance"].default_value = 0.00003
    nt.links.new(ic.outputs["Color"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def build_board(M, name="board", parts_on=True, loc=(0, 0, 0)):
    """the main logic board; returns (root empty, board slab, [part objects with their kind])"""
    parts, holes = board_layout()
    pc, pm = board_images(parts, holes)
    root = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(root)
    root.location = loc
    W, L, T = BOARD["w"], BOARD["l"], BOARD["t"]
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, T / 2))
    slab = bpy.context.object
    slab.name = name + " slab"
    slab.scale = (W, L, T)
    bpy.ops.object.transform_apply(scale=True)
    # UVs: top face maps the artwork; the edges show the mask colour
    me = slab.data
    uv = me.uv_layers.new(name="UV")
    for poly in me.polygons:
        for li in poly.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = ((v.x + W / 2) / W, (v.y + L / 2) / L)
    me.materials.append(board_material(pc, pm))
    slab.parent = root
    for hx, hy in holes:
        c = K.cyl("hole", (hx, hy, T / 2), 0.001, T * 3, M["foam"], verts=24)
        c.hide_render = True
        K.boolean(slab, c)
    objs = []
    if not parts_on:
        return root, slab, objs
    meshes = {
        "c0201": chip_mesh("c0201", 0.0003, 0.0006, 0.0003, M["cap_body"], M["cap_end"]),
        "c0402": chip_mesh("c0402", 0.0005, 0.001, 0.0005, M["cap_body"], M["cap_end"]),
        "c0603": chip_mesh("c0603", 0.0008, 0.0016, 0.0008, M["cap_body2"], M["cap_end"]),
        "r0201": chip_mesh("r0201", 0.0003, 0.0006, 0.00025, M["res_body"], M["cap_end"]),
    }
    rnd = random.Random(11)
    for kind, x, y, rot, (w, l) in parts:
        z = T
        if kind in meshes:
            h = {"c0201": 0.0003, "c0402": 0.0005, "c0603": 0.0008, "r0201": 0.00025}[kind]
            o = link(kind, meshes[kind], (x, y, z + h / 2), (0, 0, rot), root)
            objs.append((kind, o))
        elif kind == "soc":
            sub = K.box("soc sub", (x, y, z + 0.0004), (w, l, 0.0008), M["gold"], bevel=0.00005)
            sub.data.materials[0] = mat("soc_sub", (0.10, 0.14, 0.10), 0.4)
            top = K.box("soc top", (x, y, z + 0.0013), (w * 0.86, l * 0.86, 0.001), M["epoxy"], bevel=0.0002)
            for o in (sub, top):
                recenter(o)
                o.parent = root
                objs.append((kind, o))
        elif kind == "shield":
            o = shield(M, w, l, 0.0011, (x, y, z), None)
            recenter(o)
            o.parent = root
            objs.append((kind, o))
        elif kind == "ic":
            o = recenter(K.box("ic", (x, y, z + 0.00035), (w, l, 0.0007), M["epoxy"], bevel=0.00008))
            o.parent = root
            objs.append((kind, o))
        elif kind == "conn":
            o = recenter(K.box("conn", (x, y, z + 0.0005), (w, l, 0.001), M["conn"], bevel=0.0001))
            o.parent = root
            objs.append((kind, o))
            horiz = w >= l
            n = 10
            for i in range(n):
                t = (i + 0.5) / n
                for s in (-1, 1):
                    px, py = (x - w / 2 + t * w, y + s * l * 0.52) if horiz else (x + s * w * 0.52, y - l / 2 + t * l)
                    pin = K.box("pin", (px, py, z + 0.00015), (0.0003 if horiz else 0.0006, 0.0006 if horiz else 0.0003, 0.0003), M["gold"])
                    recenter(pin)
                    pin.parent = root
                    objs.append((kind, pin))
    return root, slab, objs


def shield(M, w, l, h, loc, par):
    """a stamped steel shield can: a shallow lidded box with a dimple field and a fence of fingers"""
    x, y, z = loc
    o = K.box("shield", (x, y, z + h / 2), (w, l, h), M["steel"], bevel=0.00025)
    o.parent = par
    m = bpy.data.materials.new("shield_dimples")
    m.use_nodes = True
    nt, p = m.node_tree, K._bsdf(m)
    p.inputs["Base Color"].default_value = (0.36, 0.37, 0.38, 1)
    p.inputs["Metallic"].default_value = 1.0
    p.inputs["Roughness"].default_value = 0.26
    tc = nt.nodes.new("ShaderNodeTexCoord")
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.inputs["Scale"].default_value = 450.0
    nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 4000.0
    nz.inputs["Detail"].default_value = 2
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    rr = nt.nodes.new("ShaderNodeMapRange")
    rr.inputs["To Min"].default_value = 0.40
    rr.inputs["To Max"].default_value = 0.48
    nt.links.new(nz.outputs["Fac"], rr.inputs["Value"])
    nt.links.new(rr.outputs["Result"], p.inputs["Roughness"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.5
    bump.inputs["Distance"].default_value = 0.00006
    nt.links.new(vor.outputs["Distance"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    o.data.materials[0] = m
    return o


# ---------------------------------------------------------------- the phone
def build_phone(M, sticker=True):
    """returns dict of layer roots: back, frame (with the screen), battery, board, sub"""
    L = {}
    # frame and screen
    fr = bpy.data.objects.new("frame", None)
    bpy.context.collection.objects.link(fr)
    scr = rrect("screen", PW - 0.0008, PL - 0.0008, 0.0012, 0.0085, M["glass_front"])
    scr.parent = fr
    wall = ring("frame wall", PW, PL, PT - 0.0008, 0.0095, 0.0021, M["alu"])
    wall.parent = fr
    plate = rrect("mid plate", PW - 0.003, PL - 0.003, 0.0007, 0.008, M["alu_dark"], loc=(0, 0, 0.0016))
    plate.parent = fr
    # the bays a real mid-frame has: a raised rim round the battery, the board bay with its screw bosses, a graphite
    # heat sheet, and the flex connector pads (so the bare frame reads as machined metal, not a tray)
    for nm, w_, l_, y_ in (("battery bay", 0.0605, 0.0825, -0.026), ("board bay", 0.0645, 0.0585, 0.044)):
        rim = ring(nm, w_, l_, 0.0006, 0.0025, 0.0008, M["alu"], loc=(0, y_, 0.0023))
        rim.parent = fr
    gr = rrect("graphite sheet", 0.050, 0.068, 0.00008, 0.002, mat("graphite", (0.035, 0.035, 0.038), 0.45, metal=0.3), loc=(0, -0.026, 0.0023))
    gr.parent = fr
    for bx, by in ((-0.029, 0.070), (0.029, 0.070), (-0.029, 0.018), (0.029, 0.018), (0.0, -0.070)):
        bo = K.cyl("screw boss", (bx, by, 0.0026), 0.0016, 0.0008, M["alu"], verts=32, bevel=0.0002)
        bo.parent = fr
        sh = K.cyl("screw hole", (bx, by, 0.0030), 0.0007, 0.0002, M["foam"], verts=24)
        sh.parent = fr
    for cx, cy, cw in ((0.018, 0.012, 0.010), (-0.016, 0.012, 0.007), (0.0, -0.064, 0.012)):
        pad = K.box("flex pad", (cx, cy, 0.00245), (cw, 0.003, 0.0003), M["foam"], bevel=0.0002)
        pad.parent = fr
    for i, (bx, by) in enumerate(((PW / 2, 0.035), (PW / 2, 0.015), (PW / 2, -0.004))):
        b = K.box("button", (bx + 0.0004, by, PT / 2 - 0.0004), (0.0012, 0.012 if i else 0.008, 0.0022), M["alu"], bevel=0.0004)
        b.parent = fr
    # the USB-C port and speaker holes on the bottom edge
    port = K.box("usb", (0, -PL / 2 + 0.0008, PT / 2 - 0.0004), (0.009, 0.0025, 0.0032), M["foam"], bevel=0.0012)
    port.parent = fr
    for k in range(6):
        h = K.cyl("grille", (0.012 + k * 0.0022, -PL / 2 + 0.0006, PT / 2 - 0.0004), 0.0006, 0.002, M["foam"], rot=(math.pi / 2, 0, 0), verts=16)
        h.parent = fr
    L["frame"] = fr
    # battery
    bt = bpy.data.objects.new("battery", None)
    bpy.context.collection.objects.link(bt)
    bb = rrect("battery body", 0.058, 0.080, 0.0045, 0.002, M["batt"], loc=(0, -0.026, 0.0024))
    bb.parent = bt
    bl = rrect("battery label", 0.044, 0.050, 0.0002, 0.001, M["batt_label"], loc=(0, -0.022, 0.0069))
    bl.parent = bt
    L["battery"] = bt
    # boards
    root, slab, objs = build_board(M, "board", True, loc=(0, 0.044, 0.0024))
    L["board"] = root
    L["board_parts"] = objs
    sub = bpy.data.objects.new("sub", None)
    bpy.context.collection.objects.link(sub)
    sb = K.box("sub slab", (0, -0.071, 0.0028), (0.060, 0.012, 0.0008), mat("sub_mask", (0.05, 0.13, 0.09), 0.38, coat=0.3))
    sb.parent = sub
    for k in range(14):
        c = K.box("sub cap", (-0.024 + k * 0.0035, -0.068, 0.0034), (0.0005, 0.001, 0.0005), M["cap_body"])
        c.parent = sub
    L["sub"] = sub
    # back cover with its camera island (the outside face up, +z)
    bk = bpy.data.objects.new("back", None)
    bpy.context.collection.objects.link(bk)
    g = rrect("back glass", PW - 0.0002, PL - 0.0002, 0.0008, 0.0094, M["glass_back"], loc=(0, 0, PT - 0.0008))
    g.parent = bk
    isl = rrect("camera island", 0.024, 0.036, 0.0013, 0.006, M["glass_back"], loc=(-0.020, 0.054, PT))
    isl.parent = bk
    for k, (cx, cy) in enumerate(((-0.020, 0.064), (-0.020, 0.050))):
        r1 = K.cyl("lens ring", (cx, cy, PT + 0.0016), 0.0055, 0.0008, M["lens_ring"], verts=64, bevel=0.0002)
        r2 = K.cyl("lens", (cx, cy, PT + 0.0020), 0.0042, 0.0004, M["lens"], verts=64)
        r1.parent, r2.parent = bk, bk
    fl = K.cyl("flash", (-0.012, 0.057, PT + 0.0013), 0.0016, 0.0004, mat("flash", (0.9, 0.85, 0.6), 0.2), verts=32)
    fl.parent = bk
    if sticker:
        st = rrect("sticker", 0.030, 0.012, 0.00008, 0.0008, M["sticker"], loc=(0.0, -0.050, PT))
        st.parent = bk
        txt(st, "MADE IN INDIA", (0.0, -0.0485, PT + 0.00009), 0.0032, bk)
        txt(st, "MODEL  ·  IMEI  ·  ··········", (0.0, -0.0530, PT + 0.00009), 0.0013, bk)
    L["back"] = bk
    return L


def txt(_, body, loc, size, par):
    """the sticker's printed line (the one place a word is part of the object itself)"""
    bpy.ops.object.text_add(location=loc)
    t = bpy.context.object
    t.data.body = body
    t.data.size = size
    t.data.align_x = "CENTER"
    t.data.align_y = "CENTER"
    t.data.materials.append(mat("ink", (0.04, 0.04, 0.05), 0.6))
    t.parent = par
    return t


# ---------------------------------------------------------------- shots
def frame_scene(a, exposure=0.0):
    sc, cam = setup(a, exposure)
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    cam.data.clip_start = 0.0005
    return sc, cam


# ---- the film's clock: every shot is rendered on the voice's frames, so its events land on their words
_T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "electronics_timing.json")))


def S0(i):
    return _T["sentences"][i - 1][0]


def S1(i):
    return _T["sentences"][i - 1][1]


def _norm(t):
    return re.sub(r"[^a-z0-9]+", "", t.lower())


def W0(i, word, nth=0):
    """the film frame where `word` starts in sentence i (1-based), matched like remotion/src/timing.ts"""
    ws = [w for w in _T["words"] if w[0] == i - 1]
    q = [_norm(x) for x in word.split(" ")]
    seen = 0
    for k in range(len(ws) - len(q) + 1):
        if all(_norm(ws[k + j][1]).startswith(q[j]) for j in range(len(q))):
            if seen == nth:
                return ws[k][2]
            seen += 1
    raise SystemExit(f"timing: no {word!r} in S{i}")


LEAD = 12  # Remotion's dissolve: a shot's sequence starts 12 frames before its word


def span(name):
    """(first film frame, last film frame) of each hero, as the Remotion shot list places it"""
    return {
        "laid_out": (S0(20) - LEAD, S0(21) + LEAD),
        "back_off": (S0(22) - LEAD, S0(23) + LEAD),
        "board_macro": (S0(40) - LEAD, S0(42) + LEAD),
        "board_strip": (S0(72) - LEAD, S0(73) + LEAD),
        "stack": (S0(82) - LEAD, S0(90) + LEAD),
        "mlcc_a": (S0(125) - LEAD, S0(127) + LEAD),
        "scan": (S0(127) - LEAD, S0(128) + LEAD),
        "mlcc_b": (S0(128) - LEAD, S0(130) + LEAD),
        "mlcc_c": (S0(132) - LEAD, S0(134) + LEAD),
        "mlcc_bake": (S0(136) - LEAD, S0(138) + LEAD),
        "back_together": (S0(163) - LEAD, S0(164) + LEAD),
    }[name]


def shot_back_off(a):
    st, _ = span("back_off")
    sc, cam = frame_scene(a)
    stage(sc, a)
    M = mats()
    L = build_phone(M)
    bk = L["back"]
    tracked = track_cam(cam) + track_obj(bk, props=("location", "rotation_euler"))
    b0 = W0(22, "back") - 14       # the click: the back lifts on "back"
    b1 = W0(22, "off") + 50        # and is gone just after "off"

    def fn(f):
        F = f + st
        lift = keys(F, [(b0, 0.0), (b0 + 30, 0.016)])
        u = smooth((F - b0 - 10) / (b1 - b0 - 10))
        bk.location = (0.22 * u, 0.02 * u, lift + 0.03 * math.sin(math.pi * u))
        bk.rotation_euler = (0, keys(F, [(b0, 0.0), (b1, -0.35)]), keys(F, [(b0 + 10, 0.0), (b1, 0.25)]))
        cl = keys(F, [(st, (0.15, -0.27, 0.24)), (b1 + 40, (0.08, -0.15, 0.17))])
        aim = keys(F, [(st, (0.0, 0.0, 0.004)), (b1 + 40, (0.0, 0.030, 0.004))])
        aim_cam(cam, cl, aim, keys(F, [(st, 50.0), (b1 + 40, 58.0)]), fstop=2.8)
    render(sc, a, fn, tracked)


ROW_X = (-0.135, -0.045, 0.045, 0.135)


def _row(a, name, reverse):
    """the phone splits into its four layers in a row on the mat (S20), or comes back together (S163)"""
    st, en = span(name)
    sc, cam = frame_scene(a)
    stage(sc, a)
    M = mats()
    L = build_phone(M)
    bk, fr, bt, bd, sb = L["back"], L["frame"], L["battery"], L["board"], L["sub"]
    tracked = track_cam(cam) + track_obj(bk, fr, bt, bd, sb, props=("location", "rotation_euler"))
    base_bd = bd.location.copy()
    if reverse:
        g0, g1 = st + 8, S1(163) + 22
    else:
        g0, g1 = W0(20, "apart") - 16, W0(20, "stops") + 10
    d = (g1 - g0)

    def glide(F, k, x1, y1=0.0, hop=0.025):
        f0 = g0 + k * d * 0.16
        f1 = f0 + d * 0.52
        t = smooth((F - f0) / (f1 - f0))
        if reverse:
            t = 1 - smooth((F - (g1 - (f1 - g0))) / (f1 - f0))
        return t, x1 * t, y1 * t, hop * math.sin(math.pi * t)

    def fn(f):
        F = f + st
        t, x, y, z = glide(F, 0, ROW_X[0])
        bk.location = (x, y, z - (PT - 0.0008) * t)
        t, x, y, z = glide(F, 1, ROW_X[1])
        fr.location = (x, y, z)
        t, x, y, z = glide(F, 2, ROW_X[2], 0.026)
        bt.location = (x, y, z - 0.0024 * t)
        t, x, y, z = glide(F, 3, ROW_X[3], -0.044)
        bd.location = (base_bd.x + x, base_bd.y + y, base_bd.z + z - 0.0024 * t)
        sb.location = (x, y + 0.06 * t, z - 0.0024 * t)
        near, far = (0.0, -0.20, 0.24), (0.0, -0.30, 0.42)
        cl = keys(F, [(st, far), (en, near)]) if reverse else keys(F, [(st, near), (g1, far)])
        lens = keys(F, [(st, 42.0), (en, 50.0)]) if reverse else keys(F, [(st, 50.0), (g1, 42.0)])
        aim_cam(cam, cl, (0.0, 0.0, 0.0), lens, fstop=5.6)
    render(sc, a, fn, tracked)


def shot_laid_out(a):
    _row(a, "laid_out", False)


def shot_back_together(a):
    _row(a, "back_together", True)


def lone_board(a, parts_on=True):
    sc, cam = frame_scene(a)
    stage(sc, a)
    M = mats()
    root, slab, objs = build_board(M, "board", parts_on)
    return sc, cam, root, objs


def shot_board_macro(a):
    st, en = span("board_macro")
    sc, cam, root, objs = lone_board(a)
    tracked = track_cam(cam)
    h = W0(41, "hundreds")
    r = W0(41, "grain") + 40

    def fn(f):
        F = f + st
        # S40 "green, flat, smaller than your palm": the whole board, three-quarter; S41 "hundreds of little blocks":
        # down among them; "a grain of rice": as close as it gets
        cl = keys(F, [(st, (0.010, -0.080, 0.070)), (h - 20, (-0.008, -0.040, 0.030)), (r, (0.004, -0.032, 0.022)), (en, (0.008, -0.031, 0.021))])
        aim = keys(F, [(st, (0.0, 0.0, 0.0)), (h - 20, (-0.008, -0.008, 0.001)), (r, (0.006, -0.006, 0.001)), (en, (0.009, -0.005, 0.001))])
        aim_cam(cam, cl, aim, keys(F, [(st, 50.0), (h - 20, 80.0), (r, 90.0)]), fstop=keys(F, [(st, 11.0), (h - 20, 16.0)]))
    render(sc, a, fn, tracked)


def shot_board_strip(a):
    st, en = span("board_strip")
    sc, cam, root, objs = lone_board(a)
    rnd = random.Random(5)
    t_a, t_b = W0(72, "strip") - 6, W0(72, "bare") - 30
    order = {"c0201": 0, "r0201": 0, "c0402": 1, "c0603": 1, "ic": 2, "conn": 2, "soc": 3, "shield": 3}
    plan = []
    for kind, o in objs:
        t0 = t_a + order.get(kind, 2) * (t_b - t_a) * 0.2 + rnd.uniform(0, (t_b - t_a) * 0.25)
        plan.append((o, o.location.copy(), t0))
    tracked = track_cam(cam) + [(o, "location") for o, _, _ in plan] + [(o, "scale") for o, _, _ in plan]

    def fn(f):
        F = f + st
        for o, p0, t0 in plan:
            t = smooth((F - t0) / 40)
            o.location = (p0.x, p0.y, p0.z + 0.03 * t * t)
            o.scale = (max(1 - t, 0.001),) * 3
        cl = keys(F, [(st, (0.0, -0.055, 0.105)), (en, (0.0, -0.045, 0.096))])
        aim_cam(cam, cl, (0.0, 0.0, 0.0), 50.0, fstop=8.0)
    render(sc, a, fn, tracked)


# ---- the ten-layer board, cut open
def shot_stack(a):
    st, en = span("stack")
    sc, cam = frame_scene(a)
    stage(sc, a)
    cu = mat("copper", (0.95, 0.55, 0.32), 0.25, metal=1.0)
    pre = mat("prepreg", (0.62, 0.55, 0.30), 0.55)          # glass-weave and resin, the insulation
    core = mat("core", (0.48, 0.42, 0.22), 0.5)
    mask = mat("mask_top", (0.05, 0.16, 0.10), 0.35, coat=0.4)
    beam = mat("beam", (1, 1, 1), 0.5, emit=(1.0, 0.25, 0.85), strength=0.0)
    BW, BD = 0.12, 0.06
    n = 10
    th_cu, th_in = 0.0012, 0.0036     # drawn thick: NOT TO SCALE in Remotion
    pitch = th_cu + th_in
    layers = []
    rnd = random.Random(2)
    up = {"pre": mat("prepreg_up", (0.62, 0.55, 0.30), 0.55, emit=(1.0, 0.08, 0.03)),
          "core": mat("core_up", (0.48, 0.42, 0.22), 0.5, emit=(1.0, 0.08, 0.03)),
          "cu": mat("copper_up", (0.95, 0.55, 0.32), 0.25, metal=1.0, emit=(1.0, 0.08, 0.03))}
    for i in range(n):
        z0 = i * pitch
        root = bpy.data.objects.new(f"layer {i}", None)
        bpy.context.collection.objects.link(root)
        hi = i >= 6
        ins = K.box("ins", (0, 0, z0 + pitch / 2), (BW, BD, pitch), (up["core"] if hi else core) if i % 2 else (up["pre"] if hi else pre), bevel=0.00015)
        ins.parent = root
        x = -BW / 2
        while x < BW / 2:
            w = min(rnd.uniform(0.004, 0.018), BW / 2 - x)
            if w > 0.0015:
                c = K.box("cu", (x + w / 2, -0.0002, z0 + th_in + th_cu / 2 - 0.0002), (w, BD, th_cu), up["cu"] if hi else cu, bevel=0.0001)
                c.parent = root
            x += w + rnd.uniform(0.0012, 0.004)
        layers.append((root, z0))
    top = K.box("mask", (0, 0, n * pitch + 0.0004), (BW, BD, 0.0008), mask, bevel=0.0002)
    VX = (-0.03, 0.005, 0.034)
    vias = []
    for k, vx in enumerate(VX):
        col = []
        for i in range(n):
            z0 = i * pitch
            bpy.ops.mesh.primitive_cone_add(radius1=0.0011, radius2=0.0017, depth=pitch, vertices=32, location=(vx, -BD / 2 + 0.0004, z0 + pitch / 2))
            v = bpy.context.object
            v.data.materials.append(cu)
            K.finish(v, 0, 40)
            col.append(v)
        vias.append(col)
    bm = K.cyl("laser", (0.005, -BD / 2 + 0.0004, 0.1), 0.0005, 0.2, beam, verts=16)
    lay_obj = [r for r, _ in layers]
    tracked = track_cam(cam) + track_obj(*lay_obj, top, bm, props=("location", "scale")) + [(o, "scale") for col in vias for o in col]
    socks = [K.emit_socket(beam)] + [K.emit_socket(m) for m in up.values()] + [K._bsdf(m).inputs["Base Color"] for m in up.values()]
    tracked += [(sk, "default_value") for sk in socks]
    base_cols = {k: tuple(K._bsdf(m).inputs["Base Color"].default_value) for k, m in up.items()}
    # cues: half the stack is down before "stack"; the rest lands through "pressed together with insulation";
    # S86 (the laser) is real footage; the first column fills on "filled", the next two on "drill hole after hole",
    # "fill every one"; one sheet slips on "miss" and everything above it reddens on "scrap"
    d0, d1 = S0(82) - 120, W0(83, "insulation")
    drills = [(S0(86) + 40, W0(87, "filled")), (W0(88, "drill") - 10, W0(88, "fill") - 20), (W0(88, "hole", 1) - 10, W0(88, "fill") + 10)]
    miss, scrap = W0(89, "miss") - 8, W0(89, "scrap") - 24

    def fn(f):
        F = f + st
        for i, (r, z0) in enumerate(layers):
            t0 = d0 + i * (d1 - d0) / (n + 1)
            t = smooth((F - t0) / 26)
            off = 0.006 * smooth((F - miss) / 30) if i == 6 else 0.0
            r.location = (off, 0, (1 - t) * 0.06)
            r.scale = (1, 1, 1) if t > 0 else (0.001,) * 3
        tt = smooth((F - d1) / 26)
        top.location = (0, 0, (1 - tt) * 0.06)
        top.scale = (1, 1, 1) if tt > 0 else (0.001,) * 3
        on, kx = 0.0, VX[0]
        for k, col in enumerate(vias):
            a0, a1 = drills[k]
            if a0 <= F < a1 - 6:
                on, kx = 1.0, VX[k]
            for i, v in enumerate(col):
                g = smooth((F - (a1 - 30 + i * 3)) / 14)
                v.scale = (max(g, 0.001),) * 3
        bm.location = (kx, -BD / 2 + 0.0004, n * pitch + 0.1)
        bm.scale = (1, 1, 1) if on else (0.001,) * 3
        K.emit_socket(beam).default_value = 40.0 * on
        rr = smooth((F - scrap) / 40)
        for k, m in up.items():
            c0 = base_cols[k]
            K._bsdf(m).inputs["Base Color"].default_value = (c0[0] * (1 - rr) + 0.16 * rr, c0[1] * (1 - rr) + 0.03 * rr, c0[2] * (1 - rr) + 0.025 * rr, 1)
            K.emit_socket(m).default_value = 0.06 * rr
        cl = keys(F, [(st, (0.12, -0.26, 0.14)), (S0(84), (0.10, -0.25, 0.11)), (S0(87), (0.06, -0.22, 0.085)), (S0(89), (0.05, -0.21, 0.08)), (en, (0.06, -0.23, 0.09))])
        aim = keys(F, [(st, (0.0, 0.0, 0.02)), (en, (0.0, -0.02, 0.022))])
        aim_cam(cam, cl, aim, 50.0, fstop=4.0)
    render(sc, a, fn, tracked)


# ---- one capacitor, enlarged (drawn 1,000 times life size: NOT TO SCALE)
def mlcc_parts(n_layers=38):
    body = mat("ceramic", (0.62, 0.50, 0.36), 0.55)
    ni = mat("nickel", (0.70, 0.71, 0.72), 0.3, metal=1.0)
    tin = mat("tin_end", (0.85, 0.85, 0.84), 0.2, metal=1.0)
    spark = mat("spark", (1, 1, 1), 0.5, emit=(1.0, 0.55, 0.2), strength=0.0)
    return body, ni, tin, spark


def build_mlcc(cut_y=0.0, n_layers=38):
    """a 0402-shaped capacitor 0.10 x 0.05 x 0.05 m (x long). The front half (y < cut_y) is a separate object so it
    can slide away; the electrodes are thin plates inside, alternately joined to the left and right ends."""
    body, ni, tin, spark = mlcc_parts()
    Lx, Wy, Hz = 0.10, 0.05, 0.05
    endw = 0.016
    back = K.box("body back", (0, Wy / 4, Hz / 2), (Lx - 2 * endw, Wy / 2, Hz), body)
    front = K.box("body front", (0, -Wy / 4, Hz / 2), (Lx - 2 * endw, Wy / 2, Hz), body)
    ends, fends = [], []
    for s in (-1, 1):
        e = K.box("end", (s * (Lx / 2 - endw / 2), Wy / 4 + 0.0005, Hz / 2), (endw, Wy / 2 + 0.001, Hz + 0.002), tin, bevel=0.003)
        ends.append(e)
        e2 = K.box("end front", (s * (Lx / 2 - endw / 2), -Wy / 4 - 0.0005, Hz / 2), (endw, Wy / 2 + 0.001, Hz + 0.002), tin, bevel=0.003)
        e2.parent = front
        fends.append(e2)
    plates, zs = [], []
    gap = (Hz - 0.008) / n_layers
    for i in range(n_layers):
        z = 0.004 + (i + 0.5) * gap
        s = -1 if i % 2 == 0 else 1
        dep = Wy / 2 - 0.003
        pl = K.box("electrode", (s * 0.004, -0.0001 + dep / 2, z), (Lx - 2 * endw + 0.006, dep, gap * 0.30), ni)
        plates.append(pl)
        zs.append(z)
    return dict(zs=zs, back=back, front=front, ends=ends + fends, plates=plates, spark=spark, body_mat=body, gap=gap)


def _mlcc_scene(a):
    sc, cam = frame_scene(a)
    stage(sc, a, lamp=0.6)
    C = build_mlcc()
    plates = C["plates"]
    bump_i = 19
    g = C["gap"]
    zb = C["zs"][bump_i]
    bump = K.sphere("bump", (0.006, -0.0004, zb + g * 0.3), g * 1.0, plates[bump_i].data.materials[0], scale=(5.0, 0.6, 1.0))
    spark = K.sphere("spark", (0.006, -0.0010, zb + g * 0.85), g * 0.6, C["spark"])
    return sc, cam, C, bump, spark, zb


def shot_mlcc_part(a, name):
    """one capacitor across S126-S133 on one clock; the edit shows three windows of it (a, b, c) with Murata's own
    animation and the real scan between them"""
    st, en = span(name)
    sc, cam, C, bump, spark, zb = _mlcc_scene(a)
    front = C["front"]
    tracked = track_cam(cam) + track_obj(front, props=("location",)) + track_obj(bump, spark, props=("scale",)) + [(K.emit_socket(C["spark"]), "default_value")]
    cut0 = S0(125) + 6                      # the front half leaves on "It's a sandwich"
    uneven, touch, dead = W0(132, "uneven"), W0(132, "touch"), S0(133)

    def fn(f):
        F = f + st
        t = smooth((F - cut0) / 110)
        front.location = (-0.20 * t, 0.02 * t, 0.015 * math.sin(math.pi * t))
        b = smooth((F - uneven + 10) / 40)
        bump.scale = (5.0 * b + 0.001, 0.6 * b + 0.001, b + 0.001)
        sp = smooth((F - touch + 4) / 12) * (1 - smooth((F - dead - 10) / 30))
        spark.scale = (2.2 * sp + 0.001,) * 3
        K.emit_socket(C["spark"]).default_value = 120.0 * sp
        cl = keys(F, [(S0(125) - 12, (0.12, -0.30, 0.17)), (S1(126), (0.02, -0.20, 0.10)),
                      (S0(128) - 12, (0.02, -0.18, 0.095)), (W0(129, "hair"), (0.008, -0.075, 0.032)), (S0(130) + 12, (0.007, -0.070, 0.031)),
                      (S0(132) - 12, (0.03, -0.16, 0.09)), (touch, (0.014, -0.095, 0.055)), (en, (0.012, -0.085, 0.052))])
        aim = keys(F, [(S0(125) - 12, (0.0, 0.0, 0.02)), (S1(126), (0.0, 0.0, 0.025)),
                       (S0(128) - 12, (0.0, 0.0, 0.025)), (W0(129, "hair"), (0.004, 0.0, zb)),
                       (S0(132) - 12, (0.004, 0.0, 0.025)), (touch, (0.006, 0.0, zb))])
        aim_cam(cam, cl, aim, 50.0, fstop=keys(F, [(S0(126), 5.6), (S1(126), 4.0), (W0(129, "hair"), 2.8), (S0(132) - 12, 4.0), (touch, 2.8)]))
    render(sc, a, fn, tracked)


def shot_mlcc_bake(a):
    st, en = span("mlcc_bake")
    sc, cam = frame_scene(a, exposure=-0.3)
    stage(sc, a, lamp=0.4)
    C = build_mlcc()
    allp = [C["back"], C["front"], *C["ends"], *C["plates"]]
    root = bpy.data.objects.new("cap", None)
    bpy.context.collection.objects.link(root)
    for o in allp:
        if o.parent is None:
            o.parent = root
    glow = C["body_mat"]
    K._bsdf(glow).inputs["Emission Color"].default_value = (1.0, 0.28, 0.05, 1)
    crack_m = mat("crack", (0.01, 0.01, 0.01), 0.9)
    pts = [(-0.010, -0.0262, 0.050), (-0.006, -0.0262, 0.042), (-0.012, -0.0262, 0.033), (-0.005, -0.0262, 0.024), (-0.010, -0.0262, 0.014), (-0.006, -0.0262, 0.003)]
    crack = K.crack_curve("crack", crack_m, pts, r=0.0006)
    tracked = track_cam(cam) + track_obj(root, props=("scale",)) + [(K.emit_socket(glow), "default_value")] + track_obj(crack, props=("scale", "location"))
    b0, b1, ck = W0(136, "bakes"), W0(136, "shrinks") + 50, W0(137, "crack")

    def fn(f):
        F = f + st
        s = 1 - 0.1 * smooth((F - b0) / (b1 - b0))
        root.scale = (s, s, s)
        K.emit_socket(glow).default_value = 0.35 * smooth((F - st) / 30) * (1 - smooth((F - b1) / 50))
        g = smooth((F - ck + 6) / 40)
        crack.scale = (1, 1, max(g, 0.001))
        crack.location = (0, 0, 0.05 * (1 - g))
        cl = keys(F, [(st, (0.08, -0.20, 0.09)), (en, (0.05, -0.16, 0.07))])
        aim_cam(cam, cl, (0, 0, 0.024), 50.0, fstop=4.0)
    render(sc, a, fn, tracked)


def shot_scan(a):
    """S127: a real capacitor, broken open and scanned under a microscope (Rik Littlefield, CC BY 4.0, Sketchfab
    d9bb857a...: 20x objective, focus stacking, depth map; about 0.71 x 1.07 mm). Raking warm light across its
    ridges, the metal layers; a slow one-way glide. The model is not changed; only lit and filmed."""
    st, en = span("scan")
    sc, cam = frame_scene(a)
    K.world_hdri(sc, "studio_small_09", strength=0.15, rot=1.2, bg_strength=0.0)
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "library", "_cache", "model", "mlcc_fracture_broad.glb")
    if not os.path.exists(path):
        path = "/work/library/_cache/model/mlcc_fracture_broad.glb"
    bpy.ops.import_scene.gltf(filepath=path)
    light("AREA", (-2.5, 0.6, 1.2), (0, 0, 0.1), 900, (1.0, 0.85, 0.65), size=0.8)
    light("AREA", (2.0, -1.5, 2.0), (0, 0, 0.1), 120, (0.7, 0.85, 1.0), size=2.0)
    tracked = track_cam(cam)

    def fn(f):
        F = f + st
        cl = keys(F, [(st, (-0.25, -1.50, 1.20)), (en, (0.30, -1.28, 1.02))])
        aim = keys(F, [(st, (0.0, -0.20, 0.05)), (en, (0.22, 0.0, 0.05))])
        aim_cam(cam, cl, aim, 62.0, fstop=4.0)
    render(sc, a, fn, tracked)


# ---- plates and sprites
def shot_still(a, which):
    sc, cam = frame_scene(a)
    stage(sc, a)
    M = mats()
    if which in ("back", "row"):
        L = build_phone(M)
        if which == "back":
            aim_cam(cam, (0.05, -0.17, 0.20), (0.0, -0.01, 0.0), 50.0, fstop=4.0)
        else:
            for k, key in enumerate(("back", "frame", "battery")):
                L[key].location.x = ROW_X[k]
            L["back"].location.z -= PT - 0.0008
            L["battery"].location = (ROW_X[2], 0.026, -0.0024)
            L["board"].location = (ROW_X[3], 0.0, 0.0)
            L["sub"].location = (ROW_X[3], 0.06, -0.0024)
            aim_cam(cam, (0.0, -0.30, 0.42), (0.0, 0.0, 0.0), 42.0, fstop=5.6)
    elif which == "frame":
        L = build_phone(M)
        for key in ("back", "battery", "board", "sub"):
            L[key].hide_render = True
            for ch in L[key].children_recursive:
                ch.hide_render = True
        aim_cam(cam, (0.06, -0.15, 0.22), (0.0, 0.0, 0.0), 50.0, fstop=4.0)
    elif which in ("board", "bare"):
        build_board(M, "board", which == "board")
        aim_cam(cam, (0.03, -0.10, 0.12), (0.0, 0.0, 0.0), 50.0, fstop=11.0)
    render(sc, a, lambda f: None, [])


SPRITES = {  # name: (width m, length m) of the ortho frame; the Remotion bench parts draw these in place of the old SVGs
    "back": (PW, PL), "back_sticker": (PW, PL), "case": (PW, PL), "battery": (0.058, 0.080),
    "board": (BOARD["w"], BOARD["l"]), "bare": (BOARD["w"], BOARD["l"]), "board_glow": (BOARD["w"], BOARD["l"]), "caps": (0.0090, 0.0078),
    # S111: the three kinds India approved a plant for (film, power, tantalum), each about 800 px wide
    "film": (0.016, 0.009), "electro": (0.020, 0.008), "tantalum": (0.0050, 0.0040),
}


def shot_sprite(a, which):
    """a part seen straight from above, on transparency, filling its frame edge to edge (orthographic), lit by the
    same warm bench lamp; 2 px per 0.1 mm"""
    w, l = SPRITES[which]
    pad = 1.04
    dens = {"caps": 80000, "film": 50000, "electro": 40000, "tantalum": 160000}.get(which, 20000)
    a.w, a.h = int(round(w * pad * dens / 2) * 2), int(round(l * pad * dens / 2) * 2)
    sc, cam = frame_scene(a)
    sc.render.film_transparent = True
    K.world_hdri(sc, "studio_small_09", strength=0.35, rot=1.2, bg_strength=0.0)
    light("AREA", (-0.35, 0.30, 0.55), (0, 0, 0), 9, (1.0, 0.84, 0.64), size=0.22)
    light("AREA", (0.45, -0.25, 0.30), (0, 0, 0), 1.6, (0.70, 0.85, 1.0), size=0.6)
    sc.view_settings.look = "AgX - Medium High Contrast"
    M = mats()
    cy = 0.0
    if which in ("back", "back_sticker", "case", "battery"):
        L = build_phone(M, sticker=(which == "back_sticker"))
        keep = {"back": ("back", "frame"), "back_sticker": ("back", "frame"), "case": ("frame",), "battery": ("battery",)}[which]
        for key in ("back", "frame", "battery", "board", "sub"):
            if key not in keep:
                for ch in [L[key], *L[key].children_recursive]:
                    ch.hide_render = True
        if which == "battery":
            L["battery"].location = (0, 0.026, 0)
    elif which == "film":
        # a box film capacitor: moulded plastic case, two tinned leads out of one long side
        K.box("film case", (0, 0.0012, 0.003), (0.0115, 0.0045, 0.006), mat("film_case", (0.85, 0.62, 0.08), 0.42, coat=0.2), bevel=0.0006)
        for x in (-0.0035, 0.0035):
            K.cyl("lead", (x, -0.0022, 0.0006), 0.0003, 0.0045, M["solder"] if "solder" in M else mat("tin", (0.8, 0.8, 0.78), 0.3, metal=1.0), rot=(math.pi / 2, 0, 0), verts=16)
    elif which == "electro":
        # an aluminium electrolytic (a power capacitor) lying on its side: dark sleeve, a white stripe, the bare end, two leads
        sleeve = mat("sleeve", (0.04, 0.06, 0.14), 0.35, coat=0.5)
        K.cyl("can", (0.0005, 0, 0.0028), 0.0028, 0.0105, sleeve, rot=(0, math.pi / 2, 0), verts=64, bevel=0.0005)
        K.cyl("can end", (0.0059, 0, 0.0028), 0.0024, 0.0004, mat("can_end", (0.82, 0.83, 0.85), 0.28, metal=1.0), rot=(0, math.pi / 2, 0), verts=64)
        K.box("stripe", (0.0005, 0.0, 0.0055), (0.0098, 0.0016, 0.0003), mat("stripe", (0.85, 0.86, 0.88), 0.4))
        tin = mat("tin", (0.8, 0.8, 0.78), 0.3, metal=1.0)
        for y in (-0.0011, 0.0011):
            K.cyl("lead", (-0.0078, y, 0.0028), 0.0003, 0.0056, tin, rot=(0, math.pi / 2, 0), verts=16)
    elif which == "tantalum":
        # a moulded tantalum chip: amber body, a darker band at the plus end, folded metal terminals
        K.box("ta body", (0, 0, 0.0009), (0.0028, 0.0030, 0.0018), mat("ta_body", (0.80, 0.50, 0.06), 0.45), bevel=0.0002)
        K.box("ta band", (-0.0009, 0, 0.00182), (0.0005, 0.0030, 0.00006), mat("ta_band", (0.25, 0.14, 0.03), 0.5))
        for x in (-0.0016, 0.0016):
            K.box("ta end", (x, 0, 0.00045), (0.0006, 0.0024, 0.0009), M["cap_end"], bevel=0.0001)
    elif which == "caps":
        meshes = chip_mesh("c0402", 0.0005, 0.001, 0.0005, M["cap_body"], M["cap_end"])
        for i in range(6):
            for j in range(5):
                link("cap", meshes, (-0.0035 + i * 0.0014, -0.0028 + j * 0.0014, 0.00025), (0, 0, math.pi / 2))
    else:
        build_board(M, "board", which != "bare")
        if which == "board_glow":
            b = K._bsdf(M["cap_body"])
            b.inputs["Emission Color"].default_value = (1.0, 0.62, 0.30, 1)
            b.inputs["Emission Strength"].default_value = 9.0
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = max(w, l) * pad
    cam.location = (0, cy, 0.3)
    cam.rotation_euler = (0, 0, 0)
    cam.data.dof.use_dof = False
    cam.data.clip_start = 0.01
    render(sc, a, lambda f: None, [])


def plate_specs(shot):
    """the plates of each 2.5D shot, on the voice's clock (Remotion: remotion/src/parts/plates.tsx)"""
    st, en = span(shot)
    O = bpy.data.objects
    if shot == "laid_out":
        parts = ("back", "frame", "battery", "board", "sub")
        pts = {k: (lambda k=k: tuple(O[k].matrix_world.translation)) for k in parts}
        g1 = W0(20, "stops") + 10
        return {"cam": en, "plates": [
            {"name": "assembled", "F": st, "points": {k + "@a": f for k, f in pts.items()}},
            {"name": "desk", "F": en, "show": []},
            {"name": "frame", "F": en, "show": ["frame"], "cut": True, "points": {k + "@r": f for k, f in pts.items()}},
            {"name": "board", "F": en, "show": ["board", "sub"], "cut": True},
            {"name": "battery", "F": en, "show": ["battery"], "cut": True},
            {"name": "back", "F": en, "show": ["back"], "cut": True},
            {"name": "back_a", "F": st, "show": ["back"], "cut": True},  # the back where it lay: its sheen changes as it slides
            {"name": "row", "F": max(g1, en - 2)}]}
    if shot == "stack":
        pitch = 0.0012 + 0.0036
        d1 = W0(83, "insulation")
        done, vias = d1 + 40, W0(88, "fill") + 40
        red = W0(89, "scrap") - 24 + 60
        cones = [o.name for o in O if o.name == "Cone" or o.name.startswith("Cone.")]
        cones.sort(key=lambda n: 0 if n == "Cone" else int(n.split(".")[1]))
        pl = [{"name": "desk", "F": done, "show": [], "points": {
            **{f"L{i}": (lambda i=i: (0.0, 0.0, i * pitch + pitch)) for i in range(10)},
            **{f"L{i}_up": (lambda i=i: (0.0, 0.0, i * pitch + pitch + 0.06)) for i in range(10)},
            "L6_off": lambda: (0.006, 0.0, 6 * pitch + pitch), "top": lambda: (0.0, 0.0, 10 * pitch + 0.0004),
            "top_up": lambda: (0.0, 0.0, 10 * pitch + 0.0604)}}]
        pl += [{"name": f"L{i}", "F": done, "show": [f"=layer {i}"], "cut": True, "hide": ["laser"], "shadow": i == 0} for i in range(10)]
        pl += [{"name": "top", "F": done, "show": ["=mask"], "cut": True, "hide": ["laser"], "shadow": False}]
        pl += [{"name": f"via{k}", "F": vias, "show": ["=" + n for n in cones[k * 10:(k + 1) * 10]], "cut": True, "shadow": False} for k in range(3)]
        pl += [{"name": f"L{i}_red", "F": red, "show": [f"=layer {i}"], "cut": True, "hide": ["laser"], "shadow": False} for i in range(6, 10)]
        pl += [{"name": "full", "F": vias, "hide": ["laser"]}]
        return {"cam": W0(87, "filled"), "plates": pl}
    if shot == "mlcc_c":
        return {"cam": None, "plates": [
            {"name": "a", "F": st + 14}, {"name": "bump", "F": W0(132, "uneven") + 36},
            {"name": "spark", "F": W0(132, "touch") + 8}, {"name": "dead", "F": en - 4}]}
    if shot == "board_macro":  # the dolly's three stops: wide, the chips, a block beside a grain of rice
        return {"cam": None, "plates": [
            {"name": "a", "F": st + 10}, {"name": "b", "F": W0(41, "hundreds") - 12}, {"name": "c", "F": en - 10}]}
    if shot == "scan":
        return {"cam": None, "plates": [{"name": "a", "F": st + 40}, {"name": "b", "F": en - 40}]}
    raise ValueError(shot)


def main():
    a = args()
    K.NAME = None
    s = a.shot
    if os.environ.get("PLATES"):  # 2.5D: render this shot's plates instead of its frames
        global PLATE
        PLATE = {"lazy": s}
    if s.startswith("still_"):
        shot_still(a, s[6:])
    elif s.startswith("sprite_"):
        shot_sprite(a, s[7:])
    elif s in ("mlcc_a", "mlcc_b", "mlcc_c"):
        shot_mlcc_part(a, s)
    elif s == "frames":
        out = {}
        for k in ("laid_out", "back_off", "board_macro", "board_strip", "stack", "mlcc_a", "scan", "mlcc_b", "mlcc_c", "mlcc_bake", "back_together"):
            a0, a1 = span(k)
            out[k] = [a0, a1]
            print(f"{k}: film {a0}-{a1}, render 0-{a1 - a0}")
        # the Remotion Hero component reads this: clip frame 0 is film frame a0
        dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "projects", "india-electronics-71-parts", "remotion", "src", "hero_spans.json")
        if os.path.isdir(os.path.dirname(dst)):
            with open(dst, "w") as fh:
                json.dump(out, fh, indent=1)
    else:
        {"back_off": shot_back_off, "laid_out": shot_laid_out, "back_together": shot_back_together, "board_macro": shot_board_macro,
         "board_strip": shot_board_strip, "stack": shot_stack, "mlcc_bake": shot_mlcc_bake, "scan": shot_scan}[s](a)


if __name__ == "__main__":
    main()
