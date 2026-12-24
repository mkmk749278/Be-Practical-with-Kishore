"""Tejas-Kaveri hero shots (12 DEC 2026): a Tejas in a bright morning hangar, its rear fuselage cut away (ILLUSTRATION),
the American engine rolled out on its cradle and India's Kaveri rolled in.

  python -I scripts/blender/tejas_kaveri_hero.py --shot bay --out out --frames 0-599 [--step 1] [--w 1920 --h 1080]
         [--samples 64] [--noise 0.03] [--bounces 8] [--gpu]

Shots (60 fps, every frame a pure function of its number):
  bay    10 s  rear 3/4: the F404 half out on its cradle (frame 0 = the thumbnail's subject), rolls out and away;
               the camera pushes into the empty bay
  swap   10 s  low side view: the Kaveri on its cradle rolls into the bay
  twin    6 s  the two engines side by side on stands, a slow dolly along them (different size, shape and weight)
  plate   1 f  the whole jet, front 3/4, for the ladder graphic (still)
Model: "HAL Tejas — LA-5017" by mgg8, CC0 (library/manifest.csv `tejas_la5017`). HDRI aircraft_workshop_01 and concrete
from Poly Haven (CC0). The engines are our own procedural models: not to scale in detail, labelled ILLUSTRATION.
"""
import argparse
import math
import os
import sys

import bpy
import bmesh  # noqa: E402  (registered by bpy)
import mathutils

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ph_assets  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MODEL = os.path.join(ROOT, "library", "_cache", "model", "tejas_la5017.glb")
V = mathutils.Vector
CUT_Y = (0.6, 7.0)  # the cutaway window along the rear fuselage (nose at -Y, tail at +Y)
BAY_Y = 4.2         # where the engine's front face sits when installed
AXIS_Z = 1.42       # engine centre line height
F404 = dict(L=3.91, D=0.89)      # GE datasheet, IN20 column
KAVERI = dict(L=3.49, D=0.909)   # published specification (illustration only; not on screen as figures)


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def mat(name, base, metal=0.0, rough=0.5, emit=None, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if coat:
        b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = (*emit[0], 1)
        b.inputs["Emission Strength"].default_value = emit[1]
    return m


def heat_mat(name):
    """Nozzle metal with a heat tint running from bronze to blue-grey along the object's local Z (its length)."""
    m = mat(name, (0.35, 0.3, 0.27), 1.0, 0.38)
    nt = m.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.42, 0.33, 0.22, 1)
    ramp.color_ramp.elements[1].color = (0.22, 0.24, 0.3, 1)
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], ramp.inputs[0])
    nt.links.new(ramp.outputs[0], nt.nodes["Principled BSDF"].inputs["Base Color"])
    return m


def eng_mat(name, cols):
    """Engine casing: grey titanium at the front, heat-browned in the middle, blue-grey at the hot end, along local Z,
    with a fine noise in the roughness so it reads as worked metal."""
    m = mat(name, cols[0], 1.0, 0.3)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    cr = ramp.color_ramp
    cr.elements[0].color = (*cols[0], 1)
    cr.elements[1].position = 1.0
    cr.elements[1].color = (*cols[2], 1)
    mid = cr.elements.new(0.62)
    mid.color = (*cols[1], 1)
    cr.elements.new(0.3).color = (*cols[0], 1)
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    nt.links.new(sep.outputs["Z"], ramp.inputs[0])
    nt.links.new(ramp.outputs[0], bsdf.inputs["Base Color"])
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 60
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["To Min"].default_value = 0.22
    mr.inputs["To Max"].default_value = 0.42
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], bsdf.inputs["Roughness"])
    return m


def add(obj, parent=None, coll=None):
    (coll or bpy.context.scene.collection).objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def prim(kind, name, mtl, parent=None, **kw):
    getattr(bpy.ops.mesh, f"primitive_{kind}_add")(**kw)
    o = bpy.context.object
    o.name = name
    if mtl:
        o.data.materials.append(mtl)
    if parent:
        o.parent = parent
    bpy.ops.object.shade_smooth() if kind in ("cylinder", "cone", "torus", "uv_sphere") else None
    return o


def lathe(name, prof, mtl, parent, segs=96):
    """Spin a (z, r) profile about local Z into a smooth shell."""
    bm = bmesh.new()
    rings = []
    for z, r in prof:
        rings.append([bm.verts.new((math.cos(k / segs * math.tau) * r, math.sin(k / segs * math.tau) * r, z))
                      for k in range(segs)])
    for a, b in zip(rings, rings[1:]):
        for k in range(segs):
            bm.faces.new((a[k], a[(k + 1) % segs], b[(k + 1) % segs], b[k]))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    o = add(bpy.data.objects.new(name, me), parent)
    o.data.materials.append(mtl)
    sol = o.modifiers.new("t", "SOLIDIFY")
    sol.thickness = 0.008
    return o


