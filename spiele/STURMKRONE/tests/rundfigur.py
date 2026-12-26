from probe import *
from PIL import Image
from figurprobe import E
wer = sys.argv[1].split(',')
aus = sys.argv[2] if len(sys.argv) > 2 else 'rund'
BLICK = [(0.35, 1.0, 0.95), (3.5, 1.0, 0.95), (0.25, 0.36, 1.62), (1.35, 0.42, 1.55)]


def f(g, d):
    g.evaluate("()=>{document.querySelector('#menue').style.opacity=0;const m=krone.menue;m.malen=()=>{}}")
    B = Image.new('RGB', (330 * len(BLICK), 470 * len(wer)))
    for y, w in enumerate(wer):
        g.evaluate("(w)=>{const r=krone.raum,k=krone.menue.k.ausruestung;r.zeigen({...k,outfit:w,ruecken:'ruck_keins'},null);r.zieht=true;}", w)
        g.wait_for_function("krone.raum.figur&&krone.raum.figur.bereit", timeout=60000)
        for x, (dreh, zoom, mitte) in enumerate(BLICK):
            g.evaluate("([d,z,m])=>{const r=krone.raum;r.dreh=d;r.zoom=z;r.mitte.y=m;r.ist=undefined;r.my=undefined;r.vs=0;r.figur.setzeStufe(0)}", [dreh, zoom, mitte])
            time.sleep(1.3)
            p = S / 'rf.png'
            g.screenshot(path=str(p), timeout=120000)
            b = Image.open(p).convert('RGB')
            m = b.width / 2
            h = b.height
            q = h * 330 / 470 / 2
            B.paste(b.crop((int(m - q), 0, int(m + q), h)).resize((330, 470)), (330 * x, 470 * y))
    B.save(S / f'{aus}.png')
    print('Bild', aus)


lauf(f, einst=E, groesse=(1280, 760))
