export class Netz {
  constructor() {
    this.hoerer = new Map();
    this.offen = false;
  }

  auf(e, fn) {
    if (!this.hoerer.has(e)) this.hoerer.set(e, []);
    this.hoerer.get(e).push(fn);
    return this;
  }

  rufen(e, m) {
    for (const f of this.hoerer.get(e) || []) f(m);
  }

  verbinden() {
    const w = (this.w = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/spiel`));
    w.onopen = () => {
      this.offen = true;
      this.sagen({ a: 'hallo', token: localStorage.getItem('sturmkrone.token') });
      this.rufen('verbunden');
    };
    w.onmessage = (m) => {
      const j = JSON.parse(m.data);
      if (j.e === 'token') localStorage.setItem('sturmkrone.token', j.token);
      this.rufen(j.e, j);
    };
    w.onclose = () => {
      if (this.offen) this.rufen('getrennt');
      this.offen = false;
      setTimeout(() => this.verbinden(), 1500);
    };
  }

  sagen(o) {
    if (this.w?.readyState === 1) this.w.send(JSON.stringify(o));
  }
}
