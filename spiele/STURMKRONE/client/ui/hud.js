import * as THREE from 'three';
import { z, h, zahl } from './zeichen.js';
import { WAFFEN, HEILUNG, STUFEN, MUNITION, WARE, KRONE, MODI, INSEL, inselstand, KREUZFELD, kreuzwinkel, OHNESTURM } from '../../gemeinsam/katalog.js';
import { HALB, ortBei } from '../../gemeinsam/welt.js';
import { STOFFE, BAUFORM } from '../../gemeinsam/teile.js';
import { FAHRZEUGE } from '../../gemeinsam/fahrzeuge.js';
import { STUFENZAHL, EP_STUFE, epBis } from '../../gemeinsam/spielpass.js';
import { NAME } from '../spiel.js';
import { einstellungen } from '../einstellungen.js';
import { AKTIONEN, belegung, tastenname, taste1 } from '../tasten.js';
import { spiele } from '../klang.js';
import { finger, vollbild, strgGefahr } from '../finger.js';

const $ = (s, w = document) => w.querySelector(s);
const MUN = Object.keys(MUNITION);
const SEKUNDEN = (x) => x.toFixed(1).replace('.', ',') + ' s';
const BAUNAME = { wand: 'Wand', boden: 'Boden', rampe: 'Rampe', dach: 'Dach' };

export class Hud {
  constructor(netz, wege) {
    this.netz = netz;
    this.wege = wege;
    this.w = $('#hud');
    this.alt = {};
  }

  start(s, m) {
    this.s = s;
    this.m = m;
    this.alt = {};
    this.w.className = '';
    Object.assign(this, { fertig: null, pass: null, radOffen: false, invalt: null, jagdalt: null, truppalt: '',  ort: null, zl: [], schaden: 0, streu: 0, uhr: 0, fach: undefined, ueber: undefined });
    this.w.innerHTML = `
      <div id="kompass"><div class="band"></div><i></i></div>
      <div id="oben-rechts"><div id="mini"><canvas width="230" height="230"></canvas><b id="ortsname"></b></div>
        <div class="stand"><span id="h-sturm">${z('sturm')}<b></b></span><span>${z('leute')}<b id="h-lebend"></b></span><span>${z('schaedel')}<b id="h-aus">0</b></span></div></div>
      <div id="trupp" hidden></div><div id="meldungen" aria-live="polite"></div>
      <div id="kreuz"><i></i><i></i><i></i><i></i><u></u></div><div id="treffer"><i></i><i></i><i></i><i></i></div><div id="fernrohr"></div>
      <div id="zahlen"></div><div id="richtungen"></div>
      <div id="ansage"><b></b><span></span></div><div id="punktzeilen"></div><div id="ernte"></div>
      <div id="griff" data-griff><kbd>${taste1('nutzen')}</kbd>${z('hand')}<img alt=""><div><b></b><small></small></div></div><div id="duell" hidden></div><div id="jagd" hidden></div><div id="ziele"></div><div id="rueckkehr" hidden><small>Ausgeschaltet</small><b></b><span></span></div><div id="teilleben"><i></i></div>
      <div id="fortschritt"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="17" class="v"/></svg><b></b></div>
      <div id="leben"><div class="balken kraft">${z('blitz')}<div><i></i></div><b></b></div><div class="balken schild">${z('schild')}<div><i></i></div><b></b></div><div class="balken herz">${z('herz')}<div><i></i></div><b></b></div></div>
      <div id="rechts"><div id="stoffe">${STOFFE.map((x) => `<span data-s="${x}"><img src="bilder/mat_${x}.webp" alt="">​<b>0</b></span>`).join('')}</div>
        <div id="munition"><b></b><span></span></div>
        <div id="baum">${BAUFORM.map((f) => `<span data-f="${f}"><kbd>${taste1(f)}</kbd>${z(f)}<em>${BAUNAME[f]}</em></span>`).join('')}</div>
        <div id="slots">${[0, 1, 2, 3, 4, 5].map((i) => `<span data-i="${i}"><kbd>${taste1(i ? 'slot' + i : 'hacke')}</kbd><img alt=""><b></b></span>`).join('')}</div>
        <div id="tipp"></div></div>
      <div id="tacho"><b></b><small>km/h</small><div><i></i></div></div>
      <div id="sturmrand"></div><div id="schadenrand"></div>
      <div id="wartet"><h2>${h(m.modus === 'uebung' || m.modus === 'training' ? MODI[m.modus][0] : 'Gleich geht es los')}</h2><p></p></div>
      <div id="grosskarte" hidden><canvas width="900" height="900"></canvas><p class="mitmaus">Mit <kbd>${taste1('karte')}</kbd> schließen</p><p class="mitfinger">Tippen schließt die Karte</p></div>
      <div id="emoterad" hidden></div><div id="taschen" hidden></div><div id="pause" hidden></div><div id="ergebnis" hidden></div>
      <div id="zuschauer" hidden><small>Du schaust zu bei</small><b></b><span class="mitmaus">Mausklick wechselt die Person</span><span class="mitfinger">Tippen wechselt die Person</span><button data-t="raus">Zum Menü</button></div>
      <div id="fps"></div>`;
    this.zusehen = false;
    this.rueck = 0;
    this.w.hidden = false;
    this.w.dataset.phase = 'lobby';
    this.w.dataset.waffe = '';
    this.kartenbild = s.insel.kartenbild(1024);
    this.w.onclick = (e) => { const t = e.target.closest('[data-t]')?.dataset.t; if (t) { spiele('klick'); if (!this.gezogen) this.knopf(t, e.target.closest('[data-t]')); } };
    this.w.onpointerdown = (e) => this.tippen(e);
  }

  ende() { this.w.hidden = true; this.w.innerHTML = ''; this.s = null; }

  tippen(e) {
    if (!finger() || !this.s) return;
    const f = (q) => e.target.closest(q), n = f('#slots [data-i]')?.dataset.i;
    if (n !== undefined) this.s.taste(+n ? 'T:slot' + n : 'T:hacke');
    else if (f('[data-griff]')) this.s.taste('T:nutzen');
    else if (f('#mini') || f('#grosskarte')) this.s.taste('T:karte');
    else if (f('#stoffe [data-s]')) { this.s.baustoff = f('#stoffe [data-s]').dataset.s; spiele('klick'); }
    else if (f('#emoterad')) { const i = f('#emoterad span') ? [...f('#emoterad').children].indexOf(f('#emoterad span')) : -1; this.radwahl = i; this.rad(false); }
    else return;
    e.preventDefault();
  }

