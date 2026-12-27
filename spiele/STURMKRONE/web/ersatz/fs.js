export const dateien = new Map();
let melden = () => {};
export const beobachten = (f) => { melden = f; };
const setzen = (p, t) => { dateien.set(p, t); melden(p); };

export const existsSync = (p) => dateien.has(p);
export const mkdirSync = () => {};
export function readFileSync(p) {
  if (!dateien.has(p)) throw new Error('Datei fehlt: ' + p);
  return dateien.get(p);
}
export const writeFileSync = (p, t) => setzen(p, String(t));
export const appendFileSync = (p, t) => setzen(p, (dateien.get(p) || '') + t);
export const openSync = (p) => { dateien.set(p, ''); return { p }; };
export const writeSync = (f, t) => { dateien.set(f.p, dateien.get(f.p) + t); };
export const fsyncSync = () => {};
export const closeSync = () => {};
export function renameSync(a, b) {
  const t = readFileSync(a);
  dateien.delete(a);
  setzen(b, t);
}
export default { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, openSync, writeSync, fsyncSync, closeSync, renameSync };
