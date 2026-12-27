from probe import *
E1 = {'fassung': 5, 'stufe': 'hoch', 'skala': 1, 'schatten': 2, 'sicht': 380, 'gras': 12000, 'texturen': 256, 'kanten': 'msaa', 'nachbearbeitung': True, 'partikel': 1, 'verdeckung': False, 'figuren': 2, 'detail': 1.4, 'automatik': False}
def f(g, d):
    g.screenshot(path=str(S / 'm1.png'))
    g.click('[data-seite=entwickler]'); g.fill('[name=ecode]', (d / 'entwickler-code.txt').read_text().strip()); g.click('form[data-f=entwickler] button'); time.sleep(.6)
    g.click('[data-dev=recht]'); time.sleep(.3); g.click('[data-tu=alles]'); time.sleep(.5)
    g.click('[data-seite=shop]'); time.sleep(.3); g.click('[data-ware=karminexo]'); time.sleep(1.6); g.screenshot(path=str(S / 'm2.png'))
    g.click('[data-seite=spind]'); g.click('[data-ware=felix]'); g.wait_for_selector('[data-tu=an][disabled]'); print('angezogen', g.evaluate("()=>krone.menue.k.ausruestung.outfit")); time.sleep(1.5); g.screenshot(path=str(S / 'm3.png'))
    g.click('[data-seite=regler]'); time.sleep(.8); g.screenshot(path=str(S / 'm4.png'))
lauf(f, einst=E1)