def blade_ring(name, n, r0, r1, chord, twist0, twist1, z, mtl, parent, sweep=0.0):
    """n thin twisted blades from radius r0 to r1 at axial station z (one mesh)."""
    bm = bmesh.new()
    S = 8
    for i in range(n):
        a0 = i / n * math.tau
        rows = []
        for s in range(S + 1):
            u = s / S
            r = r0 + (r1 - r0) * u
            tw = twist0 + (twist1 - twist0) * u
            c = chord * (1.0 - 0.25 * u)
            a = a0 + sweep * u
            # blade chord lies in the tangent-axial plane, pitched by tw
            tx, ty = -math.sin(a), math.cos(a)
            cx, cz = math.cos(tw) * c / 2, math.sin(tw) * c / 2
            px, py = math.cos(a) * r, math.sin(a) * r
            rows.append([bm.verts.new((px - tx * cx, py - ty * cx, z - cz)),
                         bm.verts.new((px + tx * cx, py + ty * cx, z + cz))])
        for p, q in zip(rows, rows[1:]):
            bm.faces.new((p[0], p[1], q[1], q[0]))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    o = add(bpy.data.objects.new(name, me), parent)
    o.data.materials.append(mtl)
    o.modifiers.new("t", "SOLIDIFY").thickness = 0.006
    return o


def pipe(name, pts, radius, mtl, parent):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    cu.bevel_resolution = 3
    sp = cu.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for p, xyz in zip(sp.points, pts):
        p.co = (*xyz, 1)
    o = add(bpy.data.objects.new(name, cu), parent)
    o.data.materials.append(mtl)
    return o


def engine(name, L, D, M, kaveri=False):
    """A low-bypass afterburning turbofan along local +Z (front face at z=0, nozzle at z=L)."""
    root = bpy.data.objects.new(name, None)
    add(root)
    r = D / 2
    # outer casing profile, as fractions of (L, r): fan case, compressor waist, combustor bulge, afterburner, nozzle
    if kaveri:
        prof = [(0, .93), (.015, 1.0), (.17, 1.0), (.22, .95), (.36, .9), (.42, .94), (.56, .95), (.6, .9),
                (.9, .88), (.93, .84), (1.0, .7)]
    else:
        prof = [(0, .92), (.012, 1.0), (.14, 1.0), (.19, .96), (.31, .89), (.45, .92), (.6, .93), (.64, .9),
                (.91, .88), (.94, .85), (1.0, .72)]
    pr = [(z * L, f * r) for z, f in prof]
    lathe(f"{name}_case", pr, M["eng_k"] if kaveri else M["eng"], root)
    # nozzle: dark petals inside the exit, a hot-tinted inner liner
    lathe(f"{name}_liner", [(L * .9, r * .8), (L * .995, r * .66)], M["heat"], root, segs=48)
    blade_ring(f"{name}_flame", 6, r * .08, r * .62, .05, 0, 0, L * .9, M["dark"], root)
    # fan face: spinner, inlet guide vanes, twisted first-stage blades
    lathe(f"{name}_spin", [(-r * .25, .005), (-r * .18, r * .1), (-r * .05, r * .2), (r * .06, r * .26)], M["dark"],
          root, segs=48)
    blade_ring(f"{name}_igv", 20, r * .24, r * .97, .09, math.radians(88), math.radians(80), -0.01, M["eng"], root)
    blade_ring(f"{name}_fan", 26, r * .26, r * .95, .14, math.radians(55), math.radians(28), r * .12, M["blade"],
               root, sweep=0.08)
    lathe(f"{name}_hub", [(-0.02, r * .24), (r * .25, r * .3), (L * .2, r * .34)], M["dark"], root, segs=48)
    # flanges: raised bolt rings at the module joints
    for z in (.012, .17 if kaveri else .14, .36 if kaveri else .31, .6 if kaveri else .64, .9 if kaveri else .91):
        rr = _interp(prof, z) * r
        lathe(f"{name}_fl{z}", [(L * z - .012, rr), (L * z - .012, rr + .014), (L * z + .012, rr + .014),
                                (L * z + .012, rr)], M["steel"], root, segs=96)
    # dressing: pipes running along the casing at several angles, with clamps
    rng = __import__("random").Random(404 if not kaveri else 2008)
    for k in range(14):
        a = rng.uniform(0, math.tau)
        z0, z1 = rng.uniform(.04, .3), rng.uniform(.45, .88)
        off = rng.uniform(.012, .03)
        pts = []
        for s in range(13):
            z = z0 + (z1 - z0) * s / 12
            aa = a + 0.25 * math.sin(s / 12 * math.pi) * (1 if k % 2 else -1)
            rr = _interp(prof, z) * r + off
            pts.append((math.cos(aa) * rr, math.sin(aa) * rr, z * L))
        pipe(f"{name}_pipe{k}", pts, rng.choice((.008, .011, .015, .02)),
             M[rng.choice(("steel", "steel", "brass", "dark"))], root)
    # accessory gearbox and boxes under the front
    for k, (zz, w, h, d) in enumerate(((.2, .5, .16, .55), (.33, .22, .12, .18), (.12, .2, .1, .14))):
        b = prim("cube", f"{name}_acc{k}", M["dark"] if k else M["gb"], root, size=1,
                 location=(0, (_interp(prof, zz) * r + h / 2 - .02), L * zz))
        b.scale = (w * r * 2 * .6, h, d * L * .3)
        bev = b.modifiers.new("b", "BEVEL")
        bev.width = .012
        bev.segments = 2
    return root


