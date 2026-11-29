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
    _bsdf, aim_cam, args, box, cyl, flame_mat, glass, haze, keys, light, mat, pbr, render, setup, sphere, torus,
    track_cam, track_obj, world_hdri)

AMBER = (1.0, 0.62, 0.18)      # lithography-bay yellow light (linear)
VIOLET = (0.45, 0.25, 1.0)     # our depiction of ultraviolet
R_WAFER, T_WAFER = 0.150, 0.001
DIE_X, DIE_Y = 0.012, 0.010


# ---------------------------------------------------------------- the patterned wafer
def wafer_material():
    """silicon with a die grid: scribe lines darker and rougher, each die a fine pattern, a thin film for the
    rainbow sheen (interference colours change with view angle, so the sheen moves as the camera moves)."""
    m = bpy.data.materials.new("wafer")
    m.use_nodes = True
    nt, p = m.node_tree, _bsdf(m)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    def scribe(axis, pitch):
        # 1 near a scribe line, 0 inside a die: |frac(x/pitch) - 0.5| > 0.5 - w/pitch
        div = nt.nodes.new("ShaderNodeMath"); div.operation = "DIVIDE"; div.inputs[1].default_value = pitch
        nt.links.new(sep.outputs[axis], div.inputs[0])
        fr = nt.nodes.new("ShaderNodeMath"); fr.operation = "FRACT"
        nt.links.new(div.outputs[0], fr.inputs[0])
        sub = nt.nodes.new("ShaderNodeMath"); sub.operation = "SUBTRACT"; sub.inputs[1].default_value = 0.5
        nt.links.new(fr.outputs[0], sub.inputs[0])
        ab = nt.nodes.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"
        nt.links.new(sub.outputs[0], ab.inputs[0])
        gt = nt.nodes.new("ShaderNodeMath"); gt.operation = "GREATER_THAN"
        gt.inputs[1].default_value = 0.5 - 0.0003 / pitch
        nt.links.new(ab.outputs[0], gt.inputs[0])
        return gt.outputs[0]

    lines = nt.nodes.new("ShaderNodeMath"); lines.operation = "MAXIMUM"
    nt.links.new(scribe("X", DIE_X), lines.inputs[0])
    nt.links.new(scribe("Y", DIE_Y), lines.inputs[1])
    # the circuit inside each die: fine voronoi cells, so the die reads as patterned, not as a mirror
    vor = nt.nodes.new("ShaderNodeTexVoronoi"); vor.inputs["Scale"].default_value = 1400.0
    vor.feature = "DISTANCE_TO_EDGE"
    nt.links.new(tc.outputs["Object"], vor.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[1].position = 0.02, 0.06
    nt.links.new(vor.outputs["Distance"], ramp.inputs["Fac"])
    mix_c = nt.nodes.new("ShaderNodeMix"); mix_c.data_type = "RGBA"
    mix_c.inputs[6].default_value = (0.20, 0.21, 0.24, 1)    # die
    mix_c.inputs[7].default_value = (0.10, 0.10, 0.11, 1)    # scribe line
    nt.links.new(lines.outputs[0], mix_c.inputs["Factor"])
    nt.links.new(mix_c.outputs[2], p.inputs["Base Color"])
    rough = nt.nodes.new("ShaderNodeMapRange")
    rough.inputs["To Min"].default_value, rough.inputs["To Max"].default_value = 0.05, 0.12
    nt.links.new(ramp.outputs["Color"], rough.inputs["Value"])
    mxr = nt.nodes.new("ShaderNodeMix"); mxr.data_type = "FLOAT"
    nt.links.new(lines.outputs[0], mxr.inputs["Factor"])
    nt.links.new(rough.outputs["Result"], mxr.inputs[2])
    mxr.inputs[3].default_value = 0.45
    nt.links.new(mxr.outputs[0], p.inputs["Roughness"])
    p.inputs["Metallic"].default_value = 0.85
    # thin film: thickness varies slowly across the wafer, so each die shows a different interference colour
    noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 9.0
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])
    film = nt.nodes.new("ShaderNodeMapRange")
    film.inputs["To Min"].default_value, film.inputs["To Max"].default_value = 280.0, 720.0
    nt.links.new(noise.outputs["Fac"], film.inputs["Value"])
    if "Thin Film Thickness" in p.inputs:
        nt.links.new(film.outputs["Result"], p.inputs["Thin Film Thickness"])
        p.inputs["Thin Film IOR"].default_value = 1.46
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.08
    nt.links.new(ramp.outputs["Color"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], p.inputs["Normal"])
    return m


