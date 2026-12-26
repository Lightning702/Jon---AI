# ECHO und AETHERIA

**by FelWorks**

Zwei Spiele in einem Programm, geschrieben in C++20 mit eigenem OpenGL-Renderer. Starten über
Jon (Werkzeuge → Spiele), mit `ECHO.bat` oder direkt mit `bin\ECHO.exe`.

## ECHO

3:07 Uhr. Die Klinik St. Elias ruft dich an. Sie ist seit neunzehn Jahren geschlossen, und die
Stimme am Telefon ist deine eigene. Du parkst oben auf dem Parkdeck und musst hinunter.

1. Taschenlampe von der Motorhaube nehmen, durch das Treppenhaus West auf die Station
2. Schlüsselkarte im Stationszimmer finden, damit geht das Treppenhaus Ost auf
3. Drei Sicherungen holen: OP 2, Blutbank, Kapelle. Dazu den Kellerschlüssel aus der Verwaltung
4. Im Keller die Sicherungen einsetzen, den Generator starten und das Telefon abheben
5. Mit dem Aufzug aufs Parkdeck und weg

Wer alle fünf Zettel gelesen hat, weiß am Telefon, was zu sagen ist, und sieht das zweite Ende.

**Schwester Hanna** ist blind. Sie hört Schritte, Türen und fallende Dinge und wiederholt deine
Schritte kurz nach dir. Schleichen hört sie fast nicht, Rennen durch die halbe Etage. In Spinden
kann man sich verstecken. **Die Verbundenen** bewegen sich nur, wenn du sie nicht ansiehst.
Dazu kommen 22 feste Schreckmomente, jeder einmal pro Spiel.

Das Spiel ist für eine Person. Es speichert selbst, beim Betreten einer Etage und bei jedem
wichtigen Fund, in `saves/klinik.txt`.

| Taste | Aktion |
|---|---|
| W A S D | Gehen |
| Umschalt | Rennen, laut |
| Strg oder C | Schleichen, leise |
| E oder Linksklick | Benutzen, nehmen, lesen, verstecken |
| F | Taschenlampe |
| R | Neue Batterien einlegen |
| H oder Tab | Aufgabe und Wegweiser zeigen |
| 1 bis 5 | Etage im Aufzug |
| Esc | Pause und Einstellungen |
| F11 | Vollbild |

In den Einstellungen: Mausempfindlichkeit, Lautstärke, Helligkeit, Grafik in vier Stufen,
Schwierigkeit (Geschichte, Normal, Albtraum) und Vollbild.

## AETHERIA

Offene Fantasy-Welt mit sieben Dörfern, Aufträgen, Kämpfen, Tag und Nacht und Koop zu zweit
über einen Freundschaftscode.

## Bauen

```
build.bat          Kompiliert das Spiel
build.bat clean    Kompiliert komplett neu
```

Braucht die Visual Studio Build Tools mit C++-Workload.

Die Modelle entstehen in Blender aus den Skripten in `werkzeug/`:

| Datei | Inhalt |
|---|---|
| `werkzeug/plan.py` | Räume, Türen, Möbel, Lampen und Marken, schreibt `modelle/krankenhaus.txt` |
| `werkzeug/einrichtung.py`, `technik.py`, `aussen.py` | Möbel, Geräte und alles vor dem Haus |
| `werkzeug/wesen.py` | Nachtschwester, Verbundene, Chirurg |
| `werkzeug/bauen.py` | Baut alles nach `modelle/echo.glb` |

`python spiele/felwerk/werkzeug/modell_packen.py echo` packt das Ergebnis in `modelle/echo.fwm`.

## Quellcode

| Ordner | Inhalt |
|---|---|
| `src/klinik/Plan.*` | Liest den Gebäudeplan |
| `src/klinik/Haus.*` | Baut Räume, Fassade, Parkdeck, Türen, Lampen, Wegsuche |
| `src/klinik/Wesen.*` | Bewegung und Haltungen der Kreaturen |
| `src/klinik/Klinik.*` | Ablauf, Gegnerin, Schreckmomente, Aufzug, Speichern |
| `src/klinik/Anzeige.cpp` | Startbildschirm, Menü, Einstellungen, Anzeige |
| `src/klinik/Pruefung.cpp` | Spielt das ganze Spiel automatisch durch |
| `src/aetheria/` | AETHERIA |
| `src/render`, `physics`, `audio`, `ui`, `net` | Gemeinsamer Unterbau |

## Startparameter

| Parameter | Wirkung |
|---|---|
| `-windowed` | Fenster statt Vollbild |
| `-preset 0..3` | Grafik erzwingen |
| `-play 0` / `-play 1` | Direkt ECHO oder AETHERIA |
| `-klinik` | ECHO automatisch durchspielen und prüfen |
| `-pruefen` | AETHERIA prüfen |
| `-ort "x y z blick neigung"` | ECHO an einer bestimmten Stelle zeigen |
| `-frames N -shot bild.png` | Nach N Bildern ein Bild speichern und beenden |
| `-nettest <host:port> [CODE]` | Koop-Verbindung von AETHERIA prüfen |
