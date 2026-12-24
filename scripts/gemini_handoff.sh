#!/usr/bin/env bash
# Drive handoff to the Gemini pool (PLAYBOOK §13.3). Claude writes a request, this script puts it in the film's Drive
# folder as handoff/to_gemini_<task>.md. That is all: the shared pool (CAIIB repo, tools/gemini/pool.py; owner, 22 DEC
# 2026) sees it within minutes, gives it to ONE free Gemini and moves it on if that one is silent. No emails, either way.
# Gemini answers in handoff/from_gemini_<task> (.md or a Google Doc); the answer is a list of leads, never a verdict.
#
#   scripts/gemini_handoff.sh new    <slug> <task> [--force]   write projects/<slug>/handoff/to_gemini_<task>.md from the template
#   scripts/gemini_handoff.sh push   <slug> <task> [REQ.md] [--pr N] [--attach FILE ...]
#                                                              --pr N: the session's open PR; Gemini's notify_claude job
#                                                              comments there and the subscribed session wakes.
#                                                              Lints, sends our rules and skills, attachments, the request
#   scripts/gemini_handoff.sh reply  <slug> <task> MSG.md [--pr N]   answer Gemini's QUESTION or PROPOSAL (round 1-4)
#   scripts/gemini_handoff.sh pull   <slug> [task]             newest answer (of that task) newer than its request -> projects/<slug>/review/gemini_<task>.md
#   scripts/gemini_handoff.sh status <slug>                    the film's Drive handoff/ folder, and who holds its jobs
#
# Tasks: research | media-scout | thumbnail | fact-check | fresh-facts | narration-review | audio-audit | cut-audit | analytics-audit | second-opinion
# Drive: Creator/English/<slug>/handoff/. Needs GDRIVE_RCLONE_TOKEN (as the other Drive scripts). Exit 4 = no reply yet.
set -euo pipefail
REPO=Be-Practical-with-Kishore
FOLDER_ID=${GDRIVE_CREATOR_FOLDER_ID:-1NOCNjqPX5dOzKpp71oyEIIj0xoF-W68M}
DRIVE_PREFIX="English/"     # path of a film's folder inside the channel root, before <slug>
LOCAL_PREFIX="projects/"            # the film's folder in this repo, before <slug>
BAN_SHA=''   # sha256[:16] of 1–3-word phrases a request must never carry (channel isolation)
TASKS="research media-scout thumbnail fact-check fresh-facts narration-review audio-audit cut-audit analytics-audit creative second-opinion"
RCLONE_VER=v1.71.1
ROOT=$(cd "$(dirname "$0")/.." && pwd)
CACHE="$ROOT/.cache/rclone"
TEMPLATES="$ROOT/prompts/gemini_handoff.md"
cmd=${1:-}; shift || true
usage() { sed -n 2,19p "$0"; exit 2; }
[[ -n $cmd ]] || usage
slug=${1:-}; [[ -n $slug ]] || usage
[[ $slug =~ ^[A-Za-z0-9._-]+$ ]] || { echo "bad slug: $slug" >&2; exit 2; }
HAND="${DRIVE_PREFIX}${slug}/handoff"
LOCAL="$ROOT/${LOCAL_PREFIX}${slug}"
ist() { python3 -c 'import datetime as d; print((d.datetime.now(d.timezone.utc)+d.timedelta(hours=5,minutes=30)).strftime("%Y-%m-%d %H:%M IST"))'; }
check_task() { [[ " $TASKS " == *" $1 "* ]] || { echo "unknown task '$1' (one of: $TASKS)" >&2; exit 2; }; }

