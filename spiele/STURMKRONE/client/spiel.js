import * as THREE from 'three';
import { weltBauen } from '../gemeinsam/welt.js';
import { Raum } from '../gemeinsam/raum.js';
import { TEILE, BAUFORM, STOFFE, BAUSTOFF } from '../gemeinsam/teile.js';
import { neuerKoerper, schritt, entpacken, DT, TASTE, kameraOrt, koerperhoehe, blick } from '../gemeinsam/bewegung.js';
import { FELDER, einfach, erlaubt, felder, maskeSetzen, maskeVon, treppenweg, wegFelder, wegWeiter } from '../gemeinsam/umbau.js';
import { umbauraster } from './szene/umbauraster.js';
import { umbaunetz } from './szene/umbaunetz.js';
import { bauplatz, bauteil, darfBauen, bauschluessel, heben } from '../gemeinsam/bauen.js';
import { FAHRZEUGE, fahren } from '../gemeinsam/fahrzeuge.js';
import { WAFFEN, HEILUNG, STUFEN, WARE, MUNITION, STOFFNAME, KRONE, MODI, WELTART, OHNESTURM } from '../gemeinsam/katalog.js';
import { Himmel, WETTER } from './szene/himmel.js';
import { Insel } from './szene/insel.js';
import { Schilder } from './szene/schilder.js';
import { Figur, dingstoff } from './szene/figur.js';
import { Effekte } from './szene/effekte.js';
import { DINGE, WAGEN, TEILGEO, MASSE, wagenLaden } from './szene/modelle.js';
import { stoffmaterial, stoffWerte } from './szene/stoffe.js';
import { spiele, dauerton, ohrSetzen, stille } from './klang.js';
import { einstellungen, senkrecht } from './einstellungen.js';
import { belegung, passt, alleTasten } from './tasten.js';
import { finger } from './finger.js';

const MAUSGRAD = (0.5555 * Math.PI) / 180;

const NAME = (art) => WAFFEN[art]?.name || HEILUNG[art]?.name || (art.startsWith('mun_') ? MUNITION[art.slice(4)][0] : art.startsWith('mat_') ? STOFFNAME[art.slice(4)] : art);
export { NAME };
const wmisch = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * t; };
const LACKE = new Map();
const lackstoff = (h) => { if (!LACKE.has(h)) { const m = stoffmaterial({ fein: true }); m.color.set(h); LACKE.set(h, m); } return LACKE.get(h); };

const GASTWAGEN = new Map();
function gastwagen(id) {
  if (!GASTWAGEN.has(id)) GASTWAGEN.set(id, wagenLaden(id).then((d) => ({ raeder: d.raeder, stoff: d.bild ? stoffmaterial({ fein: true, bild: d.bild }) : dingstoff() })).catch((e) => { GASTWAGEN.delete(id); throw e; }));
  return GASTWAGEN.get(id);
}

export function wagenBauen(ware, fern = false) {
  const w = WARE[ware] || WARE.auto_gelaende, a = w.wagen, g = new THREE.Group(), s = fern ? '__f' : '';
  const m = (n, st) => { const o = new THREE.Mesh(WAGEN[n + s] || WAGEN[n], st); o.castShadow = o.receiveShadow = true; o.userData.n = n; return o; };
  g.userData.art = a;
  if (w.form) {
    g.userData.raeder = [];
    g.userData.radius = 0.4;
    gastwagen(w.form).then((d) => {
      g.add(m(w.form, d.stoff));
      for (const [n, ort] of d.raeder) { const h = new THREE.Group(); h.position.copy(ort); h.rotation.order = 'YXZ'; h.add(m(n, d.stoff)); g.add(h); g.userData.raeder.push(h); }
      g.userData.radius = d.raeder[0]?.[1].y || 0.4;
      g.userData.neu = true;
    }).catch(() => {});
    return g;
  }
  g.add(m(a + '_lack', lackstoff(w.lack)), m(a + '_teile', dingstoff()));
  g.userData.raeder = (MASSE[a]?.raeder || []).map((p) => { const h = new THREE.Group(), r = m(a + '_rad', dingstoff()); h.position.set(...p); h.rotation.order = 'YXZ'; if (p[0] < 0) r.rotation.y = Math.PI; h.add(r); g.add(h); return h; });
  g.userData.radius = MASSE[a]?.raeder[0]?.[1] || 0.4;
  return g;
}

