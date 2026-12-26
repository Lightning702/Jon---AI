import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { geometrieAnpassen } from '../../STURMKRONE/client/szene/stoffe.js';
import { DINGE } from '../../STURMKRONE/client/szene/modelle.js';

export const G = {}, TIER = {};
const lader = new GLTFLoader();

async function auspacken(id) {
  const t = document.getElementById(id), b = Uint8Array.from(atob(t.textContent.trim()), (c) => c.charCodeAt(0));
  t.remove();
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export async function laden(fortschritt) {
  let n = 0;
  const schritt = () => fortschritt(++n / 4);
  const hof = auspacken('d-hof').then((b) => lader.parseAsync(b, '')).then((g) => {
    g.scene.traverse((o) => { if (o.isMesh) { G[o.name] = geometrieAnpassen(o.geometry); if (o.name.startsWith('kh_')) DINGE[o.name] = o.geometry; } });
    schritt();
  });
  const natur = auspacken('d-natur').then((b) => lader.parseAsync(b, '')).then((g) => { g.scene.traverse((o) => { if (o.isMesh) G[o.name] = geometrieAnpassen(o.geometry); }); schritt(); });
  const tiere = auspacken('d-tiere').then((b) => lader.parseAsync(b, '')).then((g) => {
    g.scene.traverse((o) => {
      if (!o.isMesh) return;
      const [t, teil] = (o.userData.name || o.name).split(/\.|(?<=^(?:mimi|ruru|pepp|kiki|nino|smoo))/);
      (TIER[t] ||= {})[teil] = { g: geometrieAnpassen(o.geometry), p: o.position.clone() };
    });
    schritt();
  });
  const figur = auspacken('d-figur').then((b) => {
    const u = URL.createObjectURL(new Blob([b]));
    THREE.DefaultLoadingManager.setURLModifier((p) => (p.endsWith('figuren/hof.glb') ? u : p));
    schritt();
  });
  await Promise.all([hof, natur, tiere, figur]);
}

export function nassMachen(g) {
  const n = g.clone(), f = g.attributes.farbe, a = new Float32Array(f.count * 4);
  for (let i = 0; i < f.count; i++) { a[i * 4] = f.getX(i) * 0.62; a[i * 4 + 1] = f.getY(i) * 0.6; a[i * 4 + 2] = f.getZ(i) * 0.62; a[i * 4 + 3] = f.getW(i); }
  n.setAttribute('farbe', new THREE.BufferAttribute(a, 4));
  return n;
}
