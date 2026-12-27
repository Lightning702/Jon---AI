import { z } from './zeichen.js';
import { finger, beiWechsel } from '../finger.js';
import { einstellungen } from '../einstellungen.js';
import { WAFFEN, HEILUNG } from '../../gemeinsam/katalog.js';
import { BAUFORM } from '../../gemeinsam/teile.js';

const BITS = [1, 9, 8, 10, 2, 6, 4, 5];
const KNOEPFE = [
  ['pause', 'pause', 'Pause', 'tipp', 'Escape'], ['emote', 'emote', 'Emotes', 'tipp'], ['inventar', 'tasche', 'Inventar', 'tipp'], ['funken', 'mikroaus', 'Sprechen', 'funk'],
  ['feuer2', 'feuer', 'Schießen', 'halt', 'T:feuer'], ['feuer', 'feuer', 'Schießen', 'halt'], ['zielen', 'ziel', 'Zielen', 'um'], ['nachladen', 'laden', 'Nachladen', 'halt'],
  ['sprung', 'sprung', 'Springen', 'halt'], ['ducken', 'ducken', 'Ducken und rutschen', 'duck'], ['modus', 'hammer', 'Bauen', 'tipp'], ['bearbeiten', 'stift', 'Bearbeiten', 'tipp'],
  ['wand', 'wand', 'Wand', 'bau'], ['rampe', 'rampe', 'Rampe', 'bau'], ['boden', 'boden', 'Boden', 'bau'], ['dach', 'dach', 'Dach', 'bau'],
  ['material', '', 'Baumaterial', 'tipp'], ['drehen', 'drehen', 'Drehen', 'tipp'], ['bestaetigen', 'haken', 'Änderung übernehmen', 'tipp'], ['zurueckbau', 'rueck', 'Änderung zurücksetzen', 'tipp'],
];
const MITBLICK = new Set(['feuer', 'feuer2', 'zielen', 'sprung', 'ducken', 'nachladen', ...BAUFORM]);