def _interp(prof, u):
    for (z0, f0), (z1, f1) in zip(prof, prof[1:]):
        if z0 <= u <= z1:
            return f0 + (f1 - f0) * (u - z0) / max(z1 - z0, 1e-6)
    return prof[-1][1]


def cradle(name, L, M):
    """A low engine dolly: a frame on four caster wheels, two yokes holding the engine at its side trunnions."""
    root = bpy.data.objects.new(name, None)
    add(root)
    W = 0.62
    def bar(n, loc, sc):
        b = prim("cube", f"{name}_{n}", M["yellow"], root, size=1, location=loc)
        b.scale = sc
        bev = b.modifiers.new("b", "BEVEL")
        bev.width = .008
        return b
    for x in (-W, W):
        bar(f"rail{x}", (x, L / 2, .3), (.07, L * .95, .09))
        for y in (L * .08, L * .92):
            # caster: fork and a wheel turning about X
            bar(f"fork{x}{y}", (x, y, .21), (.05, .06, .1))
            w = prim("cylinder", f"{name}_w{x}{y}", M["rubber"], root, vertices=32, radius=.1, depth=.06,
                     location=(x, y, .1), rotation=(0, math.pi / 2, 0))
            w.data.polygons.foreach_set("use_smooth", [False] * len(w.data.polygons))
            prim("cylinder", f"{name}_hubc{x}{y}", M["steel"], root, vertices=24, radius=.045, depth=.065,
                 location=(x, y, .1), rotation=(0, math.pi / 2, 0))
    for y in (L * .08, L * .5, L * .92):
        bar(f"x{y}", (0, y, .3), (2 * W, .07, .07))
    for y in (L * .2, L * .66):
        for x in (-1, 1):
            post = bar(f"post{x}{y}", (x * W, y, (.3 + AXIS_Z) / 2), (.08, .1, AXIS_Z - .3))
            pad = prim("cylinder", f"{name}_pad{x}{y}", M["steel"], root, vertices=24, radius=.05,
                       depth=W - .44, location=(x * (W + .44) / 2, y, AXIS_Z), rotation=(0, math.pi / 2, 0))
        bar(f"brace{y}", (0, y, .55), (2 * W, .06, .06))
    bar("tow", (0, L + .5, .3), (.05, 1.0, .05))
    return root


def materials():
    return dict(
        ti=mat("ti", (0.62, 0.6, 0.57), 1.0, 0.32),
        ti_k=mat("ti_k", (0.66, 0.6, 0.5), 1.0, 0.3),
        steel=mat("steel", (0.45, 0.46, 0.48), 1.0, 0.28),
        heat=heat_mat("heat"),
        brass=mat("brass", (0.75, 0.55, 0.3), 1.0, 0.3),
        dark=mat("dark", (0.05, 0.05, 0.055), 0.6, 0.45),
        yellow=mat("yellow", (0.95, 0.62, 0.05), 0.0, 0.42, coat=0.4),
        rubber=mat("rubber", (0.02, 0.02, 0.02), 0.0, 0.7),
        bay=mat("bay", (0.38, 0.39, 0.4), 0.9, 0.38),
        cut=mat("cut", (0.75, 0.2, 0.08), 0.0, 0.5),
        eng=eng_mat("eng", ((0.55, 0.55, 0.56), (0.5, 0.42, 0.3), (0.26, 0.27, 0.33))),
        eng_k=eng_mat("eng_k", ((0.6, 0.58, 0.53), (0.55, 0.45, 0.3), (0.3, 0.27, 0.3))),
        blade=mat("blade", (0.7, 0.7, 0.72), 1.0, 0.22),
        gb=mat("gb", (0.18, 0.2, 0.17), 0.3, 0.5),
    )


def use_gpu(sc):
    """OptiX, else CUDA, else stop. 22 DEC: OptiX failed to start on Modal (error 7804) and Cycles fell back to the CPU
    without a word: 115 s a frame on a paid L4."""
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = kind
        except TypeError:
            continue
        prefs.get_devices()
        gpus = [d for d in prefs.devices if d.type == kind]
        if gpus:
            for d in prefs.devices:
                d.use = d.type == kind
            sc.cycles.device = "GPU"
            print(f"device {kind}: {[d.name for d in gpus]}", flush=True)
            return
    raise SystemExit("--gpu asked, but no OptiX or CUDA device: not rendering on the CPU")


