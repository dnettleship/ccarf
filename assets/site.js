/* Shared helpers: local storage, theme toggle, checklists, score badges. */
(function () {
  var P = 'ccarf:';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} touch(k); }
  function remove(k) { try { localStorage.removeItem(P + k); } catch (e) {} touch(k); }
  function keys() { try { return Object.keys(localStorage).filter(function (k) { return k.indexOf(P) === 0; }).map(function (k) { return k.slice(P.length); }); } catch (e) { return []; } }
  window.CCARF_STORE = { get: get, set: set, remove: remove, keys: keys };

  /* ---------- sync to a private GitHub Gist ----------
     Config (token, gist id) lives outside the ccarf: prefix so it is never exported or synced.
     Each key has a last-modified time; on merge the newer value wins, and attempt histories are combined. */
  var CFG = 'ccarf-sync', META = 'ccarf-sync-meta', FILE = 'ccarf-progress.json', API = 'https://api.github.com';
  var NOSYNC = { theme: 1 };
  function raw(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function rawSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var pushTimer = null, applying = false, dirty = false, listeners = [], status = { state: 'off' };
  function touch(k) {
    if (applying || NOSYNC[k]) return;
    var m = raw(META, {}); m[k] = Date.now(); rawSet(META, m);
    dirty = true;
    if (raw(CFG, null)) { clearTimeout(pushTimer); pushTimer = setTimeout(sync, 2000); }
  }
  function setStatus(st) { status = st; listeners.forEach(function (f) { f(st); }); }
  function snapshot() {
    var data = {}, meta = raw(META, {});
    keys().forEach(function (k) { if (!NOSYNC[k]) data[k] = get(k, null); });
    return { version: 1, data: data, meta: meta };
  }
  function byAt(a, b) {
    var seen = {}, out = [];
    a.concat(b).forEach(function (h) { var id = h && h.at; if (id == null || !seen[id]) { if (id != null) seen[id] = 1; out.push(h); } });
    return out.sort(function (x, y) { return (x.at || 0) - (y.at || 0); });
  }
  function mergeValue(k, lv, rv, remoteWins) {
    var win = remoteWins ? rv : lv, lose = remoteWins ? lv : rv;
    if (win === undefined) return undefined;
    if (Array.isArray(win) && Array.isArray(lose) && k === 'mock:history') return byAt(win, lose);
    if (win && lose && typeof win === 'object' && typeof lose === 'object' && Array.isArray(win.history) && Array.isArray(lose.history)) {
      var o = JSON.parse(JSON.stringify(win));
      o.history = byAt(win.history, lose.history);
      if (lose.best != null) o.best = Math.max(o.best || 0, lose.best);
      return o;
    }
    return win;
  }
  // Returns { local: changed local?, remote: does the gist need writing? }
  function merge(remote) {
    var lm = raw(META, {}), rm = (remote && remote.meta) || {}, rd = (remote && remote.data) || {};
    var local = snapshot().data, all = {}, changedLocal = false, changedRemote = false;
    Object.keys(local).concat(Object.keys(rd), Object.keys(lm), Object.keys(rm)).forEach(function (k) { if (!NOSYNC[k]) all[k] = 1; });
    applying = true;
    Object.keys(all).forEach(function (k) {
      var lt = lm[k] || 0, rt = rm[k] || 0;
      var lv = local[k], rv = Object.prototype.hasOwnProperty.call(rd, k) ? rd[k] : undefined;
      // On a tie (e.g. data saved before sync was turned on) the Gist's copy wins, so devices converge.
      var v = mergeValue(k, lv, rv, rt > lt || (rt === lt && rv !== undefined));
      var vs = JSON.stringify(v);
      if (vs !== JSON.stringify(lv)) { changedLocal = true; if (v === undefined) remove(k); else set(k, v); }
      if (vs !== JSON.stringify(rv)) changedRemote = true;
      lm[k] = Math.max(lt, rt);
    });
    applying = false;
    rawSet(META, lm);
    return { local: changedLocal, remote: changedRemote };
  }
  function gh(method, path, token, body) {
    return fetch(API + path, {
      method: method, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { var e = new Error(r.status === 401 ? 'GitHub rejected the token (401). Check it has the gist scope and has not expired.' : 'GitHub API error ' + r.status + ': ' + t.slice(0, 200)); e.status = r.status; throw e; });
      return r.status === 204 ? null : r.json();
    });
  }
  function readGist(cfg) {
    return gh('GET', '/gists/' + cfg.gistId, cfg.token).then(function (g) {
      var f = g.files && g.files[FILE];
      if (!f) return null;
      var text = f.truncated ? null : f.content;
      return (text != null ? Promise.resolve(text) : fetch(f.raw_url, { cache: 'no-store' }).then(function (r) { return r.text(); }))
        .then(function (t) { try { return JSON.parse(t); } catch (e) { return null; } });
    });
  }
  var running = null;
  function sync() {
    var cfg = raw(CFG, null);
    if (!cfg) return Promise.resolve(false);
    if (running) { clearTimeout(pushTimer); pushTimer = setTimeout(sync, 1500); return running; }
    clearTimeout(pushTimer);
    setStatus({ state: 'syncing' });
    var sentDirty = dirty; dirty = false;
    running = readGist(cfg).then(function (remote) {
      var r = merge(remote);
      var write = r.remote || !remote;
      return (write ? gh('PATCH', '/gists/' + cfg.gistId, cfg.token, { files: (function () { var f = {}; f[FILE] = { content: JSON.stringify(snapshot()) }; return f; })() }) : Promise.resolve())
        .then(function () { return r.local; });
    }).then(function (changedLocal) {
      cfg = raw(CFG, cfg); cfg.last = Date.now(); rawSet(CFG, cfg);
      setStatus({ state: 'ok', last: cfg.last });
      running = null;
      return changedLocal;
    }, function (err) {
      dirty = dirty || sentDirty;
      setStatus({ state: 'error', message: err.message });
      running = null;
      return false;
    });
    return running;
  }
  function connect(token) {
    token = (token || '').trim();
    if (!token) return Promise.reject(new Error('Paste a token first.'));
    setStatus({ state: 'syncing' });
    return gh('GET', '/gists?per_page=100', token).then(function (list) {
      var found = (list || []).filter(function (g) { return g.files && g.files[FILE]; })[0];
      if (found) return found.id;
      var f = {}; f[FILE] = { content: JSON.stringify(snapshot()) };
      return gh('POST', '/gists', token, { description: 'CCAR-F study progress (synced by the study site)', public: false, files: f }).then(function (g) { return g.id; });
    }).then(function (id) {
      rawSet(CFG, { token: token, gistId: id });
      return sync();
    }, function (err) { setStatus({ state: 'error', message: err.message }); throw err; });
  }
  function disconnect() { rawSet(CFG, null); setStatus({ state: 'off' }); }
  function fmt(ts) { try { return new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return ''; } }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mount(el) {
    if (!el) return;
    function paint() {
      var cfg = raw(CFG, null), st = status;
      if (!cfg) {
        el.innerHTML = '<p class="small">Saves your progress to a <b>secret Gist</b> in your GitHub account and keeps it in step automatically, so it follows you between browsers and devices.</p>' +
          '<ol class="small"><li><a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=CCAR-F%20study%20sync" target="_blank" rel="noopener">Create a GitHub token</a> with only the <code>gist</code> scope.</li><li>Paste it below and press Connect. Do the same on each device.</li></ol>' +
          '<div class="btn-row"><input type="password" id="sync-token" placeholder="ghp_…" autocomplete="off" style="flex:1;min-width:220px"><button class="btn primary" id="sync-connect">Connect</button></div>' +
          '<p class="small muted">The token is kept in this browser\'s local storage and is only sent to api.github.com. It is never included in exports. Use a token with just the gist scope.</p>' +
          (st.state === 'error' ? '<p class="small" style="color:var(--bad)">' + esc(st.message) + '</p>' : st.state === 'syncing' ? '<p class="small muted">Connecting…</p>' : '');
        el.querySelector('#sync-connect').onclick = function () {
          connect(el.querySelector('#sync-token').value).then(function (changed) { if (changed) location.reload(); }, function () {});
        };
        return;
      }
      var msg = st.state === 'syncing' ? 'Syncing…' : st.state === 'error' ? '<span style="color:var(--bad)">' + esc(st.message) + '</span>' : 'Synced' + (cfg.last ? ' ' + fmt(cfg.last) : '') + '.';
      el.innerHTML = '<p class="small"><span class="pill ok">On</span> Progress syncs automatically to <a href="https://gist.github.com/' + esc(cfg.gistId) + '" target="_blank" rel="noopener">your private Gist</a>. ' + msg + '</p>' +
        '<div class="btn-row"><button class="btn" id="sync-now">Sync now</button><button class="btn" id="sync-off">Turn off sync</button></div>';
      el.querySelector('#sync-now').onclick = function () { sync().then(function (changed) { if (changed) location.reload(); }); };
      el.querySelector('#sync-off').onclick = function () { if (confirm('Stop syncing in this browser? Your progress stays here and in the Gist.')) disconnect(); };
    }
    listeners.push(paint); paint();
  }
  window.CCARF_SYNC = { sync: sync, connect: connect, disconnect: disconnect, mount: mount, merge: merge, snapshot: snapshot };

  // Pull on page load. If other devices added data and you haven't touched this page yet, reload once to show it.
  if (raw(CFG, null)) {
    setStatus({ state: 'syncing' });
    sync().then(function (changed) {
      if (!changed || dirty) return;
      var g = 'ccarf-sync-reloaded', last = +(sessionStorage.getItem(g) || 0);
      if (Date.now() - last < 15000) return;
      sessionStorage.setItem(g, String(Date.now()));
      location.reload();
    });
    window.addEventListener('pagehide', function () {
      var cfg = raw(CFG, null);
      if (!cfg || !dirty) return;
      var f = {}; f[FILE] = { content: JSON.stringify(snapshot()) };
      try { fetch(API + '/gists/' + cfg.gistId, { method: 'PATCH', keepalive: true, headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json' }, body: JSON.stringify({ files: f }) }); } catch (e) {}
    });
  }

  var root = document.documentElement;
  var saved = get('theme', null);
  if (saved) root.setAttribute('data-theme', saved);

  function current() {
    return root.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-toggle');
    function paint() {
      if (!btn) return;
      var dark = current() === 'dark';
      btn.textContent = dark ? '☀' : '☾';
      btn.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
    }
    paint();
    if (btn) btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next); set('theme', next); paint();
    });

    var page = document.body.getAttribute('data-page') || location.pathname;
    document.querySelectorAll('input[data-task]').forEach(function (cb, i) {
      var k = 'task:' + page + ':' + i;
      cb.checked = !!get(k, false);
      cb.addEventListener('change', function () { set(k, cb.checked); });
    });

    document.querySelectorAll('[data-set-score]').forEach(function (el) {
      var s = get('set:' + el.getAttribute('data-set-score'), null);
      if (!s || s.best == null) return;
      el.textContent = 'Best ' + s.best + '/' + s.total;
      el.className = 'pill ' + (s.best / s.total >= 0.8 ? 'ok' : 'bad');
    });
  });
})();
