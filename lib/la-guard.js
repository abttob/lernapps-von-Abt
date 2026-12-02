/* la-guard.js – Stabilitätsschutz für alle Lern-Apps (lernappsabt.vercel.app)
   1. Zeitlimit + 1 Wiederholung für alle Anfragen an Supabase (nie mehr endlos warten)
   2. Umweg: Erreicht der Browser supabase.co nicht (Firewall, Filter, Werbeblocker),
      laufen alle Anfragen automatisch über lernappsabt.vercel.app/sb/… (vercel.json)
   3. Kaputte oder abgelaufene Anmeldung erkennen und aufräumen
   4. Notausgang: hängt die Seite auf «Lädt …», erscheint nach 15 s ein Kasten
      mit «Neu laden» und «Neu anmelden»
   Muss als erstes Script im <head> stehen. */
(function () {
  if (window.LAGuard) return;
  var G = (window.LAGuard = { ok: false, started: Date.now(), lib: '/lib/' });
  var ofetch = window.fetch ? window.fetch.bind(window) : null;
  var SUPA = 'https://bbgqfuyezgxdcjcncrel.supabase.co';
  var KEY = 'la-route';
  var APIKEY = 'sb_publishable_z0hjQLCnjFoV00YvPUK9lw_JH6iskSy'; /* öffentlicher Schlüssel, steht auch in config.js */

  /* ---------- 2. Weg zum Server: direkt oder über den Umweg ---------- */
  /* Den Umweg gibt es nur auf der eigenen Vercel-Adresse (und beim lokalen Test mit ?sbproxy=URL) */
  var PROXY = /(^|\.)vercel\.app$/.test(location.hostname) ? location.origin + '/sb' : null;
  try { var qp = new URLSearchParams(location.search).get('sbproxy'); if (qp) PROXY = qp; } catch (e) {}
  function readRoute() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (r && r.v === 'proxy' && Date.now() - r.t < 6 * 36e5) return 'proxy';
      if (r && r.v === 'direct' && Date.now() - r.t < 30 * 6e4) return 'direct';
    } catch (e) {}
    return null;
  }
  function setRoute(v) { G.route = v; try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {} }
  G.route = readRoute() || 'direct';
  G.forceRoute = function (v) { if (v) setRoute(v); else { try { localStorage.removeItem(KEY); } catch (e) {} } };
  G.proxyUrl = function (u) { return PROXY && u.indexOf(SUPA) === 0 ? PROXY + u.slice(SUPA.length) : u; };
  function probe(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return ofetch(url, { signal: ctl ? ctl.signal : undefined, cache: 'no-store', headers: { apikey: APIKEY } })
      .then(function (r) { clearTimeout(t); return r.status < 500 || r.status === 503 ? true : false; }, function () { clearTimeout(t); return false; });
  }
  G.probe = probe;
  /* Beim Start einmal kurz prüfen (max. 4 s), danach merkt sich der Browser den Weg */
  G.routeReady = (!ofetch || !PROXY || readRoute()) ? Promise.resolve(G.route) :
    probe(SUPA + '/auth/v1/health', 4000).then(function (ok) {
      if (ok) { setRoute('direct'); return 'direct'; }
      return probe(PROXY + '/auth/v1/health', 6000).then(function (ok2) { setRoute(ok2 ? 'proxy' : 'direct'); return G.route; });
    });

  /* ---------- 1. fetch mit Zeitlimit (und Umweg) ---------- */
  function isSupa(u) { return u.indexOf(SUPA) === 0; }
  function withUrl(input, url) {
    if (typeof input === 'string' || !(window.Request && input instanceof Request)) return url;
    return new Request(url, input);
  }
  if (ofetch) {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || String(input);
      if (!isSupa(url)) return ofetch(input, init);
      init = init || {};
      var method = (init.method || (input && input.method) || 'GET').toUpperCase();
      var upload = /\/storage\/v1\//.test(url) && method !== 'GET';
      var ms = upload ? 90000 : 15000;
      var tries = method === 'GET' || method === 'HEAD' ? 2 : 1;
      var switched = false;
      function once(left) {
        var viaProxy = G.route === 'proxy' && PROXY;
        var target = viaProxy ? G.proxyUrl(url) : url;
        var ctl = window.AbortController ? new AbortController() : null;
        var outer = init.signal, timedOut = false;
        if (ctl && outer) { if (outer.aborted) ctl.abort(); else outer.addEventListener('abort', function () { ctl.abort(); }); }
        var t = setTimeout(function () { timedOut = true; if (ctl) ctl.abort(); }, ms);
        var o = {}; for (var k in init) o[k] = init[k]; if (ctl) o.signal = ctl.signal;
        return ofetch(withUrl(input, target), o).then(function (r) { clearTimeout(t); return r; }, function (e) {
          clearTimeout(t);
          if (outer && outer.aborted) throw e;
          /* Direkter Weg blockiert? Auf den Umweg wechseln. Netzwerkfehler = Anfrage kam nie an, also sicher wiederholbar. */
          if (!viaProxy && PROXY && !switched) {
            switched = true; setRoute('proxy');
            if (!timedOut || method === 'GET' || method === 'HEAD') return once(left);
          }
          if (left > 1) return new Promise(function (ok) { setTimeout(ok, 800); }).then(function () { return once(left - 1); });
          var err = new Error('Der Server antwortet nicht. Bitte Internetverbindung prüfen und neu laden.');
          err.cause = e; throw err;
        });
      }
      return G.routeReady.then(function () { return once(tries); }).then(function (r) {
        /* Anmeldung kaputt (Refresh-Token ungültig): Sitzung entfernen, damit die App neu anmelden lässt */
        if (/\/auth\/v1\/token\?grant_type=refresh_token/.test(url) && r.status >= 400 && r.status < 500) G.clearSession(true);
        return r;
      });
    };
  }

  /* ---------- 3. Anmeldung aufräumen ---------- */
  G.clearSession = function (keepPage) {
    try {
      Object.keys(localStorage).forEach(function (k) { if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k); });
    } catch (e) {}
    if (!keepPage) location.reload();
  };
  /* Abgelaufene Sitzung, die älter als 30 Tage ist: gar nicht erst versuchen */
  try {
    Object.keys(localStorage).forEach(function (k) {
      if (!/^sb-.*-auth-token/.test(k)) return;
      var v = JSON.parse(localStorage.getItem(k) || 'null');
      if (!v || !v.refresh_token || (v.expires_at && v.expires_at * 1000 < Date.now() - 30 * 864e5)) localStorage.removeItem(k);
    });
  } catch (e) {}

  /* ---------- Hilfsfunktion: Script laden mit Zeitlimit und Ersatzquelle ---------- */
  G.loadScript = function (urls, ms) {
    urls = [].concat(urls); ms = ms || 10000;
    return new Promise(function (ok, no) {
      (function next(i) {
        if (i >= urls.length) return no(new Error('Ein Programmteil konnte nicht geladen werden. Bitte neu laden.'));
        var s = document.createElement('script'), done = false;
        var t = setTimeout(function () { if (!done) { done = true; s.remove(); next(i + 1); } }, ms);
        s.src = urls[i];
        s.onload = function () { if (!done) { done = true; clearTimeout(t); ok(); } };
        s.onerror = function () { if (!done) { done = true; clearTimeout(t); s.remove(); next(i + 1); } };
        document.head.appendChild(s);
      })(0);
    });
  };
  G.supabaseUrls = ['/lib/supabase-2.45.4.min.js', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js', 'https://unpkg.com/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'];
  G.loadSupabase = function () { return window.supabase ? Promise.resolve() : G.loadScript(G.supabaseUrls, 10000); };
  G.authOptions = { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, lock: function (n, t, fn) { return fn(); } };

  /* ---------- 4. Notausgang ---------- */
  var lastErr = '';
  window.addEventListener('error', function (e) { lastErr = (e && e.message) || lastErr; });
  window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; lastErr = (r && r.message) || String(r || '') || lastErr; });
  function stuck() {
    if (G.ok || !document.body) return false;
    var txt = (document.body.innerText || '').slice(0, 3000);
    return /L(ä|a)dt\s*(…|\.\.\.)|Wird geladen|Laden\s*(…|\.\.\.)|startet\s*(…|\.\.\.)|Verbindung wird aufgebaut|Loading/i.test(txt) && !document.querySelector('.auth');
  }
  function banner() {
    if (document.getElementById('la-guard')) return;
    var d = document.createElement('div'); d.id = 'la-guard';
    d.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:99999;background:#fff;border:2px solid #c0392b;border-radius:14px;padding:14px 16px;max-width:92vw;width:420px;box-shadow:0 6px 24px rgba(0,0,0,.25);font:15px/1.4 system-ui,sans-serif;color:#222';
    d.innerHTML = '<b>Das dauert ungewöhnlich lange.</b><br><span style="font-size:13px">Meist hilft neu laden. Wenn nicht: neu anmelden (deine Daten bleiben gespeichert).</span>' +
      (lastErr ? '<div style="font-size:12px;color:#888;margin-top:6px">' + String(lastErr).replace(/[<>&]/g, '') + '</div>' : '') +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button id="la-g-r" style="flex:1;padding:10px;border:0;border-radius:10px;background:#2f7a4a;color:#fff;font-weight:700">↻ Neu laden</button>' +
      '<button id="la-g-a" style="flex:1;padding:10px;border:0;border-radius:10px;background:#eee;font-weight:700">Neu anmelden</button>' +
      '<button id="la-g-x" style="padding:10px;border:0;border-radius:10px;background:#eee">✕</button></div>';
    document.body.appendChild(d);
    d.querySelector('#la-g-r').onclick = function () { location.reload(); };
    d.querySelector('#la-g-a').onclick = function () { G.clearSession(); };
    d.querySelector('#la-g-x').onclick = function () { d.remove(); G.ok = true; };
  }
  [15000, 30000, 60000].forEach(function (ms) { setTimeout(function () { if (stuck()) banner(); }, ms); });
  G.ready = function () { G.ok = true; var d = document.getElementById('la-guard'); if (d) d.remove(); };
})();
