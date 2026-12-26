import { z, h, zahl } from './zeichen.js';
import { WAREN, WARE, KATEGORIEN, STUFEN, MODI, INSEL, inselstand } from '../../gemeinsam/katalog.js';
import { STUFENZAHL, EP_STUFE, stufeVon, epBis } from '../../gemeinsam/spielpass.js';
import { einstellungen, setzen, stufeWaehlen, STUFEN as GRAFIK } from '../einstellungen.js';
import { AKTIONEN, belegung, belegen, tastenZurueck, tastenname } from '../tasten.js';
import { spiele, klangRegeln } from '../klang.js';

const STUFE = Object.fromEntries(STUFEN.map((s, i) => [i, s]));
const SEITEN = [['spielen', 'Spielen', 'spielen'], ['shop', 'Item-Shop', 'shop'], ['spielpass', 'Spielpass', 'pass'], ['spind', 'Spind', 'spind'], ['sammlung', 'Sammlung', 'sammlung'], ['aufgaben', 'Herausforderungen', 'ziel'], ['statistik', 'Statistiken', 'statistik'], ['regler', 'Einstellungen', 'regler'], ['entwickler', 'Entwickler', 'code']];
const MODUSTEXT = { krone: 'Die Sturmkrone ist zerbrochen. Sammle drei Splitter, schmiede sie in Kronstadt und halte die Krone 90 Sekunden. Wer ausscheidet, fliegt wieder ein.', kronentrupp: 'Kronenjagd zu viert. Eure Kronenzeit zählt zusammen.', solo: 'Alle gegen alle. 100 starten, eine Person trägt die Krone.', duo: 'Zu zweit gegen 49 andere Paare.', trupp: 'Vier in einem Team gegen 24 andere Trupps.', duell: 'Eigene Arena, volle Ausrüstung, Bauen an. Wer zuerst fünf Runden gewinnt, siegt.', schnell: 'Kleiner Sturm, Startwaffen, sofort Aktion.', uebung: 'Ohne Sturm und ohne Ausscheiden bauen, fahren und schießen üben.' };
const P1 = (x) => (x * 100).toFixed(1).replace('.', ',') + ' %';
const SCHWERE = ['Leicht', 'Normal', 'Schwer', 'Gnadenlos'];
const MIT_PROBE = ['shop', 'spind', 'sammlung', 'spielpass', 'entwickler'];
const BELOHNPUNKTE = [100, 200, 300, 500, 1000];

export class Menue {
  constructor(netz, raum, wege) {
    Object.assign(this, { netz, raum, wege });
    this.w = document.querySelector('#menue');
    this.seite = 'spielen';
    this.kat = 'outfit';
    this.art = 'outfit';
    this.probe = null;
    this.gruppe = null;
    this.dev = 'shop';
    this.stufe = 0;
    this.sicher = null;
    this.w.addEventListener('click', (e) => this.klick(e));
    this.w.addEventListener('input', (e) => this.wert(e));
    this.w.addEventListener('submit', (e) => { e.preventDefault(); this.formular(e.target); });
    netz.auf('lan', (m) => { this.lan = m; this.malen(); });
    netz.auf('konto', (k) => { const alt = this.k; this.k = k; this.malen(alt); }).auf('gruppe', (g) => { this.gruppe = g.code ? g : null; if (this.seite === 'spielen') this.malen(); })
      .auf('passda', (m) => { spiele('kauf'); this.raum.funkeln(['#ffc94a', '#fff', '#72ecff']); const n = m.neu.length; this.hinweis(n ? `Der Spielpass gehört dir. ${n} ${n === 1 ? 'Belohnung' : 'Belohnungen'} sofort freigeschaltet` : 'Der Spielpass gehört dir'); })
      .auf('fehler', (m) => { this.hinweis(m.text, true); spiele('nein'); }).auf('gekauft', (m) => { spiele('kauf'); this.raum.funkeln(); this.anlegen(m.id); this.hinweis(`${WARE[m.id].name} gehört jetzt dir${WARE[m.id].art === 'emote' ? '' : ' und ist angezogen'}`); });
  }

  hinweis(t, schlecht = false) { const e = document.querySelector('#hinweis'); e.textContent = t; e.className = 'an' + (schlecht ? ' schlecht' : ''); clearTimeout(this.hu); this.hu = setTimeout(() => { e.className = ''; }, 3200); }

  zeigen(an) { this.w.hidden = !an; if (an) this.malen(); }
  get versatz() { return { shop: 0.24, spind: 0.24, sammlung: 0.24, spielpass: 0.3, entwickler: 0.3, spielen: 0.06 }[this.seite] ?? (this.seite === 'spielen' ? 0 : 0.27); }

  kachel(w, { preis = null, an = false } = {}) {
    const s = STUFE[w.stufe], da = this.k.besitz.includes(w.id), pass = this.k.pass.stufen.indexOf(w.id) + 1;
    return `<button class="kachel ${an ? 'an' : ''} ${this.probe === w.id ? 'probe' : ''}" data-ware="${w.id}" style="--s:${s.farbe}"><img src="bilder/${w.id}.webp" alt="" loading="lazy"><b>${h(w.name)}</b><small>${an ? 'Ausgerüstet' : da ? 'In Besitz' : preis != null ? `${z('punkt')}${preis < w.preis ? `<s>${zahl(w.preis)}</s> ` : ''}${zahl(preis)}` : pass ? `${z('pass')}Stufe ${pass}` : z('schloss') + (this.k.nicht.includes(w.id) ? 'Nicht im Shop' : s.name)}</small></button>`;
  }