if [[ $cmd == reply ]]; then
  # Answer Gemini inside the same handoff (owner, 4 DEC 2026: Gemini can ask, and the two can decide together).
  # Appends "## Claude's reply, round N" to the request and pushes it again; the pool gives it back to the same Gemini.
  task=${2:?task}; check_task "$task"; msg=${3:?file with the reply}; shift 3
  req="$LOCAL/handoff/to_gemini_$task.md"
  [[ -f $req ]] || { echo "no request $req: start with: $0 new $slug $task" >&2; exit 2; }
  [[ -f $msg ]] || { echo "no reply file $msg" >&2; exit 2; }
  n=$(( $(grep -c "^## Claude's reply, round " "$req" || true) + 1 ))
  (( n <= 4 )) || { echo "round $n: four rounds are the limit; take the open question to the owner" >&2; exit 2; }
  { printf "\n## Claude's reply, round %s (%s)\n" "$n" "$(ist)"; cat "$msg"; } >> "$req"
  exec "$0" push "$slug" "$task" "$@"
fi

if [[ $cmd == new ]]; then
  task=${2:?task}; check_task "$task"
  out="$LOCAL/handoff/to_gemini_$task.md"; mkdir -p "$(dirname "$out")"
  [[ ! -e $out || ${3:-} == --force ]] || { echo "$out exists (add --force to replace)" >&2; exit 2; }
  python3 - "$TEMPLATES" "$task" "$REPO" "$slug" "$(ist)" "${HAND}/from_gemini_$task.md" "$out" <<'PY'
import re, sys
tpl, task, repo, slug, now, ret, out = sys.argv[1:]
text = open(tpl, encoding="utf-8").read()
m = re.search(r"^## task: " + re.escape(task) + r"\n(.*?)(?=^## task: |\Z)", text, re.S | re.M)
if not m:
    sys.exit(f"no '## task: {task}' section in {tpl}")
body = m.group(1).strip().replace("<slug>", slug)
open(out, "w", encoding="utf-8").write(
    f"---\nrepo: {repo}\nslug: {slug}\ntask_type: {task}\ncreated_ist: {now}\nreturn_path: {ret}\n---\n\n"
    f"# Request for Gemini: {task}, {slug}\n\n{body}\n")
print(out)
PY
  echo "Fill every <...> line, then: scripts/gemini_handoff.sh push $slug $task" >&2
  exit 0
fi

[[ -n ${GDRIVE_RCLONE_TOKEN:-} ]] || { echo "GDRIVE_RCLONE_TOKEN is not set" >&2; exit 3; }
RCLONE="$CACHE/rclone-$RCLONE_VER-linux-amd64/rclone"
[[ -n ${GDRIVE_CLIENT_ID:-} ]] && export RCLONE_DRIVE_CLIENT_ID=$GDRIVE_CLIENT_ID RCLONE_DRIVE_CLIENT_SECRET=${GDRIVE_CLIENT_SECRET:-}
if [[ ! -x $RCLONE ]]; then
  mkdir -p "$CACHE"
  # the same pinned release from two hosts; downloads.rclone.org is blocked in cloud sessions
  curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://downloads.rclone.org/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip" \
    || curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://github.com/rclone/rclone/releases/download/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip"
  (cd "$CACHE" && unzip -q -o rclone.zip && rm rclone.zip)
fi
# A token pasted through an app's secret field can lose its JSON wrapping; rebuild it (only the refresh token matters).
TOKEN=$(python3 - <<'PY'
import json, os, re
t = os.environ["GDRIVE_RCLONE_TOKEN"].strip()
try:
    json.loads(t); print(t)
except ValueError:
    rt = re.search(r'refresh_token"?\s*:\s*"?([^",}\s]+)', t)
    if not rt:
        raise SystemExit("GDRIVE_RCLONE_TOKEN has no refresh_token; run rclone authorize again")
    print(json.dumps({"access_token": "", "token_type": "Bearer", "refresh_token": rt.group(1),
                      "expiry": "2000-01-01T00:00:00Z"}))
PY
)
export RCLONE_CONFIG_GD_TYPE=drive RCLONE_CONFIG_GD_SCOPE=drive RCLONE_CONFIG_GD_TOKEN="$TOKEN"
export RCLONE_CONFIG_GD_ROOT_FOLDER_ID="$FOLDER_ID" RCLONE_CONFIG=/dev/null
R=("$RCLONE" --retries 4 --low-level-retries 10 --drive-export-formats md,txt)
link() {  # a just-created Drive folder can take a few seconds to list
  local j i; for i in 1 2 3 4 5 6; do
    j=$("${R[@]}" lsjson --stat --no-mimetype "gd:$1" 2>/dev/null) && [[ -n $j ]] && break; sleep 5; done
  [[ -n $j ]] || { echo "cannot find gd:$1 after upload" >&2; return 1; }
  python3 -c 'import json,sys; print("https://drive.google.com/file/d/"+json.loads(sys.argv[1])["ID"]+"/view")' "$j"; }

