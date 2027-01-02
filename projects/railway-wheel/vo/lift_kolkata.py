"""2 JAN 2027: the take says "Calcutta Metro" for "Kolkata Metro". No word is spliced in: ", or the Calcutta Metro" is lifted out
between two silences (152.50-153.70 s) and the same 1.20 s goes back as quiet after the sentence, so the film's timing stays.
Run once from the film folder on the original assets/vo/whl_film.wav."""
import json, pathlib, shutil
import numpy as np
from scipy.io import wavfile
f = pathlib.Path("assets/vo/whl_film.wav"); o = f.with_name("whl_film_before_lift.wav")
if not o.exists(): shutil.copy(f, o)
sr, x = wavfile.read(o); i = lambda t: int(t * sr)
A, B, E, k = i(152.50), i(153.70), i(155.95), int(.006 * sr)
fade = np.linspace(1, 0, k)
a, m, z = x[:A].astype(float), x[B:E].astype(float), x[E:]
a[-k:] *= fade; m[:k] *= fade[::-1]; m[-k:] *= fade
q = np.resize(np.concatenate([x[i(155.84):i(155.95)], x[i(155.84):i(155.95)][::-1]]), B - A).astype(float)
q[:k] *= fade[::-1]; q[-k:] *= fade
y = np.concatenate([a, m, q, z.astype(float)]); assert len(y) == len(x)
wavfile.write(f, sr, np.clip(np.round(y), -32768, 32767).astype(x.dtype) if x.dtype != np.float32 else y.astype(np.float32))
p = pathlib.Path("vo/timing_film.json"); T = json.loads(p.read_text())
if any(w["w"] == "Kolkata" for w in T["words"]):
    d = round(1.2 * T["fps"]); s = T["sentences"][47]
    W = []
    for w in T["words"]:
        if w["s"] == 47:
            if w["w"] in ("or", "the", "Kolkata", "Metro,"): continue
            if w["f0"] > 153.7 * 60:
                for key in ("f0", "f1"): w[key] -= d
        W.append(w)
    T["words"] = W; s["f1"] -= d
    for key in ("text", "spoken"): s[key] = s[key].replace(" or the Kolkata Metro,", "")
    p.write_text(json.dumps(T, ensure_ascii=False))
