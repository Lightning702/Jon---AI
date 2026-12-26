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
| G oder M4 | Eigenes Bauteil bearbeiten: einmal drücken, Felder auswählen, loslassen übernimmt. Rechtsklick setzt zurück |
| B, M, Tab | Emotes, Karte, Inventar |

## Bearbeiten

| Bauteil | So geht es |
|---|---|
| Wand | Neun Felder: anklicken oder darüberziehen öffnet sie. Mitte und unten ergibt eine Tür, die Mitte ein Fenster. Die übrigen Felder müssen sich berühren. |
| Boden, Dach | Vier Viertel, mindestens eines bleibt stehen. |
| Treppe | Den Weg nach oben ziehen: zwei Felder schmale Treppe, drei Ecktreppe, vier Wendetreppe. R dreht. |

Server und Client teilen die Regeln in `gemeinsam/umbau.js`.

Jede Taste und die Kamera lassen sich in den Einstellungen ändern. Dort lässt sich auch einstellen,
dass Bearbeiten erst mit einem zweiten Druck auf G übernommen wird.

## Spielpass

30 Stufen zu je 400 EP für 1000 Punkte aus dem Spiel. Auf jeder fünften Stufe liegt ein Skin. EP gibt
es in jedem gewerteten Match für Zeit, Platz, Ausschaltungen, Splitter und befreite Orte, dazu 150 EP
je Tagesaufgabe. EP zählen auch ohne Spielpass, beim Kauf kommt alles Erreichte sofort dazu. Was im
Spielpass liegt, gibt es nicht im Item-Shop.

Die Regeln und die Belegung stehen in `gemeinsam/spielpass.js`.

## Entwicklerbereich

Der Server legt beim ersten Start einen Einmalcode in seinen Datenordner. Wer ihn unter „Entwickler“
einlöst, bestimmt, was im Item-Shop ist und was auf welcher Stufe des Spielpasses liegt, ändert Name
und Preis und beginnt eine neue Saison. Das gilt für alle, die auf diesem Server spielen. Läuft das
Spiel aus dem Projektordner, schreibt „Als Standard für alle übernehmen“ die Auswahl nach
`gemeinsam/angebot.json`. Sie gilt dann mit der nächsten Version für alle.

## Starten und bauen

Jon startet den Server selbst. Von Hand:

```
npm install
npm run bau
npm start
npm test
```

Die Modelle entstehen in Blender: `sh modelle/bau.sh figuren.py`, ebenso `saison.py`, `dinge.py`,
`welt.py`, `fahrzeuge.py` und `wagensaison.py`.

| Ordner | Inhalt |
|---|---|
| `client/` | Anzeige, Eingabe, Ton, Menüs |
| `server/` | Match, Bots, Konten, Shop, Spielpass, Kronenjagd |
| `gemeinsam/` | Regeln, die Server und Client teilen |
| `modelle/` | Blender-Skripte |
| `oeffentlich/` | Fertiger Bau |
| `tests/` | Prüfungen |

Modelle anderer Urheber stehen mit Lizenz in [QUELLEN.md](QUELLEN.md). Der technische Plan steht
in [docs/PLAN.md](docs/PLAN.md).