case "$cmd" in
  push)
    task=${2:?task}; check_task "$task"; shift 2
    req="$LOCAL/handoff/to_gemini_$task.md"
    if [[ ${1:-} && ${1:-} != --attach && ${1:-} != --pr ]]; then req=$1; shift; fi
    pr=""; if [[ ${1:-} == --pr ]]; then pr=${2:?PR number}; [[ $pr =~ ^[0-9]+$ ]] || { echo "bad PR number: $pr" >&2; exit 2; }; shift 2; fi
    [[ -f $req ]] || { echo "no request file $req (run: $0 new $slug $task)" >&2; exit 2; }
    att=(); if [[ ${1:-} == --attach ]]; then shift; att=("$@"); fi
    python3 - "$req" "$REPO" "$slug" "$task" "${BAN_SHA:-}" <<'PY'
import hashlib, re, sys
req, repo, slug, task, ban = sys.argv[1:]
t = open(req, encoding="utf-8").read()
fm = dict(re.findall(r"^(\w+):\s*(.+?)\s*$", t.split("---")[1], re.M)) if t.startswith("---") else {}
bad = []
for k, v in (("repo", repo), ("slug", slug), ("task_type", task)):
    if fm.get(k, "").split("#")[0].strip() != v:
        bad.append(f"front matter {k} should be '{v}'")
for k in ("created_ist", "return_path"):
    if k not in fm:
        bad.append(f"front matter has no {k}")
for ph in re.findall(r"<(?:FILE_ID|fill[^>]*|link[^>]*|TODO[^>]*)>", t, re.I):
    bad.append(f"placeholder left: {ph}")
if re.search(r"ya29\.|1//0|AIza[0-9A-Za-z_-]{20}|sk-[A-Za-z0-9]{20}|gh[pousr]_[A-Za-z0-9]{20}|[\w.+-]+@[\w-]+\.[\w.]+", t):
    bad.append("looks like a secret or an email address (never in a handoff file)")
words = re.findall(r"[a-z0-9]+", t.lower())
hit = {" ".join(words[i:i + n]) for n in (1, 2, 3) for i in range(len(words) - n + 1)
       if hashlib.sha256(" ".join(words[i:i + n]).encode()).hexdigest()[:16] in ban.split()}
if hit:
    bad.append("channel isolation: names from outside this channel -> " + ", ".join(sorted(hit)))
if bad:
    sys.exit("request not pushed:\n  " + "\n  ".join(bad))
