import * as THREE from 'three';

function flaeche(punkte, ecken) {
  const g = new THREE.BufferGeometry(), m = [0, 1, 2].map((k) => punkte.reduce((s, p) => s + p[k], 0) / punkte.length);
  g.setAttribute('position', new THREE.Float32BufferAttribute(punkte.flatMap((p) => p.map((x, k) => m[k] + (x - m[k]) * 0.95)), 3));
  g.setIndex(ecken);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false, fog: false }));
}

export function umbauraster(form) {
  const r = new THREE.Group(), viereck = [0, 1, 2, 0, 2, 3];
  if (form === 'wand') for (let q = 0; q < 9; q++) {
    const x = -2 + ((q % 3) * 4) / 3, y = (q / 3) | 0;
    r.add(flaeche([[x, y, 0], [x + 4 / 3, y, 0], [x + 4 / 3, y + 1, 0], [x, y + 1, 0]], viereck));
  } else for (let q = 0; q < 4; q++) {
    const x = q % 2 ? 2 : -2, z = q > 1 ? 2 : -2, h = form === 'rampe' ? (w) => ((2 - w) * 3) / 4 + 0.04 : () => 0.03;
    if (form === 'dach') r.add(flaeche([[x, 0.04, z], [0, 0.04, z], [0, 1.54, 0], [x, 0.04, 0]], viereck));
    else r.add(flaeche([[x, h(z), z], [0, h(z), z], [0, h(0), 0], [x, h(0), 0]], viereck));
  }
  r.children.forEach((f, q) => { f.userData.feld = q; f.renderOrder = 8; });
  return r;
}