let scheinbild = null;
function schein() {
  if (scheinbild) return scheinbild;
  const c = document.createElement('canvas');
  c.width = 32; c.height = 128;
  const x = c.getContext('2d'), v = x.createLinearGradient(0, 128, 0, 0);
  v.addColorStop(0, 'rgba(255,255,255,.95)'); v.addColorStop(0.35, 'rgba(255,255,255,.28)'); v.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = v; x.fillRect(0, 0, 32, 128);
  x.globalCompositeOperation = 'destination-in';
  const h = x.createLinearGradient(0, 0, 32, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.5, '#000'); h.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = h; x.fillRect(0, 0, 32, 128);
  scheinbild = new THREE.CanvasTexture(c);
  return scheinbild;
}
const RINGGEO = new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2);
let ringbild = null;
const RING = new Map();
function ringstoff(f) {
  if (!ringbild) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), v = x.createRadialGradient(64, 64, 4, 64, 64, 63); v.addColorStop(0, 'rgba(255,255,255,.7)'); v.addColorStop(0.55, 'rgba(255,255,255,.28)'); v.addColorStop(0.8, 'rgba(255,255,255,.5)'); v.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = v; x.fillRect(0, 0, 128, 128); ringbild = new THREE.CanvasTexture(c); }
  if (!RING.has(f)) RING.set(f, new THREE.MeshBasicMaterial({ map: ringbild, color: f, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
  return RING.get(f);
}
const SCHEIN = new Map();
const scheinstoff = (f) => { if (!SCHEIN.has(f)) SCHEIN.set(f, new THREE.MeshBasicMaterial({ map: schein(), color: f, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: 0.75 })); return SCHEIN.get(f); };
const SCHEINGEO = (() => { const a = new THREE.PlaneGeometry(0.55, 1.3).translate(0, 0.65, 0), b = a.clone().rotateY(Math.PI / 2), g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) g.setAttribute(n, new THREE.Float32BufferAttribute([...a.attributes[n].array, ...b.attributes[n].array], a.attributes[n].itemSize)); g.setIndex([...a.index.array, ...[...a.index.array].map((i) => i + 4)]); return g; })();

import { Kronenbild } from './szene/krone.js';

export class Spiel {
  constructor(buehne, netz, hud) {
    Object.assign(this, { buehne, netz, hud });
    this.laeuft = false;
    this.kamera = new THREE.PerspectiveCamera(68, 1, 0.08, 1700);
    this.tasten = new Set();
    this.spaet = new Set();
    this.seit = new Map();
    this.schritte = 0;
    for (const [e, f] of Object.entries({ b: 'bild', schuss: 'schuss', weg: 'weg', teil: 'teil', aendern: 'aendern', aus: 'aus', knall: 'knall', hieb: 'hieb', truhe: 'truhe', kapsel: 'kapsel', landung: 'landung', traf: 'traf', getroffen: 'getroffen', ernte: 'ernte', punkte: 'punkte', nahm: 'nahm', sturm: 'sturmMeldung', sturmzieht: 'sturmZieht', sieg: 'sieg', ergebnis: 'ergebnis', start: 'startMeldung', splitter: 'splitter', krone: 'krone', wieder: 'wieder', zurueck: 'zurueck', teilhp: 'teilhp', aufgaben: 'aufgaben', spielpass: 'spielpass', griff: 'griff', duell: 'duell', duellpunkt: 'duellpunkt', rempler: 'rempler', versetzt: 'versetzt', raeumen: 'raeumen', kurs: 'kurs', meldetext: 'meldetext' })) netz.auf(e, (m) => { if (this.laeuft) this['m_' + f]?.(m); else this.vorrat?.push([f, m]); });
    this.eingabenHoeren();
  }

  starten(m) {
    const vorrat = this.vorrat || [];
    this.beenden();
    const e = einstellungen();
    this.m = m;
    this.szene = new THREE.Scene();
    this.himmel = new Himmel(this.szene, this.buehne.r);
    this.wetter = Object.keys(WETTER)[m.modus === 'training' ? 0 : [0, 0, 1, 2, 0, 3, 1][m.saat % 7]];
    this.himmel.setze(this.wetter);
    this.welt = weltBauen(m.saat, WELTART[m.modus] || 'insel');
    this.raum = new Raum(this.welt.g);
    this.raum.kraftfrei = m.modus === 'training';
    this.ohneladen = false;
    let id = 1;
    const weg = new Set(m.weg);
    this.welt.teile = this.welt.teile.filter((t) => { t.id = id++; return !weg.has(t.id); });
    for (const t of this.welt.teile) this.raum.hinein(t);
    this.insel = new Insel(this.szene, this.welt, this.himmel);
    this.effekte = new Effekte(this.szene);
    this.schilder = this.welt.schilder ? new Schilder(this.szene, this.welt.schilder) : null;
    this.plan = new Map();
    for (const t of m.teile) this.teilDazu(t);
    this.leute = new Map();
    this.briefe = new Map();
    this.wagen = new Map();
    this.raum.wagen = this.wagen;
    this.beute = new Map();
    this.raketen = new Map();
    this.truhen = new Map();
    for (const [i, x, y, z, d, edel, auf] of m.truhen) this.truheDazu(i, x, y, z, d, edel, auf);
    this.kapseln = new Map(m.kapseln.map(([i, x, y, z, voll]) => [i, { id: i, x, y, z, voll }]));
    this.kapselnetz();
    this.k = neuerKoerper();
    this.alt = { x: 0, y: 0, z: 0 };
    this.fehler = new THREE.Vector3();
    this.offen = [];
    this.seq = 0;
    this.stau = [];
    this.rest = 0;
    this.gier = 0;
    this.neig = 0;
    this.tritt = 0;
    this.ich = null;
    this.zeit = 0;
    this.serverzeit = null;
    this.phase = 'lobby';
    this.sturm = null;
    this.bau = null;
    this.baustoff = 'holz';
    this.baudreh = 0;
    this.zoom = 0;
    this.kamweit = 2.15;
    this.lauf = false;
    this.tot = false;
    this.umbau = null;
    this.vorab = new Map();
    this.baunr = 0;
    this.frisch = [];
    this.flieger = [];
    this.n = 0;
    this.sieger = null;
    this.zielId = null;
    this.jagd = null;
    this.kronenbild = m.modus.startsWith('krone') ? new Kronenbild(this.szene, this.welt.g.hoehe(0, 0)) : null;
    this.schiff = new THREE.Mesh(DINGE.ast_luftschiff, dingstoff());
    this.schiff.visible = false;
    this.szene.add(this.schiff);
    this.geist = new THREE.Mesh(TEILGEO.s_wand_holz, new THREE.MeshBasicMaterial({ color: 0x4ab8ff, transparent: true, opacity: 0.42, depthWrite: false }));
    this.geist.visible = false;
    this.geist.renderOrder = 5;
    this.szene.add(this.geist);
    this.regeln();
    this.laeuft = true;
    this.kamera.position.set(60, 90, 160);
    this.hud.start(this, m);
    for (const [f, q] of vorrat) this['m_' + f]?.(q);
  }

  regeln() {
    const e = einstellungen();
    if (!this.szene) return;
    this.himmel.schatten(e.schatten);
    this.insel.sicht = e.sicht;
    this.insel.nah = e.detail;
    this.insel.gras(e.gras);
    this.effekte.faktor = e.partikel;
    this.szene.fog.density = Math.max(this.himmel.w.nebel, 0.55 / e.sicht);
  }

  beenden() {
    this.laeuft = false;
    this.vorrat = null;
    stille();
    if (!this.szene) return;
    for (const f of this.leute.values()) f.figur?.entfernen();
    this.insel.entfernen();
    this.schilder?.entfernen();
    this.himmel.entfernen();
    this.szene = null;
    this.hud.ende();
    if (document.pointerLockElement) document.exitPointerLock();
    this.feld?.bild(0);
  }

  truheDazu(i, x, y, z, d, edel, auf) {
    const g = new THREE.Group(), n = edel ? 'edeltruhe' : 'truhe', a = new THREE.Mesh(DINGE[n], dingstoff()), b = new THREE.Mesh(DINGE[n + '_deckel'], dingstoff());
    const lo = DINGE[n + '_deckel'].boundingBox || (DINGE[n + '_deckel'].computeBoundingBox(), DINGE[n + '_deckel'].boundingBox);
    b.position.set(0, 0.42, -0.30);
    a.castShadow = b.castShadow = true;
    const s = new THREE.Mesh(SCHEINGEO, scheinstoff(edel ? '#c070ff' : '#ffcf5a'));
    s.scale.set(1.7, 0.9, 1.7);
    s.position.y = 0.35;
    s.visible = !auf;
    if (auf) b.rotation.x = -1.7;
    g.add(a, b, s);
    g.position.set(x, y, z);
    this.szene.add(g);
    this.truhen.set(i, { id: i, x, y, z, edel, auf: !!auf, g, deckel: b, schein: s, w: auf ? -1.7 : 0 });
  }

  kapselnetz() {
    for (const c of this.kapseln.values()) {
      const s = new THREE.Mesh(SCHEINGEO, scheinstoff('#59e0ff'));
      s.scale.set(4, 2.6, 4);
      s.position.set(c.x, c.y + 0.1, c.z);
      s.visible = !!c.voll;
      c.schein = s;
      this.szene.add(s);
    }
  }

  teilDazu([id, t, x, y, z, d, v = 0, wer = null]) {
    const teil = { id, t, x, y, z, d, v, wer, form: TEILE[t].bau };
    this.raum.hinein(teil);
    this.insel.hinein(teil);
    if (teil.form) this.plan.set(bauschluessel(teil.form, teil), teil);
    return teil;
  }

  teilFort(id) {
    const t = this.raum.hinaus(id);
    this.insel.hinaus(id);
    if (t?.form) this.plan.delete(bauschluessel(t.form, t));
    return t;
  }

  platzVon([, t, x, y, z, d]) { return bauschluessel(TEILE[t].bau, { x, y, z, d }); }

  m_teil(m) {
    const s = this.platzVon(m.t);
    if (m.wer === this.m.id && this.bestaetigt(s, m)) return;
    if (this.plan.has(s)) this.zuruecknehmen(s, null);
    const t = this.teilDazu(m.t);
    if (m.wer === this.m.id) this.anheben(t, m.h);
    if (!m.still) this.baufest(t);
  }

  m_aendern(m) {
    const s = this.platzVon(m.t), l = this.vorab.get(s);
    if (m.wer === this.m.id && this.bestaetigt(s, m)) return;
    if (l) { l[0].alt = m.t; return; }
    this.teilFort(m.t[0]);
    const t = this.teilDazu(m.t);
    if (!m.still) this.baufest(t, 'holz');
  }

  bestaetigt(s, m) {
    const l = this.vorab.get(s), i = l ? l.findIndex((q) => q.n === m.n) : -1;
    if (i < 0) return false;
    const jung = l[i + 1], da = this.plan.get(s), neu = jung && da ? [m.t[0], da.t, da.x, da.y, da.z, da.d, da.v, m.t[7]] : m.t;
    l.splice(0, i + 1);
    if (jung) jung.alt = m.t; else this.vorab.delete(s);
    if (da && da.id === neu[0] && da.t === neu[1] && da.d === neu[5] && da.v === neu[6]) return true;
    if (da) this.teilFort(da.id);
    this.teilDazu(neu);
    return true;
  }

  zuruecknehmen(s, alt) {
    const da = this.plan.get(s);
    this.vorab.delete(s);
    if (da) this.teilFort(da.id);
    if (alt) this.teilDazu(alt);
  }

  anheben(t, hub) {
    const k = this.k, vor = [k.x, k.y, k.z];
    if (this.ich && !this.ich.sitz && k.modus === 'fuss' && heben(k, t, this.raum, hub)) this.nachgleiten(vor);
  }

  baufest(t, klang = TEILE[t.t].stoff) {
    const s = TEILE[t.t].stoff, z = { x: t.x, y: t.y + 1, z: t.z }, c = this.kamera.position;
    spiele('bau', z, 60, klang);
    if (Math.hypot(t.x - c.x, t.z - c.z) > 70) return;
    this.effekte.wolke([t.x, t.y + 0.3, t.z], 6, { farbe: { holz: '#e0b070', stein: '#c8c4bc', metall: '#bcd0e0' }[s], gr: 0.4, gr2: 1.1, t: 0.5, a: 0.4, brems: 3 }, 3, 0.6);
    let f = this.frisch.find((q) => q.t >= 1);
    if (!f) {
      if (this.frisch.length > 11) return;
      f = { g: new THREE.Mesh(undefined, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })) };
      f.g.renderOrder = 6;
      this.szene.add(f.g);
      this.frisch.push(f);
    }
    f.t = 0;
    f.id = t.id;
    f.g.geometry = t.v ? umbaunetz(t.t, t.v) : TEILGEO[TEILE[t.t].name];
    f.g.position.set(t.x, t.y, t.z);
    f.g.rotation.y = (t.d * Math.PI) / 2;
  }

  m_weg(m) {
    const a = TEILE[m.t], fort = this.raum.teile.get(m.id)?.t;
    if (fort?.form) this.vorab.delete(bauschluessel(fort.form, fort));
    this.teilFort(m.id);
    const d = Math.hypot(m.p[0] - this.kamera.position.x, m.p[2] - this.kamera.position.z);
    if (d < 130 && !a.zier) { this.effekte.bruch(m.p, a.stoff, a.hp < 130 ? 0.45 : 1); spiele('bruch', { x: m.p[0], y: m.p[1], z: m.p[2] }, 90, a.stoff); }
    if (this.zielId === m.id) this.hud.teil(null);
  }

  m_teilhp(m) { if (this.zielId === m.id) { const t = this.raum.teile.get(m.id)?.t; if (t) t.hp = m.hp; } const t = this.raum.teile.get(m.id)?.t; if (t) { t.hp = m.hp; this.zuletztTeil = { id: m.id, zeit: this.zeit }; } }

  m_schuss(m) {
    const f = this.leute.get(m.id), eigen = m.id === this.m.id;
    const o = f?.figur?.halter ? f.figur.halter.localToWorld(V1.set(0, 0.03, m.w === 'pistole' ? 0.2 : 0.55)).toArray() : m.l[0]?.slice(0, 3);
    if (!o) return;
    if (f?.figur) f.figur.rueck = 1;
    spiele('schuss', eigen ? null : { x: o[0], y: o[1], z: o[2] }, 300, m.w);
    if (Math.hypot(o[0] - this.kamera.position.x, o[2] - this.kamera.position.z) < 160) this.effekte.muendung(o, m.w === 'schrotflinte' || m.w === 'scharfschuetze' ? 1.6 : 1);
    m.l.forEach((l, i) => {
      if (i % 2 === 0 || m.l.length === 1) this.effekte.spur(o, l, m.w === 'scharfschuetze' ? 0.06 : 0.026);
      if (l[3] === 2) this.effekte.einschlag(l, 'leib'); else if (l[3] === 1 || this.raum.g.hoehe(l[0], l[2]) > l[1] - 0.3) this.effekte.einschlag(l, l[3] ? 'stein' : 'boden');
    });
    if (eigen) { const a = WAFFEN[m.w]; this.tritt += a.rueck * 0.75; this.gier += (Math.random() - 0.5) * a.rueck * 0.35; this.hud.schuss(); this.wackeln = Math.max(this.wackeln || 0, a.rueck * 5); }
  }

  m_hieb(m) { this.effekte.einschlag(m.p, m.s); spiele('hieb', { x: m.p[0], y: m.p[1], z: m.p[2] }, 45, m.s); }
  m_knall(m) { this.effekte.knall(m.p, m.r); spiele('knall', { x: m.p[0], y: m.p[1], z: m.p[2] }, 320); const d = this.kamera.position.distanceTo(V1.set(...m.p)); this.wackeln = Math.max(this.wackeln || 0, 1.6 * Math.max(0, 1 - d / 50)); }
  m_truhe(m) { const c = this.truhen.get(m.id); if (!c) return; c.auf = true; c.schein.visible = false; spiele('truhe', c, 50); this.effekte.wolke([c.x, c.y + 0.6, c.z], 22, { farbe: c.edel ? ['#d8a0ff', '#fff'] : ['#ffe08a', '#fff4c8'], art: 1, gr: 0.22, gr2: 0.04, t: 1.1, a: 1.8, schwer: 1.5, brems: 1.5 }, 2.4, 2.6); }
  m_kapsel(m) { const c = this.kapseln.get(m.id); if (!c) return; c.voll = 0; c.schein.visible = false; this.effekte.wolke(m.p, 30, { farbe: ['#59e0ff', '#fff'], art: 1, gr: 0.5, gr2: 0.1, t: 0.9, a: 1.6, brems: 2 }, 5, 2); spiele('truhe', c, 60); }
  m_landung(m) { const f = this.leute.get(m.id); if (!f) return; this.effekte.landung([f.x, f.y, f.z], m.art); spiele('landung', m.id === this.m.id ? null : f, 60); if (f.figur) f.figur.stauch = 1; }
  m_traf(m) { this.hud.treffer(m, this.kamera); spiele('traf', null, 90, m.kopf); const f = this.leute.get(m.id); f?.figur?.blitzen(m.schild ? 0.5 : 1, m.schild ? 0.85 : 1, 1); if (m.tot) spiele('aus'); }
  m_getroffen(m) { if (m.art !== 'sturm') { spiele('autsch'); this.wackeln = Math.max(this.wackeln || 0, 0.5); } this.hud.getroffen(m, this.gier, this.k); }
  m_rempler(m) { const o = { x: m.p[0], y: m.p[1], z: m.p[2] }; spiele('rempler', m.id === this.m.id ? null : o, 60); this.effekte.wolke([o.x, o.y + 0.7, o.z], 12, { farbe: ['#fff', '#e8dcc0'], gr: 0.3, gr2: 0.9, t: 0.4, a: 0.55, brems: 3 }, 4, 1); if (m.id === this.m.id) this.wackeln = Math.max(this.wackeln || 0, 0.9); }
  m_ernte(m) { this.hud.ernte(m); }
  m_punkte(m) { this.hud.punkte(m); spiele('punkte'); }
  m_spielpass(m) { this.hud.spielpass(m); }
  m_aufgaben(m) { for (const a of m.l) this.hud.punkte({ p: a.lohn, text: 'Herausforderung: ' + a.name }); }
  m_nahm(m) { spiele('nehmen'); this.hud.meldung(m); }
  m_sturmMeldung(m) { if (m.nr > 0 || this.m.modus !== 'uebung') this.hud.ansage(m.nr === 0 ? 'Der Sturm erwacht' : 'Neue Schutzzone', 'Auf der Karte weiß umrandet'); }
  m_sturmZieht(m) { spiele('warnung'); this.hud.ansage('Der Sturm zieht sich zusammen', 'Lauf in die Schutzzone', 'sturm'); }
  m_startMeldung() { this.phase = 'flug'; this.hud.phase('flug'); }

  m_aus(m) {
    const f = this.leute.get(m.id);
    this.effekte.verschwinden(m.p);
    if (f) { this.leuteWeg(m.id); }
    this.hud.aus(m);
    if (m.id === this.m.id) { this.tot = true; for (const [s, l] of [...this.vorab]) this.zuruecknehmen(s, l[0].alt); this.bauAus(); if (this.m.modus !== 'duell') spiele('ende'); }
  }

  m_sieg(m) {
    this.sieger = m;
    this.phase = 'ende';
    this.siegzeit = 0;
    this.bauAus();
    if (m.ids.includes(this.m.id)) spiele('sieg');
    this.hud.sieg(m, m.ids.includes(this.m.id));
  }

  m_ergebnis(m) { this.hud.ergebnis(m); }

  m_splitter(m) { spiele('truhe'); spiele('punkte'); const z = this.zentrum; this.effekte.wolke([z.x, z.y + 1.1, z.z], 24, { farbe: ['#8fe0ff', '#ffd878'], art: 1, gr: 0.2, gr2: 0.03, t: 0.9, a: 2, brems: 2 }, 3.4, 1.5); this.hud.ansage(m.voll ? 'Alle Splitter beisammen' : `Splitter ${m.n} von ${KRONE.splitter}`, m.voll ? 'Bring sie zum Kronenbrunnen in Kronstadt' : 'Die blauen Lichtsäulen zeigen weitere', m.voll ? 'krone' : ''); }

  m_krone(m) {
    const ich = m.id === this.m.id, freund = !ich && MODI[this.m.modus][1] > 1 && m.team === (this.briefe.get(this.m.id)?.team ?? -1);
    spiele(ich ? 'sieg' : 'warnung');
    if (!m.id) this.hud.ansage('Die Krone liegt am Boden', 'Hol sie dir, die goldene Säule zeigt sie');
    else if (ich) this.hud.ansage('Du trägst die Sturmkrone', 'Alle sehen dich. Halte durch, bis der Sturm bricht', 'krone');
    else this.hud.ansage(m.frisch ? 'Die Sturmkrone ist geschmiedet' : 'Die Krone hat gewechselt', `${m.name} trägt sie${freund ? '. Beschütze die Krone' : '. Jag sie ab'}`, freund ? 'gut2' : 'sturm');
  }

  m_wieder(m) { this.hud.wieder(m.in); }

  m_zurueck(m) {
    this.tot = false;
    this.lauf = false;
    this.offen.length = 0;
    this.k = Object.assign(neuerKoerper(...m.p), { gier: m.gier, modus: 'luft', gleiter: true, boden: false });
    this.alt = { x: m.p[0], y: m.p[1], z: m.p[2] };
    this.fehler.set(0, 0, 0);
    this.gier = m.gier;
    this.neig = -0.35;
    this.hud.wieder(0);
    spiele('landung');
  }

  m_griff(m) {
    const q = this.beute.get(m.b), f = this.leute.get(m.id);
    if (f?.figur && q?.art[3] !== '_') f.figur.greif = 1;
    if (!q || !f) return;
    this.beute.delete(m.b);
    q.g.children.slice(1).forEach((o) => { o.visible = false; });
    this.flieger.push({ g: q.g, x: q.x, y: q.y, z: q.z, f: m.id, t: 0 });
  }

  m_duell(m) {
    this.tot = false;
    this.offen.length = 0;
    this.hinsetzen(m);
    this.hud.duell(m);
  }

  hinsetzen(m) {
    this.lauf = false;
    this.k = Object.assign(neuerKoerper(...m.p), { gier: m.gier });
    this.alt = { x: m.p[0], y: m.p[1], z: m.p[2] };
    this.fehler.set(0, 0, 0);
    this.gier = m.gier;
    this.neig = 0;
    this.bauAus();
  }

  m_versetzt(m) {
    this.offen = this.offen.filter((e) => e.n || e.s > m.s);
    this.hinsetzen(m);
    this.effekte.wolke([m.p[0], m.p[1] + 0.8, m.p[2]], 24, { farbe: ['#8fd8ff', '#fff'], art: 1, gr: 0.3, gr2: 0.05, t: 0.7, a: 1.2, brems: 2 }, 3.4, 1.4);
    spiele('gleiter');
  }

  m_raeumen(m) {
    for (const id of m.ids) {
      const t = this.teilFort(id);
      if (t?.form) this.vorab.delete(bauschluessel(t.form, t));
    }
    spiele('bruch', null, 60, 'holz');
  }

  m_kurs(m) { this.hud.kurs(m); spiele(m.zeit ? (m.neu ? 'aus' : 'punkte') : 'klick'); }
  m_meldetext(m) { this.hud.meldetext(m.text); }

  m_duellpunkt(m) { this.hud.duellpunkt(m); spiele(m.gewonnen ? 'aus' : 'ende'); }

  leuteWeg(id) { const f = this.leute.get(id); f?.figur?.entfernen(); this.leute.delete(id); }

  m_bild(b) {
    if (this.phase === 'lobby') { this.phase = 'flug'; this.hud.phase('flug'); }
    for (const s of b.neu || []) this.briefe.set(s[0], { name: s[1], kos: { outfit: s[2], picke: s[3], gleiter: s[4], ruecken: s[5], schuhe: s[6], waffenlack: s[7] }, team: s[8] });
    this.n = b.n;
    if (this.serverzeit === null || Math.abs(b.z - this.serverzeit) > 1) this.serverzeit = b.z; else this.serverzeit += (b.z - this.serverzeit) * 0.1;
    const da = new Set();
    for (const l of b.l) {
      const [id, x, y, z, gier, neig, fl, halt, emote, wagen, stufe] = l;
      da.add(id);
      let f = this.leute.get(id);
      if (!f) { const s = this.briefe.get(id); if (!s) continue; f = { id, ...s, puffer: [], x, y, z, gier, neig, hiebe: fl >> 12 }; this.leute.set(id, f); }
      f.puffer.push([b.z, x, y, z, gier, neig]);
      if (f.puffer.length > 12) f.puffer.shift();
      Object.assign(f, { fl, halt, emote, wagen, stufe, gesehen: b.z });
      const h = (fl >> 12) & 7;
      if (h !== (f.hiebe & 7)) { f.hiebe = h; if (f.figur) f.figur.hieb = 0; spiele('schwung', id === this.m.id ? null : f, 22); }
    }
    for (const [id, f] of this.leute) if (!da.has(id) && b.z - f.gesehen > 0.8) this.leuteWeg(id);
    const wd = new Set();
    for (const w of b.w) {
      const [id, art, x, y, z, gier, nx, nz, tempo, lenk, lack, hp, quer, vy] = w;
      wd.add(id);
      let f = this.wagen.get(id);
      if (!f) { f = { id, art, lack, puffer: [], g: wagenBauen(lack), x, y, z, gier, nx, nz, rad: 0 }; this.wagen.set(id, f); this.szene.add(f.g); }
      f.puffer.push([b.z, x, y, z, gier, nx, nz]);
      if (f.puffer.length > 12) f.puffer.shift();
      Object.assign(f, { tempo, lenk, hp });
      f.server = { art, x, y, z, gier, nx, nz, tempo, lenk, quer, vy, hp, boden: true };
    }
    for (const [id, f] of this.wagen) if (!wd.has(id)) { this.szene.remove(f.g); this.wagen.delete(id); }
    for (const q of b.bp || []) this.beuteDazu(q);
    for (const id of b.bm || []) { const q = this.beute.get(id); if (q) { this.szene.remove(q.g); this.beute.delete(id); } }
    const rd = new Set();
    for (const [id, x, y, z, dx, dy, dz] of b.r || []) {
      rd.add(id);
      let r = this.raketen.get(id);
      if (!r) { r = { g: new THREE.Mesh(DINGE.rakete, dingstoff()) }; r.g.scale.setScalar(1.8); this.szene.add(r.g); this.raketen.set(id, r); r.g.position.set(x, y, z); }
      r.z = [x, y, z];
      r.d = [dx, dy, dz];
      r.g.lookAt(x + dx, y + dy, z + dz);
    }
    for (const [id, r] of this.raketen) if (!rd.has(id)) { this.szene.remove(r.g); this.raketen.delete(id); }
    this.flug = b.f || null;
    if (b.st) this.sturm = { x: b.st[0], z: b.st[1], r: b.st[2], x2: b.st[3], z2: b.st[4], r2: b.st[5], nr: b.st[6], zieht: b.st[7], rest: b.st[8], schaden: b.st[9] };
    if (b.kj) this.jagd = b.kj;
    if (b.tr) this.trupp = b.tr;
    this.zu = b.zu;
    if (b.ich) this.abgleichen(b);
    else this.ich = null;
  }

  abgleichen(b) {
    const i = b.ich, k = this.k, vor = [k.x, k.y, k.z];
    const drin = this.flug?.[4];
    const altSitz = this.ich?.sitz;
    this.ich = i;
    entpacken(k, i.k);
    this.baunr = Math.max(this.baunr, i.bn);
    while (this.offen.length && (this.offen[0].n ? this.offen[0].n <= i.bn : this.offen[0].s <= b.s)) this.offen.shift();
    for (const [s, l] of [...this.vorab]) if (l[0].n <= i.bn) this.zuruecknehmen(s, l[0].alt);
    for (const e of this.offen) if (e.stoff !== undefined) i.mat[e.stoff] -= 10;
    if (drin) { this.offen.length = 0; return; }
    if (i.sitz) {
      const w = this.wagen.get(i.sitz[0]);
      if (!altSitz && w) { this.hud.meldetext(FAHRZEUGE[w.art].name); }
      if (w && i.sitz[1] === 0) {
        const alt = w.sim ? [w.sim.x, w.sim.y, w.sim.z] : null;
        w.sim = { ...w.server };
        for (const e of this.offen) fahren(w.sim, e, this.raum, DT);
        if (alt) { w.fx = (w.fx || 0) + alt[0] - w.sim.x; w.fy = (w.fy || 0) + alt[1] - w.sim.y; w.fz = (w.fz || 0) + alt[2] - w.sim.z; if (Math.hypot(w.fx, w.fz) > 4) w.fx = w.fy = w.fz = 0; }
      }
      return;
    }
    for (const w of this.wagen.values()) w.sim = null;
    for (const e of this.offen) if (e.neu) { const t = this.plan.get(e.ort); if (t) this.raum.hinaus(t.id); }
    for (const e of this.offen) {
      if (!e.n) { schritt(k, e, this.raum); continue; }
      const t = this.plan.get(e.ort);
      if (!t) continue;
      if (e.neu) this.raum.hinein(t);
      heben(k, t, this.raum, e.hub);
    }
    this.nachgleiten(vor);
  }

  nachgleiten(vor) {
    const k = this.k, d = [vor[0] - k.x, vor[1] - k.y, vor[2] - k.z], l = Math.hypot(...d);
    if (l > 3.6) this.fehler.set(0, 0, 0); else if (l > 0.001) { this.fehler.x += d[0]; this.fehler.y += d[1]; this.fehler.z += d[2]; this.alt.x -= d[0]; this.alt.y -= d[1]; this.alt.z -= d[2]; }
  }

  beuteDazu([id, art, x, y, z, stufe, menge]) {
    if (this.beute.has(id)) return;
    const g = new THREE.Group(), n = art, o = new THREE.Mesh(DINGE[n] || DINGE.munitionskiste, dingstoff());
    const wa = WAFFEN[art], farbe = wa ? STUFEN[stufe].farbe : HEILUNG[art] ? (art.startsWith('schild') ? '#4ab0ff' : '#6ade8a') : null;
    o.scale.setScalar(wa ? 1.5 : 1.35);
    o.position.y = wa ? 0.3 : 0.1;
    o.rotation.set(0, id * 2.4, wa ? 0.55 : 0);
    o.castShadow = true;
    g.add(o);
    if (farbe) { const s = new THREE.Mesh(SCHEINGEO, scheinstoff(farbe)); if (stufe >= 3) s.scale.set(1.3, 1.8, 1.3); const kr = new THREE.Mesh(RINGGEO, ringstoff(farbe)); kr.position.y = 0.04; g.add(s, kr); }
    g.position.set(x, y, z);
    this.szene.add(g);
    this.beute.set(id, { id, art, x, y, z, stufe, menge, g, o, abgelegt: this.zeit - (this.abgelegt ?? -9) < 1.5 && Math.hypot(x - this.k.x, z - this.k.z) < 4 });
  }

  runter(code) {
    this.spaet.delete(code);
    if (this.tasten.has(code)) return;
    this.tasten.add(code);
    this.seit.set(code, this.schritte);
    this.taste(code);
  }

  hoch(code) {
    if (!this.tasten.has(code)) return;
    if (this.laeuft && this.phase !== 'lobby' && this.seit.get(code) === this.schritte) this.spaet.add(code); else this.tasten.delete(code);
    if (!this.laeuft) return;
    if (passt('emote', code)) this.hud.rad(false);
    if (this.umbau && passt('feuer', code)) this.umbauLoslassen();
  }

  loslassen() {
    for (const c of this.spaet) if (this.seit.get(c) !== this.schritte) { this.tasten.delete(c); this.spaet.delete(c); }
  }

  allesLos() { this.tasten.clear(); this.spaet.clear(); }

  eingabenHoeren() {
    const lw = this.buehne.r.domElement, runter = (c) => this.runter(c), hoch = (c) => this.hoch(c);
    addEventListener('keydown', (e) => {
      if (!this.laeuft || this.hud.schreibt() || !document.querySelector('#reglerfenster').hidden) return;
      if (alleTasten().has(e.code) || e.code === 'Slash') e.preventDefault();
      if (!e.repeat) runter(e.code);
    });
    addEventListener('keyup', (e) => hoch(e.code));
    addEventListener('blur', () => this.allesLos());
    lw.addEventListener('mousedown', (e) => {
      if (!this.laeuft || finger()) return;
      if (e.button > 2) e.preventDefault();
      if (document.pointerLockElement !== lw) { if (!this.hud.offen()) this.fangen(); return; }
      if (this.tot) { this.netz.sagen({ a: 'zuschauen', r: e.button === 2 ? -1 : 1 }); return; }
      runter('Maus' + e.button);
    });
    addEventListener('mouseup', (e) => { if (e.button > 2 && this.laeuft) e.preventDefault(); hoch('Maus' + e.button); });
    addEventListener('auxclick', (e) => { if (this.laeuft) e.preventDefault(); });
    lw.addEventListener('contextmenu', (e) => e.preventDefault());
    if (!/Electron/.test(navigator.userAgent)) addEventListener('beforeunload', (e) => { if (this.laeuft && !this.hud.fertig) e.preventDefault(); });
    addEventListener('mousemove', (e) => {
      if (!this.laeuft || document.pointerLockElement !== lw) return;
      if (this.hud.radOffen) return this.hud.radMaus(e.movementX, e.movementY);
      if (Math.abs(e.movementX) > 900 || Math.abs(e.movementY) > 900) return;
      const s = einstellungen(), f = this.mausfaktor(s);
      this.gier -= e.movementX * f * s.sensX;
      this.neig = Math.max(-1.4, Math.min(1.4, this.neig - e.movementY * f * s.sensY * (s.umkehren ? -1 : 1)));
    });
    addEventListener('wheel', (e) => {
      if (!this.laeuft || document.pointerLockElement !== lw || this.tot || !this.ich) return;
      if (this.bau) { this.bau = BAUFORM[(BAUFORM.indexOf(this.bau) + (e.deltaY > 0 ? 1 : 3)) % 4]; return; }
      let s = this.ich.slot;
      for (let i = 0; i < 6; i++) { s = (s + (e.deltaY > 0 ? 1 : 5)) % 6; if (s === 0 || this.ich.inv[s - 1]) break; }
      this.netz.sagen({ a: 'slot', i: s });
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => { if (this.laeuft && !document.pointerLockElement) { this.allesLos(); this.hud.geloest(); } });
  }

  umsehen(dx, dy) {
    const s = einstellungen(), f = 0.0062 * s.sensTast * (this.bau || this.umbau ? 1 : this.mausfaktor(s) / MAUSGRAD) * (this.zaeh || 1);
    this.gier -= dx * f;
    this.neig = Math.max(-1.4, Math.min(1.4, this.neig - dy * f * 0.85 * (s.umkehren ? -1 : 1)));
  }

  imVisier(weit = 140) {
    const c = this.kamera.position, r = blick(this.gier, this.neig + this.tritt), team = this.leute.get(this.m.id)?.team;
    let bester = null, wert = 1;
    for (const f of this.leute.values()) {
      if (f.id === this.m.id || (team != null && f.team === team)) continue;
      const dx = f.x - c.x, dy = f.y + 0.95 - c.y, dz = f.z - c.z, t = dx * r[0] + dy * r[1] + dz * r[2];
      if (t < 1.5 || t > weit) continue;
      const w = Math.max(Math.hypot(dx - r[0] * t, dz - r[2] * t) / (0.45 + t * 0.006), Math.abs(dy - r[1] * t) / (1.05 + t * 0.006));
      if (w < wert) { wert = w; bester = [f, t]; }
    }
    if (!bester) return null;
    const s = this.raum.strahl([c.x, c.y, c.z], r, bester[1]);
    return s.t > bester[1] - 0.8 ? bester[0] : null;
  }

  selbstGreifen() {
    if (this.griffuhr > 0) return;
    const o = this.greifbar()?.o;
    if (!o?.art || o.puffer || o.abgelegt || !this.beute.has(o.id)) return;
    if ((WAFFEN[o.art] || HEILUNG[o.art]) && !this.ich.inv.includes(null)) return;
    this.greifen();
  }

  mausfaktor(s) {
    const grund = MAUSGRAD * (Math.tan((this.kamera.fov * Math.PI) / 360) / Math.tan((senkrecht(s.blickfeld) * Math.PI) / 360));
    if (this.umbau) return MAUSGRAD * s.sensUmbau;
    if (this.bau) return MAUSGRAD * s.sensBau;
    return this.zoom > 0.3 ? grund * (this.fernwaffe() ? s.sensFern : s.sensZiel) : MAUSGRAD;
  }

  fernwaffe() { return !!this.ich?.slot && !!WAFFEN[this.ich.inv[this.ich.slot - 1]?.[0]]?.fern; }
  an(id) { if (this.tasten.has('T:' + id)) return true; for (const c of belegung(id)) if (this.tasten.has(c)) return true; return false; }

  async fangen() {
    if (finger()) return;
    const lw = this.buehne.r.domElement;
    try { await lw.requestPointerLock({ unadjustedMovement: true }); } catch (f) { if (f?.name === 'NotSupportedError') await lw.requestPointerLock()?.catch?.(() => {}); }
  }

  taste(c) {
    const n = this.netz, p = (id) => passt(id, c);
    if (c === 'Escape') return this.umbau ? this.umbauAus(true) : this.hud.escape();
    if (p('karte')) return this.hud.karte();
    if (p('inventar')) return this.hud.inventar();
    if (this.hud.inventarOffen()) { if (p('ablegen')) this.hud.ablegen(); return; }
    if (this.tot || !this.ich || this.hud.sperrt()) return;
    if (p('emote')) return this.hud.rad(true);
    if (p('autolauf')) { this.lauf = !this.lauf; return; }
    if (p('vor') || p('zurueck')) this.lauf = false;
    if (p('nutzen')) { this.bauAus(); this.wunsch = 0.45; this.greifen(); return; }
    if (p('hacke')) { this.bauAus(); n.sagen({ a: 'slot', i: 0 }); return; }
    for (let i = 1; i <= 5; i++) if (p('slot' + i)) { this.bauAus(); n.sagen({ a: 'slot', i }); return; }
    if (this.k.modus !== 'fuss' || this.ich.sitz) return;
    if (this.umbau) {
      if (p('feuer')) return this.umbauWahl(this.umbauFeld());
      if (p('bestaetigen') || p('bearbeiten')) return this.umbauFertig();
      if (p('zurueckbau')) return this.umbauLeeren();
      if (p('drehen') && this.umbau.t.form === 'rampe') { this.umbau.d = (this.umbau.d + 1) % 4; spiele('klick'); return; }
    } else if (p('bearbeiten')) { if (this.bearbeiten()) return; }
    if (p('fernrohr') && this.zoom > 0.3 && this.fernwaffe()) { this.nah2 = !this.nah2; spiele('klick'); return; }
    if (p('modus')) { this.umbauAus(); this.bau ? this.bauAus() : ((this.bau = 'wand'), spiele('klick')); return; }
    for (const f of BAUFORM) if (p(f)) { this.umbauAus(); this.bau = f; spiele('klick'); return; }
    if (p('reparieren')) { const t = this.blickteil(); if (t) n.sagen({ a: 'reparieren', id: t.id }); return; }
    if (!this.bau) return;
    if (p('material')) { this.baustoff = STOFFE[(STOFFE.indexOf(this.baustoff) + 1) % 3]; spiele('klick'); }
    if (p('drehen')) { this.baudreh = (this.baudreh + 1) % 4; spiele('klick'); }
    if (p('setzen')) this.setzen();
  }

  bauAus() { this.bau = null; this.geist.visible = false; this.umbauAus(); }

  blickteil() {
    const o = this.kamera.position, r = blick(this.gier, this.neig), t = this.raum.strahl([o.x, o.y, o.z], r, 9);
    return t.treffer && t.treffer !== 'boden' ? t.treffer : null;
  }

  umbauziel() {
    const c = this.kamera.position, o = [c.x, c.y, c.z], r = blick(this.gier, this.neig), team = this.leute.get(this.m.id)?.team, k = this.k;
    const nah = [...this.plan.values()].filter((t) => t.wer === team && Math.hypot(t.x - k.x, t.z - k.z) < 6.5 && Math.abs(t.y - k.y) < 5.5), v = this.raum.vollstrahl(o, r, 10, nah);
    if (!v.treffer) return null;
    const s = this.raum.strahl(o, r, 10);
    return s.treffer !== 'boden' && s.t < v.t - 0.35 && s.treffer !== v.treffer ? null : v.treffer;
  }

  bearbeiten() {
    const t = this.umbauziel();
    if (!t) return false;
    const vorher = this.bau, v = maskeVon(t);
    if (einstellungen().einfach) return this.umbauEinfach(t, v);
    this.bauAus();
    this.umbau = { t, s: bauschluessel(t.form, t), vorher, d: t.d, feld: -1, zug: null, weg: t.form === 'rampe' ? wegFelder(v) : felder(v, FELDER[t.form]) };
    this.raster = umbauraster(t.form);
    this.raster.position.set(t.x, t.y, t.z);
    this.szene.add(this.raster);
    spiele('klick');
    return true;
  }

  umbauEinfach(t, v) {
    const r = umbauraster(t.form);
    r.position.set(t.x, t.y, t.z);
    const q = this.rasterfeld(r, t.d), neu = einfach(t.form, q, v);
    for (const f of r.children) { f.geometry.dispose(); f.material.dispose(); }
    if (q >= 0 && erlaubt(t.form, neu)) this.umbauSenden(t, neu, t.d);
    return true;
  }

  umbauSenden(t, v, d) {
    const s = bauschluessel(t.form, t), n = ++this.baunr, alt = [t.id, t.t, t.x, t.y, t.z, t.d, t.v, t.wer], neu = { ...t, d }, l = this.vorab.get(s);
    this.netz.sagen({ a: 'aendern', id: t.id, k: s, v, d, n });
    maskeSetzen(neu, v);
    this.teilFort(t.id);
    const q = this.teilDazu([t.id, neu.t, t.x, t.y, t.z, neu.d, neu.v, t.wer]);
    if (l) l.push({ n, alt }); else this.vorab.set(s, [{ n, alt }]);
    this.offen.push({ s: this.seq, n, ort: s, hub: 0 });
    this.anheben(q, 0);
    this.baufest(q, 'holz');
  }

  umbauAus(zurueck = false) {
    if (!this.umbau) return;
    if (zurueck) this.bau = this.umbau.vorher;
    if (this.an('feuer')) this.halt = true;
    this.umbau = null;
    this.raster.removeFromParent();
    for (const f of this.raster.children) { f.geometry.dispose(); f.material.dispose(); }
    this.raster = null;
  }

  umbauLeeren() {
    Object.assign(this.umbau, { weg: [], zug: null });
    spiele('klick');
    if (einstellungen().umbauLos) this.umbauFertig();
  }

  umbauFeld() { return this.rasterfeld(this.raster, this.umbau.d); }

  fingerfeld(x, y) {
    this.fingerort = new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2);
    const f = this.umbauFeld();
    if (f < 0 && !this.tasten.has('T:feuer')) this.fingerort = null;
    return f;
  }

  rasterfeld(r, d) {
    r.rotation.y = (d * Math.PI) / 2;
    r.updateMatrixWorld(true);
    if (this.fingerort) ZIELER.setFromCamera(this.fingerort, this.kamera); else ZIELER.set(this.kamera.position, V1.set(...blick(this.gier, this.neig)));
    ZIELER.far = 12;
    return ZIELER.intersectObjects(r.children, false)[0]?.object.userData.feld ?? -1;
  }

  umbauWahl(i) {
    const u = this.umbau;
    if (i < 0) return;
    if (u.t.form === 'rampe') {
      if (!u.zug) Object.assign(u, { zug: 'weg', weg: [i] }); else if (wegWeiter(u.weg, i)) u.weg.push(i); else return;
    } else {
      u.zug ||= u.weg.includes(i) ? 'zu' : 'auf';
      if (u.weg.includes(i) !== (u.zug === 'zu')) return;
      u.weg = u.zug === 'zu' ? u.weg.filter((q) => q !== i) : [...u.weg, i];
    }
    spiele('klick');
  }

  umbauLoslassen() {
    const u = this.umbau;
    if (!u.zug) return;
    u.zug = null;
    if (u.t.form === 'rampe' && u.weg.length < 2) u.weg = []; else if (einstellungen().umbauLos) this.umbauFertig();
  }

  umbauFertig() {
    const u = this.umbau, t = this.plan.get(u.s), f = u.t.form, v = f === 'rampe' ? treppenweg(u.weg) : u.weg.reduce((s, q) => s | (1 << q), 0);
    if (!erlaubt(f, v)) { this.hud.ansage('So hält das nicht', f === 'wand' ? 'Alle übrigen Felder müssen sich berühren' : 'Mindestens ein Feld muss stehen bleiben'); return; }
    if (t && (v !== maskeVon(t) || u.d !== t.d)) this.umbauSenden(t, v, u.d);
    this.umbauAus(true);
  }

  umbauBild() {
    const u = this.umbau, t = this.plan.get(u.s), treppe = u.t.form === 'rampe';
    if (t) u.t = t;
    if (!t || Math.hypot(t.x - this.k.x, t.z - this.k.z) > 6.8 || this.k.modus !== 'fuss' || this.ich?.sitz || this.tot) return this.umbauAus();
    const i = this.umbauFeld();
    if (this.an('feuer')) this.umbauWahl(i);
    else if (u.zug) this.umbauLoslassen();
    if (!this.umbau) return;
    for (const f of this.raster.children) {
      const q = f.userData.feld, n = u.weg.indexOf(q), m = f.material;
      if (treppe) { m.color.setHSL(0.58 - Math.max(0, n) * 0.07, 1, n < 0 ? 0.55 : 0.62 + n * 0.06); m.opacity = n < 0 ? 0.34 : 0.72; } else { m.color.set(n < 0 ? 0x2f8dff : 0xeaf6ff); m.opacity = n < 0 ? 0.5 : 0.16; }
      if (q === i) m.opacity += 0.22;
    }
  }

  setzen() {
    if (!this.bau || !this.baugut) return;
    const p = this.bauort, f = this.bau, s = bauschluessel(f, p), n = ++this.baunr, stoff = STOFFE.indexOf(this.baustoff), hub = p.hoch && this.plan.has(bauschluessel(f, { ...p, y: p.y - 3 })) ? 2 : 1;
    this.netz.sagen({ a: 'bau', f, s: this.baustoff, d: this.baudreh, p: [p.x, p.y, p.z, p.d], h: p.hoch ? 1 : 0, n });
    const t = this.teilDazu([-n, bauteil(f, this.baustoff), p.x, p.y, p.z, p.d, 0, this.leute.get(this.m.id)?.team ?? null]);
    this.vorab.set(s, [{ n, alt: null }]);
    this.offen.push({ s: this.seq, n, ort: s, neu: true, hub, stoff });
    this.ich.mat[stoff] -= 10;
    this.anheben(t, hub);
    this.baufest(t);
    this.baugut = false;
    this.bauuhr = hub > 1 ? 0.3 : 0.05;
  }

  eingabe() {
    let b = 0, quer = 0;
    if (!this.hud.sperrt()) {
      if (this.stick) { if (this.ich?.sitz) b |= this.steuern(this.stick); else { b |= this.stick.t; quer = this.stick.quer; } }
      if (this.an('vor') || this.lauf) b |= 1;
      if (this.an('zurueck')) b |= 2;
      if (this.an('links')) b |= 4;
      if (this.an('rechts')) b |= 8;
      if (this.an('sprung')) b |= TASTE.sprung;
      if (this.an('ducken')) b |= TASTE.ducken;
      if (this.an('sprint')) b |= TASTE.sprint;
      if (this.halt && !this.an('feuer')) this.halt = false;
      if (!this.bau && !this.umbau && !this.halt) {
        if (this.an('nachladen')) b |= TASTE.nachladen;
        if (this.an('feuer') || this.selbst) b |= TASTE.feuer;
        if (this.an('zielen')) b |= TASTE.zielen;
      }
    }
    return { s: ++this.seq, t: b, gier: this.gier, neig: Math.max(-1.45, Math.min(1.45, this.neig + this.tritt)), quer };
  }

  steuern(q) {
    this.lenkrest = (this.lenkrest || 0) + Math.min(1, Math.max(0, Math.abs(q.x) - 0.08) * 1.25);
    const l = this.lenkrest >= 1;
    if (l) this.lenkrest--;
    return (q.y > 0.1 ? 1 : q.y < -0.45 ? 2 : 0) | (l ? (q.x < 0 ? 4 : 8) : 0);
  }

  fest() {
    const e = this.eingabe(), k = this.k;
    this.schritte++;
    e.gier = +e.gier.toFixed(4);
    e.neig = +e.neig.toFixed(4);
    e.quer = +e.quer.toFixed(3);
    this.stau.push(e.quer ? [e.s, e.t, e.gier, e.neig, e.quer] : [e.s, e.t, e.gier, e.neig]);
    if (this.stau.length >= 1) { this.netz.sagen({ a: 'e', l: this.stau }); this.stau = []; }
    if (!this.ich || this.flug?.[4]) return;
    this.offen.push(e);
    if (this.offen.length > 90) this.offen.shift();
    this.alt = { x: k.x, y: k.y, z: k.z };
    if (this.ich.sitz) {
      const w = this.wagen.get(this.ich.sitz[0]);
      if (this.ich.sitz[1] === 0 && w?.sim) { w.altSim = [w.sim.x, w.sim.y, w.sim.z, w.sim.gier]; const st = fahren(w.sim, e, this.raum, DT); if (st > 12) this.wackeln = Math.max(this.wackeln || 0, 0.5); }
      return;
    }
    const warBoden = k.boden, vor = k.modus;
    const auf = schritt(k, e, this.raum);
    if (auf > 6 && vor === 'fuss') { spiele('schritt', null, 90, this.untergrund(k)); const f = this.leute.get(this.m.id)?.figur; if (f) f.stauch = Math.min(1, auf / 14); }
    if (k.gleiter !== this.gleitalt) { this.gleitalt = k.gleiter; if (k.gleiter) spiele('gleiter'); }
  }

  untergrund(k) {
    if (k.wasser || (k.y < -0.2 && this.raum.g.hoehe(k.x, k.z) !== -1000)) return 'wasser';
    const b = this.raum.boden(k.x, k.z, k.y + 0.1);
    if (b.teil) return TEILE[b.teil.t].stoff === 'holz' ? 'holz' : 'hart';
    return this.insel.karte[((Math.floor(k.z + 512) * 1024 + Math.floor(k.x + 512)) * 4) + 3] > 190 ? 'hart' : 'gras';
  }

  schleife(dt) {
    if (!this.laeuft) return;
    this.zeit += dt;
    stoffWerte.uZeit.value += dt;
    if (this.serverzeit !== null) this.serverzeit += dt;
    this.rest = Math.min(0.2, this.rest + dt);
    while (this.rest >= DT) { this.rest -= DT; if (this.phase !== 'lobby') this.fest(); }
    this.tritt *= Math.exp(-dt * 6);
    this.wackeln = (this.wackeln || 0) * Math.exp(-dt * 5);
    const f = this.fehler;
    f.multiplyScalar(Math.exp(-dt * 12));
    this.wagenBewegen(dt);
    this.leuteBewegen(dt);
    this.dingeBewegen(dt);
    this.kameraFuehren(dt);
    this.wunsch = Math.max(0, (this.wunsch || 0) - dt);
    this.griffuhr = Math.max(0, (this.griffuhr || 0) - dt);
    if (this.wunsch > 0) this.greifen(); else if (!this.griffuhr && this.an('nutzen') && !this.ich?.sitz && WAFFEN[this.greifbar()?.o?.art] === undefined && this.greifbar()?.o?.menge) this.greifen();
    if (this.bau) this.bauvorschau(dt);
    if (this.umbau) this.umbauBild();
    const ziel = this.zentrum;
    this.loslassen();
    this.feld?.bild(dt);
    this.himmel.folgen(this.kamera, ziel, dt);
    this.insel.bild(this.kamera, ziel, dt);
    const s = this.sturm;
    const wach = s && this.phase === 'kampf' && !this.flug?.[4] && !OHNESTURM.includes(this.m.modus), drin = wach && Math.hypot(ziel.x - s.x, ziel.z - s.z) > s.r;
    if (s && this.phase !== 'lobby') this.insel.sturm(s.x, s.z, s.r);
    this.effekte.bild(this.kamera, dt, this.himmel.w.regen > 0, ziel);
    const kf = wach && Math.hypot(this.kamera.position.x - s.x, this.kamera.position.z - s.z) > s.r;
    const nw = this.himmel.w, zd = kf ? (this.k.modus === 'luft' ? 0.0035 : 0.012) : Math.max(nw.nebel, 0.55 / einstellungen().sicht) * (this.kamera.position.y > 60 ? 0.35 : 1), mix = 1 - Math.exp(-dt * 3);
    this.szene.fog.density += (zd - this.szene.fog.density) * mix;
    this.szene.fog.color.lerp(FA.set(kf ? '#7a5fc8' : nw.horizont), mix);
    dauerton('sturm', s && this.phase === 'kampf' | this.phase === 'flug' ? Math.max(drin ? 0.35 : 0, 0.3 * Math.max(0, 1 - Math.abs(Math.hypot(ziel.x - s.x, ziel.z - s.z) - s.r) / 45)) : 0);
    dauerton('regen', nw.regen * 0.05);
    dauerton('rutschen', this.ich && this.k.rutsch > 0 && this.k.boden ? 0.05 + Math.min(0.1, Math.hypot(this.k.vx, this.k.vz) * 0.009) : 0);
    dauerton('wind', this.k.modus === 'luft' && this.ich && !this.flug?.[4] ? (this.k.gleiter ? 0.12 : 0.34) : 0.02);
    if (nw.regen && Math.random() < dt * 0.03) spiele('donner');
    ohrSetzen(this.kamera.position, this.gier);
    this.hud.bild(this, dt, drin);
  }

  puffer(p, t) {
    let i = p.length - 1;
    while (i > 0 && p[i - 1][0] > t) i--;
    const b = p[i], a = p[Math.max(0, i - 1)];
    const q = b[0] > a[0] ? Math.max(0, Math.min(1.35, (t - a[0]) / (b[0] - a[0]))) : 1;
    return [a, b, q];
  }

  wagenBewegen(dt) {
    const t = this.serverzeit - 0.12, ich = this.ich?.sitz;
    for (const w of this.wagen.values()) {
      const vx = w.x, vz = w.z;
      if (w.sim && ich?.[0] === w.id) {
        const s = w.sim, a = w.altSim || [s.x, s.y, s.z, s.gier], q = this.rest / DT, d = Math.exp(-dt * 9);
        w.fx = (w.fx || 0) * d; w.fy = (w.fy || 0) * d; w.fz = (w.fz || 0) * d;
        w.x = a[0] + (s.x - a[0]) * q + w.fx; w.y = a[1] + (s.y - a[1]) * q + w.fy; w.z = a[2] + (s.z - a[2]) * q + w.fz; w.gier = wmisch(a[3], s.gier, q); w.nx = s.nx; w.nz = s.nz; w.lenk = s.lenk; w.tempo = s.tempo;
      } else {
        w.altSim = null;
        const [a, b, q] = this.puffer(w.puffer, t);
        for (const [n, i] of [['x', 1], ['y', 2], ['z', 3], ['nx', 5], ['nz', 6]]) w[n] = a[i] + (b[i] - a[i]) * q;
        w.gier = wmisch(a[4], b[4], q);
      }
      const g = w.g, hover = FAHRZEUGE[w.art].schwebt, rad = w.art === 'dirtbike' || w.art === 'quad';
      g.position.set(w.x, w.y + (hover ? Math.sin(this.zeit * 2.4) * 0.05 - 0.2 : 0), w.z);
      g.rotation.set(-w.nx, w.gier, w.nz + (rad ? 1 : hover ? 1.2 : -0.35) * -w.lenk * Math.min(1, Math.abs(w.tempo) / 16) * (rad ? 0.34 : 0.12), 'YXZ');
      w.rad += (w.tempo * dt) / g.userData.radius;
      g.userData.raeder.forEach((r) => r.rotation.set(w.rad, r.position.z > 0 ? w.lenk * 0.45 : 0, 0));
      const d = Math.hypot(w.x - this.kamera.position.x, w.z - this.kamera.position.z), fern = d > 14 + einstellungen().figuren * 12;
      if (fern !== w.fern || g.userData.neu) { w.fern = fern; g.userData.neu = false; g.traverse((o) => { if (o.isMesh) o.geometry = WAGEN[o.userData.n + (fern ? '__f' : '')] || WAGEN[o.userData.n]; }); }
      const v = Math.abs(w.tempo);
      if (!hover && v > 7 && d < 80 && Math.random() < dt * v * 1.2 && this.untergrund({ x: w.x, y: w.y, z: w.z }) !== 'hart') this.effekte.teilchen(w.x - Math.sin(w.gier) * 1.5, w.y + 0.25, w.z - Math.cos(w.gier) * 1.5, (Math.random() - 0.5) * 2, 1 + Math.random(), (Math.random() - 0.5) * 2, { farbe: '#b8a27a', gr: 0.5, gr2: 1.7, t: 0.8, a: 0.35 });
      if (w.hp < FAHRZEUGE[w.art].hp * 0.35 && Math.random() < dt * 9) this.effekte.teilchen(w.x + Math.sin(w.gier) * 1.2, w.y + 1, w.z + Math.cos(w.gier) * 1.2, 0, 2, 0, { farbe: '#3a3836', gr: 0.4, gr2: 1.6, t: 1.1, a: 0.6 });
    }
    const w = ich && this.wagen.get(ich[0]);
    dauerton('motor', w ? 0.10 : 0, w ? 1 + (Math.abs(w.tempo) % 11) / 9 + Math.abs(w.tempo) / 30 : 1);
  }

  leuteBewegen(dt) {
    const t = this.serverzeit - 0.12, kp = this.kamera.position, g = einstellungen().figuren, liste = [];
    for (const f of this.leute.values()) {
      const eigen = f.id === this.m.id, vx0 = f.x, vy0 = f.y, vz0 = f.z;
      const w = f.wagen && this.wagen.get(f.wagen);
      if (eigen && this.ich && !w) {
        const k = this.k, q = this.rest / DT, fe = this.fehler;
        f.x = this.alt.x + (k.x - this.alt.x) * q + fe.x; f.y = this.alt.y + (k.y - this.alt.y) * q + fe.y; f.z = this.alt.z + (k.z - this.alt.z) * q + fe.z;
        f.gier = this.gier; f.neig = this.neig + this.tritt;
      } else if (w) {
        const s = FAHRZEUGE[w.art].sitz;
        const pl = eigen && this.ich?.sitz ? this.ich.sitz[1] : f.platz ?? 0, sx = s[0] * (pl % 2 ? -1 : 1), sz = s[2] + (pl > 1 ? -0.8 : FAHRZEUGE[w.art].offen && pl ? -0.45 : 0);
        V1.set(sx, s[1], sz).applyEuler(w.g.rotation).add(w.g.position);
        f.x = V1.x; f.y = V1.y; f.z = V1.z; f.gier = w.gier; f.neig = 0;
      } else {
        const [a, b, q] = this.puffer(f.puffer, t);
        f.x = a[1] + (b[1] - a[1]) * q; f.y = a[2] + (b[2] - a[2]) * q; f.z = a[3] + (b[3] - a[3]) * q; f.gier = wmisch(a[4], b[4], q); f.neig = a[5] + (b[5] - a[5]) * q;
      }
      if (Math.hypot(f.x - vx0, f.z - vz0) > 20) { f.vx = f.vy = f.vz = f.d = 0; liste.push(f); continue; }
      const m = 1 - Math.exp(-dt * 14), idt = 1 / Math.max(dt, 0.004);
      f.vx = (f.vx || 0) + (Math.max(-45, Math.min(45, (f.x - vx0) * idt)) - (f.vx || 0)) * m;
      f.vy = (f.vy || 0) + (Math.max(-45, Math.min(45, (f.y - vy0) * idt)) - (f.vy || 0)) * m;
      f.vz = (f.vz || 0) + (Math.max(-45, Math.min(45, (f.z - vz0) * idt)) - (f.vz || 0)) * m;
      f.d = Math.hypot(f.x - kp.x, f.y - kp.y, f.z - kp.z);
      liste.push(f);
    }
    liste.sort((a, b) => a.d - b.d);
    this.liste = liste;
    const sicht = einstellungen().sicht;
    liste.forEach((f, i) => {
      if (!f.figur) { if (this.neueFiguren === this.zeit && f.id !== this.m.id) return; this.neueFiguren = this.zeit; f.figur = new Figur(f.kos); this.szene.add(f.figur.wurzel); }
      const g3 = f.figur, eigen = f.id === this.m.id, weit = f.d > sicht;
      g3.wurzel.visible = !weit && !(eigen && this.zoom > 0.5 && this.ich?.slot && WAFFEN[this.ich.inv[this.ich.slot - 1]?.[0]]?.fern) && !(eigen && f.d < 0.75) && !(f.wagen && WARE[this.wagen.get(f.wagen)?.lack]?.zu);
      if (weit) return;
      g3.setzeStufe(g === 0 ? (f.d < 26 ? 1 : 2) : f.d < [0, 6, 12, 22][g] && i < 1 + g * 2 ? 0 : f.d < 24 + g * 18 ? 1 : 2);
      g3.wurzel.position.set(f.x, f.y, f.z);
      const fl = f.fl, w = f.wagen && this.wagen.get(f.wagen), k = eigen && this.ich ? this.k : null;
      g3.wurzel.rotation.set(0, w ? 0 : f.gier, 0);
      if (w) g3.wurzel.rotation.copy(w.g.rotation);
      const luft = k ? k.modus === 'luft' : fl & 16, glt = k ? k.gleiter : !!(fl & 32);
      g3.gleiten(!!(luft && glt && !w));
      const oft = f.d < 45 ? 1 : f.d < 110 ? 2 : 4;
      f.warte = (f.warte || 0) + dt;
      f.nr = (f.nr || 0) + 1;
      if (f.nr % oft) return;
      const halt = k && this.ich ? (this.ich.slot ? this.ich.inv[this.ich.slot - 1]?.[0] || 0 : 0) : f.halt;
      g3.bewegen(Math.min(0.1, f.warte), { vx: w ? 0 : f.vx, vz: w ? 0 : f.vz, vy: f.vy, gier: f.gier, neig: f.neig, boden: k ? k.boden : fl & 1, duck: k ? k.duck : !!(fl & 2), sprint: k ? k.sprint : !!(fl & 4), klettert: k ? !!k.klett : !!(fl & 32768), rutscht: k ? k.rutsch > 0.1 : !!(fl & 2048), zielt: k ? k.zielt : !!(fl & 8), modus: luft ? 'luft' : 'fuss', gleiter: glt, wasser: !!(fl & 64), laedt: !!(fl & 128), heilt: !!(fl & 256), schiesst: !!(fl & 512), halt: halt || (f.bauhand ? null : 'hacke'), emote: f.emote || null, sitz: w ? { art: w.art, platz: eigen && this.ich?.sitz ? this.ich.sitz[1] : 0, lenk: w.lenk } : null });
      f.warte = 0;
      const v = Math.hypot(f.vx, f.vz), ph = Math.floor(g3.phase * 2), unten = !w && !luft && !!(k ? k.boden : fl & 1), rutscht = unten && (k ? k.rutsch > 0 : !!(fl & 2048));
      if (ph !== f.ph && v > 1.5 && unten && !(fl & 2) && f.d < 32) { const u = this.untergrund(f); spiele('schritt', eigen ? null : f, eigen ? 90 : 26, u); if (v > 6.4 && u !== 'wasser') this.staub(f, u, 2, 0.45); }
      if (rutscht && !f.rutscht && f.d < 40) spiele('rutsch', eigen ? null : f, 34, this.untergrund(f));
      f.rutscht = rutscht;
      if (rutscht && f.d < 60 && v > 2 && Math.random() < dt * oft * 34) this.staub(f, this.untergrund(f), 1, 1);
      f.ph = ph;
    });
  }

  staub(f, u, n, a) {
    const v = Math.hypot(f.vx, f.vz) || 1, farbe = { gras: '#a8b080', hart: '#c4beb2', holz: '#c8ac82', wasser: '#cfeaf6' }[u];
    for (let i = 0; i < n; i++) this.effekte.teilchen(f.x - (f.vx / v) * 0.35 + (Math.random() - 0.5) * 0.4, f.y + 0.08, f.z - (f.vz / v) * 0.35 + (Math.random() - 0.5) * 0.4, f.vx * 0.22 + (Math.random() - 0.5), 0.5 + Math.random() * 0.9, f.vz * 0.22 + (Math.random() - 0.5), { farbe, gr: 0.16, gr2: 0.75, t: 0.5, a: 0.34 * a, brems: 2 });
  }

  dingeBewegen(dt) {
    const p = this.zentrum || this.kamera.position, z = this.zeit;
    for (const q of this.beute.values()) { const d = Math.hypot(q.x - p.x, q.z - p.z); q.g.visible = d < 60; if (d < 60) { const nah = q === this.ziel?.o; q.o.scale.setScalar((WAFFEN[q.art] ? 1.5 : 1.35) * (nah ? 1.12 + Math.sin(z * 7) * 0.03 : 1)); if (WAFFEN[q.art]) { q.o.position.y = 0.3 + Math.sin(z * 1.8 + q.id) * 0.025; if (nah) q.o.rotation.y += dt * 1.6; } } }
    for (const f of this.frisch) if (f.t < 1) { f.t += dt / 0.28; const w = this.insel.teile.has(f.id) ? Math.max(0, 1 - f.t) : 0; f.g.visible = w > 0; f.g.material.color.setRGB(0.16 * w, 0.42 * w, 0.85 * w); f.g.scale.setScalar(1.003 + 0.05 * w * w); }
    this.kronenbild?.bild(this.jagd, this.leute, this.m.id, z, dt, this.kamera.position, this.effekte);
    this.flieger = this.flieger.filter((q) => { q.t += dt / 0.24; const f = this.leute.get(q.f); if (q.t >= 1 || !f) { this.szene.remove(q.g); return false; } q.g.position.set(q.x + (f.x - q.x) * q.t, q.y + (f.y + 1.1 - q.y) * q.t + Math.sin(q.t * Math.PI) * 0.35, q.z + (f.z - q.z) * q.t); q.g.scale.setScalar(1 - q.t * 0.55); return true; });
    let nah = 99;
    for (const c of this.truhen.values()) {
      const d = Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z);
      c.g.visible = d < 130;
      c.schein.visible = !c.auf && d < 60;
      if (c.auf && c.w > -1.7) { c.w = Math.max(-1.7, c.w - dt * 5); c.deckel.rotation.x = c.w; }
      if (!c.auf) { nah = Math.min(nah, d); if (d < 25 && Math.random() < dt * 2.4) this.effekte.teilchen(c.x + (Math.random() - 0.5), c.y + 0.5, c.z + (Math.random() - 0.5) * 0.6, 0, 0.7, 0, { farbe: c.edel ? '#d8a0ff' : '#ffe08a', art: 1, gr: 0.11, gr2: 0.02, t: 1.2, a: 1.6 }); }
    }
    dauerton('summen', nah < 16 && this.ich ? 0.10 * Math.pow(1 - nah / 16, 1.5) : 0);
    for (const r of this.raketen.values()) { r.g.position.lerp(V1.set(...r.z), 1 - Math.exp(-dt * 16)); this.effekte.teilchen(r.g.position.x, r.g.position.y, r.g.position.z, 0, 0.3, 0, { farbe: Math.random() < 0.4 ? '#ffb050' : '#8a8684', gr: 0.25, gr2: 0.9, t: 0.6, a: 0.6, art: 0 }); }
    this.schiff.visible = !!this.flug;
    if (this.flug) { const [x, y, q, g] = this.flug; if (this.schiff.position.distanceTo(V1.set(x, y, q)) > 40) this.schiff.position.copy(V1); this.schiff.position.lerp(V1, 1 - Math.exp(-dt * 6)); this.schiff.rotation.set(Math.sin(z * 0.7) * 0.02, g, Math.sin(z * 0.5) * 0.03); }
  }

  get zentrum() {
    if (this.flug?.[4]) return this.schiff.position;
    const f = this.leute.get(this.ich ? this.m.id : this.sieger?.ids[0] ?? this.zu);
    return f || this.letztesZentrum || this.kamera.position;
  }

  kameraFuehren(dt) {
    const c = this.kamera, e = einstellungen(), z = this.zentrum;
    this.letztesZentrum = { x: z.x, y: z.y, z: z.z };
    let fov = senkrecht(e.blickfeld);
    if (this.phase === 'lobby') { const w = this.zeit * 0.06; c.position.set(Math.cos(w) * 190, 85, Math.sin(w) * 190); c.lookAt(0, 8, 0); } else if (this.phase === 'ende' && this.sieger && this.leute.has(this.sieger.ids[0])) {
      this.siegzeit += dt;
      const w = this.siegzeit * 0.35 + (this.leute.get(this.sieger.ids[0]).gier || 0), q = kreis(this.raum, z, w, 0.18, 4.2);
      c.position.lerp(V1.set(...q), 1 - Math.exp(-dt * 5)); c.lookAt(z.x, z.y + 1.1, z.z); fov = 50;
    } else if (this.flug?.[4]) { const r = blick(this.gier, Math.min(0.2, this.neig)); c.position.set(z.x - r[0] * 24, z.y + 7 - r[1] * 24, z.z - r[2] * 24); c.lookAt(z.x, z.y + 4, z.z); } else {
      const zu = !this.ich, f = zu ? this.leute.get(this.zu) : null, gier = this.gier, neig = this.neig + this.tritt * (zu ? 0 : 1);
      if (zu && !f) return;
      const w = this.ich?.sitz && this.wagen.get(this.ich.sitz[0]) || (f?.wagen && this.wagen.get(f.wagen));
      const h = this.ich?.slot ? this.ich.inv[this.ich.slot - 1]?.[0] : null, zielt = !zu && !this.bau && !this.umbau && this.k.zielt && this.an('zielen') && WAFFEN[h];
      this.zoom += ((zielt ? 1 : 0) - this.zoom) * (1 - Math.exp(-dt * 13));
      const k = { x: z.x, y: z.y, z: z.z, gier, neig, duck: zu ? !!(f.fl & 2) : this.k.duck };
      if (w) { const q = kreis(this.raum, { x: w.x, y: w.y + 0.6, z: w.z }, gier + Math.PI, -neig + 0.16, FAHRZEUGE[w.art].r * 2 + 4.6); c.position.set(...q); V2.set(w.x, w.y + 1.5, w.z); c.lookAt(V2); fov += Math.min(14, Math.abs(w.tempo) * 0.4); } else {
        this.duckweich = (this.duckweich ?? 0) + ((k.duck ? 1 : 0) - (this.duckweich ?? 0)) * (1 - Math.exp(-dt * 12));
        const luft = zu ? f.fl & 16 : this.k.modus === 'luft';
        if (luft) { const q = kreis(this.raum, { x: k.x, y: k.y + 1.3, z: k.z }, gier + Math.PI, -neig, 6.5); c.position.set(...q); } else {
          k.duck = false;
          k.y -= this.duckweich * 0.55;
          const a = kameraOrt(k, false, this.raum), b = kameraOrt(k, true, this.raum), q = this.zoom;
          V1.set(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q);
          const d = V1.distanceTo(V2.set(k.x, k.y + 1.75, k.z));
          this.kamweit = d < this.kamweit ? d : this.kamweit + (d - this.kamweit) * (1 - Math.exp(-dt * 6));
          c.position.copy(V2).add(V1.sub(V2).multiplyScalar(this.kamweit / Math.max(d, 0.01)));
        }
        const r = blick(gier, neig);
        c.lookAt(c.position.x + r[0], c.position.y + r[1], c.position.z + r[2]);
      }
      this.sog = (this.sog || 0) + ((zu || !this.ich || w ? 0 : this.k.rutsch > 0 ? 7 : this.k.sprint ? 5 : 0) - (this.sog || 0)) * (1 - Math.exp(-dt * 7));
      fov += this.sog;
      fov -= this.zoom * (WAFFEN[h]?.fern ? fov - (this.nah2 ? 8 : 16) : fov * 0.24);
    }
    if (this.wackeln > 0.01) { const s = this.wackeln * 0.02; c.rotateX((Math.random() - 0.5) * s); c.rotateY((Math.random() - 0.5) * s); c.rotateZ((Math.random() - 0.5) * s); }
    if (Math.abs(c.fov - fov) > 0.05) { c.fov += (fov - c.fov) * (1 - Math.exp(-dt * 12)); c.updateProjectionMatrix(); }
    c.updateMatrixWorld();
  }

  bauvorschau(dt) {
    if (!this.ich || this.ich.sitz || this.k.modus !== 'fuss') return this.bauAus();
    const k = { ...this.k, gier: +this.gier.toFixed(4), neig: +this.neig.toFixed(4) }, p = (this.bauort = bauplatz(k, this.bau, this.baudreh, this.raum, this.plan)), g = this.geist;
    const stoff = this.ich.mat[STOFFE.indexOf(this.baustoff)] >= BAUSTOFF[this.baustoff].kosten;
    this.baugut = darfBauen(p, this.bau, this.raum, this.plan) && stoff;
    g.geometry = TEILGEO[`s_${this.bau}_${this.baustoff}`];
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = (p.d * Math.PI) / 2;
    g.scale.setScalar(1.004);
    g.material.color.set(this.baugut ? 0x3aa8ff : 0xff4a42);
    g.visible = !this.plan.has(bauschluessel(this.bau, p));
    this.bauuhr = (this.bauuhr || 0) - dt;
    if (this.an('setzen') && !this.halt && this.bauuhr <= 0) this.setzen();
  }

  greifen() {
    const g = this.greifbar();
    if (!g) return;
    this.wunsch = 0;
    this.griffuhr = 0.28;
    this.netz.sagen({ a: 'nutzen', id: g.o?.id || 0 });
  }

  greifbar() {
    if (!this.ich || this.ich.sitz || this.flug?.[4] || this.k.modus !== 'fuss') return this.ich?.sitz ? { text: 'Aussteigen' } : null;
    const k = this.k, r = blick(this.gier, this.neig), kp = this.kamera.position;
    let b = null, bd = 9;
    const pr = (o, text, stufe, plus = 0) => { const dx = o.x - k.x, dz = o.z - k.z, d = Math.hypot(dx, o.y - k.y, dz), ax = o.x - kp.x, ay = o.y + 0.3 - kp.y, az = o.z - kp.z, w = d * 0.3 + 2.2 * (1 - (ax * r[0] + ay * r[1] + az * r[2]) / (Math.hypot(ax, ay, az) || 1)) * 3 + plus; if (d < 3.5 + plus && w < bd) { bd = w; b = { text, stufe, o }; } };
    for (const o of this.beute.values()) pr(o, NAME(o.art) + (o.menge > 1 ? ' ×' + o.menge : ''), WAFFEN[o.art] ? o.stufe : null);
    for (const o of this.truhen.values()) if (!o.auf) pr(o, o.edel ? 'Edeltruhe öffnen' : 'Truhe öffnen', o.edel ? 3 : 4);
    for (const o of this.kapseln.values()) if (o.voll) pr(o, 'Dein Fahrzeug rufen', 2, 0.8);
    if (!b) for (const o of this.wagen.values()) pr(o, 'Einsteigen: ' + FAHRZEUGE[o.art].name, null, FAHRZEUGE[o.art].r);
    return b;
  }
}
const ZIELER = new THREE.Raycaster(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), FA = new THREE.Color();
function kreis(raum, z, gier, hoch, weit) {
  const c = Math.cos(hoch), r = [Math.sin(gier) * c, Math.sin(hoch), Math.cos(gier) * c], o = [z.x, z.y + 0.9, z.z], t = Math.max(0.5, Math.min(weit, raum.strahl(o, r, weit + 0.3, false).t - 0.3));
  return [o[0] + r[0] * t, o[1] + r[1] * t, o[2] + r[2] * t];
}
