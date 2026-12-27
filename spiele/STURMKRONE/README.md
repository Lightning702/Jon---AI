# STURMKRONE

Battle Royale mit Bauen und einer eigenen Aufgabe: Eine Maschine hat den Sturm geweckt und die
Sturmkrone zerbrochen.

## Kronenjagd

Sammle drei Splitter, schmiede die Krone in Kronstadt und halte sie 90 Sekunden. Wer ausscheidet,
fliegt wieder ein. Mit jedem Sieg wird einer der elf Orte der Insel frei.

Weitere Modi: Kronenjagd Trupp, Solo, Duo, Trupp, 1 gegen 1, Schnelles Gefecht, Übungsinsel,
Trainings-Map. Gegen Bots, mit Freunden über das Internet oder gegen echte Spieler, die denselben
Server im Netz erreichen.

## Trainings-Map

Waffen, Munition, Baustoffe und Ausdauer sind unendlich. Die Bots stehen still und wehren sich nicht.
Es gibt Schießstand, Nahkampf, Kastenkampf, Baufeld, Fuhrpark und Häuserkampf, dazu zwei Kurse mit
Zeitmessung fürs Bearbeiten und für die Bewegung. Das Arsenal öffnet mit Tab, am Handy über den
Rucksack.

## Freunde, Gruppen und Voicechat

Jede Person hat einen Freundescode. Wer befreundet ist, sieht, wer online ist, und lädt in die eigene
Gruppe ein. Beitreten geht auch mit Gruppencode oder Link, höchstens zu viert, und Jon und Browser
spielen zusammen. Im Voicechat hören sich nur Personen derselben Gruppe. Das Mikrofon ist aus, bis man
es einschaltet, gesprochen wird mit gehaltener Taste Y oder dauerhaft.

Wer die Gruppe leitet, führt das Match. Die anderen verbinden sich direkt über WebRTC. Zum Finden
dienen zwei öffentliche MQTT-Vermittler, die nur verschlüsselte Nachrichten sehen. Einen
Umleitungsserver gibt es nicht, deshalb kommt zwischen manchen Netzen keine Verbindung zustande.

## Steuerung

| Taste | Aktion |
|---|---|
| W A S D, Maus | Laufen, umsehen |
| Umschalt, Leertaste, Strg oder C | Sprinten, springen und Gleiter, ducken und im Sprint rutschen |
| Linksklick, Rechtsklick, R | Schießen, zielen, nachladen |
| F, 1 bis 5 | Spitzhacke, Waffen |
| E | Aufheben und benutzen |
| Q | Baumodus, darin Z Wand, T Boden, Feststelltaste Treppe, V Dach |
| G oder M4 | Eigenes Bauteil bearbeiten: einmal drücken, Felder auswählen, loslassen übernimmt. Rechtsklick setzt zurück |
| B, M, Tab | Emotes, Karte, Inventar |
| Y | Im Voicechat sprechen |

Auf Touchscreens erscheinen Stick und Knöpfe von selbst.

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

## Im Browser

Unter [getjon.info/sturmkrone](https://getjon.info/sturmkrone/) läuft dasselbe Spiel ohne eigenen
Server: Die Halle aus `server/` arbeitet dort als Worker im Browser, der Spielstand bleibt im Browser
gespeichert, und die Modelle sind auf etwa ein Viertel verkleinert.

`npm run bau` legt die fertigen Skripte in `web/fertig/` ab. `node web/auslegen.mjs` stellt daraus den
Ordner `website/sturmkrone/` zusammen, Netlify ruft das beim Veröffentlichen selbst auf.
`node tests/netzdienst.mjs` startet einen Testserver mit eigenem Vermittler.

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
| `web/` | Browser-Version |
| `modelle/` | Blender-Skripte |
| `oeffentlich/` | Fertiger Bau |
| `tests/` | Prüfungen |

Modelle anderer Urheber stehen mit Lizenz in [QUELLEN.md](QUELLEN.md). Der technische Plan steht
in [docs/PLAN.md](docs/PLAN.md).
