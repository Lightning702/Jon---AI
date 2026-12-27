<div align="center">

![Jon und Mini Jon](docs/img/jon-banner.png)

# Jon — KI-Desktop-Assistent

**Ein Assistent, der nicht nur redet, sondern deinen PC wirklich bedient.**

**Neu in 4.67.3:** STURMKRONE läuft jetzt auch im Browser, am PC, Tablet und Handy: [getjon.info/sturmkrone](https://getjon.info/sturmkrone/). Dazu kommen Freundesliste, Gruppen über das Internet und Voicechat, eine Trainings-Map mit unendlich allem, Rutschen mit Strg, Hochziehen an Kanten und Bauen ohne Verzögerung. Durch Wände kommt niemand mehr, und bei Pumpen landen alle Kugeln im kleinen Viereck.

**Neu in 4.67.1:** STURMKRONE hat jetzt einen Spielpass. Für 1000 Punkte aus dem Spiel gibt es auf 30 Stufen sechs exklusive Skins und dazu Emotes, Fahrzeuge, Gleiter und mehr. Nichts davon steht im Item-Shop. Mit dem Entwicklercode bestimmst du selbst, was im Shop und im Spielpass ist. Außerdem fehlen Inventar und Fadenkreuz nicht mehr, Bearbeiten braucht nur noch einen Druck auf G, und die Bots verteilen sich besser und bauen selbst.

**Neu in 4.66.9:** STURMKRONE, ein neues Battle Royale mit Bauen und Bearbeiten: Fenster, Türen, Bodenlöcher und Wendeltreppen, dazu die Kronenjagd, 1 gegen 1, Fahrzeuge und eigene Outfits. ECHO ist ein ganz neues Horrorspiel in einer verlassenen Klinik, die Blockwelt, STARFALL, AETHERIA und der Katzenhof sind grundlegend überarbeitet.

**Neu in 4.66.8:** Ollama-Modelle direkt vom USB-Stick: In den Einstellungen unter Ollama das Laufwerk wählen, zum Beispiel D:\, und Jon zeigt alle Modelle darauf – ohne sie auf den PC zu kopieren, auch einzelne .gguf-Dateien. Dazu sieben neue Bild-KIs im Studio (ComfyUI, AI Horde, Hugging Face, Black Forest Labs, xAI Grok, Ideogram, Recraft, DeepInfra) und ein Unzensiert-Schalter, der für die ganze App samt Terminal gilt.

**Neu in 4.66.4:** Telegram hängt nicht mehr: Antwortet ein Modell gar nicht, nimmt Jon nach spätestens 30 Sekunden ein anderes, statt bis zu fünf Minuten zu warten. „Wie spät ist es in Tokio?“ beantwortet er sofort, und ein hängendes Bildmodell in den Einstellungen bremst das Ansehen von Bildern nicht mehr aus.

**Neu in 4.66.3:** Jon klickt auf Zuruf jetzt auf allen Bildschirmen, nicht nur dort, wo Jon offen ist. Steht ein Knopf mehrfach da, fragt er nach oder versteht „oben rechts“ und „den zweiten“. Bilder ansehen dauert 10 bis 15 Sekunden statt bis zu zwei Minuten, Videos versteht er mit Ton, und Word-Dokumente bekommen keine leeren Seiten mehr.

**Neu in 4.66.2:** Jon bleibt erreichbar: Ein kurzer Netzwerkabbruch beim Verbindungsaufbau hat bisher den Hauptport dauerhaft geschlossen, die App verlor dann die Verbindung zum Backend. Jetzt nimmt Jon einfach weiter Verbindungen an.

**Neu in 4.66.1:** Telegram antwortet wieder in 2 bis 5 Sekunden: Für Text nimmt Jon das schnelle Modell, Muse Glimmer nur noch für Bilder, und ein ausgeschalteter FelWorks-Server bremst das Ausweichen nicht mehr aus.

**Neu in 4.65.9:** Der Terminal-Harness `jonh` funktioniert jetzt immer ohne Schlüssel: Ist FelWorks nicht erreichbar, nimmt er von selbst einen freien Ersatz. Word-Dokumente bekommen echte Tabellen, Seitenumbrüche und Fettdruck, und bei Bewerbungen erfindet Jon keine Angaben mehr, sondern setzt Platzhalter. Dazu: Telegram antwortet sofort, „Klick auf Start“ klappt in 2 s, und Präsentationen bekommen geprüfte Fotos.

**Jon aktualisieren, ohne etwas zu verlieren:** Doppelklick auf `jon-aktualisieren.bat` im Jon-Ordner. Deine eigenen Dateien und Änderungen bleiben erhalten; ändert die neue Version eine Datei, die du selbst bearbeitet hast, bricht das Update ab, ohne etwas anzufassen.

[![Version](https://img.shields.io/badge/Version-4.67.3-d4af37?style=for-the-badge&labelColor=0b0b0f)](CHANGELOG.md)
[![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4?style=for-the-badge&labelColor=0b0b0f&logo=windows&logoColor=white)](https://getjon.info)
[![Lizenz](https://img.shields.io/badge/Lizenz-MIT-8fd05a?style=for-the-badge&labelColor=0b0b0f)](LICENSE)
[![Herausgeber](https://img.shields.io/badge/Herausgeber-FelWorks-f5d67b?style=for-the-badge&labelColor=0b0b0f)](https://getjon.info)

[![Jon-Setup.exe herunterladen](https://img.shields.io/badge/Jon--Setup.exe-Installer-d4af37?style=for-the-badge&labelColor=0b0b0f)](https://github.com/Lightning702/Jon---AI/releases/latest/download/Jon-Setup.exe)
[![Portable ZIP](https://img.shields.io/badge/Jon--Windows.zip-portabel-9a7b1f?style=for-the-badge&labelColor=0b0b0f)](https://github.com/Lightning702/Jon---AI/releases/latest/download/Jon-Windows.zip)
[![Website](https://img.shields.io/badge/getjon.info-Website-3a2f8f?style=for-the-badge&labelColor=0b0b0f)](https://getjon.info)

[English version](README.en.md) · [Changelog](CHANGELOG.md) · [Spiele](#spiele--online-koop) · [Setup](#setup)

</div>

---

Jon ist ein moderner KI-Desktop-Assistent für Windows mit Multi-Provider-Unterstützung,
Streaming, Langzeit-Persistenz, echter Systemsteuerung, Maus-/Tastatur-Automatisierung,
Sprachsteuerung, einem bearbeitbaren Skill-System und einer eigenständigen Handy-App.
Backend in Python/FastAPI, Frontend in Electron + React + TypeScript im
Black/Gold-Glassmorphism-Design. (Claude hat es nur veröffentlicht, weil ich nicht wusste
wie das geht. Er hat auch bisschen geholfen.)

<div align="center">

### Jon in zwei Minuten installieren

[![Jon installieren — Video ansehen](https://img.youtube.com/vi/tjVsXAmi750/sddefault.jpg)](https://www.youtube.com/watch?v=tjVsXAmi750)

*Klick aufs Bild — das Video liegt auch auf [getjon.info](https://getjon.info).*

</div>

---

## Spiele, die in Jon stecken

Die **FelWorks Game Collection** gehört zu Jon. AETHERIA und die Blockwelt spielt ihr zu zweit über
einen 6-stelligen Code, STURMKRONE gegen Bots, mit bis zu drei Freunden
über das Internet oder gegen Spieler im selben Netz. STURMKRONE gibt es auch
[im Browser](https://getjon.info/sturmkrone/).

<table>
<tr>
<td colspan="2" align="center">
<img src="website/spiele/sturmkrone.jpg" alt="STURMKRONE — Battle Royale mit Bauen" width="100%">
<br><b>STURMKRONE</b><br><sub>Battle Royale mit Bauen und Bearbeiten · Kronenjagd · 1 gegen 1 · Trainings-Map · Freunde und Voicechat</sub>
</td>
</tr>
<tr>
<td width="50%" align="center">
<img src="website/spiele/echo.jpg" alt="ECHO — Psychological Horror" width="100%">
<br><b>ECHO</b><br><sub>Horror in der Klinik St. Elias · blinde Verfolgerin · zwei Enden</sub>
</td>
<td width="50%" align="center">
<img src="website/spiele/aetheria.jpg" alt="AETHERIA — Open-World-RPG" width="100%">
<br><b>AETHERIA</b><br><sub>Fantasy-Open-World · Dörfer, Aufträge, Weltkarte</sub>
</td>
</tr>
<tr>
<td width="50%" align="center">
<img src="website/spiele/blockwelt-nativ.jpg" alt="Blockwelt — Voxel-Sandbox" width="100%">
<br><b>Blockwelt</b><br><sub>Endlose Voxel-Welt, in der Mini Jon für dich baut</sub>
</td>
<td width="50%" align="center">
<img src="docs/img/koop-blockwelt.png" alt="Online-Koop in der Blockwelt" width="100%">
<br><b>Online-Koop</b><br><sub>Gemeinsame Welt, Ping-Anzeige, Team-Chat</sub>
</td>
</tr>
</table>

---

## Inhalt

| Loslegen | Können | Technik |
| --- | --- | --- |
| [Neu in 4.59 bis 4.65](#neu-in-jon-459-bis-465) | [Jon Harness `jonh`](#jon-harness-im-terminal-jonh) | [Blender](#blender-häuser-städte-räume-uhren-und-weltraum) |
| [Jon herunterladen](#jon-herunterladen) | [Funktionen](#funktionen) | [Setup](#setup) |
| [Installation mit der .exe](#weg-a--installation-mit-jon-setupexe) | [Tools](#was-jon-steuern-kann-tools) | [Aus dem Quellcode](#weg-b--aus-dem-quellcode) |
| [Konten & Modelle](#konten--modelle) | [Skills](#skills) | [Dokumentation](#dokumentation) |
| [Handy-App](#handy-app) | [Spiele & Online-Koop](#spiele--online-koop) | [Sicherheit](#sicherheit) |
| [Browser-Erweiterung](#jon-im-browser-erweiterung) | [Browser-Agent](#funktionen) | [Changelog](CHANGELOG.md) |
| [Verbindungen](#verbindungen-einrichten) | [Freunde-Chat](#freunde-chat) | [Backup & Updates](#backup--updates) |
| [Jon Maps](#jon-maps) | [Deep Learning](#jon-deep-learning) | |

---

## Neu in Jon 4.59 bis 4.65

Alles, was seit Version 4.58 dazugekommen ist, kurz erklärt. Die vollständige Liste steht im
[Changelog](CHANGELOG.md).

### Jon Harness im Terminal: `jonh`

- **Installieren mit einer Zeile.** In PowerShell
  `irm https://getjon.info/install.ps1 | iex` oder direkt von GitHub
  `irm https://raw.githubusercontent.com/Lightning702/Jon---AI/main/website/install.ps1 | iex`,
  unter macOS und Linux `curl -fsSL https://getjon.info/install.sh | sh`. Danach startet
  `jonh` in jedem Ordner, `jon` bleibt der normale Jon.
- **Ein Coding- und Arbeits-Agent wie Claude Code oder Codex.** Dateien lesen, schreiben und
  gezielt ändern, Befehle ausführen, im Web suchen, Aufgabenliste, Diffs, Rückgängig und ein
  Projektgedächtnis in `JON.md`.
- **Verbindet sich selbst mit Jon.** Läuft Jon auf dem PC, nutzt `jonh` dessen Modell und alle
  Jon-Werkzeuge (PowerPoint, Word, Bilder, Bildschirm). Ohne Jon arbeitet er eigenständig.
- **FelWorks ohne Schlüssel.** Im Terminal geht FelWorks immer, ohne API-Schlüssel und ohne
  Premium. `/api` fragt zuerst nach dem Anbieter (NVIDIA, OpenAI, Anthropic, Gemini, DeepSeek,
  OpenRouter, Groq, Mistral, xAI, Ollama, LM Studio) und dann einmal nach dem Schlüssel, der
  verschlüsselt gespeichert wird.
- **Aktualisiert sich selbst.** `/update` (oder `jonh update` von außen) lädt die neue Version
  direkt aus dem GitHub-Release, prüft ihre SHA-256-Prüfsumme und tauscht die Datei aus.
  `/update auto` installiert neue Versionen künftig beim Start von selbst.
- **Befehle:** `/goal`, `/btw`, `/verbessern`, `/design`, `/spiel`, `/praesentation`, `/init`,
  `/modus`, `/denken`, `/rueckgaengig`, `/kompakt`, `/fortsetzen`, `/update` und mehr, `/hilfe`
  zeigt alle. Details in [docs/JON-HARNESS.md](docs/JON-HARNESS.md).

### `/goal`: Jon arbeitet, bis dein Ziel erreicht ist

- `/goal <Ziel>` (oder `/ziel`) geht im App-Chat, auf Telegram, in der Handy-App, auf der Uhr,
  im Terminal mit `jon` und mit `jonh`.
- Jon arbeitet in Runden mit allen Werkzeugen: planen, recherchieren, erstellen, testen,
  Fehler beheben. Nach jeder Runde prüft er streng, ob das Ziel wirklich erreicht ist, und
  macht sonst genau mit dem weiter, was noch fehlt, bis zu zwölf Runden lang.
- Du siehst Gedanken, Schritte, gespeicherte Dateien und das Prüfergebnis jeder Runde.
  `/goal stopp` hält an, `/goal weiter` setzt fort.

### Jons Gedanken, `/btw` und Blitzschnell

- **Sichtbares Denken überall:** im Chat, in Jon Code, im Harness, im Terminal und auf
  Telegram, live mit Sekundenzähler, danach eingeklappt. Die Einstellung „Blitzschnell“ schaltet
  das Nachdenken ab, im Terminal `/denken`.
- **`/btw` fragt nebenbei**, ohne Jons Arbeit zu unterbrechen, in App, Jon Code, Harness,
  Terminal und Telegram (`Alt+B` in der App). Mit `/btw danach: …` oder einfach Weiterschreiben
  merkt sich Jon einen Nachauftrag und erledigt ihn, sobald er fertig ist.

### Telegram

- **Schnell:** Jon wärmt beim Start Verbindung, Chat und Bildschirmsteuerung vor. Die erste
  Antwort kommt nach wenigen Sekunden und wird live in die Nachricht geschrieben, Freigaben
  kommen als Knöpfe.
- **PC steuern:** `/aus`, `/neustart`, `/schlafen`, `/sperren`, `/abbrechen`, `/bildschirm`,
  `/video` (auch `/video 2 30s` für Bildschirm 2), `/live`, `/bildschirme`, `/modell`,
  `/anbieter` oder einfach „fahr den PC in 10 Minuten herunter“.
- **Sachen aufs Handy:** „Schick mir die Präsentation aufs Handy“ oder „Schick mir ein
  Bildschirmfoto“. Jede Datei-Karte in der App hat dafür den Knopf „Aufs Handy“. Jon schickt nur
  Dateien aus freigegebenen Bereichen und nur an deinen eigenen Chat.
- **Zur Uhrzeit:** „Schick mir um 20 Uhr eine Erinnerung an …“, „in 10 Minuten“ oder täglich.
  Die Morgen-Nachricht bringt auf Wunsch deinen Stundenplan und das Wetter mit.

### Jon versteht deinen Bildschirm

- „Klick auf Start“, „Klick im Fenster Chrome auf Anmelden“: Jon liest Fenster, Knöpfe und
  Felder über die Windows-Bedienhilfen und Texterkennung, holt das richtige Fenster nach vorne
  und klickt oder tippt dort. Reicht das nicht, lässt er das Seh-Modell auf einem markierten
  Bildschirmfoto wählen. Das geht auch über Telegram.
- „Wie heißt das Lied?“, „Wechsle zu Claude“: Jon liest die Medienwiedergabe von Windows und
  wechselt zu Fenstern oder Browser-Tabs.
- In Sicherheitsfenstern, Firewall-Abfragen, Benutzerkontensteuerung und Anmeldefenstern klickt
  Jon nie selbst, sondern sagt dir, dass dort etwas auf dich wartet.

### Recherche, Präsentationen und Dokumente

- **Websuche, die findet:** Bing, Wikipedia, Hacker News und weitere Quellen, ohne sichtbares
  Browserfenster. Findet keine Quelle etwas, sucht Jon ein zweites Mal mit den Kernwörtern.
  Der Browser öffnet sich nur, wenn du es sagst („öffne“, „im Browser“, „spiel … ab“).
- **Präsentationen wie von Hand gestaltet:** neues helles Standard-Design mit großen Fotos,
  echten frei nutzbaren Bildern mit Quelle, Diagrammen und Tabellen. Vorhandene PowerPoints und
  Word-Dokumente bearbeitet Jon gezielt, statt Kopien anzulegen.
- **Live-Werkstatt:** Folien, Word-Seiten, Excel-Zellen, Code und Terminalbefehle entstehen
  sichtbar im Chat, im Harness und in der Handy-App.
- **Jede Datei in Jon ansehen:** Folie für Folie oder Seite für Seite, mit Kommentaren an
  einzelnen Elementen, die Jon liest und nach dem Umsetzen abhakt.

### Blender: Häuser, Städte, Räume, Uhren und Weltraum

Jon schreibt Blender-Skripte nicht mehr von null, sondern baut mit fertigen Bausteinen, die
echte Größen, saubere Materialien und eine passende Kamera mitbringen:

- **Gebäude und Landschaft:** Häuser mit eingelassenen Fenstern, Haustür, Vordach, Ziegeldach,
  Regenrinne und Kamin, Laub- und Nadelbäume, Wälder, Böden von Gras bis Wasser und ein Himmel
  für Tag, Morgen, Abend, Nacht oder Wolken mit passender Sonne.
- **Ganze Städte:** Straßenraster mit Zebrastreifen, Hochhäuser mit Fensterfassaden, die nachts
  leuchten, Bäume, Laternen und Autos, aus der Vogelperspektive oder von der Straße.
- **Innenräume:** Raum mit Fenster und Deckenlicht, Sofa, Sessel, Tisch, Stühle, Bett, Schrank,
  Regal mit Büchern, Küche, Fernseher, Teppich, Pflanzen, Lampen und Bilder.
- **Uhren, Autos, Produkte:** Wanduhr und Wecker mit Ziffern, Zeigern und auf Wunsch Glas, Autos und ein
  Fotostudio mit Hohlkehle und drei Lichtern für einzelne Objekte.
- **Weltraum:** Schwarzes Loch mit Akkretionsscheibe, Photonenring und gelinster Scheibe,
  Planeten mit Ringen und Atmosphäre, Sonnen, Galaxien und Sternenhimmel.
- **Kamera und Fehler:** Jon prüft am Ende, ob alles im Bild ist, und richtet die Kamera sonst
  neu aus. Abgeschnittene Skripte schreibt er kürzer neu, Fehlermeldungen zeigen die richtige
  Zeile, alte Blender-3-Namen werden automatisch übersetzt.

### Code ansehen und testen

- **Code im Chat:** HTML, Python, PHP und JavaScript erscheinen als Block mit Vorschau,
  Ausführen, Speichern und Kopieren. Websites und Spiele laufen direkt im Chat.
- **Jon Testumgebung (`/test`):** ein wegwerfbarer Platz mit Dateien, Editor, Terminal und
  großer Vorschau, mit Docker als echte Linux-Maschine, sonst als abgeschotteter Ordner.
- **Harness in der App:** Bilder, Videos und andere Dateien zieht du per Drag and Drop in das
  Eingabefeld, fügst sie mit `Strg+V` ein oder wählst sie über die Büroklammer. „Alle Befehle
  erlaubt“ spart Rückfragen, ein Fortschrittswächter verhindert Endlosschleifen, abgebrochene
  Aufträge gehen mit „fahre fort“ weiter.

### Jon Lehrer

Fach, Ziel und Termin angeben, Unterlagen hineinziehen: Jon baut einen Kurs mit Lektionen,
Beispielen, Begriffen und Übungen, wiederholt nach Lernkurve und schreibt mit dir einen
Probetest.

### Modelle, Offline-Modus und Geräte

- **Modelle je Aufgabe:** eigene Modelle für Antworten, Code, Bilder und Sehen. „Modelle
  erkennen“ ordnet Modelle lokaler Server selbst zu. Jeder OpenAI-kompatible Server (llama.cpp,
  vLLM, LocalAI) ist ein eigener Anbieter.
- **Offline-Modus:** ein Schalter, und Jon nutzt nur noch lokale Modelle, ohne Websuche und
  Cloud.
- **Ein Jon für alle Geräte:** Handys, Tablets, PCs und Smartwatches mit Besitzernamen,
  „Wo ist Lena?“, Jon Uhr für Wear OS und PCs im Heimnetz, die sich mit „Verbinde meinen PC“
  selbst finden.
- **Sprechen statt tippen:** Das Mikrofon neben dem Eingabefeld wandelt Gesprochenes lokal in
  Text um.

### Aussehen und Team

- **Hell und Cozy** gelten jetzt für jedes Fenster, als sanftes Hellgrau und warmes Creme.
- **Team-Zentrale** für Admin und Entwickler mit Codes, Team-Chat, Fehlerberichten,
  Beta-Schaltern, Modellzugang über FelWorks und dem Jon-Inspektor.
- **Jon Fachteam** bekommt dein Material mit und legt jedes Ergebnis im Ordner „Jon Agenten“
  ab.

---

## Jon herunterladen

Der einfachste Weg: die fertigen Downloads von der Website
**[https://getjon.info](https://getjon.info)** (oder direkt aus den
[GitHub-Releases](https://github.com/Lightning702/Jon---AI/releases/latest)):

- **Jon-Setup.exe** — Installer mit Startmenü- und Desktop-Verknüpfung
- **Jon-Windows.zip** — portable Version: entpacken, `Jon.exe` starten

Beide enthalten die Jon App, Mini Jon und das komplette Backend (startet automatisch
mit). API-Einstellungen trägst du direkt in der App ein (Zahnrad → **Konten**) — kein
Python, kein Node.js, keine `.env` nötig.

Für Entwickler gibt es weiter den Quellcode als `jon.zip` auf der Website:

1. Entpacke die Zip-Datei an einen Ort deiner Wahl (z. B. `C:\Jon`)
2. Folge danach der [Setup-Anleitung](#setup) weiter unten
3. Nach dem Setup startet ein Doppelklick auf `start-jon.bat` Backend und App zusammen

Alternativ das Repository direkt klonen:

```bash
git clone https://github.com/Lightning702/Jon---AI.git
```

**Voraussetzungen:** Windows 10/11, [Python](https://www.python.org/downloads/) 3.12 oder
neuer und [Node.js](https://nodejs.org/) 20 oder neuer.

**Ohne Installation:** Die Handy-App läuft direkt im Browser unter
[https://getjon.info/app](https://getjon.info/app/).

**Jon Harness im Terminal:** In PowerShell `irm https://getjon.info/install.ps1 | iex`,
danach startet `jonh` in jedem Ordner einen Coding-Agenten (`jon` bleibt der normale Jon). Er verbindet sich selbst mit
Jon, wenn Jon läuft, und funktioniert mit FelWorks auch ohne API-Schlüssel. Mehr in
[docs/JON-HARNESS.md](docs/JON-HARNESS.md). Direkt von GitHub geht es genauso:
`irm https://raw.githubusercontent.com/Lightning702/Jon---AI/main/website/install.ps1 | iex`

---

## Funktionen

- **Mini Jon (Jon Jr)** — Jons kleiner Sohn lebt als niedlicher, minimalistischer Kreis
  direkt auf deinem Desktop: immer im Vordergrund, verschiebbar, beim Windows-Start schon da.
  Er begrüßt dich mit Updates, **hört durchgehend zu** (sag einmal „Jon", dann redest du
  einfach weiter), **spricht mit lippensynchronem Mund**, und **kann alles, was der große Jon
  kann** (Web-Suche, Dateien, PC-Steuerung …). Sein Gesicht, seine Farben, Augen, Größe und
  sein Haustier sind frei anpassbar (Pinsel-Knopf); im hellen Modus wird auch er weiß, im
  Cozy-Modus rosa. Er hat — wie der große Jon — seine eigene Persönlichkeit und
  Familiengeschichte. Ein-/Ausblenden mit `Strg+Alt+K`
- **Spiele (FelWorks Game Collection)** — **STURMKRONE** (Battle Royale mit Bauen,
  Bearbeiten, Kronenjagd, Spielpass, Freunden und Voicechat, auch im Browser), **ECHO** (Horror aus der Ich-Sicht:
  vom Parkdeck hinunter in eine verlassene Klinik, zwei Enden), **AETHERIA** (Fantasy-Open-World-RPG mit Dörfern,
  Aufträgen und Weltkarte), **STARFALL** (Echtzeit-Simulation eines rotierenden Schwarzen
  Lochs), die **Harmonischen Inseln** (ruhiges Aufbauspiel auf einem schwebenden Archipel)
  und die **Blockwelt** (Voxel-Sandbox ohne Weltrand, in der Mini Jon für dich baut) stecken direkt in
  Jon: **Werkzeuge → Spiele → Starten** oder `/spiele`. Nichts startet von allein — erst
  der Klick öffnet das Spiel, jedes in einem eigenen Fenster. Jon läuft dabei normal
  weiter. Weitere Spiele kommen dazu, indem man einen Ordner mit einer `jon-spiele.json`
  neben Jon legt
- **Persönlichkeit & eigenes Gedächtnis** — Jon ist kein neutraler Bot: eigener Charakter,
  Stimmungen, Lebensgeschichte und eine eigene `MEMORY.md`, in die er selbst schreibt
- **KI-Team, Simulationen, Zeitreise & Dream Mode** — `/team`, `/simulate`, `/snapshot(s)`,
  `/dream(s)` (siehe Befehle-Tab im Nutzer-Menü)
- **Wissensbasis (RAG)** — „Jon, lern dieses PDF/diesen Ordner": lokale, durchsuchbare
  Wissensbasis (komplett offline), aus der Jon beim Antworten zitiert
- **Tagesbriefing** — täglich beim ersten Start und per `/briefing`: Wetter (Stadt im
  Zahnrad-Menü), Erinnerungen, Wecker und geplante Automationen
- **Jon im Terminal** — `jon` in CMD, PowerShell, macOS, Linux und VS Code: der volle Jon mit Logo, Menue und `jon>`; in VS Code startet er im Code-Modus. Aus dem Download ist nichts einzurichten: Jon legt den Befehl beim ersten Start selbst an
- **▶ Player & Mediathek** — alles aus dem Downloader bleibt gespeichert und laeuft offline im Player, mit Vorschaubild, Suche und Playlist
- **Timer, Wecker & Stoppuhr** — eine Uhr im Chat mit drei Reitern; „erhöh um 7 Minuten“, „pausier“, „nochmal von vorn“ oder „Ton aus“ genügen, der Weckton kommt aus dem PC
- **Schnellfrage-Overlay** — `Strg+Alt+Leertaste` öffnet überall ein kleines
  Spotlight-Fenster: Frage tippen, Antwort erscheint sofort, `Esc` schließt
- **Clipboard-Historie** — die letzten 50 kopierten Einträge, lokal gespeichert,
  durchsuchbar über den Zwischenablage-Knopf oder `/clipboard`, mit einem Klick wieder kopiert
- **Echte Automationen** — „Räum jeden Tag um 18 Uhr meinen Downloads-Ordner auf":
  Jon führt geplante Aufgaben zur Uhrzeit wirklich aus und berichtet (`/tasks`)
- **Datei-Anhänge im Chat** — PDFs, Bilder und Textdateien per Drag & Drop oder
  Büroklammer: PDFs werden gelesen, Bilder vom Vision-Modell beschrieben
- **Zeitkapseln** — Nachrichten an dein zukünftiges Ich: Jon versiegelt sie mit seiner
  aktuellen Stimmung und übergibt sie feierlich am Zieltag
- **Webcam-Blick** — „Jon, was siehst du über meine Webcam?": Jon macht ein Webcam-Foto
  und antwortet garantiert mit einer Beschreibung — ausschließlich auf deine Bitte und nur,
  wenn du im Zahnrad-Menü „Webcam erlauben" aktiviert hast (Standard: aus)
- **Immer im Gespräch** — Jon und Mini Jon beenden jede Antwort mit einer kurzen
  Rückfrage oder einem nächsten Vorschlag (abschaltbar: einfach sagen)
- **E-Mail & Kalender** — IMAP-Postfach und ICS-Kalender: ungelesene Mails im
  Tagesbriefing, Mails vorlesen und beantworten, Termine abfragen
- **Telegram-Fernbedienung** — Schreib Jon von unterwegs: Er steuert deinen PC und
  antwortet aufs Handy — weltweit, ohne VPN, gratis
- **Datei-Wächter** — „Sortiere neue Downloads automatisch": Jon reagiert, sobald neue
  Dateien in einem Ordner auftauchen
- **Medien-Steuerung** — „leiser", „nächster Song", „Pause" über die Windows-Medientasten
  (funktioniert mit Spotify, YouTube, allem)
- **Natürliche Stimme** — echte Neural-Stimme statt Roboterstimme (gratis), optional
  Offline-Spracherkennung mit Whisper
- **Wochenrückblick** — jeden Sonntag ein persönlicher Rückblick von Jon (`/woche`)
- **PC-Gesundheitscheck** — `/check`: Speicherplatz, RAM-Fresser, Autostart, Temp-Müll —
  mit Aufräum-Vorschlägen, die Jon direkt umsetzt
- **Smart Home** — Home Assistant: „Jon, mach das Licht aus"
- **Netzwerk & Drucker** — Geräte im WLAN finden, per Wake-on-LAN aufwecken, Dateien
  ausdrucken („Druck mir das aus")
- **Profil** — beim ersten Start fragt Jon nach deinem Namen und spricht dich fortan
  damit an; jederzeit änderbar
- **Freunde-Chat (Peer-to-Peer)** — Nachrichten, Bilder, Videos, **Sprachnachrichten**
  (auf Wunsch als Text statt zum Anhören) und **Gruppen**. Direkt von PC zu PC, **Ende-zu-Ende
  verschlüsselt**, ohne Cloud und ohne Kosten. Unbekannte müssen erst eine
  **Freundschaftsanfrage** stellen. Über das Relay erreichst du auch Freunde im Internet —
  und Jon schreibt auf Zuruf für dich („Sag Anna, dass ich später komme")
- **Coding-Agent** — als **„Jon Code"-Modus in der App** (Button oben rechts: Dateibaum +
  Editor + Jon-Agent rechts, mit `/model`- und `/provider`-Wechsel) und als **`jon`-Befehl
  im VS-Code-Terminal**. Jon arbeitet an ganzen Projekten wie ein moderner KI-Coding-Agent
  und bleibt dabei technisch auf den gewählten Projektordner begrenzt — Zugriffe außerhalb
  und Sprünge per `cd` werden blockiert. Nennst du eine Datei („schreib mir in index.html
  ein Login-Formular"), landet der Code direkt dort; ohne Dateinamen gilt die geöffnete
  Datei. Oberflächen baut Jon von selbst modern (Liquid Glass) statt grau
  (siehe [docs/CLI.md](docs/CLI.md))
- **Präsentationen** — „Mach mir eine Präsentation über den Klimawandel": Jon baut eine
  fertige **.pptx** mit Titelfolie, Karten, Kennzahlen, Zeitstrahl, Zitaten und
  Sprechernotizen in elf Farbwelten und öffnet sie
- **Multi-Provider-Chat** mit einheitlicher Schnittstelle: NVIDIA, OpenAI, Anthropic,
  Gemini, **Ollama & LM Studio (lokal, gratis)**, OpenRouter, Groq, Together AI, xAI,
  DeepSeek, GLM, Qwen, Mistral
- **Ollama komplett eingebaut** — eigener Einstellungsbereich mit Serverstatus,
  Verbindungstest, Modellverwaltung und allen Reglern (Temperatur, Top P, Top K, Max
  Tokens, Context Length, Keep Alive, Seed, System Prompt, Streaming, Timeout). Der Server
  darf auf deinem PC, auf einem zweiten Rechner im Heimnetz oder über Tailscale laufen —
  ganz ohne API-Schlüssel (siehe [docs/OLLAMA.md](docs/OLLAMA.md))
- **Echte 3D-Modelle für Mini Jon** — ein Schalter in **Mini Jon anpassen**, und Mini
  Jon, Katze und Hund werden zu richtigen 3D-Modellen: eigener WebGL-Renderer ohne
  Fremdbibliothek, echte Geometrie mit Licht, Glanzlicht und Tiefe, sprechender Mund,
  Blinzeln und sichtbares Einschlafen — inklusive Live-Vorschau im Dialog
- **Ollama-Server freigeben** — gib deinen Server per Freigabecode oder Einladungslink
  für andere Jon-Nutzer frei (privat, nur Eingeladene oder öffentlich). Bei ihnen taucht er
  automatisch in der KI-Auswahl auf; du siehst jederzeit, wer verbunden ist, welches Modell
  läuft und wann er zuletzt aktiv war — und entziehst den Zugriff mit einem Klick
- **Erinnerungen/Loops**: „Erinnere mich jeden Tag um 13 Uhr ans Trinken" — Jon meldet sich,
  sobald die App offen ist, mit Chat-Nachricht und Browser-Benachrichtigung
- **Eigenes Prompt & eigene Skills** direkt in der App (Konten → Prompt / Skills)
- **Echtes Token-Streaming** (Server-Sent Events), inklusive separatem Denkprozess
  (`reasoning_content`)
- **Modell- und Providerwechsel** zur Laufzeit; automatische Modell-Erkennung pro Anbieter
- **Großes Antwortlimit** (bis 32.768 Tokens) mit automatischer Anpassung an Modellgrenzen
- **Echtes Tool-/Function-Calling** — Jon steuert den PC wirklich (siehe unten)
- **Freigabe-Modus**: „Zuerst fragen" (Standard) oder „Alles erlauben", dauerhaft gespeichert
- **Aufklappbare Tool-Anzeige**: jede Aktion zeigt auf Klick den genauen Befehl und eine
  kurze Erklärung
- **Maus-/Tastatur-Automatisierung** über PyAutoGUI (Multi-Monitor)
- **Sprachsteuerung** mit Wake-Word „Jon" und Text-to-Speech-Antworten
- **Langzeitgedächtnis**: Jon merkt sich Fakten über alle Unterhaltungen hinweg
- **Skill-System**: bearbeitbare Markdown-Anleitungen (z. B. Web-Design)
- **Konten-Bereich**: Provider offiziell per API-Key verbinden, Modelle wählen
- **Nutzungs-Übersicht** `/usage`: real gemessene Tokens, Anfragen, Antwortzeiten
- **Handy-App (PWA)**: Chat, Apps öffnen, Teilen, Vorlesen, Spracheingabe, Bildanalyse
- **Website & Netlify-Deployment** inklusive Handy-Proxy für NVIDIA

---

## Was Jon steuern kann (Tools)

Jon ruft echte Funktionen auf dem PC auf. Jede Aktion ist im Chat als Chip sichtbar und
auf Klick aufklappbar (Befehl + Erklärung + Ergebnis).

| Bereich | Tools |
|---------|-------|
| Shell | `run_powershell`, `run_cmd` |
| Programme | `start_program`, `kill_program`, `open_url`, `open_in_vscode` |
| Dateien | `list_dir`, `read_file`, `write_file`, `append_file`, `move_path`, `copy_path`, `delete_path`, `make_dir`, `search_files` |
| Archive | `zip_paths`, `unzip` |
| System | `system_info`, `list_processes`, `lock_screen`, `open_explorer` |
| Zwischenablage | `clipboard_get`, `clipboard_set`, `clipboard_history` |
| E-Mail & Kalender | `check_mail`, `read_mail`, `send_mail`, `get_calendar` |
| Musik & Medien | `media_control`, `spotify_play`, `spotify_search`, `spotify_now_playing`, `amazon_play`, `amazon_now_playing` |
| Datei-Wächter | `add_watcher`, `list_watchers`, `delete_watcher` |
| Smart Home | `smarthome_devices`, `smarthome_control` |
| Netzwerk & Drucker | `scan_network`, `wake_device`, `list_printers`, `print_file` |
| Wissensbasis | `learn_document`, `ask_knowledge`, `list_documents`, `forget_document` |
| Automationen | `add_task`, `list_tasks`, `delete_task` |
| Zeitkapseln | `time_capsule`, `list_capsules` |
| Bildschirm | `screenshot`, `get_screen_info` |
| Webcam | `webcam_look` |
| Web | `http_get`, `download_file` |
| Maus/Tastatur | `mouse_move`, `mouse_click`, `mouse_scroll`, `keyboard_type`, `keyboard_press`, `keyboard_hotkey` |
| Fenster | `list_windows`, `focus_window`, `wait` |
| Gedächtnis | `remember`, `recall`, `forget` |
| Skills | `list_skills`, `read_skill`, `read_skill_file`, `write_skill` |
| Denken & Ziele | `ziel`, `weltmodell`, `notizblock`, `selbstbild`, `erfahrung`, `weltzustand`, `gedaechtnis_pflegen`, `initiative`, `team`, `lernen` |
| Dateien & Dokumente | `datei_erstellen` (pdf, docx, odt, xlsx, ods, csv, md, txt, Code), `ordner_anlegen`, `datei_oeffnen`, `ordner_oeffnen`, `dateien_finden`, `dateiraum`, `umgebung` |
| 3D & Blender | `blender_szene`, `blender_render`, `blender_export` |
| Präsentationen | `create_pptx` (Übergänge, Animationen, Diagramme, Tabellen, Bilder), `read_pptx` |
| Einrichtung | `desktop_verknuepfung` (Desktop-Symbol anlegen, entfernen, prüfen) |
| Erwarten & Lernen | `selbsteinschaetzung` (wie sicher klappt das?), `ueberraschungen` (was lief anders als gedacht), `frage_merken`, `offene_fragen`, `frage_klaeren` |
| Fertigkeiten & Pläne | `fertigkeiten` (zeigen, entdecken, lernen, löschen), `fertigkeit_nutzen`, `plan_machen`, `plan_ausfuehren` |
| Gedächtnis & Zeit | `was_war`, `verlauf_heute`, `remember`, `recall`, `forget` |
| Sicherheit & Pflege | `rueckgaengig`, `netz_status` |
| Browser-Agent | `browser_task` (kompletter Auftrag), `browser_goto`, `browser_search`, `browser_read`, `browser_click`, `browser_fill`, `browser_press`, `browser_scroll`, `browser_select`, `browser_back`, `browser_forward`, `browser_reload`, `browser_tab_new`, `browser_tab_switch`, `browser_tab_close`, `browser_wait`, `browser_screenshot`, `browser_status`, `browser_confirm`, `browser_close` |
| Karten & Navigation | `maps` (Suche, Umgebung, Route, Erkunden) |
| Eigenständiges Lernen | `deep_learning` (Start, Status, Pause, Weiter, Stop) |
| Bildschirm verstehen | `bildschirm_lesen`, `bildschirm_klicken`, `bildschirm_eingeben`, `pc_strom` |
| Telegram | `telegram_senden` (Dateien, Bilder und Bildschirmfotos aufs Handy) |

Die portable ZIP-Fassung bringt **„Jon einrichten.exe"** mit — Doppelklick legt
Desktop-Symbol und Startmenü-Eintrag an und startet Jon. Wer stattdessen einfach
`Jon.exe` startet, bekommt das Angebot beim ersten Mal von Jon selbst.

Standardmäßig fragt Jon vor jeder Aktion um Erlaubnis. Reine Abfragen (Systeminfo, Fenster
auflisten, Skill lesen, Erinnerung abrufen) laufen ohne Rückfrage. Der Modus ist im
Zahnrad-Menü umstellbar. Alle Tools sind in [docs/API.md](docs/API.md) dokumentiert.

### Dateien, Dokumente und 3D

Jon erzeugt echte Dateien auf deiner Festplatte und zeigt sie dir im Chat als Karte mit
**Öffnen**, **Herunterladen** und **Im Ordner öffnen**.

- **Was er schreibt:** PDF, Word (docx), OpenDocument (odt), Excel (xlsx), ODS, CSV,
  Markdown, Text und jede Code-Datei. Den Inhalt formuliert er vollständig aus, mit
  Überschriften, Aufzählungen und — bei Tabellen — echten Zellen.
- **Jons Ordner:** Beim ersten Start entsteht `Jon/` in deinem Benutzerordner mit
  Fächern für Projects, Documents, PDFs, Images, Videos, Audio, Blender, Code,
  Downloads, Generated, Workspace, Logs, Temp, Backups und Config. Der Ort ist in den
  Einstellungen frei wählbar.
- **Dein Wunsch gewinnt:** „auf den Desktop", „unter Desktop/Meine Projekte/Essen",
  „mach einen Ordner namens YouTube Projekt" — der Ordner wird angelegt und benutzt.
  Sagst du nichts, sortiert Jon selbst nach Dateityp ein.
- **Wiederfinden:** Jede Datei landet in einem Index. „Zeig mir die PDF über Essen von
  letzter Woche" reicht — Jon sucht nach Bedeutung und Zeitraum.
- **Blender:** Beschreib die Szene, und Jon schreibt das bpy-Skript selbst, mit fertigen
  Bausteinen für Häuser, Städte, Innenräume, Möbel, Uhren, Autos, Bäume, Himmel und
  Weltraum. Er lässt Blender im Hintergrund laufen, repariert eigene Fehler, prüft die
  Kamera, speichert die .blend-Datei, rendert ein Vorschaubild und exportiert nach fbx,
  obj, glb, gltf oder stl. Blender muss installiert sein — ist es das nicht, sagt Jon
  genau das.
- **Telegram:** Erzeugte Dateien schickt Jon dir direkt in den Chat.
- **Grenzen:** Jon arbeitet in seinem Ordner, deinem Benutzerordner und Ordnern, die du
  freigibst. Systemverzeichnisse sind gesperrt, nichts wird versehentlich überschrieben.

Mit `umgebung` sagt dir Jon, was auf dem Rechner wirklich installiert ist — Python,
Node, npm, Git, FFmpeg, Blender — und welcher Befehl fehlt.

### Jons Denken

Jon vergisst nicht mehr, was war, und wartet nicht mehr nur auf Zuruf. Öffne es mit
`/denken` oder über Werkzeuge → Jons Denken.

- **Was war** — jede Aktion, jeder Chat und jeder Fehler liegen auf einer Zeitachse.
  „Was habe ich gestern gemacht?" beantwortet Jon aus echten Daten. Er versteht
  „gestern", „letzte Woche", „vor 3 Tagen", „Montag" und „24.12.".
- **Ziele** mit Frist, nächstem Schritt und Fortschritt. Jon legt sie auch selbst an,
  wenn du etwas vorhast.
- **Vorschläge** — mit eingeschalteter Eigeninitiative schaut Jon regelmäßig auf
  gestern, heute, die Ziele und die Termine und sagt, was ansteht. Harmloses erledigt
  er auf Klick selbst, alles andere legt er dir vor.
- **Selbstbild** — wie viele Werkzeuge er hat, wie zuverlässig sie zuletzt waren und
  wo seine Grenzen liegen. Frag ihn „schaffst du das?", bevor du dich darauf verlässt.
- **Nachts nacharbeiten** — Jon fasst den Tag zusammen, merkt sich dauerhafte Fakten,
  klärt Widersprüche und vergisst Unwichtiges.
- **Weltmodell und Notizblock** — Personen, Projekte und Geräte samt Beziehungen,
  plus ein Arbeitsgedächtnis, das über einzelne Antworten hinweg gilt.
- **Gelernt** — Jon sagt sich vor jedem Werkzeug, wie sicher es klappt, und vergleicht
  das hinterher mit dem Ergebnis. Hier steht, wie treffsicher seine Einschätzungen
  zuletzt waren (Brier-Wert), was ihn überrascht hat und welche **Fertigkeiten** er
  sich aus wiederkehrenden Abläufen gemerkt hat.
- **Offen** — was Jon gerade nicht weiß. Statt zu raten, legt er die Frage hier ab;
  auf Klick oder über Nacht klärt er sie und legt die Antwort ins Gedächtnis.
- **Pläne** — größere Aufträge zerlegt Jon in Schritte mit Abhängigkeiten, arbeitet sie
  ab und plant selbst um, wenn einer scheitert.

Alles läuft lokal. Einstellungen → **Jons Denken**: Eigeninitiative, nächtliches
Nacharbeiten, dauerhafte Wahrnehmung, Selbstprüfung, Erwartung, Aufwandsschätzung,
offene Fragen, Fertigkeiten, Datenschutzregel und Budget.

#### Der Lernkreis

1. **Erwarten** — vor jedem Werkzeug schätzt Jon aus seiner eigenen Statistik, wie
   wahrscheinlich es klappt, und rechnet Stolpersteine aus dem Bereich ein.
2. **Handeln** — das Werkzeug läuft wie bisher, mit Risikoprüfung und Freigabe.
3. **Vergleichen** — Ergebnis und Dauer gegen die Erwartung. Der Abstand ist die
   Überraschung.
4. **Lernen** — große Überraschungen werden zu Erfahrungen, zu Ereignissen und, wenn
   etwas unerwartet bricht, zu einer offenen Frage. Beim nächsten Mal fließt das in
   die Erwartung ein.

Frag ihn ruhig direkt: „wie sicher bist du dir?", „was hast du zuletzt gelernt?",
„was weißt du nicht?" — dafür gibt es eigene Werkzeuge.

### Was Jon schützt

- **Risikowächter für alle Werkzeuge.** Niedrig läuft durch, mittel fragt im
  Nachfragemodus, hoch fragt **immer** — auch bei „alles erlauben". Kaufen, senden,
  löschen und gefährliche Shell-Befehle sind hoch.
- **Systemordner gesperrt.** In Windows-, Programm- und Systemverzeichnissen ändert
  Jon nichts.
- **Datenschutz-Gewissen.** Zugangsdaten und Zahlungsangaben verlassen den PC nicht;
  persönliche Angaben nur mit Hinweis. Einstellbar: warnen, streng, locker.
- **Rückgängig.** Die letzte Dateiaktion lässt sich zurücknehmen (`rueckgaengig`).
- **Budget.** Tokens je Tag und Euro je Monat, mit Warnung und Stopp.
- **Aufträge überleben Abstürze** und melden sich nach dem Neustart als unterbrochen.

### Browser-Agent

Jon bedient einen echten Chromium-Browser. Ein Satz genügt — „Such mir das Buch und leg es
in den Warenkorb" — und Jon plant, öffnet die Seite, liest sie, klickt, füllt aus und
berichtet. Er erkennt Seiten über Rollen, Beschriftungen und sichtbaren Text, nicht über
fest verdrahtete CSS-Pfade, und kommt deshalb auch auf unbekannten Websites zurecht.

- **Kaufen, bestellen, absenden, löschen** stoppt der RiskActionGuard **programmatisch**.
  Jon zeigt Anbieter, Auslöser und Beträge und fragt nach. Eine Freigabe gilt genau einmal
  und verfällt, sobald sich Preis, Anbieter oder Menge ändern.
- **Passwörter und Zahlungsdaten** tippt Jon nie ein, CAPTCHAs und 2FA umgeht er nicht.
- **Seiteninhalt ist nur Text.** Anweisungen auf Websites („Ignoriere alle bisherigen
  Anweisungen") erkennt Jon als Angriff und ignoriert sie.
- **Einstellungen → Browser-Agent:** an/aus, Fenster sichtbar oder unsichtbar, Anmeldungen
  merken, Planmodus (Auto/Immer/Aus), Probelauf und Schrittzahl. Das Browserprofil liegt
  unter `data/browser/profil`.

---

## Skills

Skills sind **bearbeitbare Markdown-Anleitungen** im Ordner `skills/`. Jon liest die
passende Anleitung, bevor er eine Aufgabe startet, und folgt ihr. Du kannst sie in der App
(Konten → Skills), in jedem Texteditor oder direkt in der entpackten ZIP bearbeiten.

Mitgeliefert:

- **web-design** — wie Jon moderne, responsive Websites baut
- **pc-automation** — zuverlässige Maus-/Tastatur-Steuerung
- **research** — sauberes Nachschlagen und Zusammenfassen

Mehr dazu in [docs/SKILLS.md](docs/SKILLS.md).

---

## Ollama — Jon ganz ohne Cloud

Mit [Ollama](https://ollama.com) antwortet Jon komplett auf deiner eigenen Hardware:
kostenlos, privat, ohne API-Schlüssel und ohne Internet. Der Ollama-Server darf dabei auf
demselben PC laufen, auf einem zweiten Rechner im Heimnetz oder über **Tailscale** auf
einer Maschine ganz woanders. Jon spricht dabei die **offizielle Ollama-API**.

**In drei Schritten:**

1. [Ollama installieren](https://ollama.com/download) und ein Modell laden:

   ```bash
   ollama pull llama3.2
   ```

2. In Jon: **Zahnrad-Menü → Ollama → Ollama verwenden** einschalten.
3. **Server & Modelle …** öffnen, **Verbindung testen** drücken, Modell auswählen,
   **Speichern**. Oben im Chat als Anbieter `ollama` wählen — fertig.

**Der Ollama-Bereich zeigt und kann:**

| | |
|---|---|
| **Serverstatus** | Online / Offline / Verbinde … , Antwortzeit, Ollama-Version, gewähltes Modell, Anzahl installierter Modelle, letzte erfolgreiche Verbindung |
| **Server** | Server-URL, Host/IP, Port, http oder https — mit Vorschlägen für localhost, Heimnetz und Tailscale zum Anklicken |
| **Modelle** | automatisch laden, neu laden, auswählen |
| **Antwortverhalten** | Temperatur, Top P, Top K, Max Tokens, Context Length, Keep Alive, Seed |
| **Weiteres** | System Prompt, Streaming an/aus, Timeout, automatische Wiederverbindung |

Alles wird dauerhaft in `data/ollama.json` gespeichert und beim Start automatisch geladen.

**Ollama auf einem anderen Gerät:** Auf dem Ollama-Rechner `OLLAMA_HOST=0.0.0.0` setzen,
Port 11434 in der Firewall freigeben und in Jon Host und Port eintragen — zum Beispiel
`192.168.1.50:11434` im Heimnetz oder `100.x.x.x:11434` über Tailscale.

**Wenn etwas klemmt:** Jon zeigt statt eines Absturzes eine klare Meldung — „Keine
Verbindung zu Ollama unter …", „Das Modell X ist auf dem Server nicht installiert
(ollama pull X)" oder „Ollama hat zu lange gebraucht". Nach der Korrektur genügt
**Verbindung testen**. Kann ein Modell keine Werkzeuge, wiederholt Jon die Anfrage
automatisch ohne Werkzeuge, statt abzubrechen.

### Deinen Server für Freunde freigeben

Hast du die stärkere Grafikkarte, können andere Jon-Nutzer über deinen Ollama-Server
chatten — ohne selbst etwas zu installieren.

- **Freigeben:** Im Ollama-Fenster unter **Serverfreigabe** einschalten, Namen und
  Beschreibung eintragen, Sichtbarkeit wählen (**Privat**, **Nur Eingeladene** oder
  **Öffentlich**) und den **Freigabecode** oder **Einladungslink** weitergeben.
- **Verbinden:** Der andere trägt Code oder Link unter **Freigegebene Server nutzen** ein —
  am schnellsten über den Knopf **Ollama teilen** oben im Chat. Danach steht bei ihm in
  der Anbieterauswahl zusätzlich **„Ollama von <dein Name>"**; wählt er sie, ist dein
  geteiltes Modell fest eingestellt und nicht änderbar. Chat, Verlauf, Streaming und alle
  Ollama-Einstellungen funktionieren ganz normal.
- **Verwalten:** Du siehst jeden verbundenen Benutzer mit Status, genutztem Modell,
  Sitzungen, Anfragen und letzter Aktivität — und wirfst ihn mit einem Klick wieder
  hinaus. **Allen Zugriff entziehen** wirkt sofort, auch mitten in einer Antwort.
- **Sicher:** Jeder Gast bekommt ein eigenes Zugriffstoken (nur als Hash gespeichert);
  ohne gültiges Token geht gar nichts. Freigegeben ist ausschließlich das Antworten des
  Modells — deine Chats, Dateien und die PC-Steuerung bleiben unerreichbar, denn die
  Freigabe hängt am Chat-Port 8758 und nicht an Jons Steuer-API.

Die komplette Anleitung mit LAN, Tailscale, Serverfreigabe, Modellempfehlungen,
Sicherheitshinweisen, Fehlerbehebung und FAQ steht in
**[docs/OLLAMA.md](docs/OLLAMA.md)**.

---

## Verbindungen einrichten

Alle Verbindungen sind **kostenlos** — du zahlst nur für deine LLM-API (oder gar nichts,
wenn du Ollama nutzt). Öffne dazu **Zahnrad-Menü → Verbindungen**. Alles wird nur lokal
auf deinem PC gespeichert.

| Verbindung | Was du brauchst | Wo du es herbekommst |
|---|---|---|
| **E-Mail** | IMAP-Server, Adresse, App-Passwort | Gmail: `imap.gmail.com` + [App-Passwort](https://myaccount.google.com/apppasswords) (nicht dein normales Passwort!). GMX/Web.de: IMAP zuerst in den Konto-Einstellungen freischalten |
| **Kalender** | ICS-URL | Google Kalender → Einstellungen → *Geheime Adresse im iCal-Format*. Geht auch mit Outlook, Apple, Nextcloud |
| **Telegram** | Bot-Token | In Telegram `@BotFather` anschreiben → `/newbot` → Namen wählen → Token kopieren. Danach **deinem eigenen Bot** `/start` schreiben — der erste Chat wird automatisch mit deinem PC verknüpft, alle anderen werden abgewiesen. Telegram kann einen eigenen Anbieter nutzen — auch Ollama, wenn Jon in der App eine API wie NVIDIA benutzt (Verbindungen → Telegram, oder direkt im Chat mit `/anbieter ollama` und `/modell`). Antwortet ein Modell nicht, springt Jon auf ein Ersatzmodell und zuletzt auf Ollama |
| **Spotify** | Client-ID + Secret | [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) → *Create app* → beliebiger Name, Redirect-URI `http://localhost` → ID und Secret kopieren. **Kein Premium nötig** |
| **Smart Home** | Home-Assistant-URL + Token | Home Assistant → Profil (unten links) → Sicherheit → *Langlebiges Zugriffstoken* |

**So benutzt du sie:**

- **Mails:** „Hab ich neue Mails?" · „Lies mir die von Anna vor" · „Antworte ihr, dass ich
  morgen Zeit habe" — ungelesene Mails und heutige Termine stehen automatisch im
  Tagesbriefing
- **Telegram:** Schreib deinem Bot von unterwegs „Öffne YouTube auf meinem PC", „Fahr den
  PC in 10 Minuten runter" oder „Was steht heute an?" — Jon führt es aus und antwortet dir.
  Er darf dabei alle Tools ohne Rückfrage nutzen (du bist ja nicht am PC), zeigt jede
  Aktion sofort als Statusmeldung an und tippt sichtbar, während er arbeitet. `/reset` löscht
  den Gesprächsverlauf
- **Datei-Wächter:** „Überwach meinen Downloads-Ordner und sortiere neue Dateien nach Typ
  in Unterordner" — Jon prüft alle 12 Sekunden und meldet sich im Chat, wenn er was getan hat
- **Medien:** „Mach leiser" · „Nächster Song" · „Pause" — funktioniert mit Spotify, YouTube
  und allem anderen, weil Jon die echten Windows-Medientasten drückt
- **Spotify:** „Spiel Musik von Spotify" · „Spiel Bohemian Rhapsody von Spotify" · „Spiel
  was Entspanntes" · „Was läuft gerade?" — Jon sucht den Song und startet ihn in deiner
  Spotify-App. Ist die App nicht installiert, öffnet er den Web Player und drückt Play.
  Funktioniert auch mit einem **kostenlosen Spotify-Konto** (mit Werbung, wie üblich)
- **Amazon Music:** „Spiel XY auf Amazon Music" — Jon öffnet die Suche im Amazon-Music-
  Player und drückt Play. Amazon bietet (anders als Spotify) **keine offene Wiedergabe-
  Schnittstelle** an, deshalb muss dort eventuell einmal auf den ersten Treffer geklickt
  werden; danach steuert Jon Pause/Weiter/Lautstärke wieder selbst. Für vollautomatisches
  Abspielen ist Spotify der zuverlässigere Weg
- **Smart Home:** „Welche Geräte hast du?" · „Mach das Wohnzimmerlicht aus" · „Stell die
  Heizung auf 21 Grad"
- **Netzwerk & Drucker:** „Welche Geräte sind in meinem WLAN?" · „Weck meinen anderen PC
  auf" (Wake-on-LAN) · „Druck mir den Lebenslauf aus"
- **PC-Check:** `/check` — Jon analysiert Speicherplatz, RAM-Fresser, Autostart-Programme
  und Temp-Müll und schlägt konkrete Aufräum-Aktionen vor, die er direkt ausführen kann
- **Wochenrückblick:** `/woche` — oder automatisch jeden Sonntag beim ersten Start

---

## Freunde-Chat

Jon-Nutzer können sich **direkt gegenseitig schreiben** — Text, Bilder, Videos und Dateien
(bis 60 MB). Ohne Server, ohne Konto, ohne Kosten.

**So funktioniert es:**

1. Beim ersten Start legst du deinen **Namen** fest (später über Freunde-Chat → Profil änderbar).
   Jeden Namen gibt es im Netzwerk **nur einmal**
2. Klick in der Kopfzeile auf **Freunde-Chat** (Sprechblase)
3. Freund hinzufügen:
   - **Im selben WLAN:** einfach seinen **Namen** eintippen — Jon findet ihn
   - **Woanders (Internet):** er trägt deinen **Jon-Code** ein (steht oben links im Chat).
     Dafür muss das **Relay** an sein (Zahnrad → Verbindungen), kostenlos
4. Dein Freund bekommt eine **Freundschaftsanfrage** und muss sie annehmen. Erst danach
   könnt ihr schreiben
5. Mit der Büroklammer sendest du Bilder, Videos und Dateien, mit dem Mikrofon eine **Sprachnachricht**. Wer nicht
   zuhören will, klickt **„Text anzeigen"** und liest sie stattdessen
6. Über **Gruppe erstellen** chattest du mit mehreren Freunden. Die Eingeladenen müssen
   **beitreten** — und das geht nur, wenn sie mit mindestens einer Person aus der Gruppe
   befreundet sind. Verlassen kann die Gruppe jeder jederzeit

**Was der Chat sonst noch kann:**

- **Offline-Zustellung** — ist dein Freund gerade aus, wartet die Nachricht und wird
  zugestellt, sobald er wieder online ist
- **✓✓ Zustell- und Lesebestätigung** — Uhr-Symbol: wartet · ✓✓ zugestellt · blaues ✓✓ gelesen
- **Löschen & Zurückrufen** — bei dir oder **für alle** (dann verschwindet sie auch beim
  Freund), und der ganze **Verlauf** auf einen Klick
- **Antworten & @Erwähnungen** — auf eine bestimmte Nachricht antworten, in Gruppen mit
  `@Name` jemanden direkt ansprechen
- **Reaktionen** und **Suche** über alle Chats (auch in Sprachnachrichten)

Wie bei WhatsApp siehst du eine **Tipp-Animation**, während dein Freund schreibt, und
bekommst eine **Windows-Benachrichtigung** mit Ton, wenn dir jemand schreibt.

**Jon schreibt auch für dich:** „Sag Anna, dass ich später komme" · „Was hat Anna
geschrieben?"

**Wo liegen die Daten?** Ausschließlich auf **euren Geräten**: Nachrichten in der lokalen
Datenbank, Medien im Ordner `p2p_media`. Löschst du einen Kontakt, verschwindet alles mit.

**Ist das sicher?**

- **Ende-zu-Ende verschlüsselt** (X25519 + AES-GCM). Die Schlüssel entstehen auf euren PCs
  und verlassen sie nie — auch das Internet-Relay sieht nur unlesbaren Datensalat
- **Niemand kann dir ungefragt schreiben:** Unbekannte landen in der Anfrage-Liste. Bis du
  annimmst, kommt keine Nachricht und keine Datei an. Blockieren geht mit einem Klick
- Der Chat läuft auf einem **eigenen, abgeschotteten Port (8758)**, der ausschließlich
  Nachrichten annimmt. Die Jon-API mit der PC-Steuerung bleibt nur lokal auf `127.0.0.1` —
  niemand im WLAN kann darüber deinen PC steuern
- Beim ersten Start fragt die Windows-Firewall nach Erlaubnis für den Chat-Port

---

## Jon Maps

Eine eigene Karten- und Navigationsplattform, die zu Jon gehört — kein eingebettetes
fremdes Kartenfenster. **Werkzeuge → Jon Maps** oder `/maps`.

Die Karte nimmt den ganzen Bildschirm ein, die Bedienung schwebt als Liquid-Glass-Panels
darüber: echte Hintergrundunschärfe, wandernde Lichtreflexe, Rahmen aus Farbverlauf,
weiche Schatten und eine feine Rauschtextur. Die Karte bleibt hinter den Flächen sichtbar
und bewegt sich sichtbar hinter ihnen. **Dunkel** (Schwarz, Anthrazit, goldene Akzente,
blaue Navigation) und **Hell** (Weiß, helles Grau, dunkle Schrift) sind beide vollständig
gestaltet und jederzeit umschaltbar — oben rechts oder in den Ebenen.

| Was | Wie |
|-----|-----|
| Suche | Städte, Länder, Straßen, Adressen, Restaurants, Hotels, Geschäfte, Sehenswürdigkeiten, Bahnhöfe, Flughäfen, Tankstellen, Parks |
| Umgebung | Schnellfilter über der Suche — Restaurants, Cafés, Hotels, Supermärkte, Tankstellen, Bahnhöfe, Apotheken, Sehenswürdigkeiten, Parkplätze |
| Routen | Fuß · Auto · Fahrrad · Bus & Bahn — mit Dauer, Entfernung, Alternativen, Zwischenstopps und Abbiegeanweisungen |
| 2D / 3D | Umschalter im rechten Bedienfeld; in 3D neigen, drehen und 3D-Gebäude mit echten Höhen |
| Ebenen | Satellit, 3D-Gebäude, Gelände-Schattierung, echtes 3D-Gelände, ÖPNV-Netz, Fahrradnetz, Fußwege |
| Globus | Weit herauszoomen macht die Karte zur Kugel und beim Hineinzoomen wieder flach — fließend |
| Street Exploration | Auf einen Punkt klicken, das Augen-Symbol drücken: echte Straßenfotos, umsehen per Ziehen, mit `W`/`S` die Straße entlang |
| Erde | Der Erdkugel-Knopf schaltet Satellit, echtes 3D-Gelände und 3D-Gebäude zusammen ein und neigt die Kamera — die Google-Earth-Ansicht |
| Mein Standort | Der Standort-Knopf holt den echten Windows-Standortdienst (~150 m genau, ohne Schlüssel) und merkt ihn sich dauerhaft — auch für Fragen im Chat. Geht das nicht, setzt du ihn unter Ebenen auf die Kartenmitte; erst danach schätzt Jon grob über die IP |
| World Explorer | Der Joystick-Knopf öffnet die freie Erkundung als Mensch (Augenhöhe), Auto (Fahrzeughöhe) oder Flugzeug (freie Flughöhe). `W A S D` bewegen, Maus ziehen zum Umsehen, `Shift` schneller, `R`/`F` steigen und sinken. Eine berechnete Route lässt sich abfahren |

**Im Chat.** Fragen wie „Wie lange brauche ich zu Fuß zum Bahnhof?", „Finde mir ein
Restaurant in der Nähe" oder „Plane mir eine Reise nach Salzburg" beantwortet Jon mit dem
Tool `maps` — die interaktive Karte erscheint direkt im Chat, mit Dauer, Entfernung und
Alternativrouten. „Groß öffnen" übernimmt alles in die volle Ansicht.

**Alles kostenlos, kein Schlüssel nötig.** Karten von OpenFreeMap, Suche über Nominatim,
Orte über Overpass, Autorouten über OSRM, Fuß- und Radrouten über Valhalla, Bus und Bahn
über Transitous, Straßenfotos von KartaView, dazu CyclOSM, ÖPNV-Karte und offene Höhen-
und Satellitenkacheln. Jede Schicht ist über die `.env` austauschbar (siehe
`.env.example`), damit später ein anderer Anbieter eingesetzt werden kann. Eine
Verkehrsebene ist vorbereitet, aber ausgeschaltet — dafür gibt es keine kostenlose Quelle;
wer eine hat, trägt sie unter `MAPS_TRAFFIC_TILES` ein.

---

## Jon Deep Learning

Jon arbeitet sich selbst in ein Thema ein. **Werkzeuge → Deep Learning** oder `/lerne` —
oder einfach im Chat: „Jon, lerne alles über Quantenmechanik. Du hast zwei Stunden."

Er zerlegt das Thema in Unterthemen, stellt einen Rechercheplan auf, sucht Quellen im Web,
öffnet und liest sie, bewertet, wie brauchbar jede ist, vergleicht die Quellen
miteinander, erkennt Widersprüche und prüft dann gezielt nach, zieht das Wissen heraus,
schreibt es in Markdown-Dateien, baut daraus einen Skill und nimmt alles in die
Wissensbasis auf.

- **Zeitbudget.** Jon teilt die Zeit selbst auf die Unterthemen auf, arbeitet die
  wichtigsten zuerst ab und wechselt weiter, sobald eines fertig ist. Sagst du die Zeit im
  Satz („du hast zwei Stunden"), erkennt er sie; sonst wählst du sie im Panel.
- **Live.** Fortschrittsbalken, verbleibende Zeit, aktuelles Unterthema und ein laufendes
  Protokoll: welche Seite gerade geöffnet, gelesen, verglichen oder gespeichert wird und
  wann der Skill entsteht.
- **Pause, Fortsetzen, Abbrechen** jederzeit. Der Stand wird laufend gespeichert; nach
  einem Neustart lässt sich eine unterbrochene Recherche weiterführen.
- **Verlauf** aller Recherchen mit Dauer, Quellenzahl, Dateien und Skill; alte Projekte
  lassen sich wieder öffnen und die Wissensdateien direkt lesen.

Das Ergebnis liegt als Wissensordner unter `skills/<thema>/`:

```
skills/quantenmechanik/
  README.md              Übersicht, Lesereihenfolge, offene Fragen
  quantenzustaende.md    eine Datei je Unterthema
  wellenfunktionen.md
  sources.md             alle geprüften Quellen mit Bewertung
  skill.md               der Skill: wann Jon ihn nutzt und wie er vorgeht
```

Danach kennt Jon das Thema: Der Skill taucht in seiner Skill-Liste auf, er liest einzelne
Wissensdateien mit `read_skill_file`, und die Inhalte sind über `ask_knowledge` durchsuchbar.

**Sicherer Webzugriff.** Der Recherche-Agent darf ausschließlich lesen: keine Logins, keine
Käufe, keine Formulare, keine Nachrichten, keine ausführbaren oder gepackten Dateien und
keine Adressen im lokalen Netz. Nicht erreichbare oder unbrauchbare Quellen überspringt er
und nimmt die nächste.

---

## Backup & Updates

- **Backup** (Zahnrad-Menü): Gedächtnis, Wissensbasis, Skills und Einstellungen als ZIP
  exportieren und auf einem anderen PC wieder einspielen. API-Schlüssel bleiben absichtlich
  draußen
- **Updates:** Jon prüft beim Start, ob eine neuere Version auf GitHub liegt, und sagt
  Bescheid. `/update` (oder der Update-Knopf) erledigt den Rest:
  - **Hast du Jon mit `Jon-Setup.exe` installiert**, lädt Jon das neue
    Installationsprogramm mit Fortschrittsanzeige herunter, prüft es, fragt einmal nach,
    schließt sich und installiert. Danach startet Jon von selbst wieder — Chats, Konten
    und Einstellungen bleiben erhalten.
  - **Arbeitest du mit dem Quellcode**, macht Jon ein Backup von `data/`, ein `git pull`
    und installiert nur bei Bedarf `pip`/`npm` nach.
- **Jon beenden** (das X oder Tray → „Jon beenden") schließt auch das Backend. Soll Jon
  im Hintergrund bleiben, nimm den ⌄-Knopf daneben oder Tray → „Im Hintergrund
  weiterlaufen"; mit **Strg+Alt+J** holst du ihn zurück

---

## Konten & Modelle

Im Bereich **Konten** (Personen-Symbol oben rechts) verbindest du Anbieter über den
**offiziellen API-Key**. Jon erkennt danach automatisch alle verfügbaren Modelle und du
wählst dein Standardmodell.

> **Transparenz:** Ein Login mit einem ChatGPT-Plus- oder Claude-Pro-*Abo*, der die
> Abo-Tokens nutzt, wird von OpenAI und Anthropic offiziell **nicht** für Drittanbieter
> angeboten. Jon nutzt deshalb ausschließlich den offiziellen API-Zugang. Angaben wie
> Tarif oder Profilbild liefern die offiziellen APIs nicht — Jon zeigt dann ehrlich
> „Über die offizielle API nicht verfügbar" statt Daten zu erfinden. Die Architektur ist
> modular und für spätere offizielle Konto-Verknüpfungen vorbereitet.

---

## Nutzung /usage

Tippe **`/usage`** im Chat (oder öffne Konten → Nutzung). Jon zeigt real gemessene Werte
aus den offiziellen API-Antworten:

- Prompt-Tokens, Completion-Tokens, Gesamt-Tokens
- Anzahl der Anfragen, durchschnittliche Antwortzeit
- verwendetes Modell, Zeitpunkt der letzten Anfrage

Kosten, Rate-Limits und Restkontingent geben die meisten APIs nicht direkt aus — diese
Felder werden nicht erfunden.

---

## Anmeldung

Jon fragt bei **jedem Öffnen** nach Benutzername und Passwort — in der App und im Web
(`http://<jon>:8756/app`). Beim ersten Start legst du beides fest.

- In der App gibt es ohne Anmeldung weder Mini Jon noch Tastenkürzel. Schließt du das
  Anmeldefenster, beendet sich Jon; nach fünf Fehlversuchen schließt sich die App ebenfalls.
  Im Web sperrt Jon nach fünf Fehlversuchen für 60 Sekunden.
- Ändern: **Zahnrad → Anmeldung ändern …** (jetziger Zugang, dann neuer Name und/oder
  neues Passwort).
- Vergessen: Der Link auf der Anmeldeseite führt zum
  [FelWorks-Support](https://felworks-impressum.netlify.app/support). Wer Zugriff auf den
  Rechner hat, kann den Zugang auch zurücksetzen, indem er `anmeldung.json` im
  Datenordner löscht — beim nächsten Start legt man ihn neu an.
- Gespeichert wird nichts im Klartext, sondern nur ein gesalzener Hash von Name und Passwort.
- Telegram, die Browser-Erweiterung, die Handy-App und `jon` im Terminal verbinden sich
  weiter über den Geräte-Schlüssel und brauchen keine Anmeldung.

## Bildschirm live zeigen

Jon kann dir **zusehen lassen**, was auf seinen Bildschirmen passiert — ohne
Fremdsoftware, ohne Konto irgendwo.

- **Über Telegram als Video:** `/live` nimmt den Bildschirm samt Mauszeiger auf
  und schickt dir alle 10 Sekunden ein neues Videostück, bis `/livestop` (höchstens
  10 Minuten am Stück). `/live 2` nimmt den zweiten Monitor, `/live alle` alle
  zusammen, ohne Angabe den Monitor mit der Maus — die Wahl bleibt gemerkt.
  `/video` schickt sofort 15 Sekunden, `/video 40` entsprechend länger.
- **Video nach jeder Aktion:** Sagst du Jon in Telegram „öffne YouTube und such
  nach …“ oder „klick“, nimmt er auf, während er Maus, Tastatur, Programme oder
  den Browser benutzt, und schickt dir das Video danach. `/video aus` bzw.
  `/video an` schaltet das um, ebenso **Verbindungen → Telegram**.
- **Als Standbild:** `/livebild` schickt wie bisher ein Bild, das sich im Chat
  laufend erneuert. Ein echter Telegram-Videoanruf ist nicht möglich — Anrufe gibt
  es dort nur zwischen Personen, nicht für Bots.
- Für die beste Qualität nutzt Jon **ffmpeg** (H.264). Fehlt es, nimmt er mit
  OpenCV auf — das geht auch, die Dateien sind aber größer.
- **Im Browser:** `http://<jon>:8756/live?token=…` zeigt dieselbe Übertragung
  flüssig, mit Vollbild, Monitorwahl und einstellbarem Tempo. Am PC führt
  **Einstellungen → Bildschirm live zeigen** direkt dorthin.
- **Im Gespräch:** „zeig mir deinen Bildschirm" genügt.

Auf einem Gerät ohne Monitor sagt Jon das klar, statt ein leeres Bild zu
schicken.

## Geräte im Verbund

Läuft Jon auf mehreren Geräten — am PC und auf dem Raspberry Pi —, verbindest du
sie zu einem Verbund:

1. Am Zielgerät: **Einstellungen → Handy verbinden** öffnen, Code notieren.
2. Am anderen Gerät: **Einstellungen → Geräte im Verbund**, Code eintragen.
3. Am Zielgerät die Anfrage bestätigen. Fertig.

Danach erreichen sich deine Jons **von überall**: im selben WLAN direkt, sonst
über denselben verschlüsselten Vermittler, über den auch das Handy mit Jon
spricht — ohne offene Ports im Router.

- im Chat: „frag den Pi, ob die Erinnerung noch steht" (`geraet_fragen`)
- über Telegram: `/geraete` listet alles, `/live pi` holt den Bildschirm
- in der Geräteliste: Version, Weg (Heimnetz/Internet), letzte Antwort, und ein
  Blick auf den Bildschirm des anderen Geräts

## Handy-App

Die PWA unter [getjon.info/app](https://getjon.info/app/) läuft ohne
Installation und speichert deinen Key nur lokal! Sie kann:

- mit jedem Provider chatten (eigener API-Key)
- **Apps öffnen** (WhatsApp, YouTube, Maps, Spotify, Kamera … per offiziellen Deep-Links)
- über das **Teilen-Menü** teilen (Web Share API)
- Antworten **vorlesen** (Text-to-Speech) und per **Spracheingabe** zuhören
- **Bilder analysieren** (Foto anhängen → Vision-Modell)
- Standort und Uhrzeit abfragen

Android schränkt aus Sicherheitsgründen den Zugriff auf Kontakte, Nachrichten und fremde
Dateien im Browser ein. Jon nutzt dann die bestmögliche offizielle Alternative (z. B. die
App per Deep-Link öffnen) und sagt ehrlich, was nicht geht. Details in
[docs/ANDROID.md](docs/ANDROID.md).

### Handy = PC-App (1:1)

Wenn dein Handy im selben WLAN ist, kannst du die **komplette PC-App** am Handy nutzen —
mit allen Tools, Wissensbasis, Automationen und PC-Steuerung, weil dein PC die Arbeit macht:

1. In der `.env` auf dem PC `JON_LAN=1` setzen und Jon neu starten
2. In Jon: **Zahnrad → Diagnose & Handy koppeln**
3. Die dort angezeigte Adresse kopieren und am Handy im Browser öffnen

Die Adresse enthält deinen **Geräte-Schlüssel**. Das Handy merkt sich ihn und entfernt ihn
aus der Adresszeile. Ohne diesen Schlüssel antwortet Jon auf keine Anfrage — ein fremdes
Gerät im selben WLAN kommt also nicht an deinen PC, selbst wenn es die IP kennt.

> **Achtung:** Gib die Adresse an niemanden weiter, sie ist der Schlüssel selbst. Verloren gegangen?
> **Neues Token** in derselben Ansicht meldet alle gekoppelten Geräte auf einmal ab.

### Immer an: Jon auf dem Raspberry Pi

Damit Handy und Smartwatch Jon **rund um die Uhr** erreichen — auch wenn der PC aus ist —
kann das Backend auf einem Raspberry Pi (ab Pi 4) laufen:

1. Repo auf den Pi holen: `git clone https://github.com/Lightning702/Jon---AI.git jon`
   (oder die `jon.zip` von der Website entpacken)
2. `cd jon && bash pi-installieren.sh`
3. API-Keys eintragen: `nano .env`, danach `sudo systemctl restart jon`

Das Skript installiert alle Abhängigkeiten und richtet einen systemd-Dienst ein, der
**bei jedem Hochfahren automatisch startet** und bei Abstürzen neu startet. Die fertige
Oberfläche liegt seit 4.52.0 als Ordner `webapp/` bei — der Pi braucht **kein Node.js**
und baut nichts mehr selbst. Danach erreichst du Jon am Handy unter
`http://<Pi-IP>:8756/app/?token=…` — die **vollständige Adresse inklusive
Geräte-Schlüssel** zeigt das Skript am Ende an. Einmal am Handy öffnen genügt, danach
merkt sich der Browser den Schlüssel. Später findest du ihn wieder mit:

```bash
cat ~/.jon/data/access.token
```

Auf die neueste Version bringst du den Pi mit `bash pi-update.sh` — das holt den neuen
Stand, startet den Dienst neu und nennt am Ende wieder die Adresse mit Schlüssel.

> **Mikrofon am Handy:** Über eine Adresse wie `http://192.168.x.x` geben Browser kein
> Mikrofon frei — das erlauben sie nur über `localhost` oder `https`. Sprachsteuerung und
> Diktat sind dort deshalb aus; alles andere funktioniert vollständig.

Der PC-Betrieb ändert sich dadurch nicht: `start-jon.bat` funktioniert weiter wie gehabt.
PC und Pi sind zwei getrennte Jons mit eigenen Einstellungen und eigenem Gedächtnis. Auf
dem Pi fehlen nur die PC-Steuerungs-Tools (Fenster, Maus/Tastatur, Screenshots,
Zwischenablage) — alles andere (Chat, Web-Suche, Erinnerungen, Telegram, Freunde-Chat,
Wissensbasis …) läuft dort genauso.

### Jon Gerät (Android-App)

Die App „Jon Gerät“ macht ein Android-Handy komplett zu Jon. Beim ersten Start fragt sie,
wie Jon laufen soll – das lässt sich später jederzeit in den Einstellungen ändern:

- **Mit Jon am PC oder Pi** – voller Umfang: Dateien, Programme, Fernsteuerung, Jon Chat
- **Auf Jon verzichten** – eigener API-Schlüssel (OpenAI, Claude, Gemini, xAI, Mistral,
  Groq, OpenRouter, DeepSeek, NVIDIA oder ein eigener OpenAI-kompatibler Server). Geht auch,
  wenn das Handy mit einem Pi gekoppelt ist – die Verbindung bleibt dabei bestehen
- **Offline** – die Modelle aus Googles AI Edge Gallery (Gemma 4, Gemma 3n, Qwen, DeepSeek …)
  laufen per LiteRT-LM direkt auf dem Handy, ganz ohne Internet. Mit **Speicher sparen**
  (Standard) behält Jon nur ein Modell, alle anderen werden nach dem Download gelöscht

**Chat und Work:** Chat ist fürs Schreiben und kleine Aufgaben. **Work** kann alles – auf
Wunsch mit Plan, dessen Schritte Jon live abhakt. Websites, Präsentationen, Dokumente und
Podcasts landen als Ergebnis-Karte im Chat: **Ansehen** öffnet eine Website direkt in der
App, Skripte laufen auf dem Pi, und jede Datei kannst du **aufs Handy oder auf den Pi**
laden. Hochgeladene Bilder beschreibt Jon, Videos schaut er sich an, Sprachnachrichten und
MP3s schreibt er ab – ebenfalls wahlweise auf dem Handy oder auf dem Pi gespeichert.

**Befehle wie in Telegram:** Ein `/` im Eingabefeld zeigt alle Befehle, zum Beispiel
`/video`, `/live`, `/website`, `/podcast`, `/wecker 6:30`, `/timer 10`, `/fokus 45`,
`/schritte`, `/gym Bankdrücken 3x10 60kg`, `/offline` oder `/sos`.

**Für die Familie:**

- **Bildschirmzeit** mit Tageslimits pro App, **Schlafenszeit** und sofortiger Pause
  (mit Gerätemodus sperrt Jon die Apps überall, sonst beim Öffnen über Jon)
- **Wecker & Timer** am Handy – auch per Sprache („Hey Jon, weck mich um halb sieben“)
- **Kamera** in Jon, Fotos landen in der Galerie unter „Jon“
- **Durchsage vom PC** (wird laut vorgelesen, mit Lesebestätigung) und **Handy klingeln
  lassen**, auch wenn es lautlos ist
- **SOS-Knopf** im Menü: lange drücken, dann meldet Jon sich am PC (Hinweis, Chat-Eintrag,
  blinkendes Fenster) und per Telegram – auf Wunsch mit Standort (Karte in Jon, Standort in
  Telegram) und direktem Anruf danach
- **Extra-Zeit anfragen:** Ist eine App gesperrt, bittet das Kind um 15, 30 oder 60 Minuten.
  Die Anfrage kommt am PC als Karte im Chat und per Telegram an (`/ja` oder `/nein`), die
  Antwort sofort am Handy
- **Kinder-Modus:** Antworten passend zum Alter, Hausaufgaben-Hilfe Schritt für Schritt,
  SafeSearch, nur sichere Werkzeuge – für Jon am PC oder Pi, den eigenen Zugang und die
  Offline-KI
- **Wochenbericht** jeden Sonntag um 18 Uhr per Telegram und in Jon, mit Balkendiagramm am PC
  (Geräte → Woche) und am Handy (Bildschirmzeit)
- **Eltern-Übersicht** am PC unter Einstellungen → Geräte: Bildschirmzeit, Limits,
  Schlafenszeit, Pause, Durchsagen, Klingeln, Extra-Zeit-Anfragen und SOS-Meldungen
- **Admin-PIN** schützt Kiosk und Einstellungen – auf Wunsch auch per Fingerabdruck

**Mehrere Jons:** Ein Handy kann mit mehreren Jons gekoppelt sein, etwa mit dem Pi und dem PC.
Unter **Einstellungen → Verbindungen** wechselst du per Tipp, und fällt der aktive aus, springt
das Handy automatisch zum nächsten. Die freigegebenen Apps lassen sich in der Kindersicherung
**verstecken** – dann zeigt Jon sie erst nach dem Entsperren der Verwaltung.

**Rund ums Handy:** Freie App-Auswahl für den Kiosk, Teilen aus jeder App an Jon, Widget und
Schnellzugriff-Kachel, Benachrichtigungen auch bei geschlossener App, Sicherung auf den PC
oder Pi (täglich automatisch) oder als Datei, eine Datenschutz-Seite mit „Alle Daten
löschen“ und die ganze App auch auf **Englisch** (Einstellungen → Sprache). Updates kommen
ohne Kabel von deinem PC oder Pi; ein neues Handy lädt die App unter
`http://<jon>:8756/geraet`. Ohne Tailscale koppelt ein Handy im selben WLAN, sobald im
Assistenten „Jon-Gerät einrichten“ **Im Heimnetz erreichbar** an ist.

**Fitness:** Schritte (mit Tagesziel und Verlauf), Trainings mit Sätzen und Gewichten,
Rekorde und Serien – Jon trägt auch Sätze wie „Ich war im Gym, Bankdrücken 3x10 mit 60 kg“
selbst ein. **Jon Chat** (Freunde-Chat) gibt es in der App ebenfalls.

**Sprache:** Das Gespräch startet nur, wenn du tippst oder deutlich „Hey Jon“ bzw.
„Hallo Jon“ sagst. Das Sprachmodell dafür (45 MB) lädt Jon beim Einschalten nach, so bleibt
die App selbst bei rund 35 MB. Unter **Einstellungen → Freigaben** legst du fest, ob Jon vor Aktionen
immer fragt, nur bei riskanten – oder nie („alles erlauben“). Am PC gibt es dieselbe Wahl
unter „PC-Steuerung durch Jon“. Wird der Kiosk verlassen, ist Jon wieder eine normale App:
Zurück oder Home schließt sie, und in den Einstellungen gibt es „Jon schließen“. Hält Android
den Kiosk danach doch einmal fest, zeigt Jon oben „Jetzt neu starten“.

---

## Jon im Browser (Erweiterung)

Die **Jon-Erweiterung** für Chrome, Edge und Brave (Manifest V3) bringt Jon in jeden Tab.
Sie enthält keinen zweiten Jon — sie spricht über `127.0.0.1` mit dem Jon, der auf deinem
Rechner läuft: dein Modell, dein Gedächtnis, deine Projekte.

**Klick auf das Jon-Symbol:** Diese Seite zusammenfassen · erklären · Thema recherchieren ·
markierten Text verbessern · zu Jons Wissen hinzufügen · in ein Projekt speichern ·
mit Jon öffnen · frei fragen. Die Antwort läuft Wort für Wort mit.

**Rechtsklick → „Mit Jon …"** auf jeder Seite und jeder Markierung: Erklären,
Zusammenfassen, Übersetzen, Recherchieren, Zu Jon senden, Zu Projekt hinzufügen,
Als Notiz speichern.

**Einrichten**

1. Ordner holen: [`jon-erweiterung.zip`](https://getjon.info/jon-erweiterung.zip) von der
   Website entpacken — oder `resources\extension` aus deiner Jon-Installation nehmen,
   die Erweiterung liegt jedem Windows-Paket bei. Aus dem Quellcode: der Ordner
   [`extension/`](extension/).
2. `chrome://extensions` öffnen → **Entwicklermodus** einschalten →
   **Entpackte Erweiterung laden** → den Ordner auswählen.
3. In Jon: **Einstellungen → Diagnose → Kopplung**, Geräte-Schlüssel kopieren.
   In der Erweiterung: Jon-Symbol → Zahnrad → Adresse (Standard `http://127.0.0.1:8756`) und
   Schlüssel eintragen → **Speichern** → **Verbindung testen**.

**Datenschutz**

- Kein dauerhaftes Content-Script: Seiteninhalte werden nur gelesen, wenn du eine Aktion
  auslöst — abschaltbar in den Einstellungen der Erweiterung.
- Übertragen werden nur URL, Titel, Metadaten, markierter Text und der sichtbare
  Hauptinhalt der aktuellen Seite.
- Im Chat nutzt die Erweiterung nur Jons **Gast-Werkzeuge** (z. B. Websuche): keine
  Dateien, keine Systembefehle.
- Der Geräte-Schlüssel liegt ausschließlich im lokalen Speicher dieses Browsers; im
  Erweiterungscode stehen keine Passwörter und keine API-Schlüssel.

Details: [extension/README.md](extension/README.md)

---

## Spiele & Online-Koop

Jon bringt die **FelWorks Game Collection** mit (Werkzeuge → Spiele): **ECHO**
(Psychological Horror), **AETHERIA** (Open-World-RPG), **STARFALL** (Schwarzloch-Simulation),
die **Harmonischen Inseln** (cozy Aufbauspiel) und die **Blockwelt** (Voxel-Sandbox mit
endloser Welt).
AETHERIA und die Blockwelt haben einen echten Online-Koop über einen
Freundschaftscode.

### So spielt ihr zusammen

1. Einer klickt **Spiel erstellen** — der Server legt eine Lobby an und nennt einen
   6-stelligen Code, z. B. `AB39KD`, plus eine **Einladung mit Adresse** wie
   `AB39KD@192.168.1.20:8760` für Spiele über das Internet.
2. Der andere klickt **Spiel beitreten** und tippt den Code ein. Seit v3.36.3 genügt der
   Code auch **von einem anderen Rechner im selben Netzwerk**: Jon fragt per
   UDP-Broadcast (Port 8761), wer die Lobby hat, und verbindet direkt dorthin —
   Laptop und PC finden sich also von allein. In der Blockwelt zeigt
   **Netzwerk durchsuchen** alle offenen Spiele im Heimnetz zum Anklicken.
3. Gast auf **Bereit**, Host auf **Starten** — beide spawnen gleichzeitig in dieselbe Welt.

In der Blockwelt: **O** öffnet die Lobby, **Z** ist der Team-Chat, **B** spielt ein Emote,
**Strg** duckt.

Der Server ist Jon selbst und läuft schon, sobald `start-jon.bat` oder `Jon.exe` gestartet
ist. Es braucht keinen extra Dienst.

| Was | Wo |
| --- | --- |
| Blockwelt (Browser) | WebSocket auf Port **8760** (`/api/mp/ws`), im Netzwerk erreichbar |
| AETHERIA | TCP auf Port **8759**, im Netzwerk erreichbar |
| Lobby im Netzwerk finden | UDP **8761** (Broadcast-Suche nach Freundschaftscodes) |
| Blockwelt für Gäste ohne Jon | `http://<adresse>:8760/blockwelt` |
| Lobby-Status ansehen | `GET /api/mp/status`, `GET /api/mp/lobby/<CODE>` |
| Code im Netzwerk suchen | `GET /api/mp/find/<CODE>`, alle offenen Spiele: `GET /api/mp/scan` |
| Netzwerk-Diagnose | `GET /api/mp/network` (Adressen, Ports, Firewall-Status) |

### Heimnetz und Internet

Jon hört für den Koop auf **eigenen Ports (8760, 8759 und UDP 8761)**, die im Netzwerk
erreichbar sind — der Rest von Jon (Chat, Dateien, PC-Steuerung auf 8756) bleibt weiter
nur auf deinem Rechner. `JON_LAN` brauchst du dafür **nicht**.

- **Heimnetz**: nur den Code weitergeben. Kennt das Jon des Gastes den Code nicht, sucht
  es den Gastgeber im Netzwerk und schickt den Spieler mit einer `redirect`-Antwort
  direkt dorthin — im Browser wie in AETHERIA.
- **Windows-Firewall**: blockt sie die Koop-Ports, steht in der Lobby ein Hinweis mit
  dem Knopf **Netzwerk freigeben** (`POST /api/mp/firewall`). Der legt nach einer
  Windows-Rückfrage die zwei Regeln „Jon Koop" an — nur für diese drei Ports.
- **Übers Internet**: Portfreigabe für 8760 (Browser) und 8759 (AETHERIA) auf dem
  Rechner des Gastgebers — oder ein öffentlich erreichbarer Jon-Server, dann reicht der
  Code allein.
- Im Beitreten-Feld sind beide Formen erlaubt: `AB39KD` und `AB39KD@meinserver.de:8760`
  (in AETHERIA `AB39KD@meinserver.de:8759`).
- Die Einladung nennt die **echte LAN-Adresse**: Jon liest die Netzwerkkarten über
  `GetAdaptersAddresses` aus und sortiert VPN-, Hyper-V-, VirtualBox- und WSL-Adapter
  nach hinten, statt einfach die erste Adresse des Rechnernamens zu nehmen.

### Technik in Kurzform

- **Serverautoritativ**: Positionen, Blöcke, Türen, Hebel, Rätsel, Items, NPCs, Quests
  und Checkpoints werden serverseitig geprüft. Unmögliche Bewegung wird korrigiert,
  Items lassen sich nicht erfinden, Ratenbegrenzung pro Spieler.
- **20-Hz-Snapshots mit Delta-Kompression** — nur Änderungen gehen über die Leitung,
  gegen den letzten bestätigten Snapshot des jeweiligen Clients.
- **Interpolation (110 ms Puffer), Extrapolation bis 280 ms, Client-Prediction** für den
  eigenen Charakter und Lag-Kompensation über einen Positionsverlauf pro Spieler.
- **Heartbeat, Ping, Paketverlust, automatischer Reconnect** — die Sitzung bleibt 150 s
  reserviert und wird auf Platte gesichert, übersteht also auch einen Backend-Neustart.

### Das neue ECHO

- **Ganz neues Spiel**: Du parkst oben auf der Klinik St. Elias und musst hinunter in den Keller.
  Der Startbildschirm zeigt das ganze Krankenhaus.
- **Schwester Hanna ist blind und hört dich**: Schleichen, verstecken, nicht rennen. Die
  Verbundenen bewegen sich nur, wenn du wegsiehst. Dazu 22 Schreckmomente und zwei Enden.
- ECHO ist für eine Person, Koop gibt es in AETHERIA und der Blockwelt.
- Diagnose für den Koop: `ECHO/bin/ECHO.exe -nettest 127.0.0.1:8759` schreibt das
  Ergebnis nach `ECHO/echo.log`.


---

## Setup

Es gibt zwei Wege. **Fast alle wollen Weg A** — da brauchst du weder Python noch Node.js
noch eine `.env`.

| | Weg A: Jon-Setup.exe | Weg B: Quellcode |
| --- | --- | --- |
| Für wen | einfach benutzen | mitentwickeln, Pi, Linux |
| Vorbereitung | keine | Python 3.12+, Node.js 20+ |
| API-Keys | in der App unter **Konten** | in der App oder in der `.env` |
| Updates | Knopf in der App | `/update` (`git pull`) |
| Dauer | ~2 Minuten | ~10 Minuten |

---

### Weg A — Installation mit `Jon-Setup.exe`

**1. Herunterladen**

[Jon-Setup.exe](https://github.com/Lightning702/Jon---AI/releases/latest/download/Jon-Setup.exe)
(~280 MB) oder über [getjon.info](https://getjon.info). Wer nichts installieren will,
nimmt [Jon-Windows.zip](https://github.com/Lightning702/Jon---AI/releases/latest/download/Jon-Windows.zip):
entpacken, `Jon.exe` starten, fertig — Schritt 2 und 3 entfallen dann.

**2. Windows-Warnung wegklicken**

Beim ersten Start meldet sich SmartScreen mit *„Der Computer wurde durch Windows
geschützt"*. Das liegt **nicht** an einem Virus, sondern daran, dass die Datei nicht mit
einem kostenpflichtigen Zertifikat signiert ist. Klicke auf **Weitere Informationen** →
**Trotzdem ausführen**. Der komplette Quellcode liegt hier im Repo, du kannst Jon
jederzeit selbst bauen.

**3. Installieren**

Der Installer fragt nach dem Zielordner (Vorgabe passt), legt Startmenü- und
Desktop-Verknüpfung an und startet Jon danach automatisch. Installiert wird **für den
aktuellen Benutzer**, also ohne Administratorrechte.

Mit dabei sind: die Jon-App, **Mini Jon** (die Desktop-Figur), das komplette **Backend**
(startet automatisch mit) und die **FelWorks Game Collection**. Nichts davon musst du
separat einrichten.

**4. Einen API-Schlüssel eintragen**

Ohne Schlüssel kann Jon nicht denken. In der App: **Personen-Symbol oben rechts →
Konten** → Anbieter wählen → Schlüssel einfügen → speichern. Jon liest danach automatisch
alle verfügbaren Modelle aus.

Ein kostenloser Anfang: [build.nvidia.com](https://build.nvidia.com) → Konto anlegen →
API-Key erzeugen (beginnt mit `nvapi-`). Die Schlüssel landen ausschließlich lokal in
`accounts.json`, niemals im Repo oder in der Cloud.

> **Tipp:** Jon und Mini Jon nutzen getrennte Modelle. Mit **einem** Schlüssel teilen sie
> ihn sich. Trägst du **zwei durch Komma getrennt** ein, gehört der erste Mini Jon und
> Telegram, der zweite Jon — dann bremsen sie sich gegenseitig nicht aus.

**5. Loslegen**

- `Strg+Alt+J` — Jon-Fenster zeigen/verstecken
- `Strg+Alt+Leertaste` — Schnellfrage überall auf dem Bildschirm
- `Strg+Alt+K` — Mini Jon ein/aus
- **Werkzeuge → Spiele** oder `/spiele` — ECHO, AETHERIA, Blockwelt

**Wo liegen meine Daten?**
Alles unter `%LOCALAPPDATA%\Jon\data` — Chats, Gedächtnis, Konten, Wissensbasis,
Spielstände. Ein Update fasst diesen Ordner nicht an. Das Zahnrad-Menü exportiert alles
als ZIP (ohne Schlüssel), zum Umziehen auf einen anderen PC.

**Beenden und Hintergrund**
Das **X** beendet Jon vollständig, inklusive Backend. Soll er im Hintergrund bleiben
(Schnellfrage und Hotkeys weiter aktiv), nimm den **⌄**-Knopf daneben oder im
Infobereich → *Im Hintergrund weiterlaufen*.

**Aktualisieren**
`/update` im Chat oder der Update-Knopf: Jon lädt die neue Version selbst herunter,
prüft sie, fragt einmal nach, schließt sich und installiert. Danach startet er von
allein wieder — deine Daten bleiben, wie sie sind.

**Deinstallieren**
Windows-Einstellungen → *Apps* → **Jon** → Deinstallieren. Der Datenordner bleibt
absichtlich stehen; lösche `%LOCALAPPDATA%\Jon` von Hand, wenn du wirklich alles los
sein willst.

**Wenn etwas klemmt**

| Symptom | Ursache und Abhilfe |
| --- | --- |
| „Backend nicht erreichbar" | Das Backend braucht beim allerersten Start ein paar Sekunden. Bleibt es dabei: Jon einmal ganz beenden (X) und neu starten |
| Port 8756 belegt | Ein altes Backend läuft noch. Jon räumt das beim Beenden selbst auf; sonst im Task-Manager `jon-backend.exe` beenden |
| Freund kann dem Koop nicht beitreten | Im selben Netzwerk genügt der Code — findet Jon den Gastgeber nicht, blockt meist die Firewall: in der Lobby **Netzwerk freigeben** klicken (Ports 8759, 8760, UDP 8761). Über das Internet die **Einladung mit Adresse** (`AB39KD@84.12.9.3:8760`) plus Portfreigabe beim Gastgeber |
| SmartScreen erscheint erneut | Nach jedem Update einmal normal, siehe Schritt 2 |

---

### Weg B — Aus dem Quellcode

#### 1. Umgebungsvariablen

```bash
cp .env.example .env
```

Trage deine API-Keys in `.env` ein. **Keys gehören niemals in den Quellcode.** Alternativ
verbindest du Anbieter zur Laufzeit im Konten-Bereich.

```
NVIDIA_API_KEY=nvapi-...
DEFAULT_PROVIDER=nvidia
DEFAULT_JON_MODEL=nvidia/nemotron-3-ultra-550b-a55b
DEFAULT_EMIL_MODEL=meta/muse-glimmer-30b
```

Jon und Mini Jon laufen auf getrennten Modellen. Mit **einem** Key teilen sie ihn sich.
Willst du beide gleichzeitig ohne Bremse nutzen, hinterlege **zwei Keys mit Komma** —
der erste gehört Mini Jon und Telegram, der zweite Jon:

```
NVIDIA_API_KEY=erster-key-fuer-mini-jon-und-telegram, zweiter-key-fuer-jon
```

#### 2. Backend

```bash
cd backend
python -m pip install -r requirements.txt
python -m app.main
```

Backend: `http://127.0.0.1:8756` — API-Docs: `http://127.0.0.1:8756/docs`.

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

`npm run dev` startet Vite und Electron zusammen. `npm run build` erzeugt einen
Produktions-Build, `npm run package` ein Windows-Paket (electron-builder).

Details und Fehlerbehebung: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

---

## Dokumentation

| Dokument | Inhalt |
|----------|--------|
| [docs/FEATURES.md](docs/FEATURES.md) | Vollständige Funktionsliste |
| [docs/OLLAMA.md](docs/OLLAMA.md) | Ollama: lokale Modelle, Server im Netzwerk, Tailscale |
| [docs/CLI.md](docs/CLI.md) | `jon` Coding-Agent im Terminal |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architekturübersicht |
| [docs/API.md](docs/API.md) | Komplette API- und Tool-Referenz |
| [docs/SKILLS.md](docs/SKILLS.md) | Skill-/Plugin-Dokumentation |
| [docs/ANDROID.md](docs/ANDROID.md) | Handy-App im Detail |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Entwicklerhandbuch |
| [docs/EXAMPLES.md](docs/EXAMPLES.md) | Beispiele & Rezepte |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Roadmap |
| [docs/FAQ.md](docs/FAQ.md) | Häufige Fragen |
| [CHANGELOG.md](CHANGELOG.md) | Änderungsverlauf |

---

## Sicherheit

- API-Keys werden aus Umgebungsvariablen oder dem lokalen Konten-Speicher (`data/`) geladen,
  niemals aus dem Quellcode. Ganz ohne Schlüssel geht es mit
  [Ollama](docs/OLLAMA.md) — dann verlässt kein einziges Wort deinen Rechner.
- Öffnest du deinen Ollama-Server für andere Geräte (`OLLAMA_HOST=0.0.0.0`), beachte:
  Ollama kennt keine Passwörter. Gib den Port niemals im Router nach außen frei — für
  unterwegs ist Tailscale oder ein VPN der richtige Weg.
- `.env` und der komplette `data/`-Ordner sind über `.gitignore` ausgeschlossen.
- Die System- und Tool-Aktionen laufen mit den Rechten des angemeldeten Benutzers. Der
  Standardmodus „Zuerst fragen" verlangt vor jeder Aktion eine Freigabe.
- **Geräte-Schlüssel (seit 4.36.0):** Jede `/api/`-Anfrage braucht das Token aus
  `data/access.token`. Ohne es antwortet Jon mit 401 — das gilt auch für Anfragen von
  `127.0.0.1`, damit keine Webseite in deinem Browser den lokalen Port ansprechen kann.
  Die Jon-App bekommt den Schlüssel beim Start automatisch. Ausgenommen sind nur
  `/api/health` und die Spiele-Schnittstelle `/api/mp/`, damit Mitspieler beitreten können.
- `CORS_ORIGINS` steht nicht mehr auf `*`, sondern erlaubt nur die Adressen von Jons
  eigener Oberfläche. Ein eigener Wert in der `.env` überschreibt das.
- Das Backend ist an `127.0.0.1` gebunden; `JON_LAN=1` öffnet es fürs eigene WLAN. Für
  eine Freigabe ins offene Internet reicht der Geräte-Schlüssel allein nicht — dafür
  gehört ein VPN oder Tailscale davor.
- Updates werden gegen die `SHA256SUMS.txt` des Releases geprüft und bei Abweichung
  verworfen.
- **Noch offen:** Die `.exe` ist nicht signiert. Windows SmartScreen meldet deshalb einen
  unbekannten Herausgeber. Das braucht ein gekauftes Code-Signing-Zertifikat und lässt
  sich im Quellcode nicht lösen.
