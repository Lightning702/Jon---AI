import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import einrichtung
import technik
import aussen
from formen import BAU, ROH, argumente, glb, np, verschatten

GRENZE = {"hochhaus": 0, "zaun": 0, "antenne": 0, "lampe_glut": 0, "lampe_wand_glut": 0, "fenster_licht": 0, "schild_a": 0, "schild_b": 0}

if __name__ == "__main__":
    wahl = argumente()
    netze = {}
    for n, fn in BAU.items():
        if wahl and n not in wahl:
            continue
        m = fn()
        gross = float(np.ptp(m.v, axis=0).max())
        if GRENZE.get(n, 1):
            verschatten(m, min(0.45, gross * 0.35), 0.8, None, 14)
        netze[n] = m
        print(n, len(m.f), np.round(m.v.min(0), 2).tolist(), np.round(m.v.max(0), 2).tolist(), flush=True)
    glb(ROH / ("echo.glb" if not wahl else "echo_probe.glb"), netze)
