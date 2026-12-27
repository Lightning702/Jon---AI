from probe import *
from PIL import Image
from figurprobe import E
wer = sys.argv[1].split(',')
aus = sys.argv[2] if len(sys.argv) > 2 else 'laufprobe'
GEWEHR = dict(halt='sturmgewehr')
LAGEN = [
    (dict(vx=0, vz=5.5, **GEWEHR), .9, 0), (dict(vx=0, vz=7.4, sprint=True, **GEWEHR), .9, 0), (dict(vx=0, vz=7.4, sprint=True, **GEWEHR), 3.7, 0), (dict(vz=7.4, sprint=True, halt='hacke'), 3.9, 0),
    (dict(vz=9, rutscht=True, duck=True, **GEWEHR), 1.35, 0), (dict(vz=9, rutscht=True, duck=True, **GEWEHR), .4, 0), (dict(vz=9, rutscht=True, duck=True, zielt=True, **GEWEHR), .9, 0), (dict(vz=9, rutscht=True, duck=True, halt='hacke'), 1.2, 0),
    (dict(vz=4, duck=True, **GEWEHR), .9, 0), (dict(boden=False, vy=3, vz=6, sprint=True, **GEWEHR), .9, 0),
]
def f(g, d):
    g.evaluate("()=>{document.querySelector('#menue').style.opacity=0;const m=krone.menue;m.malen=()=>{}}")
    n, zeilen = 5, len(LAGEN) // 5
    B = Image.new('RGB', (330 * n, 430 * zeilen * len(wer)))
    for y, w in enumerate(wer):
        g.evaluate("(w)=>{const r=krone.raum,k=krone.menue.k.ausruestung;r.zeigen({...k,outfit:w,ruecken:'ruck_keins'},null);r.zieht=true;}", w)
        g.wait_for_function("krone.raum.figur&&krone.raum.figur.bereit", timeout=60000)
        for x, (z, dreh, st) in enumerate(LAGEN):
            b = raumbild(g, z, dreh, st, .9, 6.2)
            q = b.height * 330 / 430 / 2
            B.paste(b.crop((int(b.width / 2 - q), 0, int(b.width / 2 + q), b.height)).resize((330, 430)), (330 * (x % n), 430 * (y * zeilen + x // n)))
    B.save(S / (aus + '.png'))
if __name__ == '__main__': lauf(f, einst=E, groesse=(900, 700))
