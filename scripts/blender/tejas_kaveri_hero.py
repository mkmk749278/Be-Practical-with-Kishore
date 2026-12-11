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


def engine(name, L, D, M, tint=0.0):
    """A turbofan along local +Z (front face at z=0, nozzle at z=L), centred on the axis."""
    root = bpy.data.objects.new(name, None)
    add(root)
    r = D / 2
    case = prim("cylinder", f"{name}_case", M["ti"], root, vertices=64, radius=r * 0.96, depth=L * 0.62,
                location=(0, 0, L * 0.31))
    prim("cylinder", f"{name}_ab", M["steel"], root, vertices=64, radius=r * 0.88, depth=L * 0.30,
         location=(0, 0, L * 0.77))
    prim("cone", f"{name}_noz", M["heat"], root, vertices=48, radius1=r * 0.86, radius2=r * 0.66, depth=L * 0.09,
         location=(0, 0, L * 0.955))
    # nozzle petals
    for k in range(18):
        a = k / 18 * math.tau
        p = prim("cube", f"{name}_petal{k}", M["heat"], root, size=1,
                 location=(math.cos(a) * r * 0.72, math.sin(a) * r * 0.72, L * 0.97))
        p.scale = (0.05, 0.16, L * 0.05)
        p.rotation_euler = (0, 0, a + math.pi / 2)
    # flanges and rings
    for z in (0.02, 0.18, 0.33, 0.47, 0.6, 0.63, 0.92):
        prim("torus", f"{name}_ring{z}", M["steel"], root, major_radius=r * (0.97 if z < 0.62 else 0.89),
             minor_radius=0.018, major_segments=64, minor_segments=8, location=(0, 0, L * z))
    # fan face: spinner and blades
    prim("cone", f"{name}_spin", M["steel"], root, vertices=32, radius1=r * 0.28, radius2=0.01, depth=r * 0.55,
         location=(0, 0, -r * 0.2), rotation=(math.pi, 0, 0))
    for k in range(20):
        a = k / 20 * math.tau
        b = prim("cube", f"{name}_blade{k}", M["ti"], root, size=1,
                 location=(math.cos(a) * r * 0.6, math.sin(a) * r * 0.6, 0.03))
        b.scale = (r * 0.62, 0.11, 0.012)
        b.rotation_euler = (0.55, 0, a)
    # external plumbing and the gearbox
    for k, a in enumerate((0.4, 1.3, 2.2, 3.6, 4.4, 5.3)):
        pp = prim("cylinder", f"{name}_pipe{k}", M["brass"] if k % 2 else M["steel"], root, vertices=12,
                  radius=0.016 + 0.006 * (k % 3), depth=L * 0.55,
                  location=(math.cos(a) * (r + 0.02), math.sin(a) * (r + 0.02), L * (0.3 + 0.03 * k)))
    gb = prim("cube", f"{name}_gearbox", M["dark"], root, size=1, location=(0, -r - 0.07, L * 0.22))
    gb.scale = (r * 0.7, 0.14, L * 0.16)
    if tint:
        case.data.materials[0] = M["ti_k"]
    return root


def cradle(name, L, M):
    root = bpy.data.objects.new(name, None)
    add(root)
    for x in (-0.45, 0.45):
        rail = prim("cube", f"{name}_rail{x}", M["yellow"], root, size=1, location=(x, L / 2, 0.42))
        rail.scale = (0.08, L * 0.9, 0.1)
        for y in (0.15, L - 0.15):
            prim("cylinder", f"{name}_w{x}{y}", M["rubber"], root, vertices=24, radius=0.17, depth=0.12,
                 location=(x * 1.25, y, 0.17), rotation=(0, math.pi / 2, 0))
            leg = prim("cube", f"{name}_leg{x}{y}", M["yellow"], root, size=1, location=(x, y, 0.62))
            leg.scale = (0.07, 0.07, 0.5)
    for y in (L * 0.22, L * 0.7):
        sad = prim("torus", f"{name}_saddle{y}", M["yellow"], root, major_radius=0.5, minor_radius=0.04,
                   major_segments=48, location=(0, y, AXIS_Z), rotation=(math.pi / 2, 0, 0))
    bar = prim("cube", f"{name}_tow", M["yellow"], root, size=1, location=(0, L + 0.6, 0.42))
    bar.scale = (0.05, 1.0, 0.05)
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
        bay=mat("bay", (0.16, 0.17, 0.18), 0.8, 0.45),
        cut=mat("cut", (0.75, 0.2, 0.08), 0.0, 0.5),
    )