  malen() {
    if (this.w.hidden || !this.k) return;
    const k = this.k, akt = document.activeElement, name = akt?.closest?.('#menue') && akt.name, wert = name ? akt.value : null, roll = this.w.querySelector('.rollt')?.scrollTop;
    const offen = this.frisch ? [] : [...this.w.querySelectorAll('form input[name]')].filter((e) => e.value !== e.defaultValue).map((e) => [e.name, e.value]);
    this.frisch = false;
    this.w.dataset.seite = this.seite;
    this.w.innerHTML = `<header><h1>${z('krone')}<span>STURM<em>KRONE</em></span></h1><nav aria-label="Hauptmenü">${SEITEN.map(([id, t, s]) => `<button data-seite="${id}" title="${t}" ${id === this.seite ? 'aria-current="page"' : ''}>${z(s)}<span>${t}</span></button>`).join('')}</nav>
      <div class="konto"><b>${h(k.name)}</b><span class="punkte">${z('punkt')}${k.entwickler ? 'Unbegrenzt' : zahl(k.punkte)}</span></div></header><main>${this['s_' + this.seite](k)}</main>`;
    const r = this.w.querySelector('.rollt');
    if (r && roll) r.scrollTop = roll;
    for (const [n, v] of offen) { const e = this.w.querySelector(`form input[name="${n}"]`); if (e) e.value = v; }
    if (name) { const e = this.w.querySelector(`[name="${name}"]`); if (e) { if (e.type !== 'range') e.value = wert; e.focus(); } }
    const probe = MIT_PROBE.includes(this.seite) ? this.probe : null;
    this.raum.zeigen(k.ausruestung, probe);
  }

  s_spielen(k) {
    const e = einstellungen(), g = this.gruppe, a = k.aufgaben;
    const duell = e.modus === 'duell', warten = g && !g.leitung, zuZweit = duell && g?.leute.length === 2;
    return `<section class="start"><div class="modi" role="radiogroup" aria-label="Spielmodus">${Object.entries(MODI).map(([id, [n, m]]) => `<button role="radio" aria-checked="${e.modus === id}" data-modus="${id}"><b>${n}</b><small>${id === 'krone' ? 'mit Wiederkehr' : id === 'uebung' ? 'ohne Wertung' : id === 'duell' ? 'Arena' : m > 1 ? m + ' im Team' : 'allein'}</small></button>`).join('')}</div>
      <div class="spalte">${this.passkarte(k)}<div class="karte"><h2>${MODI[e.modus][0]}</h2><p class="erklaer">${MODUSTEXT[e.modus]}</p>
      ${e.modus === 'uebung' ? '' : zuZweit ? '<p class="erklaer">Du spielst gegen deine Gruppe.</p>' : `<div class="wahl"><div class="umschalter" role="radiogroup" aria-label="Gegner"><button role="radio" aria-checked="${!!e.privat}" data-privat="1">${duell ? 'Gegen Bot' : 'Nur Bots'}</button><button role="radio" aria-checked="${!e.privat}" data-privat="0">Echte Spieler</button></div>${e.privat ? `<select name="schwere" aria-label="Stärke der Bots">${SCHWERE.map((s, i) => `<option value="${i}" ${+e.schwere === i ? 'selected' : ''}>${s}</option>`).join('')}</select>` : ''}</div>`}
      <button class="los" data-tu="los" ${warten ? 'disabled' : ''}>${warten ? 'Warte auf die Leitung' : 'SPIELEN'}</button></div></div></section>
      <aside class="rechts">${this.insel(k)}<div class="block"><h2>Heute</h2>${a.map((t) => this.aufgabe(t)).join('')}</div>
      <div class="block"><h2>Gruppe</h2>${g ? `<p class="gcode">Code <b>${g.code}</b></p><ul class="leute">${g.leute.map((l) => `<li><img src="bilder/${l.outfit}.webp" alt="">${h(l.name)}</li>`).join('')}</ul><button data-tu="gruppeweg">Gruppe verlassen</button>` : `<form data-f="gruppe"><input name="code" placeholder="Code" maxlength="6" autocomplete="off" aria-label="Gruppencode"><button>Beitreten</button></form><button data-tu="gruppeneu">Neue Gruppe</button>`}</div>
      ${e.privat && !this.lan?.an ? '</aside>' : `<div class="block"><h2>Im Heimnetz spielen</h2>${this.lan?.an ? `<p class="klein">Am anderen PC im Browser öffnen:</p>${this.lan.adressen.slice(0, 2).map((x) => `<b class="adresse">${h(x)}</b>`).join('') || '<p class="klein">Dieser PC ist gerade in keinem Netz.</p>'}<button data-tu="lanaus">Schließen</button>` : '<p class="klein">Lässt andere aus eurem WLAN mitspielen, zum Beispiel im 1 gegen 1.</p><button data-tu="lanan">Öffnen</button>'}</div></aside>`}`;
  }

  passlage(k) {
    const p = k.pass, stufe = stufeVon(p.ep), ganz = stufe >= STUFENZAHL, hat = p.ep - epBis(stufe);
    return { p, stufe, ganz, hat, anteil: ganz ? 1 : hat / EP_STUFE };
  }

  naechsterSkin(k, ab = 0) {
    const l = k.pass.stufen;
    for (let i = ab; i < l.length; i++) if (WARE[l[i]]?.art === 'outfit' && !k.besitz.includes(l[i])) return l[i];
    return l.findLast((x) => WARE[x]?.art === 'outfit') || l.find((x) => WARE[x]) || null;
  }

  passkarte(k) {
    const { p, stufe, ganz, hat, anteil } = this.passlage(k);
    if (!p.an && !p.da) return '';
    const s = this.naechsterSkin(k);
    return `<button class="passkarte" data-seite="spielpass"><span class="marke">${stufe}</span><span class="mitte"><b>Spielpass</b><small>${ganz ? 'Alle Stufen geschafft' : p.da ? `${zahl(hat)} / ${zahl(EP_STUFE)} EP bis Stufe ${stufe + 1}` : 'Skins, Emotes und Fahrzeuge'}</small><i><u style="width:${100 * anteil}%"></u></i></span>${s ? `<img src="bilder/${s}.webp" alt="">` : ''}</button>`;
  }