def base_scene(a):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = a.samples
    sc.cycles.adaptive_threshold = a.noise
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = a.bounces
    if a.gpu:
        use_gpu(sc)
    sc.render.resolution_x, sc.render.resolution_y = a.w, a.h
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_depth = a.depth
    if a.threads:
        sc.render.threads_mode = "FIXED"
        sc.render.threads = a.threads
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = 0.0
    return sc


def stage(a):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = a.samples
    sc.cycles.adaptive_threshold = a.noise
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = a.bounces
    if a.gpu:
        use_gpu(sc)
    sc.render.resolution_x, sc.render.resolution_y = a.w, a.h
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_depth = a.depth
    if a.threads:
        sc.render.threads_mode = "FIXED"
        sc.render.threads = a.threads
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = 0.35
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(ph_assets.hdri("aircraft_workshop_01", "4k"))
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0, 0, math.radians(a.hdri_rot))
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Generated"], mp.inputs[0])
    nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs[0], nt.nodes["Background"].inputs[0])
    nt.nodes["Background"].inputs[1].default_value = 1.1
    # morning light through the hangar door
    bpy.ops.object.light_add(type="SUN", rotation=(math.radians(58), 0, math.radians(-35)))
    sun = bpy.context.object
    sun.data.energy = 3.2
    sun.data.color = (1.0, 0.9, 0.78)
    sun.data.angle = math.radians(2.5)
    # floor: polished concrete
    bpy.ops.mesh.primitive_plane_add(size=60)
    fl = bpy.context.object
    fm = bpy.data.materials.new("floor")
    fm.use_nodes = True
    b = fm.node_tree.nodes["Principled BSDF"]
    tex = ph_assets.texture("concrete_floor_02", "2k")
    ti = fm.node_tree.nodes.new("ShaderNodeTexImage")
    ti.image = bpy.data.images.load(tex["diff"])
    tcf = fm.node_tree.nodes.new("ShaderNodeTexCoord")
    mpf = fm.node_tree.nodes.new("ShaderNodeMapping")
    mpf.inputs["Scale"].default_value = (12, 12, 12)
    fm.node_tree.links.new(tcf.outputs["UV"], mpf.inputs[0])
    fm.node_tree.links.new(mpf.outputs[0], ti.inputs[0])
    fm.node_tree.links.new(ti.outputs[0], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.35
    fl.data.materials.append(fm)
    return sc


def tejas(M, cutaway=True):
    bpy.ops.import_scene.gltf(filepath=MODEL)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH" and o.name.startswith("Object_")]
    hide_serial()
    if cutaway:
        # a window cut in the starboard (+X) side of the rear fuselage, over the engine
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0.9, (CUT_Y[0] + CUT_Y[1]) / 2, AXIS_Z + 0.05))
        box = bpy.context.object
        box.scale = (1.2, CUT_Y[1] - CUT_Y[0], 0.95)
        box.hide_render = True
        box.hide_viewport = True
        box.data.materials.append(M["bay"])
        backface_to_bay(meshes, M["bay"])
        for o in meshes:
            m = o.modifiers.new("cut", "BOOLEAN")
            m.operation = "DIFFERENCE"
            m.material_mode = "TRANSFER"  # the cut's new faces take the bay material, not a stretched skin texture
            m.object = box
            m.solver = "EXACT"
            m.use_hole_tolerant = True
            m.use_self = False
        # the bay: a dark ribbed tunnel the engine sits in
        # open on the cut side (+X) so the eye looks into it
        y0, y1 = CUT_Y[0] + 0.25, CUT_Y[1] - 0.05
        bm = bmesh.new()
        segs = 40
        rows = []
        for y in (y0, y1):
            row = []
            for k in range(segs + 1):
                a = math.radians(35 + k / segs * 290)
                row.append(bm.verts.new((math.cos(a) * 0.52, y, AXIS_Z + math.sin(a) * 0.52)))
            rows.append(row)
        for k in range(segs):
            bm.faces.new((rows[0][k], rows[0][k + 1], rows[1][k + 1], rows[1][k]))
        me = bpy.data.meshes.new("bay_tunnel")
        bm.to_mesh(me)
        bm.free()
        for pg in me.polygons:
            pg.use_smooth = True
        tun = add(bpy.data.objects.new("bay_tunnel", me))
        tun.data.materials.append(M["bay"])
        tun.modifiers.new("s", "SOLIDIFY").thickness = 0.02
        for k in range(9):
            y = CUT_Y[0] + 0.4 + k * 0.62
            prim("torus", f"rib{k}", M["steel"], None, major_radius=0.51, minor_radius=0.014, major_segments=48,
                 location=(0, y, AXIS_Z), rotation=(math.pi / 2, 0, 0))
        # a warm work light inside the bay so the cut reads as a lit space, not a dark pipe
        ld = bpy.data.lights.new("bay_light", "AREA")
        ld.energy, ld.size, ld.color = 70, 0.5, (1.0, 0.78, 0.55)
        lo = add(bpy.data.objects.new("bay_light", ld))
        lo.location = (0.15, (CUT_Y[0] + CUT_Y[1]) / 2, AXIS_Z + 0.35)
        lo.scale = (1, 10, 1)
        lo.rotation_euler = (0, math.radians(30), 0)
    return meshes


