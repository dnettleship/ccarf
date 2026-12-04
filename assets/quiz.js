/* Quiz engine: practice sets (instant feedback), mock exam (timed, feedback on submit), progress page. */
(function () {
  var S = window.CCARF_STORE;
  var LETTERS = 'ABCD';
  var KIND = { docs: 'Docs', article: 'Article', example: 'Example', course: 'Course' };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function same(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) !== -1; }); }
  function letters(arr) { var l = arr.slice().sort().map(function (i) { return LETTERS[i]; }); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function fmtDate(ts) { try { return new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return ''; } }
  function domains() { return window.CCARF_DOMAINS || {}; }

  function readingHTML(q, root) {
    var h = '<ul class="reading">';
    if (q.see) h += '<li><span class="kind notes">Notes</span><a href="' + root + q.see.href + '">' + esc(q.see.label) + '</a></li>';
    (q.links || []).forEach(function (k) {
      var l = (window.CCARF_LINKS || {})[k];
      if (!l) return;
      h += '<li><span class="kind ' + l[0] + '">' + KIND[l[0]] + '</span><a href="' + l[2] + '" target="_blank" rel="noopener">' + esc(l[1]) + '</a></li>';
    });
    return h + '</ul>';
  }

  /* ---------- one question ---------- */
  function Question(q, num, opts) {
    this.q = q; this.num = num; this.mode = opts.mode; this.root = opts.root || '';
    this.onChange = opts.onChange || function () {};
    this.sel = []; this.revealed = false;
    this.el = this.render();
  }
  Question.prototype.multi = function () { return this.q.answer.length > 1; };
  Question.prototype.render = function () {
    var q = this.q, self = this;
    var el = document.createElement('article');
    el.className = 'q'; el.id = 'q' + this.num;
    var h = '<div class="q-top"><span class="q-num">' + (/^\d+$/.test(String(this.num)) ? 'Q' : '') + this.num + '</span>';
    if (q.tag) h += '<span class="pill">' + esc(q.tag) + '</span>';
    if (this.multi()) h += '<span class="pill accent">Choose ' + q.answer.length + '</span>';
    h += '</div>';
    if (q.scenario) h += '<p class="q-scenario"><b>' + esc(q.scenario.title) + '</b>' + (q.scenario.text ? '. ' + q.scenario.text : '') + '</p>';
    h += '<div class="q-stem">' + q.stem + '</div>';
    h += '<ul class="opts">' + q.options.map(function (o, i) {
      return '<li class="opt" data-i="' + i + '"><button type="button" aria-pressed="false"><span class="letter">' + LETTERS[i] + '</span><span class="txt">' + o + '</span></button><div class="fb"></div></li>';
    }).join('') + '</ul>';
    if (this.multi() && this.mode === 'practice') h += '<div class="check-row"><button type="button" class="btn primary check" disabled>Check answer</button><span class="muted small">Select ' + q.answer.length + ' options</span></div>';
    h += '<div class="verdict" role="status" aria-live="polite"></div><div class="explain"></div>';
    el.innerHTML = h;
    el.querySelectorAll('.opt button').forEach(function (b) {
      b.addEventListener('click', function () { self.pick(+b.parentNode.getAttribute('data-i')); });
    });
    var chk = el.querySelector('.check');
    if (chk) chk.addEventListener('click', function () { self.reveal(); self.onChange(self); });
    return el;
  };
  Question.prototype.pick = function (i) {
    if (this.revealed) return;
    if (this.multi()) {
      var k = this.sel.indexOf(i);
      if (k === -1) this.sel.push(i); else this.sel.splice(k, 1);
    } else {
      this.sel = [i];
    }
    this.paintSelection();
    if (!this.multi() && this.mode === 'practice') this.reveal();
    this.onChange(this);
  };
  Question.prototype.paintSelection = function () {
    var self = this;
    this.el.querySelectorAll('.opt').forEach(function (li) {
      var i = +li.getAttribute('data-i'), on = self.sel.indexOf(i) !== -1;
      li.classList.toggle('selected', on);
      li.querySelector('button').setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var chk = this.el.querySelector('.check');
    if (chk) chk.disabled = this.sel.length !== this.q.answer.length;
  };
  Question.prototype.isCorrect = function () { return same(this.sel, this.q.answer); };
  Question.prototype.reveal = function () {
    var q = this.q, self = this;
    this.revealed = true;
    var ok = this.isCorrect();
    this.el.querySelectorAll('.opt').forEach(function (li) {
      var i = +li.getAttribute('data-i');
      var isAns = q.answer.indexOf(i) !== -1, chosen = self.sel.indexOf(i) !== -1;
      li.classList.add('locked'); li.classList.remove('selected');
      li.classList.toggle('correct', isAns);
      li.classList.toggle('wrong', chosen && !isAns);
      li.classList.toggle('dim', !isAns && !chosen);
      var label = isAns ? (chosen ? '✓ Your answer is right: ' : '✓ Correct answer: ') : (chosen ? '✗ Why your choice is wrong: ' : 'Why not: ');
      li.querySelector('.fb').innerHTML = '<b>' + label + '</b>' + (q.fb && q.fb[i] ? q.fb[i] : '');
      li.querySelector('button').setAttribute('tabindex', '-1');
    });
    var chkRow = this.el.querySelector('.check-row');
    if (chkRow) chkRow.style.display = 'none';
    var v = this.el.querySelector('.verdict');
    if (!this.sel.length) { v.className = 'verdict show bad'; v.textContent = 'Not answered. The answer is ' + letters(q.answer) + '.'; }
    else if (ok) { v.className = 'verdict show ok'; v.textContent = '✓ Correct.'; }
    else { v.className = 'verdict show bad'; v.textContent = '✗ Not quite. The answer is ' + letters(q.answer) + '.'; }
    var ex = this.el.querySelector('.explain');
    ex.className = 'explain show';
    ex.innerHTML = (q.explain ? '<h4>Explanation</h4><p>' + q.explain + '</p>' : '') + '<h4>Read more</h4>' + readingHTML(q, this.root);
  };
  Question.prototype.restore = function (sel, revealed) {
    this.sel = (sel || []).slice();
    this.paintSelection();
    if (revealed) this.reveal();
  };

  /* ---------- header stats ---------- */
  function statsBar(head, qs, opts) {
    var answered = qs.filter(function (x) { return x.revealed; });
    var correct = answered.filter(function (x) { return x.isCorrect(); }).length;
    var total = qs.length;
    var h = '<div class="quiz-stats"><span>Answered <b>' + answered.length + '/' + total + '</b></span>' +
      '<span>Correct <b>' + correct + '</b></span><span>Accuracy <b>' + (answered.length ? pct(correct, answered.length) + '%' : '–') + '</b></span>' +
      (opts && opts.timer ? '<span class="timer">' + opts.timer + '</span>' : '') +
      (opts && opts.restart && answered.length ? '<button class="btn small restart" type="button" data-restart>Start again</button>' : '') +
      '</div><div class="progress" aria-hidden="true">';
    qs.forEach(function (x) {
      var c = x.revealed ? (x.isCorrect() ? 'ok' : 'bad') : (x.sel.length ? 'pending' : '');
      h += '<i class="' + c + '" style="width:' + (100 / total) + '%"></i>';
    });
    head.innerHTML = h + '</div>';
    return { answered: answered.length, correct: correct, total: total };
  }

  /* ---------- practice set ---------- */
  function practice(setId, root) {
    var data = (window.CCARF_SETS || {})[setId];
    var mount = document.getElementById('quiz');
    var head = document.getElementById('quiz-head');
    var summary = document.getElementById('quiz-summary');
    if (!data) { mount.textContent = 'Question data failed to load.'; return; }
    var key = 'set:' + setId;
    var state = S.get(key, { answers: {}, history: [] });
    state.answers = state.answers || {}; state.history = state.history || [];
    var qs = [];

    function save() {
      state.total = qs.length;
      state.answers = {};
      qs.forEach(function (x, i) { if (x.revealed) state.answers[i] = { sel: x.sel, ok: x.isCorrect() }; });
      state.updated = Date.now();
      S.set(key, state);
    }
    function update(changed) {
      var st = statsBar(head, qs, { restart: true });
      if (changed && changed.revealed) {
        save();
        if (st.answered === st.total && !state.completedThisRound) {
          state.completedThisRound = true;
          state.last = st.correct;
          state.best = Math.max(state.best || 0, st.correct);
          var by = {};
          qs.forEach(function (x) { var d = x.q.domain || data.domain; by[d] = by[d] || { c: 0, t: 0 }; by[d].t++; if (x.isCorrect()) by[d].c++; });
          state.history.push({ at: Date.now(), score: st.correct, total: st.total, by: by });
          save();
        }
      }
      renderSummary(st);
    }
    function renderSummary(st) {
      if (st.answered < st.total) { summary.innerHTML = ''; return; }
      var wrong = qs.filter(function (x) { return !x.isCorrect(); }).length;
      var p = pct(st.correct, st.total);
      summary.innerHTML = '<div class="summary"><div class="big">' + st.correct + '/' + st.total + ' <span class="muted" style="font-size:1rem">(' + p + '%)</span></div>' +
        '<p>' + (p >= 80 ? 'Strong result. Re-take this set in a week to make it stick.' : 'Below the 80% target. Read the explanation and notes link for each red question, then retry the incorrect ones.') + '</p>' +
        '<p class="small muted">Best: ' + (state.best != null ? state.best + '/' + st.total : '–') + ' · Attempts completed: ' + state.history.length + '</p>' +
        '<div class="btn-row">' + (wrong ? '<button class="btn primary" id="retry-wrong">Retry the ' + wrong + ' incorrect</button>' : '') +
        '<button class="btn" id="reset-set">Start the set again</button>' + (data.next ? '<a class="btn" href="' + data.next + '">Next set →</a>' : '') + '</div></div>';
      var rw = document.getElementById('retry-wrong');
      if (rw) rw.onclick = function () { rebuild(function (x) { return x.isCorrect(); }); };
      document.getElementById('reset-set').onclick = function () { rebuild(function () { return false; }); };
    }
    function rebuild(keep) {
      var kept = {};
      qs.forEach(function (x, i) { if (keep(x)) kept[i] = { sel: x.sel, ok: true }; });
      state.answers = kept; state.completedThisRound = false; S.set(key, state);
      build();
      var first = qs.filter(function (x) { return !x.revealed; })[0];
      if (first) first.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function build() {
      mount.innerHTML = ''; qs = [];
      data.questions.forEach(function (q, i) {
        var x = new Question(q, q.n || i + 1, { mode: 'practice', root: root, onChange: update });
        var a = state.answers[i];
        if (a) x.restore(a.sel, true);
        qs.push(x); mount.appendChild(x.el);
      });
      var st = statsBar(head, qs, { restart: true });
      state.completedThisRound = st.answered === st.total;
      renderSummary(st);
    }
    head.addEventListener('click', function (e) {
      if (!e.target.closest('[data-restart]')) return;
      if (!confirm('Clear your answers to this set and start again? Your best score and attempt history are kept.')) return;
      rebuild(function () { return false; });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    build();
  }

  /* ---------- mock exam ---------- */
  var MOCK_PLAN = { d1: 16, d2: 11, d3: 12, d4: 12, d5: 9 };
  var MOCK_MIN = 120;
  function allQuestions() {
    var out = [];
    Object.keys(window.CCARF_SETS || {}).forEach(function (sid) {
      window.CCARF_SETS[sid].questions.forEach(function (q, i) { out.push({ sid: sid, i: i, d: q.domain }); });
    });
    return out;
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lookup(ref) { var s = window.CCARF_SETS[ref[0]]; return s && s.questions[ref[1]]; }

  function mock(root) {
    var mount = document.getElementById('quiz'), head = document.getElementById('quiz-head'), summary = document.getElementById('quiz-summary'), intro = document.getElementById('mock-intro');
    var cur = S.get('mock:current', null), qs = [], tick = null;

    function showIntro() {
      head.innerHTML = ''; mount.innerHTML = ''; summary.innerHTML = '';
      intro.style.display = '';
      renderHistory(document.getElementById('mock-history'));
    }
    function start() {
      var pool = allQuestions(), items = [];
      Object.keys(MOCK_PLAN).forEach(function (d) {
        shuffle(pool.filter(function (x) { return x.d === d; })).slice(0, MOCK_PLAN[d]).forEach(function (x) { items.push([x.sid, x.i]); });
      });
      // Grouped by domain like the real exam (all D1, then D2, ...); shuffled within each domain.
      cur = { items: items, answers: {}, started: Date.now(), submitted: false, grouped: true };
      S.set('mock:current', cur);
      run();
    }
    function remaining() { return Math.max(0, cur.started + MOCK_MIN * 60000 - Date.now()); }
    function clock() { var r = remaining(), m = Math.floor(r / 60000), s = Math.floor(r % 60000 / 1000); return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
    function paintHead() {
      if (cur.submitted) { statsBar(head, qs); return; }
      var answered = qs.filter(function (x) { return x.sel.length; }).length;
      var r = remaining();
      head.innerHTML = '<div class="quiz-stats"><span>Answered <b>' + answered + '/' + qs.length + '</b></span><span class="muted">Feedback appears when you submit</span>' +
        '<span class="timer' + (r < 600000 ? ' low' : '') + '">⏱ ' + clock() + '</span></div>' + sectionNav() + '<div class="progress" aria-hidden="true">' +
        qs.map(function (x) { return '<i class="' + (x.sel.length ? 'pending' : '') + '" style="width:' + (100 / qs.length) + '%"></i>'; }).join('') + '</div>';
    }
    function sectionNav() {
      var D = domains(), order = [], seen = {};
      qs.forEach(function (x) { var d = x.q.domain; if (!seen[d]) { seen[d] = { a: 0, t: 0 }; order.push(d); } seen[d].t++; if (x.sel.length) seen[d].a++; });
      return '<nav class="mock-sections" aria-label="Exam sections">' + order.map(function (d) {
        var c = seen[d], done = c.a === c.t;
        return '<a href="#mock-' + d + '" class="pill' + (done ? ' accent' : '') + '">' + esc((D[d] || {}).short || d) + ' <b>' + c.a + '/' + c.t + '</b></a>';
      }).join('') + '</nav>';
    }
    function run() {
      intro.style.display = 'none'; mount.innerHTML = ''; qs = [];
      var D = domains(), counts = {}, order = [], lastD = null, sec = 0;
      cur.items.forEach(function (ref) { var q = lookup(ref); if (!q) return; if (!(q.domain in counts)) { counts[q.domain] = 0; order.push(q.domain); } counts[q.domain]++; });
      cur.items.forEach(function (ref, n) {
        var q = lookup(ref); if (!q) return;
        if (q.domain !== lastD) {
          lastD = q.domain; sec++;
          var h = document.createElement('div');
          h.className = 'mock-section'; if (cur.grouped) h.id = 'mock-' + q.domain;
          h.innerHTML = '<span class="muted small">Section ' + sec + ' of ' + order.length + '</span><h2>' + esc((D[q.domain] || {}).name || q.domain) + '</h2><span class="muted small">' + counts[q.domain] + ' questions</span>';
          if (cur.grouped) mount.appendChild(h);
        }
        var x = new Question(q, n + 1, {
          mode: 'exam', root: root, onChange: function () {
            cur.answers[n] = x.sel.slice(); S.set('mock:current', cur); paintHead();
          }
        });
        x.restore(cur.answers[n] || [], cur.submitted);
        qs.push(x); mount.appendChild(x.el);
      });
      if (cur.submitted) { paintHead(); results(); return; }
      summary.innerHTML = '<div class="summary"><p>Submit when you are done. Unanswered questions count as wrong.</p><div class="btn-row"><button class="btn primary" id="submit-mock">Submit exam</button><button class="btn" id="abandon-mock">Abandon</button></div></div>';
      document.getElementById('submit-mock').onclick = function () {
        var left = qs.filter(function (x) { return !x.sel.length; }).length;
        if (left && !confirm(left + ' question(s) unanswered. Submit anyway?')) return;
        submit();
      };
      document.getElementById('abandon-mock').onclick = function () {
        if (!confirm('Abandon this mock? Your answers will be discarded.')) return;
        clearInterval(tick); S.remove('mock:current'); cur = null; showIntro();
      };
      paintHead();
      clearInterval(tick);
      tick = setInterval(function () { if (remaining() <= 0) { submit(); } else paintHead(); }, 1000);
    }
    function submit() {
      clearInterval(tick);
      cur.submitted = true; cur.finished = Date.now();
      qs.forEach(function (x) { x.reveal(); });
      var by = {};
      qs.forEach(function (x) { var d = x.q.domain; by[d] = by[d] || { c: 0, t: 0 }; by[d].t++; if (x.isCorrect()) by[d].c++; });
      var score = qs.filter(function (x) { return x.isCorrect(); }).length;
      cur.result = { score: score, total: qs.length, by: by };
      S.set('mock:current', cur);
      var hist = S.get('mock:history', []);
      hist.push({ at: cur.finished, score: score, total: qs.length, by: by, mins: Math.round((cur.finished - cur.started) / 60000) });
      S.set('mock:history', hist);
      paintHead(); results();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function results() {
      var r = cur.result || { score: 0, total: qs.length, by: {} };
      var scaled = Math.round(100 + 900 * r.score / r.total);
      var D = domains();
      var rows = Object.keys(D).map(function (d) {
        var b = r.by[d] || { c: 0, t: 0 }, p = pct(b.c, b.t);
        return '<div class="row"><span>' + esc(D[d].short) + '</span><div class="bar-meter"><i style="width:' + p + '%;background:' + (p >= 80 ? 'var(--ok)' : p >= 65 ? 'var(--warn)' : 'var(--bad)') + '"></i></div><b>' + b.c + '/' + b.t + '</b></div>';
      }).join('');
      var html = '<div class="summary"><div class="big">' + r.score + '/' + r.total + ' <span class="muted" style="font-size:1rem">(' + pct(r.score, r.total) + '% · about ' + scaled + ' on a 100–1000 scale; the pass mark is a scaled 720)</span></div>' +
        '<p class="small muted">The real exam converts scores using its own method. This rough linear estimate is only a guide.</p>' +
        '<div class="dom-break">' + rows + '</div><p>Scroll down to review every question with full feedback and reading links.</p>' +
        '<div class="btn-row"><button class="btn primary new-mock">Start a new mock</button><a class="btn" href="../progress.html">See all progress</a></div></div>';
      var top = document.getElementById('mock-result');
      top.innerHTML = html; summary.innerHTML = html;
      document.querySelectorAll('.new-mock').forEach(function (b) { b.onclick = function () { S.remove('mock:current'); top.innerHTML = ''; start(); window.scrollTo({ top: 0 }); }; });
    }
    document.getElementById('start-mock').onclick = start;
    if (cur && cur.items) run(); else showIntro();
  }

  function renderAttempts(el, attempts, D) {
    if (!el) return;
    if (!attempts.length) { el.innerHTML = '<p class="muted">No practice sets completed yet. Each time you finish a set, the run is added here.</p>'; return; }
    attempts.sort(function (a, b) { return b.h.at - a.h.at; });
    el.innerHTML = '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Set</th><th>Score</th>' + Object.keys(D).map(function (d) { return '<th>' + d.toUpperCase() + '</th>'; }).join('') + '</tr></thead><tbody>' +
      attempts.map(function (x) {
        var h = x.h, p = pct(h.score, h.total);
        return '<tr><td class="small">' + fmtDate(h.at) + '</td><td><a href="practice/' + x.set.href + '">' + esc(x.set.title) + '</a></td><td><span class="pill ' + (p >= 80 ? 'ok' : 'bad') + '">' + h.score + '/' + h.total + '</span> ' + p + '%</td>' +
          Object.keys(D).map(function (d) { var b = (h.by || {})[d]; return '<td>' + (b ? b.c + '/' + b.t : '') + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  function renderHistory(el) {
    if (!el) return;
    var hist = S.get('mock:history', []);
    if (!hist.length) { el.innerHTML = '<p class="muted">No mock exams taken yet.</p>'; return; }
    var D = domains();
    el.innerHTML = '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Score</th>' + Object.keys(D).map(function (d) { return '<th>' + d.toUpperCase() + '</th>'; }).join('') + '<th>Time</th></tr></thead><tbody>' +
      hist.slice().reverse().map(function (h) {
        return '<tr><td>' + fmtDate(h.at) + '</td><td><b>' + h.score + '/' + h.total + '</b> (' + pct(h.score, h.total) + '%)</td>' +
          Object.keys(D).map(function (d) { var b = (h.by || {})[d] || { c: 0, t: 0 }; return '<td>' + b.c + '/' + b.t + '</td>'; }).join('') + '<td>' + (h.mins != null ? h.mins + ' min' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ---------- progress page ---------- */
  function progress() {
    var idx = window.CCARF_SET_INDEX || [], D = domains();
    var agg = {}, attempts = []; Object.keys(D).forEach(function (d) { agg[d] = { c: 0, a: 0 }; });
    var rows = idx.map(function (s) {
      var st = S.get('set:' + s.id, null) || {};
      var ans = st.answers || {}, a = 0, c = 0;
      Object.keys(ans).forEach(function (k) {
        a++; if (ans[k].ok) c++;
        var d = (s.qdomains || [])[k] || s.domain;
        if (agg[d]) { agg[d].a++; if (ans[k].ok) agg[d].c++; }
      });
      var last = st.history && st.history.length ? st.history[st.history.length - 1] : null;
      if (!a && last && last.by) Object.keys(last.by).forEach(function (d) { if (agg[d]) { agg[d].a += last.by[d].t; agg[d].c += last.by[d].c; } });
      (st.history || []).forEach(function (h) { attempts.push({ set: s, h: h }); });
      return '<tr><td><a href="practice/' + s.href + '">' + esc(s.title) + '</a></td><td>' + a + '/' + s.count + '</td><td>' + (a ? pct(c, a) + '%' : '–') + '</td><td>' + (st.best != null ? '<span class="pill ' + (st.best / s.count >= 0.8 ? 'ok' : 'bad') + '">' + st.best + '/' + s.count + '</span>' : '–') + '</td><td class="small muted">' + (last ? fmtDate(last.at) : '') + '</td></tr>';
    }).join('');
    document.getElementById('set-table').innerHTML = '<div class="table-wrap"><table><thead><tr><th>Set</th><th>Answered</th><th>Accuracy</th><th>Best full run</th><th>Last completed</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    document.getElementById('domain-bars').innerHTML = Object.keys(D).map(function (d) {
      var g = agg[d], p = pct(g.c, g.a);
      return '<div class="row"><span>' + esc(D[d].short) + ' <span class="muted small">(' + D[d].w + '%)</span></span><div class="bar-meter"><i style="width:' + (g.a ? p : 0) + '%;background:' + (p >= 80 ? 'var(--ok)' : p >= 65 ? 'var(--warn)' : 'var(--bad)') + '"></i></div><b>' + (g.a ? p + '%' : '–') + '</b></div>';
    }).join('');
    renderHistory(document.getElementById('mock-history'));
    renderAttempts(document.getElementById('attempt-history'), attempts, D);
    if (window.CCARF_SYNC) CCARF_SYNC.mount(document.getElementById('sync-box'));

    var notes = document.getElementById('weak-notes');
    notes.value = S.get('notes', '');
    notes.addEventListener('input', function () { S.set('notes', notes.value); });
    var date = document.getElementById('exam-date');
    date.value = S.get('examDate', '');
    date.addEventListener('change', function () { S.set('examDate', date.value); countdown(); });
    function countdown() {
      var el = document.getElementById('countdown');
      if (!date.value) { el.textContent = ''; return; }
      var days = Math.ceil((new Date(date.value + 'T09:00:00') - Date.now()) / 86400000);
      el.textContent = days > 0 ? days + ' days to go' : days === 0 ? 'Exam day. Good luck!' : 'Exam date has passed';
    }
    countdown();

    document.getElementById('export-progress').onclick = function () {
      var out = {}; S.keys().forEach(function (k) { out[k] = S.get(k, null); });
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ccarf-progress.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    document.getElementById('import-progress').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (t) {
        try { var o = JSON.parse(t); Object.keys(o).forEach(function (k) { S.set(k, o[k]); }); location.reload(); }
        catch (err) { alert('That file is not a valid progress export.'); }
      });
    };
    document.getElementById('reset-progress').onclick = function () {
      if (!confirm('Delete all saved answers, scores, mock history, notes and checklist ticks in this browser? This cannot be undone.')) return;
      S.keys().forEach(function (k) { if (k !== 'theme') S.remove(k); });
      location.reload();
    };
  }

  window.CCARF = { practice: practice, mock: mock, progress: progress };
})();