  passkachel(k, w, i, stufe) {
    const n = i + 1, frei = n <= stufe, punkte = typeof w === 'number', art = WARE[w]?.art, da = k.pass.da && frei && w != null, s = STUFE[WARE[w]?.stufe ?? (punkte ? 3 : 0)];
    const stand = w == null ? '' : da ? `${z('haken')}Erhalten` : frei ? `${z('schloss')}Mit Spielpass` : `${z('schloss')}Stufe ${n}`;
    return `<button class="passteil ${art === 'outfit' ? 'skin' : ''} ${da ? 'da' : ''} ${frei ? 'frei' : ''} ${this.probe && this.probe === w ? 'probe' : ''} ${n === stufe ? 'jetzt' : ''}" ${punkte || w == null ? 'data-nichts="1"' : `data-ware="${w}"`} style="--s:${s.farbe}"><em>${n}</em>${punkte ? `<span class="muenze">${z('punkt')}</span>` : w ? `<img src="bilder/${w}.webp" alt="" loading="lazy">` : `<span class="muenze leer">${z('leer')}</span>`}<b>${punkte ? zahl(w) + ' Punkte' : w ? h(WARE[w].name) : 'Leer'}</b><small>${stand}</small></button>`;
  }

  s_spielpass(k) {
    const { p, stufe, ganz, hat, anteil } = this.passlage(k), preis = k.entwickler ? 0 : p.preis, fehlt = preis - k.punkte, skins = p.stufen.filter((x) => WARE[x]?.art === 'outfit').length;
    this.probe ||= this.naechsterSkin(k);
    const kauf = p.da ? `<p class="gehoert">${z('haken')} Gehört dir</p>` : !p.an ? '<p class="erklaer">Gerade nicht im Verkauf.</p>' : `<button class="gross" data-tu="passkaufen" ${fehlt > 0 && !k.entwickler ? 'disabled' : ''}>${preis ? `${z('punkt')} ${zahl(preis)} Punkte` : 'Gratis freischalten'}</button>${fehlt > 0 && !k.entwickler ? `<small>Dir fehlen noch ${zahl(fehlt)} Punkte</small>` : ''}`;
    return `<section class="regal pass rollt"><div class="passkopf"><div class="abzeichen"><small>Stufe</small><b>${stufe}</b></div><div class="passmitte"><h2>Spielpass</h2><span>${h(p.titel)}</span><div class="epbalken"><i style="width:${100 * anteil}%"></i></div><small>${ganz ? 'Alle Stufen geschafft' : `${zahl(hat)} / ${zahl(EP_STUFE)} EP bis Stufe ${stufe + 1}`}</small></div><div class="passkauf">${kauf}</div></div>
      <p class="erklaer">${p.da ? 'EP bekommst du in jedem gewerteten Match für deinen Platz, Ausschaltungen, Splitter und Herausforderungen.' : `${skins} exklusive Skins und dazu Emotes, Fahrzeuge und mehr. Nichts davon gibt es im Item-Shop. Was du schon erspielt hast, bekommst du beim Kauf sofort.`}</p>
      <div class="passreihe">${p.stufen.map((w, i) => this.passkachel(k, w, i, stufe)).join('')}</div></section>${this.detail(k)}`;
  }

  insel(k) {
    const n = k.stat.splitter || 0, f = inselstand(n), o = INSEL[f], vor = f ? INSEL[f - 1] : null, ab = vor?.ab || 0;
    return `<div class="block inselfrei"><h2>Befreie die Insel <small>${f} / ${INSEL.length}</small></h2>${vor ? `<p class="klein">${vor.text}</p>` : '<p class="klein">Eine Maschine hat den Sturm geweckt und die Krone zerbrochen. Jeder Splitter drängt ihn zurück.</p>'}${o ? `<div class="aufgabe"><span>Nächster Ort: ${o.name}</span><b>+${o.lohn}</b><div><i style="width:${(100 * (n - ab)) / (o.ab - ab)}%"></i></div><small>${n - ab} / ${o.ab - ab} Splitter</small></div>` : '<p class="klein">Alle Orte sind frei.</p>'}</div>`;
  }

  aufgabe(t) { return `<div class="aufgabe ${t.fertig ? 'fertig' : ''}"><span>${h(t.name)}</span><b>${t.fertig ? z('haken') : '+' + t.lohn}</b><div><i style="width:${(100 * t.stand) / t.ziel}%"></i></div><small>${zahl(t.stand)} / ${zahl(t.ziel)}</small></div>`; }

  kategorien(a) { return `<div class="kats">${KATEGORIEN.map(([id, n]) => `<button data-kat="${id}" aria-pressed="${a === id}">${n}</button>`).join('')}</div>`; }