def backface_to_bay(meshes, bay):
    """The cut exposes the skin's inside faces, whose UVs smear the livery into an orange-green strip (12 DEC review).
    Every model material shows the bay's dark finish on back faces, so the inside of the cut reads as bare structure."""
    seen = set()
    for o in meshes:
        for slot in o.material_slots:
            m = slot.material
            if m is None or m.name in seen or not m.use_nodes:
                continue
            seen.add(m.name)
            nt = m.node_tree
            out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output), None)
            if out is None or not out.inputs["Surface"].links:
                continue
            src = out.inputs["Surface"].links[0].from_socket
            geo = nt.nodes.new("ShaderNodeNewGeometry")
            inside = nt.nodes.new("ShaderNodeBsdfPrincipled")
            bsrc = bay.node_tree.nodes.get("Principled BSDF") if bay.use_nodes else None
            if bsrc is not None:
                for k in ("Base Color", "Roughness", "Metallic"):
                    inside.inputs[k].default_value = bsrc.inputs[k].default_value
            mix = nt.nodes.new("ShaderNodeMixShader")
            nt.links.new(geo.outputs["Backfacing"], mix.inputs[0])
            nt.links.new(src, mix.inputs[1])
            nt.links.new(inside.outputs[0], mix.inputs[2])
            nt.links.new(mix.outputs[0], out.inputs["Surface"])


def hide_serial():
    """Cover the model's tail number (LA-5017, a real airframe's): it is a painted decal we can't reach in the
    textures, so a thin patch of the fin's own grey (Image_2, sRGB 112,119,127) sits on each side over it. No serial
    appears on screen (plan.md, Honesty)."""
    m = mat("fin_patch", (0.19, 0.212, 0.24), 0.35, 0.5)
    for x in (0.075, -0.075):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 5.33, 3.31))
        o = bpy.context.object
        o.name = "fin_patch"
        o.scale = (0.002, 0.82, 0.2)
        o.rotation_euler = (0, 0, math.copysign(math.radians(2.2), x))
        o.data.materials.append(m)


def place_engine(root, y_front, x=0.0, z=AXIS_Z, yaw=0.0):
    """Engine local +Z points down the jet's +Y (front face at y_front)."""
    root.rotation_euler = (-math.pi / 2, 0, yaw)
    root.location = (x, y_front, z)


def camera(sc, loc, look, lens=35, fstop=4.0, focus=None):
    cam = sc.camera
    if cam is None:
        cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
        sc.collection.objects.link(cam)
        sc.camera = cam
    cam.location = V(loc)
    cam.rotation_euler = (V(look) - V(loc)).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    cam.data.dof.use_dof = True
    cam.data.dof.aperture_fstop = fstop
    cam.data.dof.focus_distance = focus or (V(look) - V(loc)).length
    return cam


def lerp(a, b, t):
    return [x + (y - x) * t for x, y in zip(a, b)]


