/* Shared helpers: local storage, theme toggle, checklists, score badges. */
(function () {
  var P = 'ccarf:';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} }
  function remove(k) { try { localStorage.removeItem(P + k); } catch (e) {} }
  function keys() { try { return Object.keys(localStorage).filter(function (k) { return k.indexOf(P) === 0; }).map(function (k) { return k.slice(P.length); }); } catch (e) { return []; } }
  window.CCARF_STORE = { get: get, set: set, remove: remove, keys: keys };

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