  detail(k) {
    const w = WARE[this.probe];
    if (!w) return '<div class="detail"><p>Wähle links einen Artikel, um ihn anzusehen.</p></div>';
    const s = STUFE[w.stufe], da = k.besitz.includes(w.id), an = w.art === 'emote' ? k.ausruestung.emotes.includes(w.id) : k.ausruestung[w.art] === w.id, platz = k.pass.stufen.indexOf(w.id) + 1, zu = !da && k.nicht.includes(w.id), p = k.entwickler ? 0 : k.angebote.find((x) => x.id === w.id)?.preis ?? w.preis;
    return `<div class="detail" style="--s:${s.farbe}"><small>${s.name} · ${KATEGORIEN.find((x) => x[0] === w.art)[1]}</small><h2>${h(w.name)}</h2>${w.gang === 'felix' ? '<p>Mit eigenem Gang und eigener Haltung</p>' : w.gruppe ? '<p>Tanzt gut im Kreis mit anderen</p>' : ''}${platz ? `<p class="nurpass">${z('pass')} Exklusiv im Spielpass, Stufe ${platz}</p>` : ''}
      ${zu && !(k.entwickler && this.seite !== 'spielpass') ? (platz ? (this.seite === 'spielpass' ? `<p>${platz <= stufeVon(k.pass.ep) ? 'Bekommst du sofort, sobald dir der Spielpass gehört.' : k.pass.da ? `Noch ${zahl(epBis(platz) - k.pass.ep)} EP bis zu dieser Stufe.` : `Bekommst du mit Stufe ${platz}, wenn dir der Spielpass gehört.`}</p>` : `<button class="gross" data-zumpass="${w.id}">Zum Spielpass</button>`) : '<p>Gerade nicht im Item-Shop.</p>') : da ? w.art === 'emote' ? `<p>Platz im Emoterad:</p><div class="plaetze">${k.ausruestung.emotes.map((e, i) => `<button data-rad="${i}" class="${e === w.id ? 'an' : ''}" title="${h(WARE[e]?.name || 'leer')}">${i + 1}</button>`).join('')}</div>` : `<button class="gross" data-tu="an" ${an ? 'disabled' : ''}>${an ? 'Angezogen und gespeichert' : 'Anziehen'}</button>` : `<button class="gross" data-tu="kaufen" ${k.punkte < p && !k.entwickler ? 'disabled' : ''}>${z('punkt')} ${p ? zahl(p) : 'Gratis freischalten'}</button>${k.punkte < p && !k.entwickler ? `<p>Dir fehlen noch ${zahl(p - k.punkte)} Punkte</p>` : ''}`}
      <p class="dreh">${z('drehen')} Ziehen dreht, Mausrad zoomt</p></div>`;
  }

  s_shop(k) {
    const l = WAREN.filter((w) => w.art === this.kat && !w.start && !k.nicht.includes(w.id)).sort((a, b) => b.stufe - a.stufe), st = Math.floor(k.bis / 3600000), mi = Math.floor((k.bis % 3600000) / 60000);
    return `<section class="regal rollt"><div class="kopf"><h2>Tagesangebote</h2><span>${z('uhr')} neu in ${st} h ${mi} min</span></div>${k.angebote.length ? `<div class="kacheln gross">${k.angebote.map((a) => this.kachel(WARE[a.id], { preis: a.preis })).join('')}</div>` : '<p class="erklaer">Heute gibt es keine Angebote.</p>'}
      <div class="kopf"><h2>Dauerhafte Sammlung</h2></div>${this.kategorien(this.kat)}${l.length ? `<div class="kacheln">${l.map((w) => this.kachel(w, { preis: k.angebote.find((a) => a.id === w.id)?.preis ?? w.preis })).join('')}</div>` : '<p class="erklaer">Hier ist gerade nichts im Item-Shop.</p>'}</section>${this.detail(k)}`;
  }

  s_spind(k) {
    const a = k.ausruestung, l = WAREN.filter((w) => w.art === this.kat && k.besitz.includes(w.id)).sort((x, y) => y.stufe - x.stufe);
    return `<section class="regal rollt"><div class="kopf"><h2>Spind</h2></div>${this.kategorien(this.kat)}<div class="kacheln">${l.map((w) => this.kachel(w, { an: w.art === 'emote' ? a.emotes.includes(w.id) : a[w.art] === w.id })).join('')}</div>
      <div class="kopf"><h2>Ausrüstungssets</h2></div><div class="sets">${[0, 1, 2, 3].map((i) => { const s = k.sets[i]; return `<div>${s ? `<img src="bilder/${s.a.outfit}.webp" alt=""><b>${h(s.name)}</b><button data-setladen="${i}">Anlegen</button>` : `<b>Set ${i + 1}</b><small>leer</small>`}<button data-setsichern="${i}">${z('platte')} Aktuelles sichern</button></div>`; }).join('')}</div></section>${this.detail(k)}`;
  }

  s_sammlung(k) {
    const l = WAREN.filter((w) => w.art === this.kat), da = l.filter((w) => k.besitz.includes(w.id)).length;
    return `<section class="regal rollt"><div class="kopf"><h2>Sammlung</h2><span>${k.besitz.length} von ${WAREN.length} gesammelt</span></div>${this.kategorien(this.kat)}<p class="erklaer">${da} von ${l.length} in dieser Kategorie</p><div class="kacheln sammel">${l.map((w) => this.kachel(w)).join('')}</div></section>${this.detail(k)}`;
  }

  s_aufgaben(k) {
    return `<section class="regal schmal rollt"><div class="kopf"><h2>Tägliche Herausforderungen</h2><span>${z('uhr')} neu in ${Math.floor(k.bis / 3600000)} h</span></div>${k.aufgaben.map((t) => this.aufgabe(t)).join('')}
      <div class="kopf"><h2>So verdienst du Punkte</h2></div><table>${[['Ausschaltung', 100], ['Kronensplitter gefunden', 15], ['Sturmkrone geschmiedet', 120], ['Weitschuss über 100 m', 50], ['Sturmkrone gewinnen', 300], ['Unter den letzten 3', 150], ['Unter den letzten 10', 75], ['Unter den letzten 25', 40], ['Match beendet', 25], ['Neuer Ort entdeckt', 10], ['Geheimer Ort entdeckt', 60], ['Je fünf Truhen', 30]].map(([a, b]) => `<tr><td>${a}</td><td>+${b}</td></tr>`).join('')}</table></section>`;
  }