def run(a):
    s = a.shot
    if s in ("run", "taxi", "fast", "sky"):
        sc = base_scene(a)
        run_outdoor(a, sc, materials(), s)
        return
    sc = stage(a)
    M = materials()
    if s == "nine":
        run_nine(a, sc, M)
        return
    if s in ("bay", "swap", "plate"):
        tejas(M, cutaway=(s != "plate"))
    if s == "bay":
        f4 = engine("F404", F404["L"], F404["D"], M)
        cr = cradle("cradle_f404", F404["L"], M)

        def state(f):
            t = f / 600
            # the engine starts half out (thumbnail frame), rolls out 0.5-6 s, then away to the left
            out = 2.0 + 3.6 * ease((t - 0.05) / 0.55)
            side = -3.2 * ease((t - 0.6) / 0.35)
            place_engine(f4, BAY_Y + out, x=side)
            cr.location = (side, BAY_Y + out - 0.0, 0)
            cam = camera(sc, lerp((7.5, 15.5, 2.6), (2.6, 9.6, 1.9), ease(t)),
                         lerp((0.4, 6.5, 1.4), (0.0, 3.2, 1.45), ease(t)), lens=lerp([32], [40], ease(t))[0],
                         fstop=5.6)
        frames(a, sc, state)
    elif s == "swap":
        kv = engine("Kaveri", KAVERI["L"], KAVERI["D"], M, kaveri=True)
        cr = cradle("cradle_kaveri", KAVERI["L"], M)

        def state(f):
            t = f / 600
            out = 6.0 * (1 - ease((t - 0.08) / 0.8))
            place_engine(kv, BAY_Y + out)
            cr.location = (0, BAY_Y + out, 0)
            camera(sc, lerp((5.8, 7.0, 0.9), (4.6, 4.8, 1.2), ease(t)), lerp((0, 7.5, 1.3), (0, 5.0, 1.4), ease(t)),
                   lens=30, fstop=4.0)
        frames(a, sc, state)
    elif s == "twin":
        f4 = engine("F404", F404["L"], F404["D"], M)
        kv = engine("Kaveri", KAVERI["L"], KAVERI["D"], M, kaveri=True)
        c1, c2 = cradle("c1", F404["L"], M), cradle("c2", KAVERI["L"], M)
        place_engine(f4, 0.0, x=-0.85)
        place_engine(kv, 0.0, x=0.85)
        c1.location, c2.location = (-0.85, 0, 0), (0.85, 0, 0)

        def state(f):
            t = f / 360
            camera(sc, lerp((4.2, -2.6, 2.0), (4.4, 5.6, 1.7), ease(t)), lerp((0, 0.8, 1.3), (0, 2.6, 1.3), ease(t)),
                   lens=35, fstop=5.0)
        frames(a, sc, state)
    elif s in ("fan", "orbit", "track"):
        # the Kaveri alone on its cradle (owner, 12 DEC: "visuals repeated"): new angles on our own engine
        L = KAVERI["L"]
        kv = engine("Kaveri", L, KAVERI["D"], M, kaveri=True)
        cr = cradle("cradle_kaveri", L, M)
        place_engine(kv, 0.0)
        cr.location = (0, 0, 0)
        mid = (0, L / 2, AXIS_Z)

        def state(f):
            t = ease(f / 480)
            if s == "fan":      # face to face with the fan: a slow push in from slightly off axis
                camera(sc, lerp((0.9, -4.6, 1.55), (0.35, -1.9, 1.48), t), lerp((0.3, 0, 1.42), (0, 0.1, AXIS_Z), t),
                       lens=50, fstop=2.8)
            elif s == "orbit":  # low, a half turn from the front quarter to the nozzle
                a = math.radians(-60 + 150 * t)
                camera(sc, (4.6 * math.sin(a), L / 2 - 4.6 * math.cos(a), 0.95), mid, lens=40, fstop=4.0)
            else:               # along the casing, nozzle to fan, close enough to read the pipes
                camera(sc, (1.7, lerp([L + 0.6], [-0.4], t)[0], 1.75), (0, lerp([L - 0.4], [0.6], t)[0], 1.35),
                       lens=35, fstop=3.2)
        frames(a, sc, state)
    elif s == "crane":
        # the jet with the Kaveri home in its bay: a crane down from the roof lights to eye level
        tejas(M, cutaway=True)
        kv = engine("Kaveri", KAVERI["L"], KAVERI["D"], M, kaveri=True)
        place_engine(kv, BAY_Y)

        def state(f):
            t = ease(f / 480)
            camera(sc, lerp((-7.5, -8.5, 7.5), (-5.2, -6.8, 1.7), t), lerp((0, 1.0, 0.6), (0, 2.0, 1.5), t),
                   lens=32, fstop=8.0)
        frames(a, sc, state)
    elif s == "plate":
        camera(sc, (-9.5, -11.0, 2.4), (0.0, 0.5, 1.6), lens=35, fstop=8.0)
        frames(a, sc, lambda f: None)


# ---------------------------------------------------------------- outdoor shots: the airfield (steps two to five)
def world_hdri(sc, name, strength=1.0, rot=0.0):
    w = bpy.data.worlds.new("w_" + name)
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(ph_assets.hdri(name, "4k"))
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0, 0, math.radians(rot))
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Generated"], mp.inputs[0])
    nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs[0], nt.nodes["Background"].inputs[0])
    nt.nodes["Background"].inputs[1].default_value = strength