def wafer(loc=(0, 0, 0), rot=(0, 0, 0)):
    w = cyl("wafer", loc, R_WAFER, T_WAFER, wafer_material(), rot=rot, verts=256)
    # the flat edge exclusion ring: a plain silicon band at the rim (no dies there)
    ring = torus("wafer_rim", loc, R_WAFER - 0.0015, 0.0006, mat("rim", (0.42, 0.43, 0.46), 0.15, metal=0.8),
                 rot=rot, seg=256)
    ring.scale = (1, 1, 0.9)
    return w, ring


def bay(sc, cam):
    """the amber lithography bay: steel bench, vacuum chuck, amber key, cool fill, thin haze"""
    world_hdri(sc, "machine_shop_02", 0.12, color=AMBER, bg_strength=0.04)
    bench = box("bench", (0, 0, -0.035), (1.6, 1.0, 0.06), pbr("bench", "metal_plate", 0.4, tint=(0.75, 0.75, 0.78)),
                bevel=0.004)
    chuck_m = mat("chuck", (0.55, 0.56, 0.58), 0.28, metal=1.0)
    cyl("chuck", (0, 0, -0.004), 0.158, 0.008, chuck_m, verts=192, bevel=0.0015)
    for i, r in enumerate((0.04, 0.08, 0.12)):   # vacuum grooves
        torus(f"groove{i}", (0, 0, 0.0001), r, 0.0007, mat(f"groove{i}", (0.08, 0.08, 0.08), 0.6, metal=1.0), seg=192)
    light("AREA", (-0.55, -0.35, 0.65), (0, 0, 0), 40, AMBER, size=0.5)
    light("AREA", (0.6, 0.45, 0.4), (0, 0, 0), 25, (0.75, 0.85, 1.0), size=0.8)
    light("SPOT", (0.25, -0.9, 0.55), (0, 0, 0), 20, AMBER, size=0.05, spot=25)
    haze((0, 0, 0.25), (1.6, 1.6, 0.6), float(os.environ.get("CHIP_HAZE", "0.03")), color=(1.0, 0.85, 0.65))
    return bench


def build_wafer(a):
    sc, cam = setup(a, exposure=-0.6)
    if a.shot == "thumb":
        return build_thumb(a, sc, cam)
    bay(sc, cam)
    wafer((0, 0, T_WAFER / 2 + 0.0002))
    # crane down 35 -> 12 degrees while pushing from 0.62 m to 0.26 m from the wafer's centre-front, one way
    def frame(f):
        t = keys(f, [(0, 0.0), (239, 1.0)])
        el = math.radians(35 - 23 * t)
        d = 0.62 - 0.36 * t
        az = math.radians(-62 + 10 * t)
        tgt = (0.02 * t, 0.03 * t, 0.0)
        loc = (tgt[0] + d * math.cos(el) * math.cos(az), tgt[1] + d * math.cos(el) * math.sin(az),
               tgt[2] + d * math.sin(el))
        aim_cam(cam, loc, tgt, 50 + 15 * t, fstop=2.8)
    render(sc, a, frame, track_cam(cam))


def build_thumb(a, sc, cam):
    bay(sc, cam)
    # the wafer upright in an edge-grip stand: two padded fingers at the bottom edge
    wafer((0, 0, R_WAFER + 0.012), rot=(math.pi / 2, 0, math.radians(-18)))
    grip = mat("grip", (0.05, 0.05, 0.06), 0.4)
    for x in (-0.07, 0.07):
        box(f"finger{x}", (x * math.cos(math.radians(-18)), x * math.sin(math.radians(-18)), 0.012),
            (0.03, 0.03, 0.024), grip, rot=(0, 0, math.radians(-18)), bevel=0.003)
    box("stand", (0, 0, 0.003), (0.22, 0.06, 0.006), mat("stand", (0.6, 0.6, 0.62), 0.3, metal=1.0), bevel=0.002)
    # the violet wall: a tall emissive sheet seen through haze, right of the wafer
    wall_m, _ = flame_mat("violet_wall", VIOLET, 18.0)
    box("wall", (0.42, 0.18, 0.4), (0.02, 0.9, 1.2), wall_m)
    light("AREA", (0.40, 0.1, 0.35), (0, 0, 0.15), 80, VIOLET, size=0.6)
    aim_cam(cam, (-0.34, -0.78, 0.26), (0.08, 0.0, 0.17), 40, fstop=4.0)
    render(sc, a, lambda f: None, [])


