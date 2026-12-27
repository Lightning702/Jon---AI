from probe import *
ALT, T0 = subprocess.Popen, time.time()
subprocess.Popen = lambda a, **k: ALT([a[0], str(W / 'tests' / 'bauserver.mjs')] + a[2:], **k)
from matchprobe_z import E1
E1 = {**E1, 'modus': 'uebung', 'stufe': 'niedrig', 'skala': 1, 'gras': 0, 'sicht': 160, 'schatten': 1, 'kanten': 'fxaa', 'nachbearbeitung': False, 'fassung': 5}
STAND = "()=>{const s=krone.spiel,k=s.k;return{y:+k.y.toFixed(2),zelle:[Math.floor(k.x/4)*4+2,Math.floor(k.z/4)*4+2],boden:k.boden,bau:s.bau,ort:s.bauort&&[s.bauort.x,s.bauort.y,s.bauort.z,s.bauort.hoch||0],gut:s.baugut,holz:s.ich?.mat[0],rampen:[...s.plan.values()].filter(t=>t.form==='rampe').length}}"


def landen(g):
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000)
    time.sleep(1.2)
    if not g.evaluate("()=>!!document.pointerLockElement"):
        g.mouse.click(700, 400)
        time.sleep(.4)
    if g.evaluate("()=>krone.spiel.k.modus") == 'luft':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}")
        g.keyboard.press('Space', delay=150)
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000)
    time.sleep(1.2)


def f(g, d):
    b = lambda n: g.screenshot(path=str(S / (n + '.png')))
    landen(g)
    print(round(time.time() - T0), g.evaluate(STAND))
    for i, n in ((3, 'flinte'), (1, 'gewehr')):
        g.keyboard.press(f'Digit{i}')
        time.sleep(.7)
        g.evaluate("()=>{krone.spiel.neig=-.05}")
        time.sleep(.2)
        b('h_' + n)
        print(n, g.evaluate("()=>[document.querySelector('#hud').className,document.querySelector('#kreuz').style.getPropertyValue('--sp')]"))
    g.evaluate("()=>{krone.spiel.gier=0;krone.spiel.neig=-.9}")
    g.keyboard.press('CapsLock')
    time.sleep(.3)
    start = g.evaluate(STAND)
    print('Treppe gewählt', start)
    for n in range(5):
        g.keyboard.down('Space')
        time.sleep(.22)
        g.mouse.down()
        time.sleep(.06)
        g.mouse.up()
        g.keyboard.up('Space')
        time.sleep(.12)
        if n in (0, 1):
            b(f'h_sprung{n}')
        time.sleep(.5)
        print(n, g.evaluate(STAND))
    ende = g.evaluate(STAND)
    b('h_oben')
    print('HOCHBAU', 'GUT' if ende['y'] - start['y'] > 10 and ende['zelle'] == start['zelle'] else 'FEHLER')


if __name__ == '__main__':
    lauf(f, (1280, 720), einst=E1)
