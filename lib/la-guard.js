/* la-guard.js – Stabilitätsschutz für alle Lern-Apps (lernappsabt.vercel.app)
   1. Zeitlimit + 1 Wiederholung für alle Anfragen an Supabase (nie mehr endlos warten)
   2. Kaputte oder abgelaufene Anmeldung erkennen und aufräumen
   3. Notausgang: hängt die Seite auf «Lädt …», erscheint nach 15 s ein Kasten
      mit «Neu laden» und «Neu anmelden»
   Muss als erstes Script im <head> stehen. */
(function () {
  if (window.LAGuard) return;
  var G = (window.LAGuard = { ok: false, started: Date.now(), lib: '/lib/' });
  var ofetch = window.fetch ? window.fetch.bind(window) : null;

  /* ---------- 1. fetch mit Zeitlimit ---------- */
  function isSupa(u) { return /\.supabase\.co\//.test(u); }
  if (ofetch) {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || String(input);
      if (!isSupa(url)) return ofetch(input, init);
      init = init || {};
      var method = (init.method || (input && input.method) || 'GET').toUpperCase();
      var upload = /\/storage\/v1\//.test(url) && method !== 'GET';
      var ms = upload ? 90000 : 15000;
      var tries = method === 'GET' || method === 'HEAD' ? 2 : 1;
      function once(left) {
        var ctl = window.AbortController ? new AbortController() : null;
        var outer = init.signal;
        if (ctl && outer) { if (outer.aborted) ctl.abort(); else outer.addEventListener('abort', function () { ctl.abort(); }); }
        var t = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
        var o = {}; for (var k in init) o[k] = init[k]; if (ctl) o.signal = ctl.signal;
        return ofetch(input, o).then(function (r) { clearTimeout(t); return r; }, function (e) {
          clearTimeout(t);
          if (outer && outer.aborted) throw e;
          if (left > 1) return new Promise(function (ok) { setTimeout(ok, 800); }).then(function () { return once(left - 1); });
          var err = new Error('Der Server antwortet nicht. Bitte Internetverbindung prüfen und neu laden.');
          err.cause = e; throw err;
        });
      }
      return once(tries).then(function (r) {
        /* Anmeldung kaputt (Refresh-Token ungültig): Sitzung entfernen, damit die App neu anmelden lässt */
        if (/\/auth\/v1\/token\?grant_type=refresh_token/.test(url) && r.status >= 400 && r.status < 500) G.clearSession(true);
        return r;
      });
    };
  }

  /* ---------- 2. Anmeldung aufräumen ---------- */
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

  /* ---------- 3. Notausgang ---------- */
  var lastErr = '';
  window.addEventListener('error', function (e) { lastErr = (e && e.message) || lastErr; });
  window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; lastErr = (r && r.message) || String(r || '') || lastErr; });
  function stuck() {
    if (G.ok || !document.body) return false;
    var txt = (document.body.innerText || '').slice(0, 3000);
    return /L(ä|a)dt\s*(…|\.\.\.)|Wird geladen|Laden\s*(…|\.\.\.)|Loading/i.test(txt) && !document.querySelector('.auth');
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