# ---------------------------------------------------------------- H2: the EUV light source (cutaway)
def build_euv(a):
    sc, cam = setup(a, exposure=-0.2)
    world_hdri(sc, "industrial_pipe_and_valve_01", 0.05, bg_strength=0.0)
    steel = pbr("vessel", "metal_plate_02", 0.5, tint=(0.35, 0.36, 0.40))
    # the vessel: a half cylinder (cut open toward the camera), its floor and back wall
    box("floor", (0, 0.2, -0.55), (2.4, 1.6, 0.04), steel, bevel=0.01)
    box("backwall", (0, 0.95, 0.2), (2.4, 0.04, 1.6), steel, bevel=0.01)
    for i, x in enumerate((-1.1, 1.1)):
        cyl(f"flange{i}", (x, 0.2, 0.2), 0.75, 0.06, steel, rot=(0, math.pi / 2, 0), verts=96, bevel=0.01)
    # the collector: a dished mirror behind the drop, multilayer (thin-film) so it glints violet-gold
    col = sphere("collector", (0, 0.72, 0.15), 0.55, mat("coll", (0.8, 0.8, 0.85), 0.04, metal=1.0), scale=(1, 0.32, 1),
                 seg=96)
    pc = _bsdf(col.data.materials[0])
    if "Thin Film Thickness" in pc.inputs:
        pc.inputs["Thin Film Thickness"].default_value = 420.0
        pc.inputs["Thin Film IOR"].default_value = 1.6
    torus("coll_rim", (0, 0.62, 0.15), 0.52, 0.025, steel, rot=(math.pi / 2, 0, 0))
    # the droplet generator nozzle above and the catcher below
    cyl("nozzle", (0, 0.1, 0.95), 0.05, 0.35, steel, verts=32, bevel=0.005)
    cyl("catcher", (0, 0.1, -0.45), 0.08, 0.16, steel, verts=32, bevel=0.005)
    tin = mat("tin", (0.80, 0.80, 0.82), 0.08, metal=1.0)
    drop = sphere("drop", (0, 0.1, 0.8), 0.022, tin)
    drop2 = sphere("drop2", (0, 0.1, 1.2), 0.022, tin)
    plasma_m, plasma_s = flame_mat("plasma", (0.85, 0.75, 1.0), 0.0)
    plasma = sphere("plasma", (0, 0.1, 0.15), 0.05, plasma_m, seg=48)
    beam_m, beam_s = flame_mat("laser", (1.0, 0.25, 0.15), 0.0)    # the CO2 laser is infrared: drawn red, faint
    beam = cyl("beam", (-0.6, 0.1, 0.15), 0.008, 1.2, beam_m, rot=(0, math.pi / 2, 0), verts=16)
    bpy.ops.object.light_add(type="POINT", location=(0, 0.1, 0.15))
    flash = bpy.context.object
    flash.data.color = (0.8, 0.7, 1.0)
    flash.data.shadow_soft_size = 0.04
    light("AREA", (-1.2, -1.2, 1.2), (0, 0.3, 0), 60, (0.7, 0.8, 1.0), size=1.5)
    haze((0, 0.2, 0.2), (2.2, 1.4, 1.4), float(os.environ.get("CHIP_HAZE", "0.04")), color=(0.85, 0.85, 1.0))
    PRE, MAIN, Z0 = 110, 150, 0.15

    def frame(f):
        # the drop falls at constant speed to the focus (z = Z0) by PRE, then is hit
        z = keys(f, [(0, 0.85), (PRE, Z0)]) if f < PRE else Z0
        drop.location = (0, 0.1, z)
        # pre-pulse: the drop spreads into a disc (flattened sphere) by MAIN
        sp = keys(f, [(PRE, 0.0), (MAIN, 1.0)]) if f >= PRE else 0.0
        drop.scale = (1 + 2.2 * sp, 1 + 2.2 * sp, 1 - 0.8 * sp)
        drop.hide_render = f >= MAIN + 2
        # the laser pulses: short and faint (an illustration of an invisible beam)
        beam_s.default_value = 6.0 if PRE <= f < PRE + 4 or MAIN <= f < MAIN + 4 else 0.0
        # main pulse: the plasma bursts and fades
        g = 0.0 if f < MAIN else math.exp(-(f - MAIN) / 28.0)
        plasma_s.default_value = 60.0 * g
        plasma.scale = (1 + 2.5 * (1 - g),) * 3 if f >= MAIN else (0.01,) * 3
        flash.data.energy = 900.0 * g
        # the next drop comes down after the burst
        drop2.location = (0, 0.1, keys(f, [(0, 1.3), (MAIN, 1.3), (269, 0.62)]))
        # the camera tracks left to right across the vessel axis, one way
        t = keys(f, [(0, 0.0), (269, 1.0)])
        aim_cam(cam, (-0.55 + 0.9 * t, -1.35, 0.32 - 0.06 * t), (-0.05 + 0.15 * t, 0.2, 0.15), 40, fstop=5.6)
    render(sc, a, frame, track_cam(cam) + track_obj(drop, drop2, plasma, props=("location", "scale"))
           + [(flash.data, "energy"), (plasma_s, "default_value"), (beam_s, "default_value")])


