let A = null, raus, hall, musikRaus, rausch;
const lautstaerke = { gesamt: 0.7, effekte: 1, musik: 0.5 };
const ohr = { x: 0, y: 0, z: 0, gier: 0 };

export function klangStarten() {
  if (A) { if (A.state === 'suspended') A.resume(); return; }
  try { A = new AudioContext(); } catch { return; }
  const k = A.createDynamicsCompressor();
  k.threshold.value = -14;
  k.connect(A.destination);
  raus = A.createGain();
  raus.connect(k);
  musikRaus = A.createGain();
  musikRaus.connect(k);
  const b = A.createBuffer(1, A.sampleRate * 2, A.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  rausch = b;
  const ir = A.createBuffer(2, A.sampleRate * 1.1, A.sampleRate);
  for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
  hall = A.createConvolver();
  hall.buffer = ir;
  const h = A.createGain();
  h.gain.value = 0.22;
  hall.connect(h).connect(raus);
  klangRegeln({});
}

export function klangRegeln(o) {
  Object.assign(lautstaerke, o);
  if (!A) return;
  raus.gain.value = lautstaerke.gesamt * lautstaerke.effekte;
  musikRaus.gain.value = lautstaerke.gesamt * lautstaerke.musik * 0.5;
}
export function ohrSetzen(p, gier) { ohr.x = p.x; ohr.y = p.y; ohr.z = p.z; ohr.gier = gier; }

function ziel(ort, weit = 90) {
  const g = A.createGain();
  if (!ort) { g.connect(raus); return [g, 1, 0]; }
  const dx = ort.x - ohr.x, dz = ort.z - ohr.z, d = Math.hypot(dx, (ort.y ?? ohr.y) - ohr.y, dz);
  if (d > weit) return null;
  const p = A.createStereoPanner(), s = Math.sin(ohr.gier), c = Math.cos(ohr.gier);
  p.pan.value = d < 0.5 ? 0 : Math.max(-0.85, Math.min(0.85, (-(dx * c - dz * s) / d) * 0.85));
  g.connect(p);
  p.connect(raus);
  if (d > 14) p.connect(hall);
  return [g, Math.pow(1 - d / weit, 2.1), d];
}
function geraeusch(z, { t = 0, dauer = 0.1, art = 'lowpass', von = 2000, bis = von, q = 0.7, laut = 0.5, an = 0.002 }) {
  const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), j = A.currentTime + t;
  s.buffer = rausch;
  f.type = art;
  f.Q.value = q;
  f.frequency.setValueAtTime(von, j);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, bis), j + dauer);
  g.gain.setValueAtTime(0.0001, j);
  g.gain.linearRampToValueAtTime(laut, j + an);
  g.gain.exponentialRampToValueAtTime(0.0001, j + dauer);
  s.connect(f).connect(g).connect(z);
  s.start(j, Math.random());
  s.stop(j + dauer + 0.02);
}
function ton(z, { t = 0, dauer = 0.2, art = 'sine', von = 440, bis = von, laut = 0.3, an = 0.004 }) {
  const o = A.createOscillator(), g = A.createGain(), j = A.currentTime + t;
  o.type = art;
  o.frequency.setValueAtTime(von, j);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, bis), j + dauer);
  g.gain.setValueAtTime(0.0001, j);
  g.gain.linearRampToValueAtTime(laut, j + an);
  g.gain.exponentialRampToValueAtTime(0.0001, j + dauer);
  o.connect(g).connect(z);
  o.start(j);
  o.stop(j + dauer + 0.02);
}

