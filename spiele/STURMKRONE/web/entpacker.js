import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
import { auspacken } from '../client/auspacken.js';

async function holen(pfad) {
  for (let n = 0; ; n++) {
    try {
      const a = await fetch(pfad);
      if (!a.ok) throw new Error('Antwort ' + a.status);
      const b = await a.arrayBuffer();
      if (self.DecompressionStream) return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
      return unzlibSync(new Uint8Array(b));
    } catch (f) {
      if (n >= 3 || /404/.test(f?.message)) throw f;
      await new Promise((r) => setTimeout(r, 600 * 2 ** n));
    }
  }
}

self.onmessage = async ({ data: { n, pfad } }) => {
  try {
    const b = auspacken(await holen(pfad));
    self.postMessage({ n, b }, [b]);
  } catch (f) { self.postMessage({ n, fehler: String(f?.message || f) }); }
};