def tex_mat(name, asset, scale, rough=0.8, tint=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    t = ph_assets.texture(asset, "2k")
    ti = nt.nodes.new("ShaderNodeTexImage")
    ti.image = bpy.data.images.load(t["diff"])
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs["UV"], mp.inputs[0])
    nt.links.new(mp.outputs[0], ti.inputs[0])
    if tint:
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.blend_type = "MULTIPLY"
        mix.inputs["Factor"].default_value = 1.0
        mix.inputs["B"].default_value = (*tint, 1)
        nt.links.new(ti.outputs[0], mix.inputs["A"])
        nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    else:
        nt.links.new(ti.outputs[0], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    return m


def airfield(sc, a, sky, sun_rot, sun_energy, sun_col):
    """An Indian airbase in the dry season: dry grass to the horizon, a 45 m runway along Y (centre line x=0), a
    taxiway parallel at x=-120 with its yellow line. Sun from the sky's direction."""
    world_hdri(sc, sky, 1.0, a.hdri_rot)
    bpy.ops.object.light_add(type="SUN", rotation=sun_rot)
    sun = bpy.context.object
    sun.data.energy, sun.data.color, sun.data.angle = sun_energy, sun_col, math.radians(1.0)
    bpy.ops.mesh.primitive_plane_add(size=6000, location=(0, 0, -0.02))
    g = bpy.context.object
    g.data.materials.append(tex_mat("grass", "withered_grass", 900, 0.95, (0.95, 0.85, 0.65)))
    asph = tex_mat("asphalt", "asphalt_02", 60, 0.75)
    white = mat("paint_w", (0.85, 0.85, 0.82), 0.0, 0.6)
    yel = mat("paint_y", (0.9, 0.62, 0.05), 0.0, 0.6)
    for x, wdt in ((0, 45), (-120, 23)):
        bpy.ops.mesh.primitive_plane_add(size=1, location=(x, 0, 0))
        r = bpy.context.object
        r.scale = (wdt, 3000, 1)
        r.data.materials.append(asph)
    for k in range(-60, 60):  # runway centre line: 30 m dashes, 20 m gaps; edge lines
        d = prim("cube", f"cl{k}", white, None, size=1, location=(0, k * 50, 0.005))
        d.scale = (0.9, 30, 0.01)
    for x in (-21.5, 21.5):
        e = prim("cube", f"edge{x}", white, None, size=1, location=(x, 0, 0.005))
        e.scale = (0.9, 3000, 0.01)
    t = prim("cube", "taxi_line", yel, None, size=1, location=(-120, 0, 0.005))
    t.scale = (0.3, 3000, 0.01)
    for k in range(-40, 40):  # runway edge lights
        for x in (-23.5, 23.5):
            prim("cylinder", f"rl{k}{x}", mat(f"rlm{k}{x}", (0.9, 0.9, 0.8), 0, 0.3, ((1, 0.95, 0.8), 2.0)), None,
                 vertices=8, radius=0.12, depth=0.35, location=(x, k * 60, 0.17))


def jet_group(M):
    """The Tejas as one movable empty (model: nose at -Y)."""
    meshes = tejas(M, cutaway=False)
    root = bpy.data.objects.new("jet", None)
    add(root)
    for o in bpy.context.scene.objects:
        if o.parent is None and o is not root and o.type in ("MESH", "EMPTY") and o.name != "jet" and not o.name.startswith(("cl", "edge", "rl", "taxi", "Plane")):
            # fin_patch: the serial cover (hide_serial) must travel with the jet
            if o in meshes or o.name.startswith(("Object_", "fin_patch")) or o.type == "EMPTY":
                o.parent = root
    return root


def burner(root, M, power):
    """Glow inside the nozzle and on the ground behind it (the engine lit); `power` 0..1."""
    hot = mat("hot", (1, 0.5, 0.2), 0.0, 0.5, ((1.0, 0.55, 0.22), 18.0 * power + 0.01))
    d = prim("cylinder", "nozzle_glow", hot, root, vertices=32, radius=0.34, depth=0.02, location=(0, 6.42, AXIS_Z),
             rotation=(math.pi / 2, 0, 0))
    ld = bpy.data.lights.new("exhaust", "POINT")
    ld.energy, ld.color, ld.shadow_soft_size = 4000 * power, (1.0, 0.6, 0.3), 0.5
    lo = add(bpy.data.objects.new("exhaust", ld), root)
    lo.location = (0, 8.2, 1.1)
    return d, ld


def run_outdoor(a, sc, M, s):
    sc.render.use_motion_blur = s in ("fast", "sky", "taxi")
    sc.render.motion_blur_shutter = 0.5
    if s == "run":
        # step two, the ground run: dusk, the jet tied down on the apron by the taxiway, the engine lit
        airfield(sc, a, "qwantani_dusk_2_puresky", (math.radians(84), 0, math.radians(200)), 1.2, (1.0, 0.62, 0.4))
        jet = jet_group(M)
        jet.location = (-150, 0, 0)
        glow, ld = burner(jet, M, 1.0)

        def state(f):
            t = f / 480
            flick = 0.85 + 0.15 * math.sin(f * 0.9) * math.sin(f * 0.37)
            ld.energy = 4000 * flick
            ang = math.radians(150 - 50 * ease(t))
            cx, cy = -150 + math.cos(ang) * 17, 4.0 + math.sin(ang) * 17
            camera(sc, (cx, cy, 1.6 + 0.6 * ease(t)), (-150, 3.0, 1.6), lens=40, fstop=4.0)
        frames(a, sc, state)
    elif s == "taxi":
        # step three, taxi: the jet rolls along the taxiway on its own; the camera keeps pace, low and in front
        airfield(sc, a, "qwantani_late_afternoon_puresky", (math.radians(62), 0, math.radians(-40)), 3.0, (1.0, 0.86, 0.7))
        jet = jet_group(M)
        burner(jet, M, 0.15)

        def pos(f):
            return (-120, 30 - 6.0 * f / 60, 0)  # 6 m/s, nose first (-Y)

        def state(f):
            jet.location = pos(f)
            t = f / 600
            jx, jy, _ = pos(f)
            camera(sc, (jx + 14 - 4 * ease(t), jy - 22 + 6 * ease(t), 1.1), (jx, jy + 0.5, 1.6), lens=50, fstop=2.8)
        frames(a, sc, state)
    elif s == "fast":
        # step four, high speed taxi: a low camera at the runway edge; the jet races past and stays on the ground
        airfield(sc, a, "qwantani_late_afternoon_puresky", (math.radians(62), 0, math.radians(-40)), 3.0, (1.0, 0.86, 0.7))
        jet = jet_group(M)
        burner(jet, M, 0.8)

        def state(f):
            t = f / 360
            # 0 -> 55 m/s past the camera at about 3.2 s
            y = 210 - 55.0 * (f / 60)
            jet.location = (0, y, 0)
            camera(sc, (30, 30, 0.9), (0, min(max(y, -40), 150), 1.5), lens=45, fstop=4.0)
        frames(a, sc, state)
    elif s == "sky":
        # step five, the sky (ILLUSTRATION: it has not happened): rotation and lift-off, seen from behind and the side
        airfield(sc, a, "qwantani_late_afternoon_puresky", (math.radians(62), 0, math.radians(-40)), 3.0, (1.0, 0.86, 0.7))
        jet = jet_group(M)
        burner(jet, M, 1.0)

        def state(f):
            t = f / 60
            v = 70.0
            y = 40 - v * t
            lift = max(0.0, t - 2.2)
            pitch = math.radians(11) * ease((t - 1.6) / 1.2)
            jet.location = (0, y, 4.5 * lift * lift + 9 * lift)
            jet.rotation_euler = (-pitch, 0, 0)
            camera(sc, (30, -150, 1.4), (0, y - 4, 3 + jet.location.z * 0.9), lens=50, fstop=5.6)
        frames(a, sc, state)


def run_nine(a, sc, M):
    """Nine finished Tejas jets in the hangar, nothing in their tails: the cutaway applied once, then shared."""
    meshes = tejas(M, cutaway=True)
    for o in meshes:
        bpy.context.view_layer.objects.active = o
        for m in list(o.modifiers):
            bpy.ops.object.modifier_apply(modifier=m.name)
    # everything of the jet (import hierarchy, bay, ribs, its work light) into one collection, instanced nine times
    keep = {o for o in bpy.context.scene.objects if o.type in ("CAMERA",) or o.name.startswith(("Plane", "Sun"))}
    jet = bpy.data.collections.new("jet9")
    for o in list(bpy.context.scene.objects):
        if o in keep:
            continue
        if o.type == "LIGHT" and o.name != "bay_light":
            continue
        jet.objects.link(o)
        sc.collection.objects.unlink(o)
    spots = [(-k * 9.6, -k * 2.2) for k in range(9)]  # one staggered line, like a finished-jet line
    for i, (x, y) in enumerate(spots):
        e = bpy.data.objects.new(f"jet{i}", None)
        e.instance_type = "COLLECTION"
        e.instance_collection = jet
        e.location = (x, y, 0)
        sc.collection.objects.link(e)

    def state(f):
        t = f / 600
        # behind the tails, from the cut side, a long lens down the line: nine empty bays
        camera(sc, lerp((9, 15, 2.2), (5, 12.5, 1.9), ease(t)), lerp((-20, -4.5, 2.1), (-32, -7.5, 2.0), ease(t)),
               lens=lerp([40], [50], ease(t))[0], fstop=8.0)
    frames(a, sc, state)


def frames(a, sc, state):
    lo, hi = map(int, a.frames.split("-"))
    os.makedirs(a.out, exist_ok=True)
    for f in range(lo, hi + 1, a.step):
        state(f)
        sc.render.filepath = os.path.join(a.out, f"{a.shot}_{f:05d}.png")
        t = __import__("time").time()
        bpy.ops.render.render(write_still=True)
        print(f"frame {f} {__import__('time').time() - t:.1f} s", flush=True)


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
    p.add_argument("--threads", type=int, default=0, help="CPU threads (GitHub runners: 4)")
    p.add_argument("--depth", default="16", help="PNG bit depth: 16 for the master, 8 for review renders")
    a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    run(a)


if __name__ == "__main__":
    main()