const SCHUSS = { pistole: [0.13, 3800, 190, 0.6], mp: [0.09, 4600, 230, 0.45], sturmgewehr: [0.17, 3300, 150, 0.7], schrotflinte: [0.34, 2300, 95, 1.0], scharfschuetze: [0.6, 3000, 80, 1.1], raketenwerfer: [0.5, 1500, 90, 0.8] };
const K = {
  schuss(z, w) { const [d, f, b, l] = SCHUSS[w] || SCHUSS.pistole; geraeusch(z, { dauer: d, von: f, bis: 260, laut: l }); geraeusch(z, { dauer: 0.03, art: 'highpass', von: 3000, laut: l * 0.6 }); ton(z, { dauer: d * 0.8, von: b, bis: 40, laut: l * 0.8 }); if (w === 'schrotflinte') { geraeusch(z, { t: 0.42, dauer: 0.05, art: 'bandpass', von: 1800, laut: 0.25 }); geraeusch(z, { t: 0.54, dauer: 0.05, art: 'bandpass', von: 1300, laut: 0.25 }); } },
  knall(z) { geraeusch(z, { dauer: 1.3, von: 1400, bis: 60, laut: 1.3 }); ton(z, { dauer: 0.7, von: 110, bis: 26, laut: 1.1 }); },
  schritt(z, u) { u === 'hart' ? geraeusch(z, { dauer: 0.05, art: 'bandpass', von: 900, bis: 400, laut: 0.22 }) : u === 'holz' ? (ton(z, { dauer: 0.07, von: 170, bis: 90, laut: 0.16 }), geraeusch(z, { dauer: 0.04, art: 'bandpass', von: 700, laut: 0.14 })) : u === 'wasser' ? geraeusch(z, { dauer: 0.22, art: 'bandpass', von: 700, bis: 1700, laut: 0.25 }) : geraeusch(z, { dauer: 0.09, art: 'bandpass', von: 420, bis: 800, q: 0.5, laut: 0.18 }); },
  rutsch(z, u) { geraeusch(z, { dauer: 0.5, art: 'bandpass', von: u === 'hart' || u === 'holz' ? 1500 : 900, bis: 420, q: 0.6, laut: 0.34, an: 0.04 }); },
  rempler(z) { geraeusch(z, { dauer: 0.14, von: 900, bis: 160, laut: 0.7 }); ton(z, { dauer: 0.16, von: 190, bis: 70, laut: 0.5 }); },
  hieb(z, s) { s === 'metall' ? (ton(z, { dauer: 0.35, art: 'triangle', von: 920, bis: 870, laut: 0.22 }), ton(z, { dauer: 0.22, von: 2360, laut: 0.1 })) : s === 'stein' ? (geraeusch(z, { dauer: 0.09, art: 'bandpass', von: 2400, bis: 1100, laut: 0.55 }), ton(z, { dauer: 0.06, art: 'square', von: 420, bis: 200, laut: 0.07 })) : (ton(z, { dauer: 0.12, von: 230, bis: 95, laut: 0.45 }), geraeusch(z, { dauer: 0.07, art: 'bandpass', von: 1000, laut: 0.35 })); },
  schwung(z) { geraeusch(z, { dauer: 0.2, art: 'bandpass', von: 500, bis: 1900, q: 1.2, laut: 0.16, an: 0.07 }); },
  bruch(z, s) { for (let i = 0; i < 5; i++) geraeusch(z, { t: i * 0.035 + Math.random() * 0.03, dauer: 0.11, art: 'bandpass', von: s === 'metall' ? 2600 : s === 'stein' ? 900 : 1300, bis: 300, laut: 0.4 }); },
  bau(z, s) { ton(z, { dauer: 0.09, art: 'triangle', von: s === 'metall' ? 620 : s === 'stein' ? 260 : 330, bis: 160, laut: 0.35 }); geraeusch(z, { dauer: 0.06, art: 'bandpass', von: s === 'metall' ? 3000 : 1200, laut: 0.3 }); ton(z, { t: 0.06, dauer: 0.08, von: 520, bis: 700, laut: 0.1 }); },
  truhe(z) { [523, 659, 784, 1047, 1319].forEach((f, i) => ton(z, { t: i * 0.07, dauer: 0.55, art: 'triangle', von: f, laut: 0.16 })); geraeusch(z, { dauer: 0.25, art: 'bandpass', von: 500, bis: 300, laut: 0.4 }); },
  nehmen(z) { ton(z, { dauer: 0.09, art: 'triangle', von: 640, bis: 900, laut: 0.2 }); ton(z, { t: 0.05, dauer: 0.1, art: 'triangle', von: 960, laut: 0.14 }); },
  traf(z, kopf) { ton(z, { dauer: 0.07, art: 'square', von: kopf ? 1900 : 1200, bis: kopf ? 2300 : 1000, laut: 0.1 }); if (kopf) ton(z, { t: 0.05, dauer: 0.12, von: 2600, laut: 0.12 }); },
  aus(z) { [784, 1047, 1568].forEach((f, i) => ton(z, { t: i * 0.08, dauer: 0.35, art: 'triangle', von: f, laut: 0.24 })); },
  autsch(z) { geraeusch(z, { dauer: 0.12, von: 700, bis: 150, laut: 0.6 }); ton(z, { dauer: 0.15, von: 150, bis: 60, laut: 0.5 }); },
  laden(z) { [0, 0.14, 0.4].forEach((t, i) => geraeusch(z, { t, dauer: 0.045, art: 'bandpass', von: [1700, 1200, 2300][i], q: 2, laut: 0.4 })); },
  heilen(z) { [392, 523, 659].forEach((f, i) => ton(z, { t: i * 0.09, dauer: 0.4, von: f, laut: 0.18 })); },
  klick(z) { ton(z, { dauer: 0.045, art: 'triangle', von: 760, bis: 900, laut: 0.12 }); },
  kauf(z) { [523, 784, 1047, 1319, 1568].forEach((f, i) => { ton(z, { t: i * 0.06, dauer: 0.6, art: 'triangle', von: f, laut: 0.17 }); ton(z, { t: i * 0.06, dauer: 0.5, von: f * 2, laut: 0.05 }); }); },
  nein(z) { ton(z, { dauer: 0.14, art: 'square', von: 190, bis: 150, laut: 0.09 }); },
  warnung(z) { for (let i = 0; i < 3; i++) ton(z, { t: i * 0.42, dauer: 0.36, art: 'sawtooth', von: 300, bis: 480, laut: 0.12, an: 0.08 }); geraeusch(z, { dauer: 2.2, von: 200, bis: 700, laut: 0.3, an: 0.8 }); },
  sieg(z) { [[523, 0], [523, 0.14], [523, 0.28], [698, 0.42], [659, 0.8], [698, 0.96], [784, 1.12], [1047, 1.4]].forEach(([f, t]) => { for (const m of [1, 1.26, 1.5]) ton(z, { t, dauer: 0.55, art: 'triangle', von: f * m, laut: 0.12 }); }); },
  ende(z) { [392, 349, 311, 262].forEach((f, i) => ton(z, { t: i * 0.22, dauer: 0.6, art: 'triangle', von: f, laut: 0.2 })); },
  landung(z) { geraeusch(z, { dauer: 0.35, von: 600, bis: 90, laut: 0.7 }); ton(z, { dauer: 0.2, von: 120, bis: 45, laut: 0.6 }); },
  gleiter(z) { geraeusch(z, { dauer: 0.4, art: 'bandpass', von: 400, bis: 1200, laut: 0.4, an: 0.05 }); },
  donner(z) { geraeusch(z, { dauer: 2.6, von: 320, bis: 45, laut: 0.7, an: 0.05 }); },
  punkte(z) { ton(z, { dauer: 0.12, art: 'triangle', von: 988, laut: 0.14 }); ton(z, { t: 0.08, dauer: 0.28, art: 'triangle', von: 1319, laut: 0.14 }); },
};
export function spiele(name, ort = null, weit = 90, wert) {
  if (!A || A.state !== 'running') return;
  const z = ziel(ort, weit);
  if (!z) return;
  z[0].gain.value = z[1];
  if (z[2] > 60) setTimeout(() => K[name](z[0], wert), z[2] * 2.2);
  else K[name](z[0], wert);
}