  truppBild(s) {
    const { funk, bund } = this.wege, g = this.wege.gruppe?.(), team = s.trupp || [], wer = new Map(), l = [];
    for (const [i, x] of (g?.leute || []).entries()) { const f = funk.stand(x.nr); if (i === g.ich) { if (funk.an && !finger()) l.push(['du', f.redet ? 'Du sprichst' : funk.offen ? 'Mikrofon offen' : `Sprechen mit ${taste1('funken')}`, f.redet ? 'redet' : 'still']); } else if (f.redet && !f.stumm) wer.set(x.id || 'n' + x.nr, x.name); }
    for (const [id, name, hp, sch] of team) { l.push([hp > 0 ? 'lebt' : 'aus', name, wer.has(id) ? 'redet' : '', hp, sch]); wer.delete(id); }
    for (const name of wer.values()) l.push(['fern', name, 'redet']);
    const neu = JSON.stringify(l);
    if (neu === this.truppalt) return;
    this.truppalt = neu;
    const e = $('#trupp', this.w);
    e.hidden = !l.length;
    this.w.style.setProperty('--team', l.length);
    this.w.classList.toggle('mitteam', l.length > 0);
    e.innerHTML = l.map(([art, name, ton, hp, sch]) => `<div class="${art} ${ton}"><b>${h(name)}</b>${art === 'du' ? z(ton === 'redet' ? 'mikro' : 'mikroaus') : ton ? z('ton') : ''}${hp === undefined ? '' : hp > 0 ? `<i class="s"><u style="width:${Math.min(100, sch)}%"></u></i><i><u style="width:${Math.min(100, hp)}%"></u></i>` : '<small>ausgeschaltet</small>'}</div>`).join('');
  }

  karteOffen() { const k = $('#grosskarte', this.w); return !!k && !k.hidden; }
  schreibt() { return /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.type !== 'range'; }
  offen() { return ['#pause', '#ergebnis', '#taschen'].some((q) => $(q, this.w) && !$(q, this.w).hidden); }
  sperrt() { return this.offen(); }
  phase(p) { this.w.dataset.phase = p; if (p === 'kampf' && !this.gewarnt && strgGefahr()) { this.gewarnt = true; this.ansage('Rutschen mit C', 'Strg und W zusammen würden im Browser den Tab schließen'); } }
  get frei() { return this.m.modus === 'training'; }
  warten(m) { const p = $('#wartet p', this.w); if (p) p.textContent = this.frei ? 'Gleich geht es los' : m.rest > 0.4 ? `Start in ${Math.ceil(m.rest)} Sekunden · ${m.dabei} dabei, ${this.m.modus === 'duell' ? 'sonst springt ein Bot ein' : `Bots füllen auf ${m.plaetze} auf`}` : 'Das Luftschiff legt ab'; }

  geloest() { if (!this.fertig && !this.offen() && !$('#grosskarte', this.w)?.hidden === false) this.pause(true); else if (!this.offen()) this.pause(true); }
  escape() { if (!$('#pause', this.w).hidden) this.pause(false); else if (!$('#taschen', this.w).hidden) this.inventar(); else this.pause(true); }

  pause(an) {
    const p = $('#pause', this.w);
    if (this.fertig) return;
    p.hidden = !an;
    if (an) {
      p.innerHTML = `<div class="tafel"><h2>Pause</h2><p>Das Match läuft weiter.</p><button class="gross" data-t="weiter">Weiterspielen</button><button data-t="regler">Einstellungen</button>${this.wege.bund?.rolle ? `<button data-t="funk">${z(this.wege.funk.an ? 'mikro' : 'mikroaus')} ${this.wege.funk.an ? 'Voicechat ausschalten' : 'Voicechat einschalten'}</button>` : ''}<button data-t="raus">Match verlassen</button>
        <dl>${AKTIONEN.flatMap(([, l]) => l).map(([id, name]) => `<dt>${h(belegung(id).map(tastenname).join(' / '))}</dt><dd>${name}</dd>`).join('')}</dl></div>`;
      if (document.pointerLockElement) document.exitPointerLock();
      this.s.feld?.bild(0);
    } else this.s.fangen();
  }

  knopf(t, el) {
    if (t === 'weiter') { vollbild(); this.pause(false); }
    if (t === 'raus') this.netz.sagen({ a: 'verlassen' });
    if (t === 'regler') this.wege.regler();
    if (t === 'funk') { const f = this.wege.funk; (f.an ? Promise.resolve(f.aus()) : f.ein()).catch((x) => this.wege.hinweis(x.message, true)).then(() => { if (this.s && !$('#pause', this.w).hidden) this.pause(true); }); }
    if (t === 'nochmal') { this.wege.nochmal = true; this.netz.sagen({ a: 'verlassen' }); }
    if (t === 'zusehen') { $('#ergebnis', this.w).hidden = true; this.zusehen = true; this.s.fangen(); }
    if (t === 'fach') { const i = +el.dataset.i; this.fach = this.fach === i ? undefined : i; this.taschenBild(); }
    if (t === 'ablegen') { this.ablegen(); this.taschenBild(); }
    if (t === 'zu') this.inventar();
    if (this.frei) this.training(t, el.dataset);
  }

  training(t, d) {
    const sag = (m) => this.netz.sagen({ a: 'training', ...m });
    if (t === 'seltenheit') { this.seltenheit = +d.n; this.taschenBild(); }
    if (t === 'sache') { sag({ tu: 'sache', art: d.art, stufe: this.seltenheit ?? 4, i: this.fach }); spiele('nehmen'); }
    if (t === 'ohneladen') { this.s.ohneladen = !this.s.ohneladen; sag({ tu: 'laden', frei: this.s.ohneladen }); this.taschenBild(); }
    if (t === 'raeumen') sag({ tu: 'raeumen' });
    if (t === 'fahrzeug') sag({ tu: 'wagen' });
    if (t === 'ort') sag({ tu: 'ort', id: d.id });
    if (t === 'fahrzeug' || t === 'ort') this.inventar();
  }

