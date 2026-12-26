import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent.parent / "STURMKRONE" / "modelle"))
from figuren import *


def strohhut():
    c = farbe("#e2be6c")
    m = dreher([(0.255, 1.735), (0.235, 1.716), (0.150, 1.722), (0.128, 1.730), (0.122, 1.790), (0.104, 1.835), (0.055, 1.856), (0, 1.860)], 44, c, "stoff", 0, 60, False)
    m.v[:, 1] += np.sin(np.arctan2(m.v[:, 0], m.v[:, 2]) * 2 + 1.2) * np.clip(np.hypot(m.v[:, 0], m.v[:, 2]) - 0.13, 0, 1) * 0.16
    u = m.kopie()
    u.f = u.f[:, ::-1]
    u.n = -u.n
    u.v[:, 1] -= 0.004
    m.plus(u)
    m.c *= np.where(np.sin(np.hypot(m.v[:, 0], m.v[:, 2]) * 620 + m.v[:, 1] * 420) > 0.2, 1.0, 0.86)[:, None]
    m.plus(dreher([(0.1305, 1.732), (0.1265, 1.770)], 44, "#c4463a", "stoff", 0, 60, False))
    m.v[:, 2] -= 0.006
    return kopfteil(m)


def latz(c):
    ob = oberteil("#d85a48", weite=1.16, saum=0.90, aermel="lang", c2="#b8432f", kragen="v", falten=0.004)
    s = Schneider(ob)
    s.besatz([(1.235 - i * 0.0335, -0.088 - 0.004 * i, 0.088 + 0.004 * i) for i in range(10)], c, "stoff", 0.009, 12)
    for v in (1, -1):
        s.besatz([(1.420 - i * 0.021, v * (0.093 - 0.002 * i) - 0.017, v * (0.093 - 0.002 * i) + 0.017) for i in range(10)], c, "stoff", 0.010, 5)
        s.knopf(0.076 * v, 1.222, "#d9b24c", 0.009, 0, (0, 0), "metall", 0.014)
    s.tasche(0, 1.135, 0.105, 0.085, dunkler(c, 0.92), dick=0.013)
    return s.fertig()


@rezept
def hof():
    blau = "#3f638f"
    return felix_basis() + [strohhut(), hals(HELL), haende(HELL), latz(blau), umlegekragen("#c04c3c", 0.028), hose(blau, weite=1.14, bund=0.985, falten=0.004), schuhe("hoch", "#3d7a4a", "#2c5a38", "#25382a")]


if __name__ == "__main__":
    fertigen("hof", hof(), str(HIER / "roh"))
