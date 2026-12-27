export const WEB = document.documentElement.hasAttribute('data-web');
let werker = null;

function werkerleitung(besuch, { auf, text, zu }) {
  werker ||= new Worker(document.documentElement.dataset.web || 'halle.js', { name: matchMedia('(pointer: coarse)').matches ? 'klein' : 'gross' });
  const k = new MessageChannel(), p = k.port1;
  const l = {
    offen: false,
    sende(t) { if (l.offen) p.postMessage(t); },
    schliessen() { p.postMessage(null); ende(); },
  };
  const ende = () => { if (!l.weg) { l.weg = true; l.offen = false; p.close(); zu?.(); } };
  p.onmessage = ({ data }) => {
    if (data === null) return ende();
    p.postMessage(data.length);
    if (l.offen) return text(data);
    l.offen = true;
    auf?.();
  };
  werker.postMessage({ a: 'leitung', besuch }, [k.port2]);
  return l;
}

function buchse(besuch, { auf, text, zu }) {
  const w = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/spiel${besuch ? '?besuch' : ''}`);
  const l = {
    offen: false,
    sende(t) { if (w.readyState === 1) w.send(t); },
    schliessen() { w.close(); },
  };
  w.onopen = () => { l.offen = true; auf?.(); };
  w.onmessage = (m) => text(m.data);
  w.onclose = () => { l.offen = false; zu?.(); };
  return l;
}

export const leitung = (besuch, h) => (WEB ? werkerleitung : buchse)(besuch, h);
export const sichern = () => werker?.postMessage({ a: 'sichern' });
if (WEB) {
  addEventListener('pagehide', sichern);
  document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); });
}
