import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { geometrieAnpassen } from './stoffe.js';
import { fernteile } from './fernteile.js';

const lader = new GLTFLoader();
export const TEILGEO = {}, DINGE = {}, WAGEN = {};
export const MASSE = {};

async function sammlung(pfad, ziel) {
  const g = await lader.loadAsync(pfad);
  g.scene.traverse((o) => { if (o.isMesh) ziel[o.name] = geometrieAnpassen(o.geometry); });
}

export async function modelleLaden(fortschritt = () => {}) {
  let n = 0;
  const schritt = (x) => { fortschritt(++n / 4); return x; };
  await Promise.all([
    sammlung('modelle/welt.glb', TEILGEO).then(() => fernteile(TEILGEO)).then(schritt), sammlung('modelle/dinge.glb', DINGE).then(schritt), sammlung('modelle/fahrzeuge.glb', WAGEN).then(schritt),
    fetch('fahrzeugmasse.json').then((r) => r.json()).then((j) => schritt(Object.assign(MASSE, j))),
  ]);
}

export async function wagenLaden(id) {
  const g = await lader.loadAsync(`modelle/wagen/${id}.glb`), d = { bild: null, raeder: [] };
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
    figuren.set(id, lader.loadAsync(`modelle/figuren/${id}.glb`).then((g) => {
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