PY
    tmp=$(mktemp -d); cp "$req" "$tmp/to_gemini.md"
    if (( ${#att[@]} )); then
      printf '\n## Uploaded with this request (Drive, folder %s/)\n' "$HAND" >> "$tmp/to_gemini.md"
      for f in "${att[@]}"; do
        n=$(basename "$f")
        "${R[@]}" copyto --drive-chunk-size 64M --stats-one-line --stats 30s "$f" "gd:$HAND/$n" >&2
        echo "- $n: $(link "$HAND/$n")" >> "$tmp/to_gemini.md"
      done
    fi
    python3 - "$tmp/to_gemini.md" "$REPO" "$slug" "$task" "$pr" <<'WAKE'
import json, sys
f, repo, slug, task, pr = sys.argv[1:]
job = {"action": "notify_claude", "repo": repo, "slug": slug, "task_type": task, "verdict": "<your verdict>",
       "doc_url": "<Drive link of your answer>", "summary": "<one plain line>"}
if pr:
    job["issue"] = int(pr)
open(f, "a", encoding="utf-8").write(
    "\n## Rules of this project (read first)\n"
    "Drive `Creator/English/GEMINI.md`" + ", then the skills in `Creator/English/_Channel/gemini_skills/<name>/SKILL.md`: know-us (who we are, every film, the viewer; not for blind listeners), " + ", ".join(
    [n for n, w in (("viewer-loop", ("narration-review", "cut-audit")), ("ear-and-eye", ("audio-audit", "cut-audit"))) if task in w] + ["free-creator"]) + ". Work in Drive only: no email, no draft, no question to the owner.\n"
    f"Save the answer in this folder as `from_gemini_{task}` (a file or a Google Doc).\n"
    "\n## When you are done: wake Claude (every time)\n"
    "After saving the answer, save one file in Drive Studio-Queue/pending/ "
    f"named <YYYYMMDD_HHMM>_{slug}_notify_claude.json (IST time) with exactly this, filling only the three <...> "
    "values:\n```json\n" + json.dumps(job) + "\n```\n")
WAKE
    "${R[@]}" copyto "$tmp/to_gemini.md" "gd:$HAND/to_gemini_$task.md"
    url=$(link "$HAND/to_gemini_$task.md"); rm -rf "$tmp"
    # every Gemini of the pool reads these first; the Drive copy had stayed at 2 DEC until 22 DEC
    "${R[@]}" copyto "$ROOT/GEMINI.md" "gd:${DRIVE_PREFIX}GEMINI.md"
    "${R[@]}" copy "$ROOT/prompts/gemini_skills" "gd:${DRIVE_PREFIX}_Channel/gemini_skills"
    [[ -z $pr ]] || echo "Wake-up goes to PR #$pr: subscribe this session to it (subscribe_pr_activity) now." >&2
    echo "Pushed: $url"
    echo "The Gemini pool picks it up within about 5 minutes (hourly at the latest). No email. See: $0 status $slug"
    ;;
  pull)
    dest=${2:-}
    python3 - "${R[@]}" -- "${DRIVE_PREFIX}${slug}" "$HAND" "$LOCAL" "$dest" "$TASKS" <<'PY'
import json, os, re, subprocess, sys, tempfile
i = sys.argv.index("--"); R = sys.argv[1:i]; folder, hand, local, dest, tasks = sys.argv[i + 1:]
want = dest if dest in tasks.split() else ""
dest = "" if want else dest
ls = subprocess.run(R + ["lsjson", "-R", "--max-depth", "3", "--files-only", f"gd:{folder}"],
                    capture_output=True, text=True)
items = json.loads(ls.stdout or "[]")
# each answer is judged against its own request: from_gemini_<task> against to_gemini_<task>.md, a plain from_gemini against
# the newest request (Gemini may save it as a Doc, or in the wrong sub-folder)
stem = lambda n, side: (re.match(side + r"_?(.*?)(?:_r\d+|_add\d+)?(?:\.\w+)*$", n, re.I) or [None, ""])[1]
reqs = {}
for f in items:
    if re.fullmatch(r"handoff/to_gemini.*\.md", f["Path"]):
        k = stem(f["Name"], "to_gemini"); reqs[k] = max(reqs.get(k, ""), f["ModTime"])
newest = max(reqs.values(), default="")
cands = []
for f in items:
    if not re.match(r"from_gemini", f["Name"], re.I) or "archive" in f["Path"]:
        continue
    k = stem(f["Name"], "from_gemini")
    if want and k not in (want, ""):
        continue
    if f["ModTime"] > (reqs.get(want if want and not k else k) or newest):
        cands.append(f)
cands.sort(key=lambda f: f["ModTime"])
if not cands:
    print(f"no answer in Drive {hand}/ newer than its request ({want or 'any task'}); see: scripts/gemini_handoff.sh status", file=sys.stderr)
    sys.exit(4)
f = cands[-1]
with tempfile.TemporaryDirectory() as t:
    r = subprocess.run(R + ["backend", "copyid", "gd:", f["ID"], t + "/"], capture_output=True, text=True)
    got = os.listdir(t)
    if not got:
        subprocess.run(R + ["copy", f"gd:{folder}/{f['Path']}", t], check=True)
        got = os.listdir(t)
    text = open(os.path.join(t, got[0]), encoding="utf-8", errors="replace").read().lstrip("\ufeff")
if f.get("Size", 0) < 0:  # a Google Doc: its Markdown export escapes punctuation ("\\---", "task\\_type") and pads lines
    text = "\n".join(re.sub(r"\\([-\\`*_{}\[\]()#+.!|>~=<])", r"\1", l).rstrip() for l in text.splitlines()) + "\n"
# front matter as written ("---" block) or as a Google Doc renders it (a bullet list, bold markers): read the keys
# from the first 20 lines either way
KEYS = ("repo", "slug", "task_type", "completed_ist", "verdict")
fm = {}
for line in text.splitlines()[:20]:
    m = re.match(r"^[\s*•-]*\**(\w+)\**:\**\s*(.+?)\s*$", line)
    if m and m.group(1) in KEYS and m.group(1) not in fm:
        fm[m.group(1)] = m.group(2).strip("* ")
    # all keys on one line, sometimes as a heading ("## repo: … task_type: cut-audit … verdict: …"; 27 NOV)
    for k, v in re.findall(r"\b(" + "|".join(KEYS) + r"):\s*([^\s*]+(?:\s+IST)?)", line):
        fm.setdefault(k, v)
task = fm.get("task_type", "reply").split("#")[0].strip()
out = dest or os.path.join(local, "review", f"gemini_{task}.md")
os.makedirs(os.path.dirname(out), exist_ok=True)
if os.path.exists(out) and open(out, encoding="utf-8").read() != text:  # keep every round of the conversation
    k = 1
    while os.path.exists(out[:-3] + f"_r{k}.md"):
        k += 1
    os.rename(out, out[:-3] + f"_r{k}.md")
open(out, "w", encoding="utf-8").write(text)
print(f"{f['Path']} ({f['ModTime']}) -> {out}")
print(f"verdict: {fm.get('verdict', '(none given)')}   completed: {fm.get('completed_ist', '?')}")
if fm.get("slug") and fm["slug"].strip() != os.path.basename(local):
    print(f"WARNING: reply is for slug {fm['slug']}", file=sys.stderr)
PY
    ;;
  status) "${R[@]}" lsjson --no-mimetype "gd:$HAND" | python3 -c '
import datetime as d,json,sys
for f in sorted(json.load(sys.stdin), key=lambda f: f["ModTime"]):
    t=d.datetime.fromisoformat(f["ModTime"].replace("Z","+00:00"))+d.timedelta(hours=5,minutes=30)
    print(t.strftime("%d %b %I:%M %p IST"), "", f["Name"], "(folder)" if f["IsDir"] else "")'
    RCLONE_CONFIG_GD_ROOT_FOLDER_ID=root "${R[@]}" cat gd:CAIIB/_gemini/pool/state.json 2>/dev/null | python3 -c '
import json,sys
st=json.load(sys.stdin); mine=[(k,h["g"]) for k,h in st["held"].items() if k.startswith(sys.argv[1]+"|") and "/"+sys.argv[2]+"/" in k]
print("pool:", ", ".join(f"{k.split(chr(124))[-1]} is with Gemini {g}" for k,g in mine) or "holds no job of this film now")' "$REPO" "$slug" ;;
  *) usage ;;
esac
