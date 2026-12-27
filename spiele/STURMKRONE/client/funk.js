import { einstellungen } from './einstellungen.js';
import { passt } from './tasten.js';

const LEISE = 0.014, NACHHALL = 550;

export class Funk {
  constructor(netz, bund) {
    Object.assign(this, { netz, bund, strom: null, probe: null, stumm: new Set(), toene: new Map(), gedrueckt: false, laut: 0 });
    netz.auf('funk', () => this.abgleich()).auf('gruppe', (g) => { if (!g.code) this.aus(); });
    addEventListener('keydown', (e) => { if (this.strom && !e.repeat && passt('funken', e.code) && !e.target.closest?.('input:not([type=range]),textarea,select')) this.taste(true); }, true);
    addEventListener('keyup', (e) => { if (passt('funken', e.code)) this.taste(false); }, true);
    addEventListener('blur', () => this.taste(false));
    addEventListener('pointerdown', () => { for (const t of this.toene.values()) if (t.a.paused) t.a.play().catch(() => {}); }, true);
  }

  get moeglich() { return !!navigator.mediaDevices?.getUserMedia; }
  get an() { return !!this.strom; }
  get redet() { return !!this.bund.redet; }
  get offen() { return einstellungen().mikroart === 'offen'; }

  async ein() {
    if (this.strom) return;
    if (!this.moeglich) throw new Error('Der Voicechat geht nur in Jon am PC oder unter getjon.info/sturmkrone.');
    let strom;
    try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (f) {
      throw new Error(f.name === 'NotAllowedError' ? 'Das Mikrofon ist nicht erlaubt. Erlaube es in den Einstellungen des Browsers für diese Seite.' : f.name === 'NotFoundError' ? 'Ich finde kein Mikrofon.' : 'Das Mikrofon lässt sich nicht öffnen. Vielleicht benutzt es gerade ein anderes Programm.');
    }
    if (!this.bund.rolle) { for (const t of strom.getTracks()) t.stop(); return; }
    this.strom = strom;
    this.spur = strom.getAudioTracks()[0];
    this.spur.onended = () => this.aus();
    this.probe = this.spur.clone();
    this.spur.enabled = this.offen;
    this.bund.setzeMikro(this.spur);
    try {
      this.werk = new AudioContext();
      const m = this.werk.createAnalyser();
      m.fftSize = 512;
      this.werk.createMediaStreamSource(new MediaStream([this.probe])).connect(m);
      const w = new Float32Array(m.fftSize);
      this.uhr = setInterval(() => {
        if (!this.offen) return;
        m.getFloatTimeDomainData(w);
        let s = 0;
        for (const x of w) s += x * x;
        if (Math.sqrt(s / w.length) > LEISE) this.laut = performance.now();
        this.bund.reden(performance.now() - this.laut < NACHHALL);
      }, 80);
    } catch {}
    this.netz.rufen('funk', {});
  }

  aus() {
    if (!this.strom) return;
    clearInterval(this.uhr);
    for (const t of [this.spur, this.probe]) { t.onended = null; t.stop(); }
    this.werk?.close().catch(() => {});
    this.strom = this.spur = this.probe = this.werk = null;
    this.gedrueckt = false;
    this.bund.setzeMikro(null);
  }

  art() { if (this.spur) { this.spur.enabled = this.offen || this.gedrueckt; if (!this.offen) this.bund.reden(this.gedrueckt); } }

  taste(an) {
    if (!this.spur || this.offen || an === this.gedrueckt) return;
    this.gedrueckt = an;
    this.spur.enabled = an;
    this.bund.reden(an);
  }

  async tippen() {
    if (!this.strom) { await this.ein(); if (!this.offen) this.taste(true); } else if (this.offen) this.aus(); else this.taste(!this.gedrueckt);
  }

  stummen(nr) { if (!this.stumm.delete(nr)) this.stumm.add(nr); this.abgleich(); }

  abgleich() {
    const da = new Map(this.bund.hoerbar());
    for (const [nr, t] of this.toene) if (da.get(nr) !== t.spur) { t.a.srcObject = null; this.toene.delete(nr); }
    for (const [nr, spur] of da) if (!this.toene.has(nr)) {
      const a = new Audio();
      a.autoplay = true;
      a.setAttribute('playsinline', '');
      a.srcObject = new MediaStream([spur]);
      a.play().catch(() => {});
      this.toene.set(nr, { a, spur });
    }
    for (const [nr, t] of this.toene) { t.a.muted = this.stumm.has(nr); t.a.volume = Math.min(1, einstellungen().stimmen); }
  }

  stand(nr) { const s = this.bund.stimmen.get(nr); return { da: !!s?.[0], redet: !!s?.[1], stumm: this.stumm.has(nr) }; }
}
