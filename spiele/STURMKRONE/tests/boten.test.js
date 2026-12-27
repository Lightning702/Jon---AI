import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Boten } from '../client/boten.js';
import { gruppenort, postort, paarort, zu, auf, ausweisNeu, ausweisLesen, kennungVon, zufallscode, codeRein, codeSchoen } from '../client/geheim.js';

const hier = path.dirname(fileURLToPath(import.meta.url)), PORT = 8839;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
async function bis(f, ms = 5000) { const e = Date.now() + ms; while (Date.now() < e) { const x = f(); if (x) return x; await warte(20); } throw new Error('Zeit abgelaufen'); }

test('Verschlüsselt lesen kann nur, wer Code und Ort kennt', async () => {
  const code = zufallscode(8);
  assert.match(code, /^[A-Z2-7]{8}$/);
  assert.equal(codeRein(' ' + codeSchoen(code).toLowerCase() + ' '), code);
  const a = await gruppenort(code), b = await postort(code), c = await gruppenort('AAAAAAAA');
  assert.match(a.thema, /^sk1\/g\/[0-9a-f]{32}$/);
  assert.notEqual(a.thema.slice(6), b.thema.slice(6));
  const p = await zu(a.schluessel, a.thema, { w: 'da', name: 'Ä€' });
  assert.deepEqual(await auf(a.schluessel, a.thema, p), { w: 'da', name: 'Ä€' });
  assert.equal(await auf(c.schluessel, a.thema, p), null);
  assert.equal(await auf(a.schluessel, b.thema, p), null);
  p[20] ^= 1;
  assert.equal(await auf(a.schluessel, a.thema, p), null);
});

test('Zwei Ausweise finden denselben geheimen Ort, ein dritter nicht', async () => {
  const [a, b, c] = await Promise.all([1, 2, 3].map(async () => ausweisLesen(JSON.parse(JSON.stringify(await ausweisNeu())))));
  for (const x of [a, b, c]) { assert.match(x.code, /^[A-Z2-7]{12}$/); assert.equal(await kennungVon(x.pub), x.code); }
  const ab = await paarort(a, b.pub), ba = await paarort(b, a.pub), cb = await paarort(c, b.pub);
  assert.equal(ab.thema, ba.thema);
  assert.notEqual(ab.thema, cb.thema);
  assert.deepEqual(await auf(ba.schluessel, ba.thema, await zu(ab.schluessel, ab.thema, { w: 'komm' })), { w: 'komm' });
  await assert.rejects(kennungVon('AAAA'));
});

test('Boten bringen jede Nachricht genau einmal, behalten Bleibendes und verbinden neu', async () => {
  const dienst = () => new Promise((gut) => { const p = spawn(process.execPath, [path.join(hier, 'netzdienst.mjs'), '--ordner', hier, '--port', String(PORT)]); p.stdout.once('data', () => gut(p)); });
  let d = await dienst();
  const ort = `ws://127.0.0.1:${PORT}/mqtt`, a = new Boten([ort, ort]), b = new Boten([ort, ort]), post = [], fach = [];
  try {
    const frueh = Uint8Array.from({ length: 40 }, (_, i) => i);
    a.senden('sk1/g/x', frueh);
    b.hoeren('sk1/g/x', (m) => post.push(m));
    b.hoeren('sk1/p/ich/+', (m, t) => fach.push([t, m.length]));
    await bis(() => a.da && b.da);
    await warte(200);
    post.length = 0;
    for (let i = 0; i < 30; i++) a.senden('sk1/g/x', crypto.getRandomValues(new Uint8Array(20 + i * 700)));
    a.senden('sk1/g/y', new Uint8Array(20));
    a.senden('sk1/p/ich/du', new Uint8Array(31).fill(7), true);
    a.senden('sk1/p/ich/du/tief', new Uint8Array(31).fill(9));
    await bis(() => post.length >= 30 && fach.length);
    await warte(150);
    assert.equal(post.length, 30);
    assert.deepEqual(post.map((m) => m.length), Array.from({ length: 30 }, (_, i) => 20 + i * 700));
    assert.deepEqual(fach, [['sk1/p/ich/du', 31]]);
    const weg = [], leerer = Object.assign(() => weg.push('falsch'), { leer: (t) => weg.push(t) });
    b.hoeren('sk1/p/fach/+', leerer);
    await warte(150);
    a.leeren('sk1/p/fach/du');
    await bis(() => weg.length);
    assert.ok(weg.every((t) => t === 'sk1/p/fach/du'));
    const c = new Boten([ort]), spaet = [];
    c.hoeren('sk1/p/ich/+', (m) => spaet.push(m.length));
    await bis(() => spaet.length);
    a.leeren('sk1/p/ich/du');
    await warte(100);
    c.ende();
    const e = new Boten([ort]), leer = [];
    e.hoeren('sk1/p/ich/+', (m) => leer.push(m));
    await bis(() => e.da);
    await warte(150);
    assert.equal(leer.length, 0);
    e.ende();
    b.schweigen('sk1/g/x');
    await warte(60);
    a.senden('sk1/g/x', new Uint8Array(33));
    await warte(120);
    assert.equal(post.length, 30);
    b.hoeren('sk1/g/x', (m) => post.push(m));
    d.kill();
    await bis(() => !a.da && !b.da);
    d = await dienst();
    await bis(() => a.da && b.da, 9000);
    await warte(100);
    a.senden('sk1/g/x', new Uint8Array(44).fill(3));
    await bis(() => post.length === 31);
  } finally { a.ende(); b.ende(); d.kill(); }
});
