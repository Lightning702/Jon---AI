export function normalize(p) {
  const l = [];
  for (const t of p.split('/')) if (t === '..') l.pop(); else if (t && t !== '.') l.push(t);
  return (p.startsWith('/') ? '/' : '') + l.join('/');
}
export const join = (...t) => normalize(t.join('/'));
export const resolve = (...t) => normalize('/' + t.join('/'));
export const dirname = (p) => p.slice(0, Math.max(1, p.lastIndexOf('/')));
export const extname = (p) => /\.[^./]+$/.exec(p)?.[0] || '';
export default { normalize, join, resolve, dirname, extname, sep: '/' };
