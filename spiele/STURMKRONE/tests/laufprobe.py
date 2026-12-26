from probe import *
from PIL import Image
from figurprobe import E
wer = sys.argv[1].split(',')
LAGEN = [(dict(vx=0, vz=6, sprint=True, halt='sturmgewehr'), .9, 0), (dict(halt='sturmgewehr', zielt=True, schiesst=True), .5, 0), (dict(vz=4, halt='pistole'), 2.7, 0), (dict(duck=True, halt='schrotflinte', zielt=True), 5.4, 0), (dict(boden=False, vy=3), .5, 1), (dict(emote='_'), .4, 2)]
def f(g, d):
    g.evaluate("()=>{document.querySelector('#menue').style.opacity=0;const m=krone.menue;m.malen=()=>{}}")
    B = Image.new('RGB', (300 * len(LAGEN), 400 * len(wer)))
    for y, w in enumerate(wer):
        g.evaluate("(w)=>{const r=krone.raum,k=krone.menue.k.ausruestung;r.zeigen({...k,outfit:w,ruecken:'ruck_rucksack'},null);r.zieht=true;}", w); time.sleep(2.5)
        for x, (z, dreh, st) in enumerate(LAGEN):
            g.evaluate("([z,q,s])=>{const r=krone.raum;r.zustand={boden:true,halt:null,...z};if(z.emote)r.zustand.emote=(krone.menue.k.ausruestung.emotes||[]).find(Boolean)||'tanz';r.dreh=q;r.figur.setzeStufe(s)}", [z, dreh, st]); time.sleep(.75)
            p = S / 'lp.png'; g.screenshot(path=str(p), timeout=120000)
            b = Image.open(p); B.paste(b.crop((430, 60, 910, 700)).resize((300, 400)), (300 * x, 400 * y))
    B.save(S / 'laufprobe.png')
lauf(f, einst=E, groesse=(1280, 760))
