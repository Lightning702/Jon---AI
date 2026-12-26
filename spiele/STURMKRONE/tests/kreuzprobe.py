from probe import *
from matchprobe_z import E1
from PIL import Image
E1 = {**E1, 'modus': 'uebung', 'stufe': 'mittel', 'gras': 4500, 'schatten': 1, 'kanten': 'fxaa', 'sicht': 260, 'fps': False}
MASS = """()=>{const e=[...document.querySelectorAll('#kreuz i')].map(e=>e.getBoundingClientRect()),l=Math.min(...e.map(r=>r.left)),r=Math.max(...e.map(r=>r.right)),o=Math.min(...e.map(r=>r.top)),u=Math.max(...e.map(r=>r.bottom)),s=krone.spiel;
return{waffe:s.ich.slot?s.ich.inv[s.ich.slot-1]?.[0]:'hacke',b:+(r-l).toFixed(1),h:+(u-o).toFixed(1),mx:+((l+r)/2-innerWidth/2).toFixed(1),my:+((o+u)/2-innerHeight/2).toFixed(1),eckig:document.querySelector('#hud').classList.contains('eckig'),punkt:getComputedStyle(document.querySelector('#kreuz u')).display!=='none',fov:+s.kamera.fov.toFixed(1)}}"""
def f(g, d):
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(2)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(700, 400); time.sleep(.5)
    if g.evaluate("()=>krone.spiel.k.modus") != 'fuss':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-1.2}"); g.keyboard.press('Space', delay=150); g.keyboard.down('KeyW')
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000); g.keyboard.up('KeyW'); time.sleep(1)
    g.evaluate("()=>{krone.spiel.neig=-.04}"); time.sleep(.5)
    aus = {}
    def messen(n, bild=False):
        aus[n] = g.evaluate(MASS); print(n, aus[n])
        if bild:
            g.screenshot(path=str(S / f'kreuz_{n}.png')); b, h = g.viewport_size['width'] // 2, g.viewport_size['height'] // 2
            Image.open(S / f'kreuz_{n}.png').crop((b - 150, h - 100, b + 150, h + 100)).resize((900, 600), Image.NEAREST).save(S / f'kreuz_{n}_nah.png')
    def waffe(taste, art):
        g.keyboard.press(taste); g.wait_for_function("(a)=>krone.spiel.ich.inv[krone.spiel.ich.slot-1]?.[0]===a", arg=art, timeout=8000); g.wait_for_function("(e)=>document.querySelector('#hud').classList.contains('eckig')===e", arg=art != 'sturmgewehr', timeout=8000); time.sleep(.7)
    waffe('Digit3', 'schrotflinte'); messen('pumpe', True)
    g.mouse.down(button='right'); time.sleep(.9); messen('pumpe_zielt', True); g.mouse.up(button='right'); time.sleep(.7)
    def bewegt(n):
        g.keyboard.down('KeyW'); time.sleep(.7); messen(n + '_laeuft'); g.evaluate("()=>{window.gr=0;window.gu=setInterval(()=>{const r=[...document.querySelectorAll('#kreuz i')].map(e=>e.getBoundingClientRect());gr=Math.max(gr,Math.max(...r.map(q=>q.right))-Math.min(...r.map(q=>q.left)))},8)}")
        g.keyboard.press('Space', delay=250); time.sleep(.5); g.keyboard.up('KeyW'); aus[n + '_sprung'] = {**aus[n + '_laeuft'], 'b': g.evaluate('()=>{clearInterval(gu);return +gr.toFixed(1)}')}; aus[n + '_sprung']['h'] = aus[n + '_sprung']['b']; print(n + '_sprung', aus[n + '_sprung']['b']); time.sleep(.8)
    bewegt('pumpe')
    g.mouse.down(); time.sleep(.08); messen('pumpe_schuss'); g.mouse.up(); time.sleep(1)
    waffe('Digit4', 'raketenwerfer'); messen('rakete', True)
    g.mouse.down(button='right'); time.sleep(.9); messen('rakete_zielt', True); g.mouse.up(button='right'); time.sleep(.7)
    bewegt('rakete')
    waffe('Digit1', 'sturmgewehr'); messen('gewehr', True)
    h = g.viewport_size['height']
    assert aus['pumpe']['eckig'] and aus['rakete']['eckig'] and not aus['gewehr']['eckig']
    assert not aus['pumpe']['punkt'] and not aus['rakete']['punkt'] and aus['gewehr']['punkt']
    assert abs(aus['pumpe']['b'] / h - 42 / 1007) < .004, aus['pumpe']['b'] / h
    assert abs(aus['rakete']['b'] / h - 103 / 1007) < .004, aus['rakete']['b'] / h
    assert all(abs(x['b'] - x['h']) < 1.5 and abs(x['mx']) < 1.5 and abs(x['my']) < 1.5 for x in aus.values())
    assert aus['pumpe']['b'] < aus['pumpe_laeuft']['b'] and max(aus[n]['b'] for n in ('pumpe_laeuft', 'pumpe_sprung', 'pumpe_schuss')) < 1.45 * aus['pumpe']['b']
    assert aus['rakete_sprung']['b'] > 1.6 * aus['rakete']['b']
    print('KREUZ GUT')
if __name__ == '__main__': lauf(f, groesse=(1728, 1007), einst=E1)