export class Tastenfeld {
  constructor(spiel) {
    this.s = spiel;
    this.griffe = new Map();
    this.w = document.createElement('div');
    this.w.id = 'tasten';
    this.w.hidden = true;
    this.w.innerHTML = `<div class="knueppel"><i></i></div><div class="riegel">${z('sprint')}</div>${KNOEPFE.map(([id, bild, name, art]) => `<button type="button" class="t-${id}" data-d="${id}" data-art="${art}" aria-label="${name}">${id === 'material' ? '<img alt="">' : z(bild)}</button>`).join('')}`;
    document.querySelector('#hud').before(this.w);
    document.body.insertAdjacentHTML('beforeend', `<div id="quer">${z('handy')}<span>Dreh dein Gerät quer</span></div>`);
    this.k = Object.fromEntries([...this.w.querySelectorAll('[data-d]')].map((b) => [b.dataset.d, b]));
    this.code = Object.fromEntries(KNOEPFE.map(([id, , , , c]) => [id, c || 'T:' + id]));
    this.basis = this.w.querySelector('.knueppel');
    this.knauf = this.basis.firstChild;
    this.riegel = this.w.querySelector('.riegel');
    this.w.addEventListener('pointerdown', (e) => this.runter(e));
    this.w.addEventListener('pointermove', (e) => this.zug(e));
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) this.w.addEventListener(n, (e) => this.hoch(e));
    this.w.addEventListener('contextmenu', (e) => e.preventDefault());
    this.w.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    beiWechsel(() => this.alles());
    addEventListener('blur', () => this.alles());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.alles(); });
  }

  alles() {
    for (const g of [...this.griffe.values()]) this.enden(g);
    this.griffe.clear();
    this.s.stick = null;
    this.s.fingerort = null;
    for (const c of [...this.s.tasten]) if (c.startsWith('T:')) this.s.hoch(c);
    this.k.ducken.classList.remove('fest');
    this.k.zielen.classList.remove('fest');
  }

  runter(e) {
    if (e.pointerType === 'mouse') return;
    e.preventDefault();
    try { this.w.setPointerCapture(e.pointerId); } catch {}
    const s = this.s, b = e.target.closest('[data-d]'), g = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now() };
    if (b) {
      Object.assign(g, { art: b.dataset.art, id: b.dataset.d, b });
      b.classList.add('druck');
      this.druecken(g);
    } else if (s.tot) return s.netz.sagen({ a: 'zuschauen', r: e.clientX < innerWidth / 2 ? -1 : 1 });
    else if (e.clientX < innerWidth * 0.42 && e.clientY > innerHeight * 0.3 && ![...this.griffe.values()].some((q) => q.art === 'stick')) {
      g.art = 'stick';
      s.lauf = false;
      this.riegel.classList.remove('fest');
      this.basisLegen(g);
      this.lenken(g);
    } else if (s.umbau && s.fingerfeld(g.x, g.y) >= 0) {
      g.art = 'feld';
      s.runter('T:feuer');
    } else g.art = 'blick';
    this.griffe.set(e.pointerId, g);
  }

  zug(e) {
    const g = this.griffe.get(e.pointerId);
    if (!g) return;
    e.preventDefault();
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    g.x = e.clientX;
    g.y = e.clientY;
    if (g.art === 'stick') this.lenken(g);
    else if (g.art === 'feld') this.s.fingerfeld(g.x, g.y);
    else if (g.art === 'blick' || MITBLICK.has(g.id)) {
      if (g.art !== 'blick' && !g.zieht && Math.hypot(g.x - g.x0, g.y - g.y0) < 7) return;
      g.zieht = true;
      this.s.umsehen(dx, dy);
    }
  }

  hoch(e) {
    const g = this.griffe.get(e.pointerId);
    if (!g) return;
    this.griffe.delete(e.pointerId);
    this.enden(g);
  }

  enden(g) {
    const s = this.s;
    g.b?.classList.remove('druck');
    if (g.art === 'stick') {
      if (g.riegel) { s.lauf = true; this.riegel.classList.add('fest'); }
      s.stick = null;
      s.hoch('T:sprint');
      this.basis.classList.remove('an', 'rennt');
      this.riegel.classList.remove('nah');
      this.basis.style.left = this.basis.style.top = '';
      this.knauf.style.transform = '';
    } else if (g.art === 'feld') { s.hoch('T:feuer'); s.fingerort = null; } else if (g.art === 'halt') s.hoch(this.code[g.id]);
    else if (g.art === 'bau') s.hoch('T:setzen');
    else if (g.art === 'duck' && (!g.fest || performance.now() - g.t > 260)) { s.hoch('T:ducken'); g.b.classList.remove('fest'); }
  }

  druecken(g) {
    const s = this.s, c = this.code[g.id];
    if (g.art === 'tipp') s.taste(c);
    if (g.art === 'funk') { const { funk, hinweis } = s.hud.wege; funk.tippen().catch((x) => hinweis(x.message, true)); }
    if (g.art === 'halt') s.runter(c);
    if (g.art === 'halt' && g.id === 'sprung') this.aufstehen();
    if (g.art === 'um') { const an = !s.tasten.has(c); if (an) s.runter(c); else s.hoch(c); g.b.classList.toggle('fest', an); }
    if (g.art === 'bau') { if (s.bau !== g.id) s.taste(c); s.runter('T:setzen'); }
    if (g.art === 'duck') { if (s.tasten.has(c)) this.aufstehen(); else { s.runter(c); g.fest = true; g.b.classList.add('fest'); } }
  }

  aufstehen() { if (this.s.tasten.has('T:ducken')) this.s.hoch('T:ducken'); this.k.ducken.classList.remove('fest'); }

  basisLegen(g) {
    const r = this.basis.offsetWidth / 2, q = this.w.getBoundingClientRect();
    g.mx = Math.max(r + 4, g.x0);
    g.my = Math.min(q.height - r - 4, g.y0);
    g.r = r * 0.62;
    this.basis.style.left = g.mx + 'px';
    this.basis.style.top = g.my + 'px';
    this.basis.classList.add('an');
  }

  lenken(g) {
    const s = this.s, dx = (g.x - g.mx) / g.r, dy = (g.my - g.y) / g.r, l = Math.hypot(dx, dy), n = Math.min(1, 1 / (l || 1));
    this.knauf.style.transform = `translate(${dx * n * g.r}px,${-dy * n * g.r}px)`;
    const vor = l > 1.35 && dy > 0 && Math.abs(dx) < dy * 1.2;
    g.riegel = l > 2.5 && Math.abs(dx) < dy * 0.55 && !s.ich?.sitz;
    this.basis.classList.toggle('rennt', vor);
    this.riegel.classList.toggle('nah', g.riegel);
    if (vor) s.runter('T:sprint'); else s.hoch('T:sprint');
    if (l < 0.2) { s.stick = null; return; }
    const a = Math.atan2(dx, dy), q = Math.round(a / (Math.PI / 4));
    s.stick = { t: BITS[((q % 8) + 8) % 8], quer: a - (q * Math.PI) / 4, x: dx * n, y: dy * n };
  }

  lage() {
    const s = this.s;
    if (s.flug?.[4]) return 'schiff';
    if (s.tot || !s.ich) return 'tot';
    if (s.ich.sitz) return 'fahrt';
    if (s.k.modus !== 'fuss') return 'luft';
    return s.umbau ? 'umbau' : s.bau ? 'bau' : 'kampf';
  }

  bild(dt) {
    const s = this.s, h = s.hud, zu = !finger() || !s.laeuft || s.phase === 'lobby' || s.phase === 'ende' || h.offen() || h.radOffen || h.karteOffen();
    if (this.w.hidden !== zu) { this.w.hidden = zu; if (zu) this.alles(); }
    if (zu) { s.selbst = false; s.zaeh = 1; return; }
    const l = this.lage(), w = s.ich?.slot ? s.ich.inv[s.ich.slot - 1] : null, art = l + '|' + (w?.[0] || 'hacke');
    if (l !== this.w.dataset.lage) this.w.dataset.lage = l;
    const form = (l === 'umbau' ? s.umbau.t.form : s.bau) || '';
    if (form !== this.w.dataset.form) this.w.dataset.form = form;
    if (art !== this.art) {
      this.art = art;
      if (s.tasten.has('T:zielen')) s.hoch('T:zielen');
      this.k.zielen.classList.remove('fest');
      this.w.dataset.waffe = WAFFEN[w?.[0]] ? 'ja' : HEILUNG[w?.[0]] ? 'heilung' : 'hacke';
      for (const f of ['feuer', 'feuer2']) this.k[f].innerHTML = z(HEILUNG[w?.[0]] ? 'plus' : w ? 'feuer' : 'hacke');
    }
    this.riegel.classList.toggle('fest', !!s.lauf);
    if (l === 'bau') {
      const b = this.k.material.firstChild, q = `bilder/mat_${s.baustoff}.webp`;
      if (b.getAttribute('src') !== q) b.src = q;
      for (const f of BAUFORM) this.k[f].classList.toggle('fest', s.bau === f);
    }
    this.uhr = (this.uhr || 0) - dt;
    if (this.uhr > 0) return;
    this.uhr = 0.08;
    const { funk, bund } = s.hud.wege, ton = !bund?.rolle ? 'weg' : funk.redet || (funk.an && funk.offen) ? 'an' : 'aus';
    if (ton !== this.w.dataset.funk) { this.w.dataset.funk = ton; this.k.funken.innerHTML = z(ton === 'an' ? 'mikro' : 'mikroaus'); this.k.funken.classList.toggle('fest', ton === 'an'); }
    const e = einstellungen();
    if (e.tastgroesse !== this.gross) { this.gross = e.tastgroesse; this.w.style.setProperty('--g', this.gross); }
    const feind = this.w.dataset.waffe === 'ja' && l === 'kampf' && (e.autofeuer || e.zielhilfe) ? s.imVisier() : null;
    s.selbst = !!feind && e.autofeuer;
    s.zaeh = feind && e.zielhilfe ? 0.45 : 1;
    const baubar = (l === 'kampf' || l === 'bau') && !!s.umbauziel();
    this.k.bearbeiten.classList.toggle('kann', baubar);
    if (e.aufheben && l === 'kampf') s.selbstGreifen();
  }
}
