# STURMKRONE

Battle Royale mit Bauen und einer eigenen Aufgabe: Eine Maschine hat den Sturm geweckt und die
Sturmkrone zerbrochen.

## Kronenjagd

Sammle drei Splitter, schmiede die Krone in Kronstadt und halte sie 90 Sekunden. Wer ausscheidet,
fliegt wieder ein. Mit jedem Sieg wird einer der elf Orte der Insel frei.

Weitere Modi: Kronenjagd Trupp, Solo, Duo, Trupp, 1 gegen 1, Schnelles Gefecht, Übungsinsel.
Gegen Bots oder gegen echte Spieler, die denselben Server im Netz erreichen.

## Steuerung

| Taste | Aktion |
|---|---|
| W A S D, Maus | Laufen, umsehen |
| Umschalt, Leertaste, Strg | Sprinten, springen und Gleiter, ducken und rutschen |
| Linksklick, Rechtsklick, R | Schießen, zielen, nachladen |
| F, 1 bis 5 | Spitzhacke, Waffen |
| E | Aufheben und benutzen |
| Q | Baumodus, darin Z Wand, T Boden, Feststelltaste Treppe, V Dach |
| G oder M4 | Eigenes Bauteil bearbeiten, nochmal G bestätigt, Rechtsklick setzt zurück |
| B, M, Tab | Emotes, Karte, Inventar |

## Bearbeiten

| Bauteil | So geht es |
|---|---|
| Wand | Neun Felder: anklicken oder darüberziehen öffnet sie. Mitte und unten ergibt eine Tür, die Mitte ein Fenster. Die übrigen Felder müssen sich berühren. |
| Boden, Dach | Vier Viertel, mindestens eines bleibt stehen. |
| Treppe | Den Weg nach oben ziehen: zwei Felder schmale Treppe, drei Ecktreppe, vier Wendetreppe. R dreht. |

Server und Client teilen die Regeln in `gemeinsam/umbau.js`.

Jede Taste und die Kamera lassen sich in den Einstellungen ändern.

## Starten und bauen

Jon startet den Server selbst. Von Hand:

```
npm install
npm run bau
npm start
npm test
```

Die Modelle entstehen in Blender: `sh modelle/bau.sh figuren.py`, ebenso `dinge.py`, `welt.py`
und `fahrzeuge.py`.

| Ordner | Inhalt |
|---|---|
| `client/` | Anzeige, Eingabe, Ton, Menüs |
| `server/` | Match, Bots, Konten, Shop, Kronenjagd |
| `gemeinsam/` | Regeln, die Server und Client teilen |
| `modelle/` | Blender-Skripte |
| `oeffentlich/` | Fertiger Bau |
| `tests/` | Prüfungen |

Modelle anderer Urheber stehen mit Lizenz in [QUELLEN.md](QUELLEN.md). Der technische Plan steht
in [docs/PLAN.md](docs/PLAN.md).
