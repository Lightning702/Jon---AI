# STURMKRONE – technischer Gesamtplan

## Engine-Entscheidung

| Kriterium | Unreal 5 | Unity 6 | Three.js + Node |
|---|---|---|---|
| Grafik | am stärksten | sehr gut | gut, eigener Stoff-Shader und Blender-Modelle |
| Leistung auf der Zielhardware (Intel UHD 620, 8 GB) | unbrauchbar | grenzwertig | gut skalierbar über vier Stufen |
| Mehrspieler | sehr gut | gut, viel Zusatzarbeit | gleiche Simulation auf Server und Client |
| Aufwand | nicht installiert, > 60 GB | lange Importe | Bau in Sekunden |
| Erweiterbarkeit | hoch | hoch | hoch, reine Module |

Gewählt: **Three.js mit autoritativem Node-Server**. Die Bewegungs-, Bau- und
Fahrzeugregeln liegen in `gemeinsam/` und laufen unverändert auf beiden Seiten. Dadurch
stimmt die Vorhersage im Client mit dem Server überein.

## Ordner

| Ordner | Aufgabe |
|---|---|
| `modelle/` | Blender-Skripte, erzeugen alle GLB-Dateien |
| `gemeinsam/` | Regeln und Daten ohne Anzeige und ohne Netz |
| `server/` | Konten, Datenbank, Shop, Matchmaking, Match, Bots, Sturm |
| `client/` | Netz, Eingabe, Szene, Oberfläche, Ton |
| `oeffentlich/` | fertiger Bau, wird vom Server ausgeliefert |
| `tests/` | Prüfungen für Regeln, Server und Netz |

## Architektur

- Server simuliert mit 20 Hz und ist allein zuständig für Position, Schaden, Beute, Bauten,
  Sturm, Bots und Punkte. Der Client schickt nur Eingaben.
- Der Client sagt die eigene Bewegung voraus und spielt unbestätigte Eingaben nach.
  Andere Teilnehmer werden 100 ms verzögert interpoliert.
- Jeder Client bekommt nur, was in seiner Nähe ist. Entfernte Teilnehmer kommen seltener.
- Treffer prüft der Server gegen die Position, die der Schütze gesehen hat.
- Offline-Spiel ist dasselbe Match auf dem eigenen Rechner, aufgefüllt mit Bots.
- Bots haben drei Denkstufen: nah am Spieler voll, mittel seltener, fern vereinfacht.
- Entwicklerrecht steht nur in der Serverdatenbank. Freischalten geht mit einem
  Einmalcode, den der Server in seinen Datenordner schreibt.

## Phasen

1. Welt, Figur, Kamera, Animation, Spitzhacke, Bauen, Grafikmenü
2. Kisten, Beute, Waffen, Inventar
3. Sturm, 99 Bots
4. Punkte, Shop, Spind, Speicherung, Entwicklerkonto
5. Konten, Lobby, Matchmaking, 100 Teilnehmer
6. Eigene Figuren, weitere Skins, Feinschliff, Leistung
