import subprocess
from probe import *
from matchprobe_z import E1
from PIL import Image
SAETZE = {
    'kaiser': dict(outfit='sturmkaiser', ruecken='ruck_kristallkern', waffenlack='lack_sturm', picke='picke_blitz', gleiter='gleiter_rabe', landung='land_donner', schuhe='schuh_eigene'),
    'fuchs': dict(outfit='donnerfuchs', ruecken='ruck_drachenei', waffenlack='lack_amethyst', picke='picke_feder', gleiter='gleiter_doppeldecker', landung='land_donner', schuhe='schuh_eigene'),
    'rekrut': dict(outfit='rekrut', ruecken='ruck_laterne', waffenlack='lack_amethyst', picke='picke_blitz', gleiter='gleiter_rabe', landung='land_blitz', schuhe='schuh_glut'),
}
name = sys.argv[1]
tracht = {k: v for k, v in SAETZE[name].items() if v != 'schuh_eigene'}
os.environ['TRACHT'] = json.dumps(tracht)
alt = subprocess.Popen
def neu(a, **k):
    a[1] = str(W / 'tests' / 'trachtserver.mjs')
    return alt(a, **k)
subprocess.Popen = neu
def f(g, d):
    l = []
    def b(n, k=(300, 225, 1080, 810)):
        p = S / f't_{name}_{n}.png'; g.screenshot(path=str(p), timeout=60000); l.append(Image.open(p).crop(k))
    print(g.evaluate('krone.menue.k.ausruestung'))
    g.click('[data-tu=los]'); g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=90000); time.sleep(1.5)
    if g.evaluate("krone.spiel.k.modus") != 'fuss':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.5}"); g.keyboard.press('Space', delay=150); g.keyboard.down('KeyW')
        g.wait_for_function("krone.spiel.k.gleiter", timeout=60000); time.sleep(1); b('gleiter', (330, 90, 1110, 675))
        g.evaluate("()=>{window.gel=0;window.gi=setInterval(()=>{if(krone.spiel.k.modus==='fuss'&&!window.gel){window.gel=performance.now()}},8)}")
        g.wait_for_function("window.gel", timeout=60000); g.keyboard.up('KeyW'); b('landung')
    g.evaluate("()=>{krone.spiel.neig=-.08}"); time.sleep(.8); g.keyboard.press('KeyF'); time.sleep(.5); b('picke')
    g.keyboard.press('Digit1'); time.sleep(.6); b('waffe')
    g.mouse.down(button='right'); time.sleep(.6); b('zielt'); g.mouse.up(button='right')
    g.keyboard.down('KeyA'); time.sleep(.5); b('seite'); g.keyboard.up('KeyA')
    B = Image.new('RGB', (780 * 3, 585 * 2))
    for i, x in enumerate(l[:6]): B.paste(x, (780 * (i % 3), 585 * (i // 3)))
    B.thumbnail((1560, 780)); B.save(S / f'tracht_{name}.png'); print('TRACHT GUT', name, len(l))
lauf(f, einst={**E1, 'modus': 'uebung'})
