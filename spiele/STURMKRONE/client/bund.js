import { leitung } from './leitung.js';
import { gruppenort, geheimGeht, zu, auf, zufallshex } from './geheim.js';
import { boten, NUR_HIER } from './boten.js';

const EIS = NUR_HIER ? [] : [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.nextcloud.com:443'] }], STUECK = 48000, VOLL = 90000, STILLE = 16000;
const GRUND = {
  voll: 'Diese Gruppe ist voll.',
  raus: 'Du wurdest aus dieser Gruppe entfernt.',
  fassung: 'Ihr habt verschiedene Versionen von STURMKRONE. Aktualisiert beide Jon oder spielt beide im Browser.',
  niemand: 'Keine Gruppe mit diesem Code gefunden. Wer die Gruppe leitet, muss das Spiel offen haben.',
  netz: 'Keine Verbindung ins Internet.',
  direkt: 'Zwischen euren Netzen klappt keine direkte Verbindung. Versucht es im selben WLAN oder mit einem anderen Netz.',
  ende: 'Die Gruppe wurde aufgelöst.',
  weg: 'Die Verbindung zur Gruppenleitung ist abgerissen.',
};

export const onlineGeht = () => geheimGeht() && typeof RTCPeerConnection === 'function';

const gesammelt = (pc, ms) => new Promise((gut) => {
  const ende = () => { clearTimeout(uhr); pc.removeEventListener('icegatheringstatechange', sehen); gut(); }, sehen = () => { if (pc.iceGatheringState === 'complete') ende(); };
  const uhr = setTimeout(ende, ms);
  pc.addEventListener('icegatheringstatechange', sehen);
  sehen();
});

const legen = (t, spur) => { if (t && t.sender.track !== (spur || null)) t.sender.replaceTrack(spur || null).catch(() => {}); };

class Strang {
  constructor(h) {
    this.h = h;
    this.vor = [];
    this.halb = '';
    this.ton = [];
    const pc = (this.pc = new RTCPeerConnection({ iceServers: EIS }));
    pc.onicecandidate = ({ candidate }) => { if (candidate && this.fertig) h.eis(candidate.toJSON()); };
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') this.ende('direkt'); };
    pc.ondatachannel = ({ channel }) => this.kanal(channel);
  }

  kanal(dc) {
    this.dc = dc;
    dc.bufferedAmountLowThreshold = 16000;
    dc.onopen = () => { if (!this.weg) { this.offen = true; this.h.auf(); } };
    dc.onmessage = ({ data }) => this.lesen(data);
    dc.onclose = () => this.ende('weg');
    dc.onbufferedamountlow = () => this.h.frei?.();
  }

  lesen(t) {
    if (typeof t !== 'string' || this.weg) return;
    if (t[0] === '+') { this.halb += t.slice(1); if (this.halb.length > 4e6) this.ende('weg'); return; }
    if (t[0] === '-') { t = this.halb + t.slice(1); this.halb = ''; }
    this.h.text(t);
  }

  senden(t) {
    if (!this.offen || this.dc.readyState !== 'open') return;
    try {
      if (t.length <= STUECK) this.dc.send(t);
      else for (let i = 0; i < t.length; i += STUECK) this.dc.send((i + STUECK < t.length ? '+' : '-') + t.slice(i, i + STUECK));
    } catch { this.ende('weg'); }
  }

  get stau() { return this.dc.bufferedAmount > VOLL; }

  nurOpus(t) {
    const c = globalThis.RTCRtpReceiver?.getCapabilities?.('audio')?.codecs.filter((x) => /opus/i.test(x.mimeType));
    if (c?.length) try { t.setCodecPreferences?.(c); } catch {}
    return t;
  }

  async anbieten() {
    this.kanal(this.pc.createDataChannel('spiel'));
    this.ton = [0, 1, 2].map((i) => this.nurOpus(this.pc.addTransceiver('audio', { direction: i ? 'sendonly' : 'sendrecv' })));
    await this.pc.setLocalDescription(await this.pc.createOffer());
    return this.beschrieben();
  }

  async antworten(sdp) {
    await this.fremd('offer', sdp);
    this.ton = this.pc.getTransceivers();
    if (this.ton[0]) this.ton[0].direction = 'sendrecv';
    await this.pc.setLocalDescription(await this.pc.createAnswer());
    return this.beschrieben();
  }

  async beschrieben() {
    await gesammelt(this.pc, 1500);
    this.fertig = true;
    return this.pc.localDescription.sdp;
  }

  async fremd(type, sdp) {
    await this.pc.setRemoteDescription({ type, sdp });
    for (const c of this.vor.splice(0)) this.eis(c);
  }

  eis(c) {
    if (!this.pc.remoteDescription) { if (this.vor.length < 40) this.vor.push(c); return; }
    this.pc.addIceCandidate(c).catch(() => {});
  }

  ende(grund) {
    if (this.weg) return;
    this.weg = true;
    this.offen = false;
    try { this.dc?.close(); } catch {}
    setTimeout(() => this.pc.close(), 700);
    this.h.zu(grund);
  }
}

export class Bund {
  constructor(netz) {
    Object.assign(this, { netz, rolle: null, gaeste: new Map(), gesperrt: new Set(), geraet: zufallshex(8), kennung: '', stimmen: new Map(), spuren: [], mikro: null, versuch: 0, nr: 0, mitte: null });
    netz.auf('konto', (k) => { this.k = k; this.vorstellen(); })
      .auf('gruppe', (g) => this.gruppe(g))
      .auf('fehler', (m) => { if (this.rolle === 'gast' && this.s?.offen && !this.drin) this.schluss(m.text); })
      .auf('gruppefehlt', (m) => this.beitreten(m.code))
      .auf('hinaus', () => { if (this.rolle === 'gast') this.schluss('', true); })
      .auf('runde', () => { this.match = true; })
      .auf('raus', () => { this.match = false; });
    addEventListener('pagehide', () => this.zumachen('weg'));
  }

  lage(l, text = '') { this.stand = l; this.netz.rufen('bund', { lage: l, text }); }

  gruppe(g) {
    this.nr = g.code ? g.leute[g.ich]?.nr || 0 : 0;
    if (this.rolle === 'gast') {
      if (!this.netz.fern) return;
      if (!g.code) return this.schluss('', true);
      if (!this.drin) { this.drin = true; this.lage('da'); }
    } else if (g.code && g.leitung && /^[A-Z2-7]{8}$/.test(g.code) && onlineGeht()) this.oeffnen(g.code);
    else if (this.rolle === 'leitung') this.zumachen('ende');
    this.verteilen();
  }

  async raum(code, rolle) {
    this.zumachen('ende');
    const v = ++this.versuch;
    Object.assign(this, { code, rolle, ich: zufallshex(8), r: null });
    const r = await gruppenort(code);
    if (v !== this.versuch) return false;
    this.r = r;
    boten().hoeren(r.thema, async (b) => {
      const m = await auf(r.schluessel, r.thema, b);
      if (!m || this.r !== r || m.von === this.ich || (m.an && m.an !== this.ich) || !/^[0-9a-f]{16}$/.test(m.von)) return;
      if (rolle === 'leitung') this.alsLeitung(m); else this.alsGast(m);
    });
    return true;
  }

  async sagen(o) {
    const r = this.r;
    if (r) boten().senden(r.thema, await zu(r.schluessel, r.thema, { ...o, von: this.ich }));
  }

  async oeffnen(code) {
    if (this.rolle === 'leitung' && this.code === code) return;
    this.gesperrt.clear();
    if (await this.raum(code, 'leitung')) this.lage('offen');
  }

  alsLeitung(m) {
    if (m.w === 'da') return this.empfangen(m);
    const g = this.gaeste.get(m.von);
    if (!g) return;
    if (m.w === 'antwort' && !g.beantwortet) { g.beantwortet = true; g.s.fremd('answer', String(m.sdp)).catch(() => g.s.ende('weg')); }
    if (m.w === 'eis' && m.c) g.s.eis(m.c);
  }

  empfangen(m) {
    const an = m.von, geraet = String(m.geraet || an).slice(0, 40), kennung = String(m.kennung || '').slice(0, 12), nein = (grund) => this.sagen({ w: 'nein', an, grund });
    if (this.gesperrt.has(geraet) || (kennung && this.gesperrt.has(kennung))) return nein('raus');
    if (m.fassung !== __FASSUNG__) return nein('fassung');
    const alt = this.gaeste.get(an);
    if (alt) { if (alt.sdp && !alt.beantwortet) this.sagen({ w: 'angebot', an, sdp: alt.sdp }); return; }
    for (const g of this.gaeste.values()) if (g.geraet === geraet) g.s.ende('weg');
    if (this.gaeste.size >= 3) return nein('voll');
    const g = { an, geraet, kennung, vor: [], rtt: 0, nr: 0 };
    this.gaeste.set(an, g);
    g.s = new Strang({
      eis: (c) => this.sagen({ w: 'eis', an, c }),
      auf: () => this.einlassen(g),
      text: (t) => this.vomGast(g, t),
      frei: () => { if (g.stau) { g.stau = false; g.l?.sende('{"a":"stau","an":false}'); } },
      zu: () => this.gastWeg(g),
    });
    g.frist = setTimeout(() => { if (!g.s.offen) g.s.ende('direkt'); }, 25000);
    g.s.anbieten().then((sdp) => { g.sdp = sdp; this.sagen({ w: 'angebot', an, sdp }); }).catch(() => g.s.ende('weg'));
  }

  einlassen(g) {
    clearTimeout(g.frist);
    g.gehoert = Date.now();
    g.l = leitung(true, {
      auf: () => { for (const t of g.vor.splice(0)) g.l.sende(t); },
      text: (t) => {
        g.s.senden(t);
        if (t.startsWith('{"e":"gruppe"')) { const j = JSON.parse(t); g.nr = j.leute[j.ich]?.nr || 0; this.verteilen(); }
        if (!g.stau && g.s.offen && g.s.stau) { g.stau = true; g.l.sende('{"a":"stau","an":true}'); }
      },
      zu: () => { if (g.s.weg) return; this.gesperrt.add(g.geraet); if (g.kennung) this.gesperrt.add(g.kennung); g.s.ende('raus'); },
    });
    g.puls = setInterval(() => {
      if (Date.now() - g.gehoert > STILLE) return g.s.ende('weg');
      g.herz = Math.round(performance.now());
      g.s.senden(`{"e":"herz","t":${g.herz}}`);
    }, 2000);
  }

  vomGast(g, t) {
    if (t.length > 9000) return;
    let j;
    try { j = JSON.parse(t); } catch { return; }
    if (!j || typeof j !== 'object') return;
    g.gehoert = Date.now();
    if (j.a === 'herz') {
      if (j.t !== g.herz) return;
      const ms = performance.now() - g.herz;
      g.rtt = g.rtt ? g.rtt * 0.6 + ms * 0.4 : ms;
      return g.l?.sende(`{"a":"rtt","ms":${Math.round(g.rtt)}}`);
    }
    if (j.a === 'funk') { if (g.nr) { this.stimmen.set(g.nr, [!!j.da, !!j.an]); this.funkRund(); } return; }
    if (j.a === 'rtt' || j.a === 'stau') return;
    if (g.l?.offen) g.l.sende(t); else if (g.vor.length < 60) g.vor.push(t);
  }

  gastWeg(g) {
    clearTimeout(g.frist);
    clearInterval(g.puls);
    if (this.gaeste.get(g.an) === g) this.gaeste.delete(g.an);
    this.stimmen.delete(g.nr);
    g.l?.schliessen();
    this.verteilen();
  }

  async beitreten(code) {
    if (!/^[A-Z2-7]{8}$/.test(code)) return this.lage('fehler', 'Diesen Gruppencode gibt es nicht.');
    if (!onlineGeht()) return this.lage('fehler', geheimGeht() ? 'Dieser Browser kann keine direkte Verbindung aufbauen.' : 'Diesen Code gibt es hier nicht. Online-Gruppen gehen im Browser unter getjon.info/sturmkrone oder in Jon am PC.');
    const raum = this.raum(code, 'gast');
    this.netz.daheim({ a: 'gruppe', tu: 'weg' });
    this.lage('verbindet');
    if (!(await raum)) return;
    const v = this.versuch, seit = Date.now(), da = () => this.sagen({ w: 'da', fassung: __FASSUNG__, geraet: this.geraet, kennung: this.kennung });
    this.vor = [];
    da();
    this.ruf = setInterval(() => {
      if (v !== this.versuch || this.s?.offen) return clearInterval(this.ruf);
      if (Date.now() - seit > (this.s ? 30000 : 14000)) return this.schluss(GRUND[this.s ? 'direkt' : boten().da ? 'niemand' : 'netz']);
      if (!this.s) da(); else if (this.antwort) this.sagen(this.antwort);
    }, 3000);
  }

  alsGast(m) {
    if (m.w === 'nein' && !this.s) return this.schluss(GRUND[m.grund] || GRUND.niemand);
    if (m.w === 'eis' && m.c) { if (this.s) this.s.eis(m.c); else if (this.vor.length < 40) this.vor.push(m.c); }
    if (m.w !== 'angebot' || this.s) return;
    const an = m.von, s = (this.s = new Strang({
      eis: (c) => this.sagen({ w: 'eis', an, c }),
      auf: () => {
        clearInterval(this.ruf);
        this.netz.fern = { sende: (t) => s.senden(t) };
        this.gemeldet = '';
        this.vorstellen();
        this.funkMelden();
        this.gehoert = Date.now();
        this.puls = setInterval(() => { if (Date.now() - this.gehoert > STILLE) s.ende('weg'); }, 3000);
      },
      text: (t) => this.vonLeitung(s, t),
      zu: (grund) => { if (this.s === s) this.schluss(this.drin ? this.abschied || GRUND.weg : GRUND[grund] || GRUND.weg); },
    }));
    for (const c of this.vor.splice(0)) s.eis(c);
    s.antworten(String(m.sdp)).then((sdp) => { this.antwort = { w: 'antwort', an, sdp }; this.sagen(this.antwort); }).catch(() => s.ende('direkt'));
  }

  vonLeitung(s, t) {
    this.gehoert = Date.now();
    if (t.startsWith('{"e":"herz"')) return s.senden(t.replace('"e"', '"a"'));
    if (t.startsWith('{"e":"funk"') || t.startsWith('{"e":"ende"')) {
      let j;
      try { j = JSON.parse(t); } catch { return; }
      if (j.e === 'ende') { this.abschied = GRUND[j.grund] || GRUND.ende; return; }
      if (Array.isArray(j.l)) this.stimmen = new Map(j.l.filter(Array.isArray).slice(0, 8).map(([n, da, an]) => [n, [!!da, !!an]]));
      if (Array.isArray(j.s)) this.spuren = j.s.slice(0, 3);
      return this.netz.rufen('funk', {});
    }
    this.netz.vonFern(t);
  }

  vorstellen() {
    if (this.rolle !== 'gast' || !this.s?.offen || !this.k) return;
    const t = JSON.stringify({ a: 'besuch', name: this.k.name, kosmetik: this.k.ausruestung, code: this.code, kennung: this.kennung });
    if (t !== this.gemeldet) { this.gemeldet = t; this.s.senden(t); }
  }

  schluss(text, still = false) {
    if (this.rolle !== 'gast') return;
    const war = this.drin, match = this.match;
    this.zumachen('weg');
    if (match) this.netz.rufen('raus', { e: 'raus' });
    this.netz.rufen('gruppe', { e: 'gruppe', code: null, leute: [] });
    if (still) this.lage('weg'); else this.lage(war ? 'weg' : 'fehler', text);
  }

  zumachen(grund) {
    this.versuch++;
    clearInterval(this.ruf);
    clearInterval(this.puls);
    if (this.r) boten().schweigen(this.r.thema);
    const s = this.s, gaeste = [...this.gaeste.values()];
    Object.assign(this, { rolle: null, code: null, r: null, s: null, drin: false, antwort: null, abschied: '', spuren: [] });
    this.gaeste.clear();
    this.stimmen.clear();
    if (s) { this.netz.fern = null; s.ende('weg'); }
    for (const g of gaeste) { g.s.senden(`{"e":"ende","grund":"${grund}"}`); g.s.ende('weg'); }
    this.netz.rufen('funk', {});
  }

  setzeMikro(spur) {
    this.mikro = spur;
    for (const s of this.straenge()) legen(s.ton[0], spur);
    if (!spur) this.redet = false;
    this.funkMelden();
  }

  reden(an) { if (an === !!this.redet) return; this.redet = an; this.funkMelden(); }

  straenge() { return this.rolle === 'gast' ? (this.s ? [this.s] : []) : [...this.gaeste.values()].map((g) => g.s); }

  funkMelden() {
    if (this.rolle === 'gast') {
      if (this.s?.offen) { this.s.senden(JSON.stringify({ a: 'funk', da: !!this.mikro, an: !!this.redet })); legen(this.s.ton[0], this.mikro); }
    } else if (this.rolle && this.nr) { this.stimmen.set(this.nr, [!!this.mikro, !!this.redet]); this.funkRund(); }
  }

  funkRund() {
    const l = [...this.stimmen].map(([n, [da, an]]) => [n, da, an]);
    for (const g of this.gaeste.values()) g.s.senden(JSON.stringify({ e: 'funk', l, s: g.hoert || [] }));
    this.netz.rufen('funk', {});
  }

  verteilen() {
    if (this.rolle !== 'leitung') return;
    const da = [...this.gaeste.values()].filter((g) => g.nr && g.s.offen);
    for (const g of da) {
      const andere = da.filter((x) => x !== g).slice(0, 2);
      g.hoert = [this.nr, ...andere.map((x) => x.nr)];
      [this.mikro, ...andere.map((x) => x.s.ton[0].receiver.track)].concat(null, null).slice(0, 3).forEach((spur, i) => legen(g.s.ton[i], spur));
    }
    if (this.nr) this.stimmen.set(this.nr, [!!this.mikro, !!this.redet]);
    this.funkRund();
  }

  hoerbar() {
    if (this.rolle === 'gast') return this.s?.offen ? this.spuren.map((n, i) => [n, this.s.ton[i]?.receiver.track]).filter((x) => x[1]) : [];
    return [...this.gaeste.values()].filter((g) => g.nr && g.s.offen).map((g) => [g.nr, g.s.ton[0].receiver.track]);
  }
}