  arsenal() {
    const n = this.seltenheit ?? 4;
    return `<div class="arsenal"><h3>Arsenal, alles unendlich</h3><div class="stufenwahl" role="radiogroup" aria-label="Seltenheit">${STUFEN.map((s, i) => `<button role="radio" aria-checked="${n === i}" data-t="seltenheit" data-n="${i}" style="--s:${s.farbe}">${s.name}</button>`).join('')}</div>
      <div class="vorrat">${[...Object.keys(WAFFEN), ...Object.keys(HEILUNG)].map((a) => `<button data-t="sache" data-art="${a}" title="${h(NAME(a))}" style="--s:${WAFFEN[a] ? STUFEN[n].farbe : '#3f8fe8'}"><img src="bilder/${a}.webp" alt="${h(NAME(a))}" draggable="false"></button>`).join('')}</div>
      <h3>Hinreisen</h3><div class="reihe">${this.s.welt.orte.map((o) => `<button data-t="ort" data-id="${o.id}">${h(o.name)}</button>`).join('')}</div>
      <div class="reihe"><button data-t="ohneladen" aria-pressed="${this.s.ohneladen}">${z(this.s.ohneladen ? 'haken' : 'leer')} Ohne Nachladen</button><button data-t="fahrzeug">Mein Fahrzeug rufen</button><button data-t="raeumen">Gebautes löschen</button></div></div>`;
  }

  kurs(m) {
    if (m.zeit) this.ansage(SEKUNDEN(m.zeit), m.neu ? `Neue Bestzeit im ${m.name}` : `Bestzeit ${SEKUNDEN(m.best)}`, m.neu ? 'gut2' : '');
    else this.zeile('#punktzeilen', `<b>Zeit läuft</b> ${h(m.name)}${m.best ? ` · Bestzeit ${SEKUNDEN(m.best)}` : ''}`, 2600);
  }

  inventarOffen() { const t = $('#taschen', this.w); return !!t && !t.hidden; }

  ablegen() {
    const i = this.ueber ?? this.fach;
    if (i === undefined || !this.s.ich?.inv[i]) return;
    this.s.abgelegt = this.s.zeit;
    this.netz.sagen({ a: 'weg', i });
    spiele('nehmen');
    this.fach = undefined;
  }

  inventar() {
    const t = $('#taschen', this.w);
    if (!this.s.ich) return;
    t.hidden = !t.hidden;
    this.fach = undefined;
    if (!t.hidden) { document.exitPointerLock?.(); this.taschenBild(); this.s.feld?.bild(0); } else this.s.fangen();
    t.onpointerdown = (e) => {
      const f = e.target.closest('[data-i]'), i = f && +f.dataset.i;
      if (!f || !this.s.ich.inv[i]) return;
      const x0 = e.clientX, y0 = e.clientY;
      let bild = null;
      const zug = (q) => {
        if (!bild && Math.hypot(q.clientX - x0, q.clientY - y0) > 6) { bild = f.querySelector('img').cloneNode(); bild.className = 'schleppt'; t.append(bild); }
        if (bild) { bild.style.left = q.clientX + 'px'; bild.style.top = q.clientY + 'px'; }
      };
      const los = (q) => {
        removeEventListener('pointermove', zug);
        removeEventListener('pointerup', los);
        if (!bild) return;
        bild.remove();
        this.gezogen = true;
        setTimeout(() => { this.gezogen = false; }, 30);
        const z2 = document.elementFromPoint(q.clientX, q.clientY), k = z2?.closest('[data-i]');
        if (k && +k.dataset.i !== i) this.netz.sagen({ a: 'tausch', x: i, y: +k.dataset.i }); else if (!z2?.closest('.tafel')) { this.s.abgelegt = this.s.zeit; this.netz.sagen({ a: 'weg', i }); }
        this.fach = undefined;
      };
      addEventListener('pointermove', zug);
      addEventListener('pointerup', los);
    };
    t.onpointerover = (e) => { const f = e.target.closest('[data-i]'); this.ueber = f ? +f.dataset.i : undefined; };
    this.ueber = undefined;
  }

  taschenBild() {
    const i = this.s.ich;
    if (!i) return;
    const g = i.inv[this.fach ?? (i.slot ? i.slot - 1 : 0)], w = g && WAFFEN[g[0]];
    const zahl2 = (n) => (this.frei ? '∞' : n);
    const roll = $('#taschen .tafel', this.w)?.scrollTop;
    $('#taschen', this.w).innerHTML = `<div class="tafel ${this.frei ? 'frei' : ''}"><button class="zu mitfinger" data-t="zu" aria-label="Schließen">${z('kreuz')}</button>${this.frei ? this.arsenal() : ''}${this.frei ? '' : '<h3>Ressourcen</h3>'}<ul>${STOFFE.map((m, n) => `<li><img src="bilder/mat_${m}.webp" alt=""><b>${zahl2(i.mat[n])}</b></li>`).join('')}${MUN.map((m, n) => `<li title="${MUNITION[m][0]}"><img src="bilder/mun_${m}.webp" alt=""><b>${zahl2(i.mun[n])}</b></li>`).join('')}</ul>
      <div class="einzel">${g ? `<h2 style="color:${w ? STUFEN[g[1]].farbe : '#fff'}">${h(NAME(g[0]))}</h2><small>${w ? `${STUFEN[g[1]].name} · Schaden ${Math.round(w.schaden * (w.kugeln || 1) * (1 + g[1] * 0.06))} · Magazin ${w.magazin} · ${(1 / w.takt).toFixed(1).replace('.', ',')} Schuss je Sekunde` : `Heilt in ${HEILUNG[g[0]]?.zeit} Sekunden`}</small>` : '<h2>Leeres Fach</h2><small>Hebe draußen eine Waffe auf</small>'}</div>
      <div class="faecher">${i.inv.map((x, n) => `<button data-t="fach" data-i="${n}" class="${this.fach === n ? 'an' : ''}" style="--s:${x && WAFFEN[x[0]] ? STUFEN[x[1]].farbe : '#4a5a80'}"><kbd>${taste1('slot' + (n + 1))}</kbd>${x ? `<img src="bilder/${x[0]}.webp" alt="${h(NAME(x[0]))}" draggable="false"><b>${WAFFEN[x[0]] ? x[2] : '×' + x[2]}</b>` : ''}</button>`).join('')}</div>
      <p class="mitmaus">Ziehen tauscht die Fächer. Nach draußen ziehen oder <kbd>${taste1('ablegen')}</kbd> lässt den Gegenstand fallen. <kbd>${taste1('inventar')}</kbd> schließt.</p><p class="mitfinger">Ziehen tauscht die Fächer.${this.fach !== undefined && i.inv[this.fach] ? '' : ' Tippe ein Fach an, um den Gegenstand abzulegen.'}</p>${this.fach !== undefined && i.inv[this.fach] ? `<button class="mitfinger" data-t="ablegen">${h(NAME(i.inv[this.fach][0]))} ablegen</button>` : ''}</div>`;
    if (roll) $('#taschen .tafel', this.w).scrollTop = roll;
  }