def stage(a):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = a.samples
    sc.cycles.adaptive_threshold = a.noise
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = a.bounces
    if a.gpu:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "OPTIX"
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        sc.cycles.device = "GPU"
    sc.render.resolution_x, sc.render.resolution_y = a.w, a.h
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_depth = "16"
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
    if cutaway:
        # a window cut in the starboard (+X) side of the rear fuselage, over the engine
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0.9, (CUT_Y[0] + CUT_Y[1]) / 2, AXIS_Z + 0.05))
        box = bpy.context.object
        box.scale = (1.2, CUT_Y[1] - CUT_Y[0], 0.95)
        box.hide_render = True
        box.hide_viewport = True
        for o in meshes:
            m = o.modifiers.new("cut", "BOOLEAN")
            m.operation = "DIFFERENCE"
            m.object = box
            m.solver = "EXACT"
            m.use_hole_tolerant = True
            m.use_self = False
        # the bay: a dark ribbed tunnel the engine sits in
        tun = prim("cylinder", "bay_tunnel", M["bay"], None, vertices=64, radius=0.52, depth=CUT_Y[1] - CUT_Y[0] - 0.3,
                   location=(0, (CUT_Y[0] + CUT_Y[1]) / 2 + 0.1, AXIS_Z), rotation=(math.pi / 2, 0, 0))
        tun.modifiers.new("s", "SOLIDIFY").thickness = 0.02
        for n in bpy.context.object.data.polygons:
            pass
        for k in range(9):
            y = CUT_Y[0] + 0.4 + k * 0.62
            prim("torus", f"rib{k}", M["steel"], None, major_radius=0.51, minor_radius=0.014, major_segments=48,
                 location=(0, y, AXIS_Z), rotation=(math.pi / 2, 0, 0))
    return meshes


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
    sc = stage(a)
    M = materials()
    s = a.shot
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
        kv = engine("Kaveri", KAVERI["L"], KAVERI["D"], M, tint=1.0)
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
        kv = engine("Kaveri", KAVERI["L"], KAVERI["D"], M, tint=1.0)
        c1, c2 = cradle("c1", F404["L"], M), cradle("c2", KAVERI["L"], M)
        place_engine(f4, 0.0, x=-0.85)
        place_engine(kv, 0.0, x=0.85)
        c1.location, c2.location = (-0.85, 0, 0), (0.85, 0, 0)

        def state(f):
            t = f / 360
            camera(sc, lerp((4.2, -2.6, 2.0), (4.4, 5.6, 1.7), ease(t)), lerp((0, 0.8, 1.3), (0, 2.6, 1.3), ease(t)),
                   lens=35, fstop=5.0)
        frames(a, sc, state)
    elif s == "plate":
        camera(sc, (-9.5, -11.0, 2.4), (0.0, 0.5, 1.6), lens=35, fstop=8.0)
        frames(a, sc, lambda f: None)


def frames(a, sc, state):
    lo, hi = map(int, a.frames.split("-"))
    os.makedirs(a.out, exist_ok=True)
    for f in range(lo, hi + 1, a.step):
        state(f)
        sc.render.filepath = os.path.join(a.out, f"{a.shot}_{f:05d}.png")
        bpy.ops.render.render(write_still=True)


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
    a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    run(a)


if __name__ == "__main__":
    main()
