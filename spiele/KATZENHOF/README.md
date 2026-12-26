# Katzenhof

Ein gemütliches Hofspiel in 3D. Jon liefert es selbst aus, es braucht kein Netz und keine Installation.

Lene ist ans Meer gezogen, das Feuer ist aus, und ihre sechs Katzen sind fort. Du bringst sie heim:

1. Katzenminze und Goldweizen säen, gießen und ernten.
2. Am Holzstapel aus je einer Minze und einem Weizen zwei Portionen Futter machen.
3. Jeder Katze ihren Tageswunsch erfüllen. Jeder Wunsch bringt ein Herz.
4. Ernte und Futter am Marktstand verkaufen. Die Kasse gibt höchstens 12 Münzen am Tag her.
5. Zaun, Brunnen, Scheune, Beet und Feuerstelle aufbauen. Jeder Bau hilft dir und lockt eine Katze an.
6. Bei drei Herzen führt dich die Katze zu einer vergrabenen Seite aus Lenes Hofbuch.
7. Mit sechs Seiten beginnt an der Feuerstelle das Fest. Danach spielst du einfach weiter.

Der Tag endet erst, wenn du schlafen gehst. Man kann nicht verlieren.

## Steuerung

| Taste | Was passiert |
|---|---|
| WASD oder Pfeile, Umschalt | laufen, rennen |
| Maus ziehen, Mausrad | umsehen, näher und weiter |
| E oder Klick | benutzen, halten geht auch |
| 1 / 2 / 3 / 4 | Hacke, Samen, Gießkanne, Hand |
| 2 noch einmal | zwischen Minze und Weizen wechseln |
| Leertaste | schlafen |
| Tab | Aufbauen, Katzen, Hofbuch |
| Esc | Pause, Grafik, Lautstärke |

## Technik

- `client/stand.js` enthält alle Regeln ohne Grafik, `tests/stand.test.js` prüft sie.
- `client/` enthält Hof, Katzen, Tageslauf, Klang und Oberfläche mit Three.js.
- `modelle/hof.py` und `modelle/figur.py` bauen die 3D-Modelle in Blender. Die Katzen kommen aus `../felwerk/modelle/tiere.py`, Bäume und Steine aus STURMKRONE. Alle Modelle sind selbst gebaut.
- `node bau.mjs` packt Code und Modelle in eine einzige Datei: `backend/app/static/katzenhof.html`.
- `node --test tests/*.test.js` prüft die Regeln, `python tests/spielen.py` spielt den Anfang im echten Browser, `python tests/rundgang.py` macht Bilder.

Der Spielstand liegt im Browser unter `katzenhof`. Spielstände der alten 2D-Fassung werden übernommen.
