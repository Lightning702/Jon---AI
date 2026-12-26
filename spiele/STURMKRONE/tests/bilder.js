import * as THREE from 'three';
import { stoffWerte } from '../client/szene/stoffe.js';
import { stofftextur } from '../client/szene/malerei.js';
import { modelleLaden, DINGE } from '../client/szene/modelle.js';
import { Schauraum } from '../client/ui/schauraum.js';
import { WAREN, WAFFEN, HEILUNG, MUNITION, STARTAUSRUESTUNG } from '../gemeinsam/katalog.js';
import { dingstoff } from '../client/szene/figur.js';
const G = 256;
const ZEIT = { land_donner: 5, sieg_sturmruf: 112 };
const r = new THREE.WebGLRenderer({ canvas: document.querySelector('#c'), antialias: true, alpha: true, preserveDrawingBuffer: true });
r.setSize(G, G); r.setClearColor(0, 0); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.45;
stoffWerte.uDetail.value = stofftextur(r, 1024);
await modelleLaden();
Object.defineProperty(window, 'innerWidth', { value: G }); Object.defineProperty(window, 'innerHeight', { value: G });
const s = new Schauraum({ r }, true);
s.himmel.kuppel.visible = false; s.szene.fog = null;
window.liste = [...WAREN.map((w) => w.id), ...Object.keys(WAFFEN), ...Object.keys(HEILUNG), ...Object.keys(MUNITION).map((m) => 'mun_' + m), 'mat_holz', 'mat_stein', 'mat_metall'];
window.bild = async (id) => {
  const w = WAREN.find((x) => x.id === id);
  s.dreh = 0.5; s.zoom = 1; s.schluessel = null; s.eigen = 0;
  if (w) {
    s.zeigen({ ...STARTAUSRUESTUNG, outfit: w.art === 'sieg' || w.art === 'emote' ? 'felix' : 'rekrut', ruecken: 'ruck_keins' }, id);
    if (w.leer) { s.leeren(); }
  } else { s.zeigen(STARTAUSRUESTUNG, null); s.leeren(); const g = new THREE.Mesh(DINGE[id], dingstoff()); g.geometry.computeBoundingBox(); const b = g.geometry.boundingBox, gr = b.getSize(new THREE.Vector3()), f = 1.75 / Math.max(gr.x, gr.y, gr.z); g.scale.setScalar(f); g.position.copy(b.getCenter(new THREE.Vector3())).multiplyScalar(-f); const h = new THREE.Group(); h.add(g); h.position.y = 1.1; s.stand.add(h); s.stueck = h; s.schwebt = true; }
  if (s.figur) for (let i = 0; i < 400 && !s.figur.bereit; i++) await new Promise((q) => setTimeout(q, 15));
  if (w?.form) for (let i = 0; i < 400 && !s.stueck.userData.neu; i++) await new Promise((q) => setTimeout(q, 15));
  s.ist = s.my = null; s.vs = 0; s.ist = undefined; s.my = undefined;
  if (s.stueck) { if (w?.art === 'fahrzeug') { s.weit = w.wagen === 'dirtbike' ? 5 : w.wagen === 'quad' ? 5.4 : w.wagen === 'monstertruck' ? 8.6 : 9.2; s.mitte.y = 0.62; s.dreh = 0.75; } else { s.weit = 3.9; s.mitte.y = 1.1; s.dreh = WAFFEN[id] || w?.art === 'waffenlack' ? 1.35 : w?.art === 'picke' ? 1.25 : 0.55; if (w?.art === 'ruecken') s.dreh = 0.4; } } else if (w?.art === 'outfit') { s.weit = 2.35; s.mitte.y = 1.42; s.dreh = 0.35; } else if (w?.art === 'schuhe') { s.weit = 1.6; s.mitte.y = 0.12; s.dreh = 0.8; } else { s.weit = 4.6; s.mitte.y = 1.02; }
  s.my = s.mitte.y;
  const n = ZEIT[id] ? ZEIT[id] : w?.art === 'landung' ? 9 : w?.art === 'emote' || w?.art === 'sieg' ? 66 : 30;
  s.landet = -1; s.effekte.l.length = 0; s.effekte.blitze.length = 0;
  r.setClearColor(w?.art === 'landung' ? 0x1b2452 : 0, w?.art === 'landung' ? 1 : 0);
  for (let i = 0; i < n; i++) s.bild(1 / 60);
  if (s.stueck) { s.stand.rotation.y = s.dreh + s.umgedreht; }
  r.render(s.szene, s.kamera);
  return document.querySelector('#c').toDataURL('image/webp', 0.86);
};
window.folge = async (id, zeiten, dreh = 0.5) => {
  await window.bild(id);
  s.t = 0; s.dreh = dreh; s.figur.emoteT = 0;
  const l = [];
  let n = 0;
  for (const z of zeiten) { while (n < z * 60) { s.bild(1 / 60); n++; } r.render(s.szene, s.kamera); l.push(document.querySelector('#c').toDataURL('image/webp', 0.86)); }
  return l;
};
window.tracht = async (kos, dreh, weit = 5.2, hoch = 1) => {
  s.dreh = dreh; s.zoom = 1; s.schluessel = null; s.eigen = 0;
  s.zeigen({ ...STARTAUSRUESTUNG, ...kos }, null);
  for (let i = 0; i < 400 && !s.figur.bereit; i++) await new Promise((q) => setTimeout(q, 15));
  s.weit = weit; s.mitte.y = hoch; s.ist = undefined; s.my = undefined; s.vs = 0;
  r.setClearColor(0, 0);
  for (let i = 0; i < 40; i++) s.bild(1 / 60);
  r.render(s.szene, s.kamera);
  return document.querySelector('#c').toDataURL('image/webp', 0.9);
};
document.title = 'fertig';
