/* The builder page (build.html?base=<id>): a big case photo, one step open at a time, a live total with the ship
   date and warranty, estimated fps that follow the graphics card and processor, swaps with Undo, and the build in the URL. */
document.addEventListener('DOMContentLoaded', function () {
  var B = RD.B, D = RD.D, $ = RD.$, $$ = RD.$$, esc = RD.esc, q = new URLSearchParams(location.search);
  var b = B.base(q.get('base') || 'nova') || B.base('nova');
  var sel = B.parse(b, q);
  var res = +q.get('res'); if (!RD.resIdx.hasOwnProperty(res)) res = B.tier(sel) || 1080;
  var play = q.get('play'); if (!D.games.some(function (g) { return g.k === play; })) play = '';
  var editId = q.get('edit'), editLine = editId && RD.cart.get(editId);
  if (!editLine || !editLine.snap) editId = null;
  var open = q.get('step') || 'cpu', showAll = {}, gpuGroup = B.tier(sel) || res, undo = null, note = {};
  var STEPS = B.steps;

  function fmtD(n) { n = Math.round(n); return n === 0 ? '' : (n > 0 ? '+' : '−') + '$' + Math.abs(n).toLocaleString('en-AU'); }
  function total(s) { return B.total(b, s || sel); }
  function ship() { return RD.ship({ ship: 'bld' }); }
  function partName(k, id) { var o = B.opt(k, id); return o ? o.n : ''; }
  function pick(k) { return STEPS.filter(function (s) { return s.k === k; })[0]; }
  function summary(k) {
    if (k === 'acc') return sel.acc.length ? sel.acc.length + (sel.acc.length === 1 ? ' item' : ' items') : 'None';
    if (k === 'os' && !sel.os) return 'Choose one';
    if (k === 'gpu') return B.gpuShort(sel.gpu) || partName('gpu', sel.gpu);
    return partName(k, sel[k]);
  }

  /* ---------- page frame ---------- */
  document.title = b.name + ' custom build | Radium concept demo';
  var pair = b.pair && B.base(b.pair);
  $('#bld').innerHTML =
    '<div class="bimg"><div class="w case"><img id="bimg" src="' + b.img + '?width=1100" alt="' + esc(b.name) + ' case" fetchpriority="high"></div>' +
    (pair ? '<div class="cols" role="group" aria-label="Case colour">' + [b, pair].sort(function (x) { return x.col === 'black' ? -1 : 1; }).map(function (x) {
      return '<a class="colb" href="build.html?' + esc(B.query(x, carry(x))) + '" data-col="' + x.id + '" aria-current="' + (x === b) + '"><i class="' + x.col + '"></i>' + (x.col === 'white' ? 'White' : 'Black') + '</a>';
    }).join('') + '</div>' : '') + '</div>' +
    '<aside class="bside" aria-label="Your build">' +
      '<p class="kind">Custom gaming PC</p><h1>' + esc(b.name) + '</h1>' +
      '<div class="pr"><b data-total></b><span>Includes GST</span></div><p class="ap" data-ap></p>' + RD.rating() +
      '<div class="facts"><p>' + RD.icon('truck') + '<span data-ship></span></p><p>' + RD.icon('shield') + '<span>3-year warranty, parts and labour</span></p></div>' +
      '<div class="dt buyd"><button class="btn add" type="button" data-add></button><button class="why" type="button" data-why data-step="os" hidden></button>' +
        '<button class="tlink share" type="button" data-share>Save and share this build</button></div>' +
      '<section class="blk fpsb" aria-labelledby="fps-h"><h2 id="fps-h">Estimated fps</h2><div class="seg" role="group" aria-label="Screen">' + [1080, 1440, 2160].map(function (r) {
        return '<button type="button" data-res="' + r + '" aria-pressed="false">' + RD.resName[r] + '</button>'; }).join('') + '</div><div class="fpsg" data-fps></div>' +
        '<p class="fnote">High settings. Radium’s estimates for this graphics card and processor.</p></section>' +
      '<section class="blk dt" aria-labelledby="yb-h"><h2 id="yb-h">Your build</h2><ul class="parts" data-parts></ul></section>' +
    '</aside>' +
    '<div class="steps" id="steps"></div>';
  $('#bbar').innerHTML = '<div class="r1"><div class="tt"><b data-total></b><button class="ysum" type="button" aria-expanded="false" aria-controls="bsum">Your build' + RD.icon('chev') + '</button></div>' +
    '<button class="btn" type="button" data-add></button></div><p class="r2" data-bar2></p>';
  $('#bsum').innerHTML = '<div class="sheet-h"><h2>Your build</h2><button class="ib" type="button" data-close aria-label="Close">' + RD.icon('close') + '</button></div>' +
    '<div class="fb"><ul class="parts" data-parts></ul></div><div class="ff"><b data-total></b><button class="btn ghost" type="button" data-share>Share</button></div>';

  /* keep picks when switching case colour */
  function carry(nb) {
    var s = B.defaults(nb);
    STEPS.forEach(function (st) {
      if (st.multi) { s[st.k] = sel[st.k].slice(); return; }
      var v = sel[st.k];
      if (st.k === 'os') { s.os = v; return; }
      if (v && v !== b.def[st.k] && B.opts(nb, st.k).some(function (o) { return o.id === v; })) s[st.k] = v;
    });
    return B.parse(nb, new URLSearchParams(B.query(nb, s)));
  }

  /* ---------- steps ---------- */
  function visible(k) {
    var all = B.opts(b, k).filter(function (o) { return B.compatible(b, sel, k, o); });
    if (k === 'gpu') return all.filter(function (o) { return o.t === gpuGroup; }).sort(function (x, y) { return B.val(b, k, x.id) - B.val(b, k, y.id); });
    all.sort(function (x, y) { return B.val(b, k, x.id) - B.val(b, k, y.id); });
    if (showAll[k] || all.length <= 5) return all;
    var keep = [sel[k], b.def[k]].concat(B.pop[k] || []).concat(k === 'acc' ? sel.acc : []);
    var few = all.filter(function (o) { return keep.indexOf(o.id) > -1; });
    return few.length < all.length ? few : all;
  }
  function optRow(k, o) {
    var st = pick(k), on = st.multi ? sel[k].indexOf(o.id) > -1 : sel[k] === o.id;
    var r = B.apply(b, sel, k, o.id), d = total(r.sel) - total(), sub = o.sub || '';
    if (r.changed.length && !on) {
      var cost = r.changed.reduce(function (s2, c) { return s2 + B.val(b, c, r.sel[c]) - B.val(b, c, sel[c]); }, 0), what;
      if (k === 'gpu') what = 'Needs ' + B.opt('psu', r.sel.psu).w + 'W power; we’ll switch it';
      else if (r.changed.indexOf('mb') > -1) what = 'Needs an ' + o.s + ' board' + (r.changed.indexOf('ram') > -1 ? ' and ' + o.m : '') + '; we’ll switch ' + (r.changed.length > 1 ? 'them' : 'it');
      else what = 'Needs ' + B.opt('ram', r.sel.ram).m + ' memory; we’ll switch it';
      sub = what + (Math.round(cost) ? ' (' + fmtD(cost) + ')' : '') + '.';
    }
    if (k === 'gpu' && o.ref && B.fps({ gpu: o.id, cpu: sel.cpu }, gpuGroup)) { var f = B.fps({ gpu: o.id, cpu: sel.cpu }, gpuGroup), gk = play || 'fn'; sub = sub || f[gk] + ' fps in ' + D.games.filter(function (g) { return g.k === gk; })[0].name + ', estimated'; }
    var img = o.img ? '<span class="gi"><img src="' + o.img + '" alt="" loading="lazy"></span>' : '';
    var price = on && !st.multi ? 'Included' : fmtD(d) || (st.multi ? '' : 'Included');
    if (k === 'grill' && o.n === 3 && RD.sale() && !on) price = 'Free';
    return '<button class="or' + (st.multi ? ' ck' : '') + '" type="button" data-k="' + k + '" data-o="' + o.id + '" aria-pressed="' + on + '">' +
      '<span class="rd" aria-hidden="true"></span>' + img + '<span class="t1"><b>' + esc(o.n) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</span><span class="t2">' + price + '</span></button>';
  }
  function stepHtml(st, i) {
    var k = st.k, isOpen = open === k, all = B.opts(b, k).filter(function (o) { return B.compatible(b, sel, k, o); }), vis = visible(k);
    var body = '';
    if (isOpen) {
      if (note[k]) body += '<p class="swap" role="status">' + esc(note[k]) + ' <button class="tlink" type="button" data-undo>Undo</button></p>';
      if (k === 'gpu') body += '<div class="seg" role="group" aria-label="Made for">' + [1080, 1440, 2160].map(function (r) {
        return '<button type="button" data-gg="' + r + '" aria-pressed="' + (gpuGroup === r) + '">' + RD.resName[r] + '</button>'; }).join('') + '</div>';
      body += '<div class="ol" role="group" aria-label="' + st.label + '">' + vis.map(function (o) { return optRow(k, o); }).join('') + '</div>';
      if (k === 'gpu') { var none = B.opts(b, 'gpu').filter(function (o) { return o.id === 'none'; })[0]; if (none) body += '<div class="ol" style="margin-top:10px">' + optRow('gpu', none) + '</div>'; }
      else if (vis.length < all.length) body += '<button class="tlink allb" type="button" data-all="' + k + '">Show all (' + all.length + ')</button>';
      var nx = STEPS[i + 1];
      body += nx ? '<button class="btn ghost nxt" type="button" data-step="' + nx.k + '">Next: ' + nx.label.toLowerCase() + '</button>' : '<button class="btn ghost nxt" type="button" data-step="">Done</button>';
    }
    return '<div class="st' + (isOpen ? ' on' : '') + '" id="st-' + k + '"><button class="sth" type="button" data-step="' + (isOpen ? '' : k) + '" aria-expanded="' + isOpen + '" aria-controls="sp-' + k + '">' +
      '<span class="stl">' + st.label + '</span><span class="stv' + (k === 'os' && !sel.os ? ' need' : '') + '">' + esc(summary(k)) + '</span>' + RD.icon('chev') + '</button>' +
      '<div class="stp" id="sp-' + k + '"' + (isOpen ? '' : ' hidden') + '>' + body + '</div></div>';
  }

  /* ---------- render ---------- */
  function partsList() {
    return STEPS.map(function (st) {
      var k = st.k, ids = st.multi ? sel[k] : [sel[k]];
      if (st.multi && !ids.length) return '';
      return ids.map(function (id) {
        var name = id ? partName(k, id) : 'Not chosen yet', dv = st.multi ? B.val(b, k, id) : B.val(b, k, id) - B.val(b, k, b.def[k]);
        return '<li><span class="pl">' + st.label + '</span><span class="pn' + (id ? '' : ' need') + '">' + esc(name) + '</span><span class="pdx">' + (id ? fmtD(dv) : '') + '</span></li>';
      }).join('');
    }).join('') + (b.cs ? '<li><span class="pl">Case</span><span class="pn">' + esc(b.cs) + '</span><span class="pdx"></span></li>' : '');
  }
  function url() {
    var u = B.query(b, sel, { res: res !== (B.tier(b.def) || 1080) ? res : '', play: play, edit: editId });
    history.replaceState(null, '', 'build.html?' + u);
    return location.href;
  }
  function render(keepFocus) {
    var t = total(), sh = ship(), done = !!sel.os;
    $$('[data-total]').forEach(function (e) { e.textContent = RD.fmt(t); });
    $('[data-ap]').textContent = 'or 4 payments of ' + RD.money(Math.round(t / 4 * 100) / 100) + ' with Afterpay';
    $('[data-ship]').textContent = 'Usually ships in 10–15 business days, ' + sh.range.replace('Usually ships ', '');
    $$('[data-add]').forEach(function (a) { a.textContent = editId ? 'Update cart' : 'Add to cart'; a.disabled = !done; a.setAttribute('aria-describedby', done ? '' : 'why'); });
    var why = $('[data-why]'); why.hidden = done; why.id = 'why'; why.textContent = 'Choose Windows to finish your build';
    var bar = $('[data-bar2]');
    bar.innerHTML = done ? esc(sh.range.replace('Usually ships', 'Ships')) + ', 3-year warranty' : '<button class="tlink" type="button" data-step="os">Choose Windows to finish your build</button>';
    $$('[data-res]').forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.res === res); });
    var f = B.fps(sel, res), games = D.games.slice().sort(function (x, y) { return (y.k === play) - (x.k === play); });
    $('[data-fps]').innerHTML = f ? games.map(function (g) { return '<div><b>' + f[g.k] + '</b><span>' + g.name + '</span></div>'; }).join('') : '<p class="fnote" style="grid-column:1/-1">Add a graphics card to see estimated fps.</p>';
    $$('[data-parts]').forEach(function (u) { u.innerHTML = partsList(); });
    $$('[data-col]').forEach(function (a) { var x = B.base(a.dataset.col); if (x !== b) a.href = 'build.html?' + B.query(x, carry(x)); });
    $('#steps').innerHTML = '<h2 class="sr">Choose your parts</h2>' + STEPS.map(stepHtml).join('') + '<p class="help">Not sure? <a class="link" href="quiz.html">Help me choose</a></p><div class="talkw">' + RD.talk() + '</div>';
    url();
    if (keepFocus) { var el = $(keepFocus); if (el) el.focus({ preventScroll: true }); }
  }

  function choose(k, id) {
    var prev = JSON.parse(JSON.stringify(sel)), r = B.apply(b, sel, k, id);
    sel = r.sel; note = {};
    if (k === 'gpu') gpuGroup = B.opt('gpu', id).t || gpuGroup;
    if (r.changed.length) {
      var msg = 'Switched ' + r.changed.map(function (c) { return pick(c).label.toLowerCase() + ' to ' + partName(c, sel[c]); }).join(' and ') + ' to fit.';
      note[k] = msg;
      undo = function () { sel = prev; note = {}; undo = null; render('[data-k="' + k + '"][aria-pressed="true"]'); RD.toast('Change undone'); };
      RD.toast(r.changed.map(function (c) { return pick(c).label; }).join(' and ') + ' switched to fit', function () { if (undo) undo(); });
    } else undo = null;
    render('[data-k="' + k + '"][data-o="' + id + '"]');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var x;
    if ((x = e.target.closest('[data-o]'))) { choose(x.dataset.k, x.dataset.o); return; }
    if ((x = e.target.closest('[data-step]'))) {
      var k = x.dataset.step; open = k; note = {}; if (k === 'gpu') gpuGroup = B.tier(sel) || res;
      if (k) RD.close(true);
      render(k ? '#st-' + k + ' .sth' : null);
      if (k) { var el = $('#st-' + k); if (el && el.getBoundingClientRect().top < 70) el.scrollIntoView(); if (el && el.getBoundingClientRect().top > innerHeight - 200) el.scrollIntoView(); }
      return;
    }
    if ((x = e.target.closest('[data-gg]'))) { gpuGroup = +x.dataset.gg; render('[data-gg="' + gpuGroup + '"]'); return; }
    if ((x = e.target.closest('[data-all]'))) { showAll[x.dataset.all] = 1; render('[data-all]'); return; }
    if (e.target.closest('[data-undo]')) { if (undo) undo(); return; }
    if ((x = e.target.closest('[data-res]'))) { res = +x.dataset.res; render('[data-res="' + res + '"]'); return; }
    if (e.target.closest('[data-share]')) {
      var link = url();
      try { navigator.clipboard.writeText(link).then(function () { RD.toast('Link copied. Anyone with it sees this build.'); }, function () { RD.toast('Copy this page’s address to share the build'); }); } catch (er) { RD.toast('Copy this page’s address to share the build'); }
      return;
    }
    if (e.target.closest('.ysum')) { var on = !$('#bsum').classList.contains('on'); if (on) RD.open('bsum'); else RD.close(); $('.ysum').setAttribute('aria-expanded', on); return; }
    if ((x = e.target.closest('[data-add]')) && !x.disabled) {
      var parts = [];
      STEPS.forEach(function (st) { (st.multi ? sel[st.k] : [sel[st.k]]).forEach(function (id) { if (id && id !== 'none') parts.push(partName(st.k, id)); }); });
      if (b.cs) parts.unshift(b.cs);
      var snap = { name: b.name, img: b.img, total: total(), parts: parts, q: B.query(b, sel) };
      if (editId && RD.cart.get(editId)) RD.cart.update(editId, sel, snap); else RD.cart.add('build:' + b.id, JSON.parse(JSON.stringify(sel)), snap);
      RD.openCart();
    }
  });
  document.addEventListener('rd:sale', function () { render(); });
  render();
  if (q.get('step')) { var s0 = $('#st-' + open); if (s0) s0.scrollIntoView(); }
});