  s_statistik(k) {
    const s = k.stat, w = [['Matches', s.matches], ['Siege', s.siege], ['Siegquote', s.matches ? Math.round((100 * s.siege) / s.matches) + ' %' : '–'], ['Top 10', s.top10], ['Kronensplitter', s.splitter || 0], ['Ausschaltungen', s.ausschaltungen], ['Meiste in einem Match', s.meiste], ['Je Match', s.matches ? (s.ausschaltungen / s.matches).toFixed(1).replace('.', ',') : '–'], ['Trefferquote', s.schuesse ? Math.round((100 * s.treffer) / s.schuesse) + ' %' : '–'], ['Schaden', zahl(s.schaden)], ['Truhen', s.truhen], ['Gebaute Teile', zahl(s.gebaut)], ['Rohstoffe', zahl(s.geerntet)], ['Gefahren', zahl(s.gefahren) + ' m'], ['Spielzeit', Math.floor(s.spielzeit / 3600) + ' h ' + Math.floor((s.spielzeit % 3600) / 60) + ' min']];
    return `<section class="regal schmal rollt"><div class="kopf"><h2>Statistiken</h2></div><div class="zahlenfeld">${w.map(([a, b]) => `<span><b>${b}</b>${a}</span>`).join('')}</div><div class="kopf"><h2>Letzte Matches</h2></div>${k.verlauf.length ? `<table><tr><th>Platz</th><th>Modus</th><th>Ausschaltungen</th><th>Punkte</th></tr>${k.verlauf.map((v) => `<tr class="${v.platz === 1 ? 'gold' : ''}"><td>${v.platz}</td><td>${MODI[v.modus]?.[0] || ''}</td><td>${v.aus}</td><td>+${zahl(v.punkte)}</td></tr>`).join('')}</table>` : '<p class="erklaer">Noch kein gewertetes Match gespielt.</p>'}</section>`;
  }

  belegungHoeren(b) {
    const id = b.dataset.aktion, platz = +b.dataset.platz;
    this.belegungEnde?.();
    b.textContent = 'Taste drücken';
    b.classList.add('wartet');
    const fertig = (code) => { this.belegungEnde(); if (code !== undefined) belegen(id, platz, code); this.neuRegler(b); };
    const t = (e) => { e.preventDefault(); e.stopPropagation(); fertig(e.code === 'Escape' ? undefined : e.code === 'Delete' ? null : e.code); };
    const m = (e) => { e.preventDefault(); e.stopPropagation(); fertig('Maus' + e.button); };
    const halt = (e) => { e.preventDefault(); e.stopPropagation(); };
    this.belegungEnde = () => { removeEventListener('keydown', t, true); removeEventListener('mousedown', m, true); this.belegungEnde = null; setTimeout(() => { for (const n of ['click', 'contextmenu', 'mouseup', 'auxclick']) removeEventListener(n, halt, true); }, 120); };
    setTimeout(() => { addEventListener('keydown', t, true); addEventListener('mousedown', m, true); for (const n of ['click', 'contextmenu', 'mouseup', 'auxclick']) addEventListener(n, halt, true); }, 0);
  }