  rad(an) {
    const r = $('#emoterad', this.w);
    if (!r || this.fertig) return;
    if (an) {
      this.radOffen = true; this.radx = this.rady = 0; this.radwahl = -1;
      const e = this.wege.konto().ausruestung.emotes;
      r.innerHTML = e.map((id, i) => { const w = (i / 6) * Math.PI * 2 - Math.PI / 2; return `<span style="left:${50 + Math.cos(w) * 36}%;top:${50 + Math.sin(w) * 36}%">${id ? `<img src="bilder/${id}.webp" alt=""><b>${h(WARE[id].name)}</b>` : '<b>leer</b>'}</span>`; }).join('');
      r.hidden = false;
    } else if (this.radOffen) {
      this.radOffen = false; r.hidden = true;
      const id = this.wege.konto().ausruestung.emotes[this.radwahl];
      if (id) this.netz.sagen({ a: 'emote', id });
    }
  }

  radMaus(x, y) {
    this.radx = Math.max(-120, Math.min(120, this.radx + x)); this.rady = Math.max(-120, Math.min(120, this.rady + y));
    if (Math.hypot(this.radx, this.rady) > 28) this.radwahl = (Math.round((Math.atan2(this.rady, this.radx) + Math.PI / 2) / (Math.PI / 3)) + 6) % 6;
    [...$('#emoterad', this.w).children].forEach((s, i) => s.classList.toggle('an', i === this.radwahl));
  }

  karte() { const k = $('#grosskarte', this.w); k.hidden = !k.hidden; if (!k.hidden) this.karteMalen($('canvas', k), 0, ...this.umkreis(), true); }
  umkreis() { return { arena: [0, 80], training: [36, 318] }[this.s.welt.art] || [0, HALB]; }

