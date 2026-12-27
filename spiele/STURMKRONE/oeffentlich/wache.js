(function () {
  var kasten = document.getElementById('laden'), text = kasten && kasten.querySelector('p'), gemeldet = false;
  if (!text) return;
  function sag(t) {
    if (gemeldet || /weg|zweit/.test(kasten.className)) return;
    gemeldet = true;
    if (!kasten.getAttribute('data-grund')) text.textContent = t;
    var k = document.createElement('button');
    k.className = 'gross';
    k.textContent = 'Neu laden';
    k.onclick = function () { location.reload(); };
    kasten.appendChild(k);
  }
  function fehler(m) {
    if (/SyntaxError/.test(m)) return sag('Dieser Browser ist zu alt für STURMKRONE. Aktualisiere ihn oder nimm einen anderen.');
    setTimeout(function () { sag('Beim Start ist etwas schiefgegangen: ' + m.slice(0, 160)); }, 1200);
  }
  addEventListener('error', function (e) {
    var z = e.target;
    if (z && /^(SCRIPT|LINK)$/.test(z.tagName || '')) sag('Das Spiel konnte nicht ganz geladen werden. Prüfe die Verbindung und lade die Seite neu.');
    else if (e.message) fehler(String(e.message));
  }, true);
  addEventListener('unhandledrejection', function (e) { fehler(String((e.reason && e.reason.message) || e.reason)); });
  if (!('noModule' in document.createElement('script'))) fehler('SyntaxError');
  setTimeout(function () { sag('Das Laden dauert länger als sonst. Warte noch kurz oder lade die Seite neu.'); }, 30000);
})();