# ---------------------------------------------------------------- H3: the 193 nm lens and its water film
def build_duv(a):
    sc, cam = setup(a, exposure=0.1)
    world_hdri(sc, "machine_shop_02", 0.10, color=AMBER, bg_strength=0.03)
    barrel_m = mat("barrel", (0.55, 0.56, 0.6), 0.25, metal=1.0)
    # the lens barrel and its last element: a glass cylinder with a convex face down
    cyl("barrel", (0, 0, 0.16), 0.11, 0.22, barrel_m, verts=128, bevel=0.003)
    g = glass("fused_silica")
    _bsdf(g).inputs["IOR"].default_value = 1.56
    cyl("lens", (0, 0, 0.035), 0.06, 0.03, g, verts=128, bevel=0.004)
    cap = sphere("lens_cap", (0, 0, 0.034), 0.06, g, scale=(1, 1, 0.25), seg=96)
    # the water film between lens and wafer (gap drawn 2 mm), with a curved meniscus edge
    water = glass("water")
    _bsdf(water).inputs["IOR"].default_value = 1.33
    _bsdf(water).inputs["Roughness"].default_value = 0.0
    cyl("film", (0, 0, 0.0035), 0.064, 0.0035, water, verts=128)
    torus("meniscus", (0, 0, 0.0035), 0.064, 0.0019, water, seg=128)
    # the violet beam inside the lens (our depiction), converging to the wafer
    bm, bs = flame_mat("beam193", VIOLET, 6.0)
    bpy.ops.mesh.primitive_cone_add(radius1=0.002, radius2=0.05, depth=0.2, location=(0, 0, 0.11), vertices=64)
    cone = bpy.context.object
    cone.data.materials.append(bm)
    # the wafer stage below, stepping die to die in one direction
    stage = box("stage", (0, 0, -0.03), (0.9, 0.9, 0.05), pbr("stage", "metal_plate", 0.3, tint=(0.6, 0.6, 0.62)),
                bevel=0.003)
    w, ring = wafer((0, 0, T_WAFER / 2 + 0.0002))
    for o in (w, ring):
        o.parent = stage
        o.location.z += 0.03
    light("AREA", (-0.5, -0.4, 0.5), (0, 0, 0.02), 90, AMBER, size=0.5)
    light("AREA", (0.5, 0.3, 0.3), (0, 0, 0.02), 25, (0.75, 0.85, 1.0), size=0.6)
    haze((0, 0, 0.15), (0.9, 0.9, 0.4), float(os.environ.get("CHIP_HAZE", "0.03")), color=(1.0, 0.85, 0.65))
    STEPS = (40, 90, 140, 190)

    def frame(f):
        n = sum(1 for s in STEPS if f >= s + 8)
        k = next((s for s in STEPS if s <= f < s + 8), None)
        x = -DIE_X * (n + (0 if k is None else keys(f, [(k, 0.0), (k + 8, 1.0)])))
        stage.location = (x, 0, -0.03)
        t = keys(f, [(0, 0.0), (209, 1.0)])
        aim_cam(cam, (0.0, -0.42 + 0.22 * t, 0.12 - 0.07 * t), (0, 0, 0.012), 55 + 20 * t, fstop=3.5)
    render(sc, a, frame, track_cam(cam) + track_obj(stage, props=("location",)))


SHOTS = {"wafer": build_wafer, "thumb": build_wafer, "euv": build_euv, "duv": build_duv}


def main():
    a = args()
    if a.shot not in SHOTS:
        sys.exit(f"unknown shot {a.shot}")
    SHOTS[a.shot](a)


if __name__ == "__main__":
    main()
