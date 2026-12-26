from probe import *
from PIL import Image
import sys
E = {'fassung': 4, 'stufe': 'maximal', 'skala': 1, 'schatten': 4, 'sicht': 700, 'gras': 0, 'texturen': 1024, 'kanten': 'msaa', 'nachbearbeitung': True, 'strahlen': False, 'spiegel': False, 'himmel': 1, 'partikel': 1, 'verdeckung': True, 'figuren': 4, 'detail': 5}
wer = sys.argv[1].split(','); nah = len(sys.argv) > 2 and sys.argv[2] == 'nah'; aus = sys.argv[3] if len(sys.argv) > 3 else 'f'
def f(g, d):
    g.evaluate("()=>{document.querySelector('#menue').style.opacity=0;const m=krone.menue;m.malen=()=>{}}")
    l = []
    for w in wer:
        g.evaluate("([w,n])=>{const r=krone.raum,k=krone.menue.k.ausruestung;r.zeigen({...k,outfit:w},null);r.dreh=.35;r.zoom=n?.5:1;if(n)r.mitte.y=1.3;}", [w, nah])
        time.sleep(3.2); p = S / f'{aus}_{w}.png'; g.screenshot(path=str(p), timeout=120000)
        b = Image.open(p); m = b.width / 2; q = 270 if not nah else 330; l.append(b.crop((int(m - q + 60), 40, int(m + q + 60), b.height)))
    B = Image.new('RGB', (sum(x.width for x in l), l[0].height)); x = 0
    for i in l: B.paste(i, (x, 0)); x += i.width
    B.save(S / f'{aus}.png')
if __name__ == '__main__': lauf(f, einst=E, groesse=(1280, 760))