const dauer = {};
export function dauerton(name, laut, hoehe = 1) {
  if (!A || A.state !== 'running') return;
  let d = dauer[name];
  if (!d) {
    if (laut < 0.004) return;
    const g = A.createGain(), f = A.createBiquadFilter();
    g.gain.value = 0;
    f.connect(g).connect(raus);
    let q;
    if (name === 'motor') { q = A.createOscillator(); q.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 420; const u = A.createOscillator(); u.type = 'square'; const ug = A.createGain(); ug.gain.value = 0.5; u.connect(ug).connect(f); u.start(); d = { zweit: u }; } else if (name === 'summen') { q = A.createOscillator(); q.type = 'sine'; f.type = 'lowpass'; f.frequency.value = 900; const l = A.createOscillator(), lg = A.createGain(); l.frequency.value = 5.2; lg.gain.value = 9; l.connect(lg).connect(q.frequency); l.start(); const o2 = A.createOscillator(); o2.frequency.value = 495; const og = A.createGain(); og.gain.value = 0.4; o2.connect(og).connect(f); o2.start(); } else { q = A.createBufferSource(); q.buffer = rausch; q.loop = true; f.type = name === 'regen' ? 'highpass' : 'bandpass'; f.frequency.value = { wind: 420, sturm: 190, regen: 2600, rutschen: 760 }[name]; f.Q.value = 0.6; }
    q.connect(f);
    q.start();
    d = dauer[name] = { ...d, q, g, f };
  }
  d.g.gain.setTargetAtTime(laut, A.currentTime, 0.12);
  if (d.q.frequency) d.q.frequency.setTargetAtTime((name === 'motor' ? 46 : 330) * hoehe, A.currentTime, 0.07);
  if (d.zweit) d.zweit.frequency.setTargetAtTime(23 * hoehe, A.currentTime, 0.07);
}
export function stille() { for (const n of Object.keys(dauer)) dauerton(n, 0); }

let musikUhr = null, takt = 0;
const AKKORDE = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
export function musik(an) {
  if (!an) { clearInterval(musikUhr); musikUhr = null; return; }
  if (musikUhr) return;
  musikUhr = setInterval(() => {
    if (!A || A.state !== 'running' || document.hidden) return;
    const a = AKKORDE[Math.floor(takt / 16) % 4], s = takt % 16;
    if (s === 0) for (const n of a) ton(musikRaus, { dauer: 3.6, art: 'triangle', von: hz(n), laut: 0.09, an: 0.5 });
    if (s % 8 === 0 || s === 11) ton(musikRaus, { dauer: 0.5, art: 'sine', von: hz(a[0] - 12), bis: hz(a[0] - 12), laut: 0.4 });
    if ([0, 3, 6, 8, 11, 14].includes(s)) ton(musikRaus, { dauer: 0.5, art: 'triangle', von: hz(a[(takt * 7) % 4] + 12 + (s === 14 ? 12 : 0)), laut: 0.13 });
    if (s % 8 === 4) geraeusch(musikRaus, { dauer: 0.16, art: 'bandpass', von: 1700, laut: 0.22 });
    if (s % 4 === 0) ton(musikRaus, { dauer: 0.16, von: 130, bis: 42, laut: 0.55 });
    if (s % 2 === 0) geraeusch(musikRaus, { dauer: 0.04, art: 'highpass', von: 7000, laut: 0.1 });
    takt++;
  }, 145);
}