  karteMalen(c, mx, mz, weit, gross) {
    const x = c.getContext('2d'), g = c.width, f = g / (weit * 2), q = 1024 / (HALB * 2), s = this.s, p = (a, b) => [(a - mx) * f + g / 2, (b - mz) * f + g / 2];
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = '#17607f';
    x.fillRect(0, 0, g, g);
    x.drawImage(this.kartenbild, (mx - weit + HALB) * q, (mz - weit + HALB) * q, weit * 2 * q, weit * 2 * q, 0, 0, g, g);
    const st = s.sturm;
    if (st && s.phase !== 'lobby' && !OHNESTURM.includes(this.m.modus)) {
      const [a, b] = p(st.x, st.z), [c2, d2] = p(st.x2, st.z2);
      x.fillStyle = 'rgba(88,44,190,.34)';
      x.beginPath(); x.rect(0, 0, g, g); x.moveTo(a + Math.max(0, st.r * f), b); x.arc(a, b, Math.max(0, st.r * f), 0, 7, true); x.fill();
      x.lineWidth = gross ? 3 : 2; x.strokeStyle = '#b79bff'; x.beginPath(); x.arc(a, b, Math.max(0, st.r * f), 0, 7); x.stroke();
      x.strokeStyle = '#fff'; x.beginPath(); x.arc(c2, d2, Math.max(0, st.r2 * f), 0, 7); x.stroke();
      const z0 = s.zentrum;
      if (Math.hypot(z0.x - st.x2, z0.z - st.z2) > st.r2) { x.setLineDash([6, 5]); x.beginPath(); x.moveTo(...p(z0.x, z0.z)); x.lineTo(c2, d2); x.stroke(); x.setLineDash([]); }
    }
    if (s.flug) { const w = s.flug[3], [a, b] = p(s.flug[0], s.flug[2]); x.strokeStyle = '#ffd24a'; x.lineWidth = 3; x.setLineDash([9, 7]); x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.sin(w) * 2000, b + Math.cos(w) * 2000); x.stroke(); x.setLineDash([]); x.fillStyle = '#ffd24a'; x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }
    for (const k of s.kapseln.values()) if (k.voll) { const [a, b] = p(k.x, k.z); x.fillStyle = '#59e0ff'; x.fillRect(a - 3, b - 3, 6, 6); }
    const ich = s.leute.get(this.m.id), team = ich?.team ?? s.briefe.get(this.m.id)?.team;
    if (s.jagd) this.jagdKarte(x, p, gross);
    if (MODI[this.m.modus][1] > 1) for (const l of s.leute.values()) if (l.team === team && l.id !== this.m.id) { const [a, b] = p(l.x, l.z); x.fillStyle = '#7dff9a'; x.beginPath(); x.arc(a, b, gross ? 7 : 5, 0, 7); x.fill(); }
    if (gross) { x.font = '600 19px Bahnschrift, sans-serif'; x.textAlign = 'center'; x.lineWidth = 5; x.strokeStyle = 'rgba(10,18,36,.85)'; const frei = new Set(INSEL.slice(0, inselstand(this.wege.konto()?.stat.splitter)).map((o) => o.id)); for (const o of s.welt.orte) if (!o.geheim) { const [a, b] = p(o.x, o.z); x.fillStyle = frei.has(o.id) ? '#ffd24a' : '#fff'; x.strokeText(o.name, a, b); x.fillText(o.name, a, b); } }
    const z1 = s.zentrum, [a, b] = p(z1.x, z1.z);
    x.save(); x.translate(a, b); x.rotate(Math.PI - s.gier); x.fillStyle = '#fff'; x.strokeStyle = '#0c1630'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -11); x.lineTo(8, 8); x.lineTo(0, 4); x.lineTo(-8, 8); x.closePath(); x.fill(); x.stroke(); x.restore();
  }

  text(q, t) { if (this.alt[q] !== t) { this.alt[q] = t; const e = $(q, this.w); if (e) e.textContent = t; } }
  stil(q, n, v) { const s = q + n; if (this.alt[s] !== v) { this.alt[s] = v; const e = $(q, this.w); if (e) e.style.setProperty(n, v); } }

  bild(s, dt, imSturm) {
    this.uhr = (this.uhr || 0) - dt;
    this.fpsz = (this.fpsz || 60) * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05;
    this.streu = Math.max(0, (this.streu || 0) - dt * 3.4);
    const i = s.ich, st = s.sturm;
    if (s.phase === 'flug' && !s.flug?.[4] && s.k.modus === 'fuss' && i) { s.phase = 'kampf'; this.phase('kampf'); }
    this.kompass(s.gier);
    this.zahlenBewegen(dt, s.kamera);
    this.stil('#sturmrand', 'opacity', imSturm ? '1' : '0');
    this.schaden = Math.max(0, (this.schaden || 0) - dt * 1.8);
    this.stil('#schadenrand', 'opacity', this.schaden.toFixed(2));
    this.w.classList.toggle('schiff', !!s.flug?.[4]);
    this.w.classList.toggle('tot', !i);
    if (i) {
      const w = i.slot ? i.inv[i.slot - 1] : null, a = w && WAFFEN[w[0]], fern = a?.fern && s.zoom > 0.6;
      this.w.classList.toggle('fern', !!fern);
      const v = Math.hypot(s.k.vx, s.k.vz), eckig = a?.kreuz, sp = eckig ? viereck(a, s, v, this.streu) : a ? (a.streu * 380 * (1 - s.zoom * 0.45) + v * 1.2 + (s.k.boden ? 0 : 9)) + this.streu * 26 : 5;
      this.w.classList.toggle('eckig', !!eckig);
      this.stil('#kreuz', '--sp', Math.min(eckig ? eckig[0] * 2727 : 46, sp).toFixed(1) + 'px');
      this.stil('#kreuz', 'display', s.k.modus === 'fuss' && !i.sitz && !fern && s.phase !== 'ende' ? 'block' : 'none');
      const l = i.la ? ['Lädt nach', i.la] : i.he ? [HEILUNG[w?.[0]]?.name || '', i.he] : null, f = $('#fortschritt', this.w);
      f.style.display = l ? 'block' : 'none';
      if (l) { $('.v', f).style.strokeDashoffset = 107 * (1 - l[1]); this.text('#fortschritt b', l[0]); }
    } else { this.stil('#kreuz', 'display', 'none'); this.w.classList.remove('fern'); $('#fortschritt', this.w).style.display = 'none'; }
    this.stil('.kraft i', 'width', Math.round(s.k.kraft) + '%');
    this.w.classList.toggle('kraftvoll', s.k.kraft > 99.5);
    this.w.classList.toggle('kraftleer', s.k.leer);
    if (s.jagd) this.zieleBewegen(s);
    if (this.rueck > 0) { this.rueck -= dt; this.text('#rueckkehr b', String(Math.max(1, Math.ceil(this.rueck)))); }
    if (this.uhr > 0) return;
    this.uhr = 0.1;
    this.truppBild(s);
    if (s.jagd) this.jagdBild(s);
    this.text('#h-lebend', String(s.n || ''));
    if (st) this.text('#h-sturm b', st.nr < 0 || st.rest > 990 || OHNESTURM.includes(this.m.modus) || (s.jagd && st.nr > 2) ? '–' : `${Math.floor(st.rest / 60)}:${String(Math.floor(st.rest % 60)).padStart(2, '0')}`);
    $('#h-sturm', this.w).classList.toggle('zieht', !!st?.zieht);
    const p = s.zentrum;
    this.karteMalen($('#mini canvas', this.w), p.x, p.z, s.k.modus === 'luft' || s.flug?.[4] ? 260 : s.welt.art === 'arena' ? 52 : 95, false);
    if (!$('#grosskarte', this.w).hidden) this.karteMalen($('#grosskarte canvas', this.w), 0, ...this.umkreis(), true);
    const ort = ortBei(p.x, p.y, p.z, s.welt.orte);
    this.text('#ortsname', ort?.name || '');
    if (ort && !this.frei && s.k.modus === 'fuss' && i && this.ort !== ort.id) { this.ort = ort.id; this.ansage(ort.name, ort.geheim ? 'Geheimer Ort entdeckt' : ''); }
    this.stil('#fps', 'display', einstellungen().fps ? 'block' : 'none');
    if (einstellungen().fps) this.text('#fps', `${Math.round(this.fpsz)} FPS · ${zahl(s.buehne.r.info.render.triangles / 1000)}k Dreiecke`);
    const zu = $('#zuschauer', this.w);
    zu.hidden = !!i || !this.zusehen || s.phase === 'ende';
    if (!i) { this.text('#zuschauer b', s.briefe.get(s.zu)?.name || ''); return; }
    this.text('.schild b', String(i.sch)); this.text('.herz b', String(i.l));
    this.stil('.schild i', 'width', i.sch + '%'); this.stil('.herz i', 'width', i.l + '%');
    this.w.classList.toggle('schwach', i.l < 30);
    this.text('#h-aus', String(i.aus));
    STOFFE.forEach((x, n) => { this.text(`[data-s=${x}] b`, this.frei ? '∞' : String(i.mat[n])); });
    this.w.classList.toggle('baut', !!s.bau);
    if (s.bau) { for (const x of this.w.querySelectorAll('#baum span')) x.classList.toggle('an', x.dataset.f === s.bau); for (const x of this.w.querySelectorAll('#stoffe span')) x.classList.toggle('an', x.dataset.s === s.baustoff); }
    this.text('#tipp', finger() ? this.fingertipp(s, i) : s.umbau && einstellungen().einfach ? 'Ein Klick auf ein Feld genügt' : s.umbau ? `${s.umbau.t.form === 'rampe' ? `Mit ${taste1('feuer')} den Weg nach oben ziehen · ${taste1('drehen')} dreht` : `Mit ${taste1('feuer')} Felder wählen`} · ${einstellungen().umbauLos ? 'Loslassen übernimmt' : taste1('bestaetigen') + ' bestätigt'} · ${taste1('zurueckbau')} setzt zurück` : s.bau ? `${taste1('setzen')} setzt · ${taste1('drehen')} dreht · ${taste1('material')} Material · ${taste1('bearbeiten')} bearbeitet · ${taste1('modus')} beendet` : s.flug?.[4] ? 'Leertaste: Abspringen' : s.k.modus === 'luft' ? (s.k.gleiter ? 'Umsehen und mit W zum Ziel steuern' : 'Leertaste öffnet den Gleiter') : i.sitz ? 'Leertaste bremst · Umschalt beschleunigt · ' + taste1('nutzen') + ' steigt aus' : this.frei ? taste1('inventar') + ' öffnet Arsenal und Orte' : '');
    const inv = JSON.stringify([i.slot, i.inv]);
    if (inv !== this.invalt) {
      this.invalt = inv;
      for (const e of this.w.querySelectorAll('#slots span')) {
        const n = +e.dataset.i, x = n ? i.inv[n - 1] : ['hacke'], b = $('img', e);
        e.classList.toggle('an', n === i.slot);
        const src = n ? (x ? `bilder/${x[0]}.webp` : '') : `bilder/${this.wege.konto().ausruestung.picke}.webp`;
        b.style.visibility = src ? 'visible' : 'hidden';
        if (src && b.getAttribute('src') !== src) b.src = src;
        e.style.setProperty('--s', n && x ? (WAFFEN[x[0]] ? STUFEN[x[1]].farbe : '#3f8fe8') : '#4a5a80');
        $('b', e).textContent = n && x ? (WAFFEN[x[0]] ? x[2] : '×' + x[2]) : '';
      }
      if (!$('#taschen', this.w).hidden) this.taschenBild();
    }
    const w = i.slot ? i.inv[i.slot - 1] : null, a = w && WAFFEN[w[0]];
    this.text('#munition b', a ? String(w[2]) : ''); this.text('#munition span', a ? (this.frei ? '∞' : String(i.mun[MUN.indexOf(a.mun)])) : '');
    const g = (s.ziel = s.greifbar()), gr = $('#griff', this.w);
    gr.style.display = g && !s.bau && !s.umbau ? 'flex' : 'none';
    if (g) {
      const wa = g.o && WAFFEN[g.o.art], tausch = wa && !i.inv.includes(null), bild = g.o?.art && g.stufe !== undefined && !g.o.puffer ? `bilder/${g.o.art}.webp` : '';
      this.text('#griff b', g.text);
      this.text('#griff small', wa ? STUFEN[g.stufe].name + (tausch ? ' · tauscht gegen ' + NAME((i.inv[(i.slot || 1) - 1] || ['Waffe'])[0]) : ' · Aufheben') : g.o?.art && !g.o.puffer ? 'Aufheben' : '');
      const im = $('img', gr);
      im.style.display = bild ? '' : 'none';
      if (bild && im.getAttribute('src') !== bild) im.src = bild;
      gr.style.setProperty('--s', g.stufe != null ? STUFEN[g.stufe].farbe : '#7f93bd');
    }
    const wg = i.sitz && s.wagen.get(i.sitz[0]);
    this.stil('#tacho', 'display', wg ? 'block' : 'none');
    if (wg) { this.text('#tacho b', String(Math.round(Math.abs(wg.tempo) * 3.6))); this.stil('#tacho i', 'width', (100 * Math.max(0, wg.hp)) / FAHRZEUGE[wg.art].hp + '%'); }
    const tl = s.zuletztTeil;
    const t = tl && s.zeit - tl.zeit < 2.5 ? s.raum.teile.get(tl.id)?.t : null, e = $('#teilleben', this.w);
    e.style.display = t ? 'block' : 'none';
    if (t) { V.set(t.x, t.y + 1.5, t.z).project(s.kamera); e.style.left = (V.x * 0.5 + 0.5) * 100 + '%'; e.style.top = (-V.y * 0.5 + 0.5) * 100 + '%'; if (V.z > 1) e.style.display = 'none'; tl.max = Math.max(tl.max || 0, t.hp, 150); $('i', e).style.width = (100 * t.hp) / tl.max + '%'; }
  }

  teil() {}

  fingertipp(s, i) {
    if (s.flug?.[4]) return 'Tippe auf Springen, um abzuspringen';
    if (s.umbau) return s.umbau.t.form === 'rampe' ? 'Ziehe den Weg nach oben' : 'Tippe die Felder an, die weg sollen';
    if (s.k.modus === 'luft') return s.k.gleiter ? '' : 'Springen öffnet den Gleiter';
    return i.sitz ? 'Springen bremst' : '';
  }

  kompass(g) {
    const b = $('#kompass .band', this.w), gr = (((180 - (g * 180) / Math.PI) % 360) + 360) % 360;
    if (!b.childElementCount) b.innerHTML = Array.from({ length: 73 }, (_, i) => { const w = ((i - 12) * 15 + 720) % 360; return `<span>${{ 0: 'N', 45: 'NO', 90: 'O', 135: 'SO', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' }[w] || (w % 45 ? w : '')}</span>`; }).slice(0, 49).join('');
    b.style.transform = `translateX(${-(gr / 15 + 12) * 44 + 220 - 22}px)`;
  }

  wieder(n) {
    const r = $('#rueckkehr', this.w);
    r.hidden = !n || !!this.fertig;
    this.rueck = n;
    this.text('#rueckkehr span', 'Du fliegst gleich wieder ein. Deine Splitter liegen am Boden.');
  }

  jagdKarte(x, p, gross) {
    const j = this.s.jagd, punkt = (a, b, f, r) => { x.fillStyle = f; x.strokeStyle = '#0c1630'; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b - r); x.lineTo(a + r * 0.75, b); x.lineTo(a, b + r); x.lineTo(a - r * 0.75, b); x.closePath(); x.fill(); x.stroke(); }, q = gross ? 13 : 9;
    for (const [, sx, , sz] of j.s) punkt(...p(sx, sz), '#6fd2ff', q);
    if (!j.k && j.n >= KRONE.splitter) punkt(...p(0, 0), '#ffd24a', q * 1.5);
    if (j.k) punkt(...p(j.k[1], j.k[3]), j.k[0] && !j.k[5] ? '#ff6a5c' : '#ffd24a', q * 1.5);
  }

  zeitform(n) { return `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`; }

  jagdBild(s) {
    const j = s.jagd, e = $('#jagd', this.w), k = j.k, mein = k && k[5], name = k && k[0] ? s.briefe.get(k[0])?.name : '', team = MODI[this.m.modus][1] > 1;
    e.hidden = s.phase === 'flug' && !!s.flug?.[4];
    const satz = !k ? (j.f > 0 ? 'Die Krone wird geschmiedet' : j.n >= KRONE.splitter ? 'Zum Kronenbrunnen in Kronstadt' : 'Sammle drei Kronensplitter') : k[0] === this.m.id ? (k[4] ? 'Zu Fuß weiter, sonst zählt die Zeit nicht' : 'Halte die Krone') : mein ? 'Beschütze die Krone' : k[0] ? `${name || 'Jemand'} trägt die Krone` : 'Die Krone liegt am Boden';
    const html = `<div class="kopfzeile"><b>${h(satz)}</b><small>${this.zeitform(j.r)}</small></div>` + (!k ? `<div class="splitter">${Array.from({ length: KRONE.splitter }, (_, i) => `<i class="${i < j.n ? 'da' : ''}"></i>`).join('')}</div>${j.f > 0 ? `<div class="strich"><i style="width:${j.f * 100}%"></i></div>` : ''}`
      : `<div class="zeile ${mein ? 'an' : ''}"><span>${team ? 'Dein Team' : 'Du'}</span><div class="strich"><i style="width:${Math.min(100, (100 * j.z) / KRONE.halten)}%"></i></div><b>${Math.floor(j.z)} / ${KRONE.halten} s</b></div>${j.gn ? `<div class="zeile er"><span>${h(j.gn)}</span><div class="strich"><i style="width:${Math.min(100, (100 * j.g) / KRONE.halten)}%"></i></div><b>${Math.floor(j.g)} s</b></div>` : ''}`);
    if (html !== this.jagdalt) { this.jagdalt = html; e.innerHTML = html; }
  }

  zieleBewegen(s) {
    const j = s.jagd, w = $('#ziele', this.w), z0 = s.zentrum, l = [], seiten = [0, 0], tippt = finger();
    if (s.ich && s.phase !== 'ende' && !s.flug?.[4]) {
      if (j.k) { if (j.k[0] !== this.m.id) { const f = j.k[0] && s.leute.get(j.k[0]); l.push([f ? f.x : j.k[1], (f ? f.y : j.k[2]) + 3, f ? f.z : j.k[3], j.k[0] && !j.k[5] ? 'jagen' : 'gold', 'krone']); } } else if (j.n >= KRONE.splitter) l.push([0, s.welt.g.hoehe(0, 0) + 5.6, 0, 'gold', 'krone']);
      else for (const q of [...j.s].sort((a, b) => Math.hypot(a[1] - z0.x, a[3] - z0.z) - Math.hypot(b[1] - z0.x, b[3] - z0.z)).slice(0, 3)) l.push([q[1], q[2] + 2.1, q[3], 'blau', 'punkt']);
    }
    while (w.childElementCount < l.length) w.append(document.createElement('span'));
    [...w.children].forEach((e, i) => {
      const q = l[i];
      e.hidden = !q;
      if (!q) return;
      V.set(q[0], q[1], q[2]).project(s.kamera);
      const hinten = V.z > 1, daneben = tippt && (hinten || Math.abs(V.x) > 0.93);
      let x = hinten ? -V.x : V.x, y = hinten ? -0.8 : V.y;
      if (hinten && Math.abs(x) < 0.9) x = x < 0 ? -0.93 : 0.93;
      x = Math.max(-0.93, Math.min(0.93, x)); y = Math.max(-0.35, Math.min(0.74, y));
      const seite = daneben ? (x < 0 ? 'nachlinks' : 'nachrechts') : '';
      if (daneben) { const n = x < 0 ? 0 : 1; x = n ? 0.56 : -0.56; y = 0.3 - 0.17 * seiten[n]++; }
      e.style.transform = `translate(${((x * 0.5 + 0.5) * innerWidth).toFixed(1)}px,${((-y * 0.5 + 0.5) * innerHeight).toFixed(1)}px) translate(-50%,-50%)`;
      const t = `${q[3]} ${seite}|${Math.round(Math.hypot(q[0] - z0.x, q[2] - z0.z))} m`;
      if (e.dataset.t !== t) { e.dataset.t = t; e.className = t.split('|')[0]; e.innerHTML = `${q[4] === 'krone' ? z('krone') : '<i></i>'}<b>${t.split('|')[1]}</b>`; }
    });
  }

  duell(m) {
    const d = $('#duell', this.w);
    d.hidden = false;
    this.zusehen = false;
    d.innerHTML = `<span class="du"><b>${m.ich}</b>Du</span><small>Runde ${m.nr}<br>bis ${m.ziel} Siege</small><span class="er"><b>${m.er}</b>Gegner</span>`;
    this.ansage('Runde ' + m.nr, `Kampf in ${Math.round(m.vorlauf)} Sekunden, jetzt schon bauen`);
  }

  duellpunkt(m) {
    $('#duell .du b', this.w).textContent = m.ich;
    $('#duell .er b', this.w).textContent = m.er;
    this.ansage(m.gewonnen ? 'Runde gewonnen' : 'Runde verloren', `${m.ich} zu ${m.er}`, m.gewonnen ? 'gut2' : '');
  }

  schuss() { this.streu = Math.min(1, (this.streu || 0) + 0.45); }

  treffer(m) {
    const t = $('#treffer', this.w);
    t.className = '';
    void t.offsetWidth;
    t.className = m.tot ? 'an tot' : m.kopf ? 'an kopf' : 'an';
    const e = document.createElement('b');
    e.textContent = m.n;
    e.className = m.kopf ? 'kopf' : m.schild ? 'schild' : '';
    $('#zahlen', this.w).append(e);
    (this.zl ||= []).push({ e, p: [m.p[0] + (Math.random() - 0.5) * 0.7, m.p[1] + 0.2, m.p[2] + (Math.random() - 0.5) * 0.7], t: 0.9 });
  }

  zahlenBewegen(dt, kam) {
    this.zl = (this.zl || []).filter((q) => { q.t -= dt; if (q.t <= 0) { q.e.remove(); return false; } q.p[1] += dt * 0.9; V.set(...q.p).project(kam); q.e.style.display = V.z > 1 ? 'none' : ''; q.e.style.left = (V.x * 0.5 + 0.5) * 100 + '%'; q.e.style.top = (-V.y * 0.5 + 0.5) * 100 + '%'; q.e.style.opacity = Math.min(1, q.t * 3); q.e.style.scale = 1 + Math.max(0, q.t - 0.75) * 4; return true; });
  }

  getroffen(m, gier, k) {
    this.schaden = Math.min(1, (this.schaden || 0) + 0.35 + m.n / 80);
    if (!m.von) return;
    const w = Math.atan2(m.von[0] - k.x, m.von[1] - k.z) - gier, e = document.createElement('i');
    e.style.transform = `rotate(${-w}rad)`;
    $('#richtungen', this.w).append(e);
    setTimeout(() => e.remove(), 1100);
  }

  zeile(q, html, ms) { const e = document.createElement('div'); e.innerHTML = html; const w = $(q, this.w); if (!w) return; w.append(e); while (w.childElementCount > 6) w.firstChild.remove(); setTimeout(() => e.remove(), ms); }
  punkte(m) { this.zeile('#punktzeilen', `<b>+${m.p}</b> ${h(m.text)}`, 3200); }
  ernte(m) { this.zeile('#ernte', `<img src="bilder/mat_${m.s}.webp" alt=""><b class="${m.punkt ? 'p' : ''}">+${m.n}</b>`, 800); }
  meldung(m) { if (WAFFEN[m.art]) this.ansageKlein(NAME(m.art), STUFEN[m.stufe]); else this.zeile('#ernte', `<img src="bilder/${m.art}.webp" alt=""><b>+${m.menge}</b>`, 1100); }
  meldetext(t) { this.ansageKlein(t, STUFEN[2]); }
  ansageKlein(n, s) { this.zeile('#punktzeilen', `<b style="color:${s.farbe}">${h(n)}</b> ${s.id && WAFFEN ? '' : ''}`, 1600); }

  ansage(a, b, art = '') {
    const e = $('#ansage', this.w);
    if (!e) return;
    e.className = '';
    void e.offsetWidth;
    e.className = 'an ' + art;
    $('b', e).textContent = a;
    $('span', e).textContent = b;
  }

  aus(m) {
    const w = { sturm: 'im Sturm', sturz: 'beim Sturz', hacke: 'mit der Spitzhacke', fahrzeug: 'mit dem Fahrzeug', verlassen: 'hat das Match verlassen' }, ich = this.m.id;
    const wie = WAFFEN[m.art] ? `mit ${WAFFEN[m.art].name}` : w[m.art] || '';
    this.zeile('#meldungen', m.von ? `<b class="${m.von === ich ? 'ich' : ''}">${h(m.vonname)}</b> hat <b class="${m.id === ich ? 'ich' : ''}">${h(m.name)}</b> ausgeschaltet <small>${h(wie)}</small>` : m.art === 'verlassen' ? `<b>${h(m.name)}</b> ${wie}` : `<b class="${m.id === ich ? 'ich' : ''}">${h(m.name)}</b> schied ${wie} aus`, 5200);
    if (m.von === ich) this.ansage(`${m.name} ausgeschaltet`, `${m.kopf ? 'Kopftreffer · ' : ''}${this.frei ? Math.round(Math.hypot(m.p[0] - this.s.k.x, m.p[2] - this.s.k.z)) + ' m' : '+100 Punkte'}`, 'gut');
  }

  sieg(m, ich) { this.ansage(ich ? (this.m.modus === 'duell' ? 'Duell gewonnen!' : 'Sturmkrone gewonnen!') : 'Match vorbei', ich ? (this.m.modus === 'duell' ? 'Das Duell gehört dir!' : (this.s.jagd ? 'Der Sturm weicht vor der Krone zurück' : 'Alle anderen sind raus. Die Insel gehört dir!')) : `Gewonnen: ${m.namen.join(', ')}`, ich ? 'krone' : ''); this.w.classList.add('siegt'); }

  spielpass(m) { this.pass = m; }

  passzeile() {
    const p = this.pass;
    if (!p?.plus) return '';
    const ganz = p.stufe >= STUFENZAHL, hat = p.ep - epBis(p.stufe), auf = p.stufe > p.vorher;
    const neu = p.neu.map((x) => (x.id ? `<li style="--s:${STUFEN[WARE[x.id].stufe].farbe}"><img src="bilder/${x.id}.webp" alt=""><b>${h(WARE[x.id].name)}</b><small>Stufe ${x.stufe}</small></li>` : `<li style="--s:${STUFEN[3].farbe}"><span>${z('punkt')}</span><b>${zahl(x.punkte)} Punkte</b><small>Stufe ${x.stufe}</small></li>`)).join('');
    return `<div class="passlohn"><div class="kopf"><b>${z('pass')} Spielpass Stufe ${p.stufe}${auf ? ' <em>Neue Stufe!</em>' : ''}</b><span>+${zahl(p.plus)} EP</span></div><div class="epbalken"><i style="width:${ganz ? 100 : (100 * hat) / EP_STUFE}%"></i></div>${neu ? `<ul style="--n:${Math.max(5, Math.min(6, p.neu.length))}">${neu}</ul>` : ''}${!p.da && p.an && auf ? '<small>Mit dem Spielpass bekommst du dafür Belohnungen.</small>' : ''}</div>`;
  }

  ergebnis(m) {
    const s = m.stat, e = $('#ergebnis', this.w);
    this.fertig = m;
    $('#rueckkehr', this.w).hidden = true;
    setTimeout(() => {
      if (!this.s || !e.isConnected) return;
      if (document.pointerLockElement) document.exitPointerLock();
      e.innerHTML = `<div class="tafel ${m.platz === 1 ? 'krone' : ''}"><small>${this.m.modus === 'uebung' ? 'Übungsinsel' : 'Dein Ergebnis'}</small><h2>${m.platz === 1 ? z('krone') + ' Platz 1' : 'Platz ' + m.platz}</h2>
        <div class="werte"><span><b>${s.ausschaltungen}</b>Ausschaltungen</span><span><b>${zahl(s.schaden)}</b>Schaden</span><span><b>${s.schuesse ? Math.round((100 * s.treffer) / s.schuesse) : 0} %</b>Treffer</span>${this.s.jagd ? `<span><b>${s.splitter}</b>Splitter</span><span><b>${Math.round(s.krone)} s</b>Krone getragen</span>` : `<span><b>${s.truhen}</b>Truhen</span><span><b>${s.gebaut}</b>Gebaut</span>`}<span><b>${s.orte}</b>Orte</span></div>
        <p class="lohn">${z('punkt')} +${zahl(s.punkte)} Punkte</p>${this.passzeile()}<div class="knopfreihe"><button class="gross" data-t="nochmal">Noch ein Match</button>${m.platz > 1 ? '<button data-t="zusehen">Weiter zusehen</button>' : ''}<button data-t="raus">Zum Menü</button></div></div>`;
      e.hidden = false;
      $('#pause', this.w).hidden = true;
    }, m.platz === 1 ? 6500 : 2200);
  }
}
const V = new THREE.Vector3();
const viereck = (a, s, v, stoss) => (KREUZFELD * innerHeight * 0.5 * Math.tan(kreuzwinkel(a, s.zoom, v, s.k.boden, s.k.duck) + a.kreuz[0] * stoss * 0.22)) / Math.tan((s.kamera.fov * Math.PI) / 360);
