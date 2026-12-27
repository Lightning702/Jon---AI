import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { geometrieAnpassen } from './stoffe.js';
import { fernteile } from './fernteile.js';
import { WEB } from '../leitung.js';

const lader = new GLTFLoader(), VERZEICHNIS = JSON.parse(document.getElementById('verzeichnis')?.textContent || '{}'), offen = new Map();
let entpacker = null, laufnummer = 0;

function entpackt(pfad) {
  if (!entpacker) {
    entpacker = new Worker(document.documentElement.dataset.entpacker || 'entpacker.js');
    entpacker.onmessage = ({ data }) => { const [gut, schlecht] = offen.get(data.n); offen.delete(data.n); if (data.b) return gut(data.b); if (/404/.test(data.fehler)) dispatchEvent(new Event('veraltet')); schlecht(new Error(data.fehler)); };
  }
  return new Promise((gut, schlecht) => { offen.set(++laufnummer, [gut, schlecht]); entpacker.postMessage({ n: laufnummer, pfad: new URL(VERZEICHNIS[pfad] || pfad.replace(/\.glb$/, '.skm'), document.baseURI).href }); });
}
const laden = (pfad) => (WEB ? entpackt(pfad).then((b) => lader.parseAsync(b, '')) : lader.loadAsync(pfad));

export const TEILGEO = {}, DINGE = {}, WAGEN = {};
export const MASSE = {};

async function sammlung(pfad, ziel) {
  const g = await laden(pfad);
  g.scene.traverse((o) => { if (o.isMesh) ziel[o.name] = geometrieAnpassen(o.geometry); });
}

export async function modelleLaden(fortschritt = () => {}) {
  let n = 0;
  const schritt = (x) => { fortschritt(++n / 4); return x; };
  await Promise.all([
    sammlung('modelle/welt.glb', TEILGEO).then(() => fernteile(TEILGEO)).then(schritt), sammlung('modelle/dinge.glb', DINGE).then(schritt), sammlung('modelle/fahrzeuge.glb', WAGEN).then(schritt),
    fetch(VERZEICHNIS['fahrzeugmasse.json'] || 'fahrzeugmasse.json').then((r) => r.json()).then((j) => schritt(Object.assign(MASSE, j))),
  ]);
}

export async function wagenLaden(id) {
  const g = await laden(`modelle/wagen/${id}.glb`), d = { bild: null, raeder: [] };
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    WAGEN[o.name] = geometrieAnpassen(o.geometry);
    if (o.geometry.attributes.bildort) d.bild = o.material.map;
    if (/_rad\d+$/.test(o.name)) d.raeder.push([o.name, o.position.clone()]);
  });
  return d;
}

const figuren = new Map();
export function figurLaden(id) {
  if (!figuren.has(id)) {
    figuren.set(id, laden(`modelle/figuren/${id}.glb`).then((g) => {
      const f = { netze: [], knochen: null, umkehr: null, bild: null, id };
      g.scene.updateMatrixWorld(true);
      g.scene.traverse((o) => {
        if (!o.isSkinnedMesh) return;
        geometrieAnpassen(o.geometry);
        if (o.geometry.attributes.bildort) f.bild = o.material.map;
        f.netze['L0L1L2'.indexOf(o.name) / 2] = o.geometry;
        f.knochen ||= o.skeleton.bones.map((b) => ({ name: b.name, eltern: o.skeleton.bones.indexOf(b.parent), ort: b.position.clone() }));
        f.umkehr ||= o.skeleton.boneInverses;
      });
      return f;
    }).catch((e) => { figuren.delete(id); throw e; }));
  }
  return figuren.get(id);
}
