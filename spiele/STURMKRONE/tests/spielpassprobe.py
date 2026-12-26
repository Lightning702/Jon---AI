import subprocess
from probe import *
TEIL = sys.argv[1] if len(sys.argv) > 1 else 'spieler'
MASS = tuple(int(x) for x in sys.argv[2].split('x')) if len(sys.argv) > 2 else (1440, 810)
alt = subprocess.Popen
def neu(a, **k):
    a[1] = str(W / 'tests' / 'passserver.mjs')
    return alt(a, **k)
subprocess.Popen = neu
def k(g): return g.evaluate("()=>{const k=krone.menue.k;return{punkte:k.punkte,da:k.pass.da,ep:k.pass.ep,besitz:k.besitz.length,nicht:k.nicht.length,preis:k.pass.preis,stufen:k.pass.stufen,entw:k.entwickler}}")
def bild(g, n, w=1.2): time.sleep(w); g.screenshot(path=str(S / f'{n}.png'))
def ueber(g): return g.evaluate("""()=>{const l=[];for(const e of document.querySelectorAll('#menue *')){const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1)l.push(e.tagName+'.'+e.className+' '+Math.round(r.right))}const h=document.querySelector('#menue header');return{rechts:l.slice(0,5),kopf:h.scrollWidth-h.clientWidth}}""")
def spieler(g, d):
    print('Start', {x: y for x, y in k(g).items() if x != 'stufen'}, ueber(g)); bild(g, 'p1_start')
    g.click('header [data-seite=spielpass]'); bild(g, 'p2_pass', 2.5); print('Pass', ueber(g))
    g.click('.passreihe .passteil:nth-child(8)'); bild(g, 'p3_rad', 2)
    vor = k(g); g.click('[data-tu=passkaufen]'); g.wait_for_function('krone.menue.k.pass.da'); bild(g, 'p4_gekauft', .7); nach = k(g)
    assert nach['punkte'] == vor['punkte'] - 1000 + 200 and nach['besitz'] == vor['besitz'] + 8, (vor['punkte'], vor['besitz'], nach['punkte'], nach['besitz'])
    g.click('.passreihe .passteil:nth-child(5)'); time.sleep(.4); g.click('.detail [data-tu=an]'); g.wait_for_function("krone.menue.k.ausruestung.outfit==='donnerfuchs'"); bild(g, 'p5_an', 1.6)
    g.click('.passreihe .passteil:nth-child(30)'); time.sleep(.3); print('Detail', g.inner_text('.detail').replace('\n', ' | '))
    g.click('header [data-seite=shop]'); time.sleep(.3); print('Shop hat Exklusives:', g.evaluate("[...document.querySelectorAll('.kachel')].some(e=>krone.menue.k.pass.stufen.includes(e.dataset.ware))")); bild(g, 'p6_shop')
    g.click('header [data-seite=sammlung]'); time.sleep(.3); g.click('.kachel[data-ware=sturmkaiser]'); bild(g, 'p7_sammlung', 1.8); g.click('[data-zumpass]'); time.sleep(.3)
    print('Zum Pass', g.evaluate("[krone.menue.seite,krone.menue.probe]"))
def entwickler(g, d):
    g.click('header [data-seite=entwickler]'); bild(g, 'e1_code')
    g.fill('[name=ecode]', (d / 'entwickler-code.txt').read_text().strip()); g.click('[data-f=entwickler] button'); g.wait_for_function('krone.menue.k.entwickler'); bild(g, 'e2_shop'); print('Entwickler', ueber(g))
    w = g.evaluate("document.querySelector('.schalter[data-shop]').dataset.shop"); vor = k(g)['nicht']
    g.click(f'[data-shop={w}]'); g.wait_for_function("(w)=>krone.menue.k.nicht.includes(w)", arg=w); assert k(g)['nicht'] == vor + 1
    g.click(f'[data-shop={w}]'); g.wait_for_function("(w)=>!krone.menue.k.nicht.includes(w)", arg=w)
    g.click('[data-shopalle="0"]'); time.sleep(.3); bild(g, 'e3_raus', .5); print('nach alle raus', k(g)['nicht'])
    g.click('[data-frage=shop]'); time.sleep(.2); g.click('[data-sicher=shop]'); time.sleep(.3); assert k(g)['nicht'] == vor
    g.click('[data-dev=pass]'); bild(g, 'e4_pass')
    g.click('[data-devstufe="8"]'); time.sleep(.3); g.click('[data-belohnung="500"]'); g.wait_for_function('krone.menue.k.pass.stufen[8]===500')
    g.click('[data-kat=picke]'); time.sleep(.2); g.click('[data-belohnung=picke_eis]'); g.wait_for_function("krone.menue.k.pass.stufen[8]==='picke_eis'"); assert 'picke_eis' in g.evaluate('krone.menue.k.nicht'); bild(g, 'e5_stufe', 1)
    g.fill('[name=ptitel]', 'Saison 2 · Probe'); g.fill('[name=ppreis]', '1500'); g.evaluate('krone.menue.malen()'); assert g.input_value('[name=ptitel]') == 'Saison 2 · Probe' and g.input_value('[name=ppreis]') == '1500'; g.click('[data-f=pass] button'); g.wait_for_function('krone.menue.k.pass.preis===1500')
    g.click('[data-passan]'); g.wait_for_function('!krone.menue.k.pass.an'); g.click('[data-passan]'); g.wait_for_function('krone.menue.k.pass.an')
    g.click('[data-frage=saison]'); bild(g, 'e6_frage', .3); g.click('[data-sicher=saison]'); g.wait_for_function('krone.menue.k.pass.ep===0')
    g.click('[data-frage=pass]'); time.sleep(.2); g.click('[data-sicher=pass]'); g.wait_for_function('krone.menue.k.pass.preis===1000'); time.sleep(.3); assert g.input_value('[name=ppreis]') == '1000'
    print('Projektordner', g.evaluate('krone.menue.k.fuerAlle')); print({x: y for x, y in k(g).items() if x != 'stufen'})
def f(g, d):
    globals()[TEIL](g, d)
    print('SPIELPASS GUT', TEIL)
lauf(f, MASS)