  reglerHtml() {
    const e = einstellungen(), s = (n, t, l, o) => `<label><span>${t}</span><select name="${n}" ${o || ''}>${l.map(([v, x]) => `<option value="${v}" ${String(e[n]) === String(v) ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`, r = (n, t, a, b, c, f = (x) => Math.round(x * 100) + ' %') => `<label><span>${t}</span><input type="range" name="${n}" min="${a}" max="${b}" step="${c}" value="${e[n]}"><output>${f(e[n])}</output></label>`, c = (n, t) => `<label class="k"><input type="checkbox" name="${n}" ${e[n] ? 'checked' : ''}><span>${t}</span></label>`;
    return `<div class="stufen" role="radiogroup" aria-label="Grafikstufe">${Object.keys(GRAFIK).map((g) => `<button role="radio" aria-checked="${e.stufe === g}" data-grafik="${g}">${g[0].toUpperCase() + g.slice(1)}</button>`).join('')}</div>
      <div class="regler"><fieldset><legend>Bild</legend>${s('fenster', 'Anzeige', [['fenster', 'Fenster'], ['voll', 'Vollbild']])}${r('skala', 'Auflösungsskala', 0.5, 1.5, 0.05)}${c('automatik', 'Auflösung bei Rucklern automatisch senken')}${s('grenze', 'Bildratengrenze', [[30, '30'], [60, '60'], [90, '90'], [120, '120'], [144, '144'], [240, '240'], [0, 'Keine']])}${c('vsync', 'V-Sync (an Bildschirm anpassen)')}${r('blickfeld', 'Blickfeld', 70, 110, 1, (x) => x + '°')}${c('fps', 'Bildrate anzeigen')}</fieldset>
      <fieldset><legend>Grafik</legend>${s('schatten', 'Schatten', [[0, 'Aus'], [1, 'Niedrig'], [2, 'Mittel'], [3, 'Hoch'], [4, 'Episch'], [5, 'Maximal']])}${r('sicht', 'Sichtweite', 120, 1100, 20, (x) => x + ' m')}${s('texturen', 'Texturen', [[128, 'Niedrig'], [256, 'Mittel'], [512, 'Hoch'], [1024, 'Episch'], [2048, 'Maximal']])}${s('kanten', 'Kantenglättung', [['aus', 'Aus'], ['fxaa', 'FXAA'], ['msaa', 'MSAA 4×'], ['msaa8', 'MSAA 8×']])}${c('nachbearbeitung', 'Nachbearbeitung mit Leuchten')}${c('verdeckung', 'Umgebungsverdeckung')}${c('strahlen', 'Sonnenstrahlen')}${c('spiegel', 'Echte Spiegelung im Wasser')}${s('himmel', 'Wolken', [[0, 'Einfach'], [1, 'Räumlich'], [2, 'Fein'], [3, 'Maximal']])}${r('partikel', 'Partikel', 0.2, 2, 0.1)}${s('gras', 'Vegetation', [[0, 'Ohne Gras'], [4500, 'Wenig'], [14000, 'Mittel'], [40000, 'Viel'], [90000, 'Dicht'], [260000, 'Maximal']])}${r('detail', 'Detailentfernung', 0.5, 5, 0.05)}${s('figuren', 'Figuren', [[0, 'Einfach'], [1, 'Mittel'], [2, 'Fein'], [3, 'Sehr fein'], [4, 'Maximal']])}</fieldset>
      <fieldset><legend>Maus</legend>${r('sensX', 'Empfindlichkeit X-Achse', 0.01, 1, 0.001, P1)}${r('sensY', 'Empfindlichkeit Y-Achse', 0.01, 1, 0.001, P1)}${r('sensZiel', 'Beim Zielen', 0.1, 2, 0.01, P1)}${r('sensFern', 'Im Zielfernrohr', 0.1, 2, 0.01, P1)}${r('sensBau', 'Im Baumodus', 0.1, 3, 0.05)}${r('sensUmbau', 'Beim Bearbeiten', 0.1, 3, 0.05)}${c('umkehren', 'Senkrechtes Umschauen umkehren')}${c('umbauLos', 'Bearbeiten beim Loslassen der Maus bestätigen')}</fieldset><fieldset><legend>Klang</legend>${r('gesamt', 'Lautstärke', 0, 1, 0.05)}${r('effekte', 'Geräusche', 0, 1, 0.05)}${r('musik', 'Musik', 0, 1, 0.05)}</fieldset></div>
      <div class="kopf"><h2>Tastaturbelegung</h2><button data-tu="tastenneu">Standard wiederherstellen</button></div>
      <div class="belegung">${AKTIONEN.map(([g, l]) => `<fieldset><legend>${g}</legend>${l.map(([id, n]) => `<div><span>${n}</span>${[0, 1].map((i) => `<button data-aktion="${id}" data-platz="${i}">${h(tastenname(belegung(id)[i])) || '–'}</button>`).join('')}</div>`).join('')}</fieldset>`).join('')}</div>`;
  }

  s_regler(k) {
    return `<section class="regal breit rollt"><div class="kopf"><h2>Einstellungen</h2><span>${h(this.wege.karte())}</span></div>${this.reglerHtml()}
      <div class="kopf"><h2>Konto</h2></div><div class="kontofeld"><form data-f="name"><label>Anzeigename<input name="name" value="${h(k.name)}" maxlength="16" autocomplete="off"></label><button>Ändern</button></form>
      ${k.gesichert ? '<p>Dein Konto ist mit Name und Passwort gesichert.</p>' : `<form data-f="sichern"><label>Name<input name="neuname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="neupass" type="password" minlength="8" autocomplete="new-password"></label><button>Konto sichern</button></form>`}
      <form data-f="anmelden"><label>Name<input name="altname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="altpass" type="password" autocomplete="current-password"></label><button>Anmelden</button></form></div></section>`;
  }

  frage(id, text, sicher) { return this.sicher === id ? `<button class="warnung" data-sicher="${id}">${sicher}</button>` : `<button data-frage="${id}">${text}</button>`; }

  devshop(k) {
    const l = WAREN.filter((w) => w.art === this.kat && !w.start).sort((a, b) => b.stufe - a.stufe), im = (w) => !k.nicht.includes(w.id), pass = (w) => k.pass.stufen.indexOf(w.id) + 1, drin = l.filter(im).length;
    const alle = WAREN.filter((w) => !w.start);
    return `<p class="erklaer">Klicke einen Artikel an, um ihn in den Item-Shop zu legen oder herauszunehmen. Es gilt sofort für alle, die auf diesem Spiel spielen. ${alle.filter(im).length} von ${alle.length} Artikeln sind gerade im Shop.</p>
      ${this.kategorien(this.kat)}<div class="reihe"><span>${drin} von ${l.length} in dieser Kategorie im Shop</span><button data-shopalle="1">${z('plus')} Alle rein</button><button data-shopalle="0">${z('minus')} Alle raus</button>${this.frage('shop', 'Shop zurücksetzen', 'Wirklich zurücksetzen?')}</div>
      <div class="kacheln">${l.map((w) => { const s = STUFE[w.stufe], p = pass(w), an = im(w); return `<button class="kachel schalter ${an ? 'drin' : 'draussen'} ${this.probe === w.id ? 'probe' : ''}" ${p ? `data-devstufe="${p - 1}"` : `data-shop="${w.id}" data-an="${an ? 0 : 1}" aria-pressed="${an}"`} style="--s:${s.farbe}"><img src="bilder/${w.id}.webp" alt="" loading="lazy"><b>${h(w.name)}</b><small>${p ? `${z('pass')}Spielpass ${p}` : an ? `${z('haken')}Im Shop` : `${z('kreuz')}Nicht im Shop`}</small></button>`; }).join('')}</div>`;
  }

  devpass(k) {
    const p = k.pass, i = this.stufe, was = p.stufen[i], l = WAREN.filter((w) => w.art === this.kat && !w.start).sort((a, b) => b.stufe - a.stufe || (b.exklusiv ? 1 : 0) - (a.exklusiv ? 1 : 0));
    const name = (w) => typeof w === 'number' ? zahl(w) + ' Punkte' : w ? h(WARE[w].name) : 'Leer';
    return `<form data-f="pass" class="passform"><label>Name<input name="ptitel" value="${h(p.titel)}" maxlength="40" autocomplete="off"></label><label>Preis in Punkten<input name="ppreis" type="number" min="0" max="100000" step="50" value="${p.preis}"></label><button>Speichern</button></form>
      <div class="reihe"><button data-passan="${p.an ? 0 : 1}" aria-pressed="${p.an}">${p.an ? z('haken') + ' Wird verkauft' : z('kreuz') + ' Wird nicht verkauft'}</button>${this.frage('saison', 'Neue Saison beginnen', 'Alle fangen wieder bei Stufe 1 an. Wirklich?')}${this.frage('pass', 'Spielpass zurücksetzen', 'Wirklich zurücksetzen?')}</div>
      <p class="erklaer">Wähle eine Stufe und dann darunter, was es dort gibt. Alles im Spielpass ist automatisch nicht im Item-Shop.</p>
      <div class="devstufen">${p.stufen.map((w, j) => `<button data-devstufe="${j}" class="${WARE[w]?.art === 'outfit' ? 'skin' : ''}" aria-pressed="${j === i}" title="${name(w)}" style="--s:${STUFE[WARE[w]?.stufe ?? 0].farbe}"><em>${j + 1}</em>${typeof w === 'number' ? `<span>${z('punkt')}</span>` : w ? `<img src="bilder/${w}.webp" alt="${name(w)}">` : `<span class="leer">${z('leer')}</span>`}</button>`).join('')}</div>
      <div class="kopf"><h2>Stufe ${i + 1}: ${name(was)}</h2></div><div class="reihe"><button data-belohnung="" ${was == null ? 'disabled' : ''}>${z('leer')} Leer lassen</button>${BELOHNPUNKTE.map((n) => `<button data-belohnung="${n}" aria-pressed="${was === n}">${z('punkt')} ${zahl(n)}</button>`).join('')}</div>
      ${this.kategorien(this.kat)}<div class="kacheln">${l.map((w) => { const s = STUFE[w.stufe], q = p.stufen.indexOf(w.id) + 1; return `<button class="kachel ${q ? 'drin' : ''} ${was === w.id ? 'probe' : ''}" data-belohnung="${w.id}" style="--s:${s.farbe}"><img src="bilder/${w.id}.webp" alt="" loading="lazy"><b>${h(w.name)}</b><small>${q ? `${z('pass')}Stufe ${q}` : k.nicht.includes(w.id) ? 'Nirgends' : 'Im Shop'}</small></button>`; }).join('')}</div>`;
  }

  s_entwickler(k) {
    if (k.entwickler) return `<section class="regal pass rollt"><div class="kopf"><h2>Entwicklerbereich</h2><div class="kats">${[['shop', 'Item-Shop'], ['pass', 'Spielpass'], ['recht', 'Mein Konto']].map(([id, n]) => `<button data-dev="${id}" aria-pressed="${this.dev === id}">${n}</button>`).join('')}</div></div>
      ${this.dev === 'shop' ? this.devshop(k) : this.dev === 'pass' ? this.devpass(k) : '<p class="erklaer">Dieses Konto hat das Entwicklerrecht. Käufe kosten nichts, und das prüft allein der Server.</p><button class="gross" data-tu="alles">Alles freischalten</button>'}
      ${k.fuerAlle && this.dev !== 'recht' ? `<div class="fueralle"><p class="erklaer">Du spielst aus dem Projektordner. Damit alle anderen dieselbe Auswahl bekommen, übernimm sie als Standard. Sie kommt dann mit der nächsten veröffentlichten Version.</p>${this.frage('fueralle', 'Als Standard für alle übernehmen', 'Shop und Spielpass wirklich übernehmen?')}</div>` : ''}</section>`;
    return `<section class="regal schmal rollt"><div class="kopf"><h2>Entwicklerbereich</h2></div><p class="erklaer">Mit dem Entwicklerrecht bestimmst du, was im Item-Shop und im Spielpass ist. Es gibt es nur mit dem Einmalcode von dem PC, auf dem das Spiel läuft. Er liegt in der Datei <b>entwickler-code.txt</b> und wird nach dem Einlösen ersetzt.</p><p class="klein">Startest du das Spiel über Jon, findest du sie im Ordner <b>%LOCALAPPDATA%\\Jon\\data\\spiele\\sturmkrone</b>.</p><form data-f="entwickler"><input name="ecode" type="password" placeholder="Einmalcode" autocomplete="off" aria-label="Einmalcode"><button>Einlösen</button></form></section>`;
  }

  klick(e) {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset, n = this.netz, k = this.k;
    if (b.type !== 'submit' || !b.closest('form')) spiele('klick');
    if (d.aktion) return this.belegungHoeren(b);
    if (d.tu === 'tastenneu') { tastenZurueck(); return this.neuRegler(b); }
    if (!d.sicher) this.sicher = null;
    if (d.nichts) return;
    if (d.frage) { this.sicher = d.frage; clearTimeout(this.su); this.su = setTimeout(() => { this.sicher = null; if (this.seite === 'entwickler') this.malen(); }, 10000); return this.malen(); }
    if (d.sicher) { const w = d.sicher; this.sicher = null; this.frisch = true; n.sagen({ a: 'angebot', ...(w === 'shop' || w === 'pass' ? { tu: 'standard', was: w } : { tu: w }) }); this.hinweis({ shop: 'Item-Shop zurückgesetzt', pass: 'Spielpass zurückgesetzt', saison: 'Neue Saison gestartet', fueralle: 'Als Standard gespeichert. Mit der nächsten Version bekommen es alle' }[w]); return; }
    if (d.dev) { this.dev = d.dev; this.probe = null; return this.malen(); }
    if (d.devstufe) { this.dev = 'pass'; this.stufe = +d.devstufe; const w = k.pass.stufen[this.stufe]; this.probe = WARE[w] ? w : null; if (WARE[w]) this.kat = WARE[w].art; return this.malen(); }
    if (d.belohnung !== undefined) { const w = d.belohnung; if (WARE[w]) this.probe = w; n.sagen({ a: 'angebot', tu: 'stufe', i: this.stufe, was: w === '' ? null : /^\d+$/.test(w) ? +w : w }); return; }
    if (d.shop) { this.probe = d.shop; n.sagen({ a: 'angebot', tu: 'shop', id: d.shop, an: d.an === '1' }); return; }
    if (d.shopalle) { n.sagen({ a: 'angebot', tu: 'shop', ids: WAREN.filter((w) => w.art === this.kat && !w.start).map((w) => w.id), an: d.shopalle === '1' }); return; }
    if (d.passan) { n.sagen({ a: 'angebot', tu: 'pass', an: d.passan === '1' }); return; }
    if (d.zumpass) { this.seite = 'spielpass'; this.probe = d.zumpass; return this.malen(); }
    if (d.tu === 'passkaufen') { n.sagen({ a: 'spielpass' }); return; }
    if (d.tu === 'lanan' || d.tu === 'lanaus') return n.sagen({ a: 'lan', an: d.tu === 'lanan' });
    if (d.privat) { setzen({ privat: d.privat === '1' }); return this.malen(); }
    if (d.seite) { this.seite = d.seite; this.probe = null; if (d.seite === 'spind') this.kat = this.kat || 'outfit'; this.malen(); } else if (d.modus) { setzen({ modus: d.modus }); this.malen(); } else if (d.kat) { this.kat = d.kat; this.probe = this.seite === 'spind' ? (d.kat === 'emote' ? null : k.ausruestung[d.kat]) : null; this.malen(); } else if (d.ware) { this.probe = d.ware; this.malen(); const w = WARE[d.ware]; if (w.art !== 'emote' && k.besitz.includes(d.ware) && k.ausruestung[w.art] !== d.ware && (this.seite === 'spind' || e.detail === 2)) this.anlegen(d.ware); } else if (d.rad) { const l = k.ausruestung.emotes.map((x) => (x === this.probe ? null : x)); l[+d.rad] = this.probe; n.sagen({ a: 'ausruesten', was: { emotes: l } }); } else if (d.setladen) { n.sagen({ a: 'setladen', i: +d.setladen }); this.probe = null; this.raum.funkeln(); } else if (d.setsichern) { n.sagen({ a: 'setsichern', i: +d.setsichern, name: 'Set ' + (+d.setsichern + 1) + ' · ' + WARE[k.ausruestung.outfit].name.slice(0, 11) }); this.hinweis('Set gesichert'); } else if (d.grafik) { stufeWaehlen(d.grafik); this.wege.grafik(); this.neuRegler(b); } else if (d.tu === 'los') this.los(); else if (d.tu === 'an') this.anlegen(this.probe); else if (d.tu === 'kaufen') n.sagen({ a: 'kaufen', id: this.probe }); else if (d.tu === 'gruppeneu') n.sagen({ a: 'gruppe', tu: 'neu' }); else if (d.tu === 'gruppeweg') n.sagen({ a: 'gruppe', tu: 'weg' }); else if (d.tu === 'alles') { n.sagen({ a: 'alles' }); this.raum.funkeln(); this.hinweis('Alles freigeschaltet'); }
  }

  los() { const e = einstellungen(); this.netz.sagen({ a: 'spielen', modus: e.modus, privat: e.privat && !this.gruppe, schwere: +e.schwere }); }

  anlegen(id) {
    const w = WARE[id];
    if (w.art === 'emote') return;
    this.netz.sagen({ a: 'ausruesten', was: { [w.art]: id } });
    this.raum.funkeln([STUFE[w.stufe].farbe, '#fff']);
    spiele('punkte');
    if (w.art === 'outfit') setTimeout(() => this.raum.jubeln('emote_siegerpose'), 60);
  }

  neuRegler(e) { const o = e.closest('#reglerfenster .tafel'); if (o) o.querySelector('.inhalt').innerHTML = this.reglerHtml(); else this.malen(); }

  wert(e) {
    const t = e.target, n = t.name, s = einstellungen();
    if (!(n in s)) return;
    const v = t.type === 'checkbox' ? t.checked : t.type === 'range' ? +t.value : /^-?\d+$/.test(t.value) ? +t.value : t.value;
    setzen({ [n]: v });
    if (n === 'fenster') { v === 'voll' ? document.documentElement.requestFullscreen?.() : document.fullscreenElement && document.exitFullscreen(); }
    if (['gesamt', 'effekte', 'musik'].includes(n)) klangRegeln({ [n]: v });
    if (t.type === 'range') t.nextElementSibling.textContent = ['sensX', 'sensY', 'sensZiel', 'sensFern'].includes(n) ? P1(v) : n === 'blickfeld' ? v + '°' : n === 'sicht' ? v + ' m' : Math.round(v * 100) + ' %';
    if (['skala', 'schatten', 'sicht', 'texturen', 'kanten', 'nachbearbeitung', 'verdeckung', 'partikel', 'gras', 'detail', 'figuren', 'himmel', 'strahlen', 'spiegel'].includes(n)) { clearTimeout(this.gu); this.gu = setTimeout(() => this.wege.grafik(), t.type === 'range' ? 200 : 0); }
    if (n === 'privat') this.malen();
  }

  formular(f) {
    const d = Object.fromEntries(new FormData(f)), n = this.netz, a = f.dataset.f;
    document.activeElement?.blur();
    if (a === 'gruppe') n.sagen({ a: 'gruppe', tu: 'bei', code: d.code });
    if (a === 'name') n.sagen({ a: 'name', name: d.name });
    if (a === 'sichern') n.sagen({ a: 'registrieren', name: d.neuname, pass: d.neupass });
    if (a === 'anmelden') n.sagen({ a: 'anmelden', name: d.altname, pass: d.altpass });
    if (a === 'entwickler') n.sagen({ a: 'entwickler', code: d.ecode });
    if (a === 'pass') { n.sagen({ a: 'angebot', tu: 'pass', titel: d.ptitel, preis: Math.round(+d.ppreis) }); this.hinweis('Spielpass gespeichert'); }
  }
}
