#!/usr/bin/env python3
"""Build the blind viewer-review packs for a film (prompts/viewer_review_v3.md, PLAYBOOK §13.2).

Each pack holds the prompt and the spoken text (vo.txt) with estimated times, never narration.md, the plan or our
rules, so the reviewer judges what the viewer hears, not what we meant.

Usage: python3 scripts/listener_pack.py <slug> [--version v3]
Needs projects/<slug>/review/listeners.txt with TITLE:, L1_BELIEF:, L2_BELIEF:, L3_BELIEF: and Q: lines.
Writes review/viewer_L1_<version>.txt, _L2_, _L3_ and review/takeaway_<version>.txt.
"""
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROMPT_FILE = ROOT / "prompts" / "viewer_review_v3.md"
WPM = 152  # Akash on Eleven v4, measured 145-160
NAMES = {
    "L1": "I am Rajan, 67, a retired engineer from a public-sector company, living in Pune. It is evening, the family TV "
          "in the living room, my wife beside me.",
    "L2": "I am Venkatesh, 58, a former bank officer from Coimbatore; I now live with my son's family in Dubai. It is after "
          "dinner, on the family TV.",
    "L3": "I am Arun, 34, in IT support in Nagpur. It is late, I am in bed with my phone, my thumb already on the screen. I "
          "follow defence news and have seen many videos on it.",
}


def timed(vo):
    """Prefix every spoken line with its estimated start time (m:ss)."""
    t, out = 0.0, []
    for line in vo.splitlines():
        if not line.strip():
            t += 1.2
            continue
        out.append(f"[{int(t // 60)}:{int(t % 60):02d}] {line.strip()}")
        t += len(line.split()) * 60 / WPM
    return "\n".join(out)


def block_after(text, heading):
    """Return the first ```text block after a heading line that starts with `heading`."""
    i = text.find(heading)
    if i < 0:
        sys.exit(f"heading not found in {PROMPT_FILE.name}: {heading}")
    m = re.search(r"```text\n(.*?)\n```", text[i:], re.S)
    if not m:
        sys.exit(f"no text block after: {heading}")
    return m.group(1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--version", default="v1")
    a = ap.parse_args()
    film = ROOT / "projects" / a.slug
    vo = (film / "vo.txt").read_text().strip()
    cfg = film / "review" / "listeners.txt"
    if not cfg.exists():
        sys.exit(f"missing {cfg}: write TITLE:, L1_BELIEF:, L2_BELIEF:, L3_BELIEF: and Q: lines first")
    vals, questions = {}, []
    for line in cfg.read_text().splitlines():
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        k, v = k.strip(), v.strip()
        if k == "Q":
            questions.append(v)
        elif k in ("TITLE", "L1_BELIEF", "L2_BELIEF", "L3_BELIEF"):
            vals[k] = v
    for k in ("TITLE", "L1_BELIEF", "L2_BELIEF", "L3_BELIEF"):
        if not vals.get(k):
            sys.exit(f"{cfg.name}: {k} is empty")
    if len(questions) < 4:
        sys.exit(f"{cfg.name}: write at least 4 Q: lines from the plan before the listeners run")
    if re.search(r"\[|\]|\.\.\.", vo):
        print("warning: vo.txt has brackets or '...'; the listener hears them as written", file=sys.stderr)

    spec = PROMPT_FILE.read_text()
    listener = block_after(spec, "## The viewer prompt")
    takeaway = block_after(spec, "## The takeaway prompt")
    out = film / "review"
    for lid in ("L1", "L2", "L3"):
        txt = (listener.replace("{NAME_LINE}", NAMES[lid])
               .replace("{BELIEF}", vals[f"{lid}_BELIEF"])
               .replace("{TITLE}", vals["TITLE"])
               .replace("{NARRATION}", timed(vo)))
        p = out / f"viewer_{lid}_{a.version}.txt"
        p.write_text(txt + "\n")
        print(p.relative_to(ROOT), len(txt), "chars")
    qs = "\n".join(f"{i}. {q}" for i, q in enumerate(questions, 1))
    txt = f"{takeaway}\n\nQUESTIONS\n{qs}\n\n--- NARRATION START ---\n{vo}\n--- NARRATION END ---\n"
    p = out / f"takeaway_{a.version}.txt"
    p.write_text(txt)
    print(p.relative_to(ROOT), len(txt), "chars")


if __name__ == "__main__":
    main()
