let A = null, raus, rausch, natur, vogel = 2, laut = 0.6;

export function start() {
  if (A) { if (A.state === 'suspended') A.resume(); return; }
  try { A = new AudioContext(); } catch { return; }
  raus = A.createGain();
  raus.gain.value = laut;
  raus.connect(A.destination);
  rausch = A.createBuffer(1, A.sampleRate * 2, A.sampleRate);
  const d = rausch.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  natur = A.createGain();
  natur.gain.value = 0.02;
  const q = A.createBufferSource(), f = A.createBiquadFilter();
  q.buffer = rausch; q.loop = true; f.type = 'lowpass'; f.frequency.value = 420;
  q.connect(f).connect(natur).connect(raus);
  q.start();
}
export function lautstaerke(v) { laut = v; if (raus) raus.gain.value = v; }

function ton(f, t0, dauer, v = 0.1, art = 'sine', f2 = f) {
  const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + t0;
  o.type = art;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + dauer);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  o.connect(g).connect(raus);
  o.start(t);
  o.stop(t + dauer + 0.02);
}
function zisch(t0, dauer, v, f, art = 'lowpass', guete = 0.8) {
  const q = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime + t0;
  q.buffer = rausch;
  b.type = art; b.frequency.value = f; b.Q.value = guete;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  q.connect(b).connect(g).connect(raus);
  q.start(t, Math.random());
  q.stop(t + dauer + 0.02);
}
const T = {
  hacke: () => { zisch(0.22, 0.16, 0.5, 500); ton(110, 0.22, 0.12, 0.25, 'sine', 60); },
  samen: () => { for (let i = 0; i < 6; i++) zisch(0.12 + i * 0.05, 0.05, 0.12, 2600, 'bandpass', 2); },
  kanne: () => { zisch(0.05, 0.7, 0.14, 1500, 'bandpass', 0.7); for (let i = 0; i < 7; i++) ton(700 + Math.random() * 700, 0.1 + i * 0.08, 0.05, 0.025); },
  ernte: () => { zisch(0.08, 0.14, 0.25, 1800, 'bandpass'); ton(660, 0.1, 0.18, 0.08, 'triangle'); ton(880, 0.18, 0.25, 0.08, 'triangle'); },
  muenze: () => { ton(1320, 0, 0.1, 0.07, 'triangle'); ton(1760, 0.07, 0.28, 0.07, 'triangle'); },
  futter: () => { for (let i = 0; i < 4; i++) zisch(i * 0.11, 0.07, 0.25, 900, 'bandpass', 1.5); ton(523, 0.45, 0.2, 0.07, 'triangle'); },
  bau: () => { for (let i = 0; i < 4; i++) { ton(190, i * 0.19, 0.08, 0.3, 'triangle', 120); zisch(i * 0.19, 0.05, 0.3, 1500); } [523, 659, 784, 1047].forEach((f, i) => ton(f, 0.85 + i * 0.11, 0.4, 0.07, 'triangle')); },
  herz: () => { [659, 784, 988].forEach((f, i) => ton(f, i * 0.1, 0.35, 0.07, 'triangle')); T.schnurr(); },
  schnurr: () => { for (let i = 0; i < 34; i++) zisch(i * 0.042, 0.035, 0.2 * Math.sin((i / 34) * Math.PI) + 0.02, 160); },
  miau: () => { const o = 520 + Math.random() * 160; ton(o, 0, 0.16, 0.06, 'sawtooth', o * 1.5); ton(o * 1.5, 0.14, 0.34, 0.06, 'triangle', o * 0.8); },
  seite: () => { zisch(0, 0.35, 0.16, 3200, 'bandpass'); [392, 494, 587, 740].forEach((f, i) => ton(f, 0.25 + i * 0.16, 0.9, 0.06, 'triangle')); },
  nein: () => ton(220, 0, 0.14, 0.07, 'triangle', 180),
  nacht: () => { [523, 440, 349, 262].forEach((f, i) => ton(f, i * 0.28, 0.9, 0.06, 'triangle')); },
  morgen: () => { [392, 523, 659, 784].forEach((f, i) => ton(f, i * 0.17, 0.7, 0.05, 'triangle')); },
  schritt: () => zisch(0, 0.07, 0.06, 700),
  fest: () => { const m = [0, 4, 7, 12, 7, 4, 5, 9, 12, 17, 12, 9, 7, 11, 14, 19, 14, 11, 12, 16, 19, 24]; for (let r = 0; r < 2; r++) m.forEach((n, i) => ton(261.6 * 2 ** (n / 12), r * 5.6 + i * 0.25, 0.8, 0.055, 'triangle')); },
};
export function spiele(n) { if (A && laut > 0) T[n]?.(); }

export function umgebung(dt, nacht) {
  if (!A || laut <= 0) return;
  vogel -= dt;
  if (vogel > 0) return;
  if (nacht > 0.4) { for (let i = 0; i < 5; i++) ton(4100, i * 0.055, 0.03, 0.012); vogel = 0.7 + Math.random() * 1.6; } else { const f = 2100 + Math.random() * 1500; for (let i = 0; i < 2 + Math.random() * 4; i++) ton(f, i * 0.12, 0.08, 0.014, 'sine', f * (0.8 + Math.random() * 0.5)); vogel = 2 + Math.random() * 6; }
}
