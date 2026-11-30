/* Case sizes in mm, width x height x depth (concept figures). */
function RD_DIMS(cs) {
  var t = [['NR200', '185 × 292 × 376'], ['Terra', '128 × 217 × 338'], ['Fractal North', '215 × 469 × 447'], ['AP202', '205 × 461 × 350'],
    ['Antec C8', '240 × 485 × 464'], ['Flux', '220 × 492 × 457'], ['DLM 22', '220 × 430 × 400'], ['CG330', '210 × 455 × 410'],
    ['Focal', '205 × 395 × 400'], ['Athena', '220 × 440 × 410'], ['GC10M', '210 × 420 × 400'], ['Kudan', '210 × 410 × 395'], ['Talos', '215 × 480 × 440']];
  for (var i = 0; i < t.length; i++) if (String(cs).indexOf(t[i][0]) > -1) return t[i][1] + ' mm';
  return '210 × 430 × 400 mm';
}
/* PC product page (gaming and workstation), Flagship look.
   Gallery of the PC's own listing photos (build video, if any, as the last tab); name and price with room; Afterpay;
   one key-spec block; estimated fps with a screen switch; upgrades, theme packs and fan grills as full-width rows;
   complete your setup (real gear); what's in the price; specs that follow your choices; step up or down;
   delivery and warranty answers; a sticky buy bar; edit from cart. */
document.addEventListener('DOMContentLoaded', function () {
  var D = RD.D, $ = RD.$, $$ = RD.$$, esc = RD.esc;
  var box = $('#pdp');
  var id = RD.param('id') || 'talos-prime';
  if (RD.item(id)) { location.replace('item.html?id=' + encodeURIComponent(id)); return; }
  var p = RD.find(id);
  if (!p) {
    box.innerHTML = '<div class="miss"><h1 class="h2">We couldn’t find that PC</h1><a class="btn" href="gaming-pcs.html">Shop gaming PCs</a></div>';
    return;
  }
  var ws = p.type === 'w';
  document.title = p.name + ' | Radium concept demo';
  if (ws) RD.setHere('ws');

  var editId = RD.param('edit'), editLine = editId && RD.cart.get(editId);
  var sel = editLine && editLine.pid === p.id ? JSON.parse(JSON.stringify(editLine.sel)) : RD.defaults(p);
  if (!editLine || editLine.pid !== p.id) editId = null;
  var res = p.tier || 1080;
  var groups = RD.groups(p);
  function addTxt(a) { return a ? '+' + RD.fmt(a) : 'Included'; }
  function radio() { return '<span class="rd" aria-hidden="true"></span>'; }

  /* gallery slides: listing photos, then the build video as an extra */
  var slides = (p.ph && p.ph.length ? p.ph : [null]).map(function (u, i) {
    return { img: u ? '<img src="' + u + '?width=1000" alt="' + esc(p.name + ', photo ' + (i + 1)) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">' : RD.img(p.img, { eager: true }),
      th: u ? '<img src="' + u + '?width=160" alt="" loading="lazy">' : RD.img(p.img, { alt: '' }), label: 'Photo ' + (i + 1) };
  });
  if (p.vid) slides.push({ vid: true, img: RD.img(D.stills.hero, { alt: 'Still from the build video of a Radium PC on the workshop bench' }), th: RD.img(D.stills.hero, { alt: '' }), label: 'Build video' });

  var h = '';
  h += '<nav class="crumb wrap" aria-label="Breadcrumb"><a href="' + (ws ? 'workstations.html' : 'gaming-pcs.html') + '">' + (ws ? 'Workstations' : 'Gaming PCs') + '</a><span aria-hidden="true">/</span><span>' + esc(p.name) + '</span></nav>';
  h += '<div class="pd wrap-d">';
  h += '<div class="gal" role="region" aria-label="Photos"><div class="track" id="track" tabindex="0">' + slides.map(function (s, i) {
    return '<div class="sl" id="sl' + i + '"' + (s.vid ? '' : '') + '>' + s.img + (s.vid ? '<button class="playb" type="button" id="play"><i>' + RD.icon('play', '') + '</i>Build video</button>' : '') + '</div>';
  }).join('') + '</div>' +
    (slides.length > 1 ? '<div class="thumbs" role="group" aria-label="Choose a photo">' + slides.map(function (s, i) {
      return '<button type="button" data-g="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + s.label + '"' + (s.vid ? ' class="vt"' : '') + '>' + s.th + (s.vid ? RD.icon('play', '') : '') + '</button>';
    }).join('') + '</div>' : '') + '</div>';

  /* buy block */
  h += '<div class="buy" id="buy"><h1>' + esc(p.name) + '</h1>' +
    (ws ? '<p class="kind">Workstation</p>' : '') +
    '<div class="pr"><b data-total></b><span>Includes GST</span></div>' +
    '<p class="ap" data-paylater></p>' + RD.rating() +
    '<div class="facts"><p>' + RD.icon('truck') + '<span data-ship></span></p>' +
    (ws ? '' : '<p data-sale>' + RD.icon('check') + '<span>' + esc(D.campaign.short) + ' with this PC</span></p>') + '</div>' +
    '<button class="btn add" type="button" id="add"><span>' + (editId ? 'Update cart' : 'Add to cart') + '</span><span class="dot" aria-hidden="true">·</span><span data-total></span></button>' +
    (ws ? '<a class="btn ghost qbtn" href="workstations.html?build=' + p.id + '&qty=3#quote">Quote 3 or more</a>' : '') +
    '<section class="blk" aria-labelledby="ip-h"><h2 id="ip-h">What’s in the price</h2>' + RD.trust() + '</section>' +
    '<div class="blk">' + RD.talk() + '</div>';

  /* key specs */
  h += '<section class="blk" aria-labelledby="ks-h"><h2 id="ks-h">Key specs</h2><dl class="key" data-key></dl></section>';

  if (ws) {
    if (D.uses[p.use].apps) h += '<section class="blk" aria-labelledby="mf-h"><h2 id="mf-h">Made for</h2><p class="apps">' + esc(D.uses[p.use].apps) + '</p></section>';
  } else {
    h += '<section class="blk" id="fps" aria-labelledby="fps-h"><h2 id="fps-h">Estimated fps</h2>' +
      '<div class="seg" role="group" aria-label="Screen">' + [1080, 1440, 2160].map(function (r) {
        return '<button type="button" data-res="' + r + '" aria-pressed="false">' + RD.resName[r] + '</button>';
      }).join('') + '</div><div class="fpsg" data-fps></div><p class="fnote">High settings. Radium’s estimates, not measured on this exact PC.</p></section>';
  }

  /* upgrades */
  h += '<section class="blk" id="ups" aria-labelledby="ups-h"><h2 id="ups-h">Upgrades</h2><div class="accs">' + groups.map(function (g) {
    return '<details class="acc"><summary><span class="al">' + g.label + '</span><span class="av" data-sum="' + g.k + '"></span>' + RD.icon('chev') + '</summary><div class="ol" role="group" aria-label="' + g.label + '">' + g.opts.map(function (o) {
      return '<button class="or" type="button" data-k="' + g.k + '" data-v="' + o.v + '" aria-pressed="false">' + radio() + '<span class="t1">' + esc(o.label) + '</span><span class="t2">' + addTxt(o.add) + '</span></button>';
    }).join('') + '</div></details>';
  }).join('') + '</div></section>';

  if (!ws) {
    h += '<section class="blk" id="addons" aria-labelledby="tp-h"><h2 id="tp-h">Theme packs</h2><p class="sub">Grills for all ' + p.fans + ' fans, plus charms in the box.</p><div class="ol tps" role="group" aria-label="Theme pack">' +
      '<button class="or" type="button" data-theme="" aria-pressed="false">' + radio() + '<span class="t1">No theme pack</span></button>' +
      D.themes.map(function (t) {
        return '<button class="or" type="button" data-theme="' + t.id + '" aria-pressed="false"><span class="im"><img src="' + D.cdn + t.img + '?width=240" alt="' + esc(t.alt) + '" loading="lazy"></span><span class="t1"><b>' + t.name + '</b><span>+' + RD.fmt(t.price) + '</span></span>' + radio() + '</button>';
      }).join('') + '</div></section>';
    h += '<section class="blk" id="grills" aria-labelledby="fg-h"><h2 id="fg-h">Fan grills</h2>' +
      '<div class="grp"><p>Design: <b data-gname></b></p><div class="gd" role="group" aria-label="Grill design">' + D.grills.designs.map(function (d) {
        return '<button type="button" data-gd="' + d.id + '" aria-label="' + esc(d.name) + '" aria-pressed="false"><img data-gimg="' + d.id + '" alt="" loading="lazy"></button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p>Colour</p><div class="seg" role="group" aria-label="Grill colour">' + D.grills.colours.map(function (c) {
        return '<button type="button" data-gc="' + c.v + '" aria-pressed="false">' + c.label + '</button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p>Pack</p><div class="ol" role="group" aria-label="Grill pack" data-packs></div></div></section>';
  }
  h += '</div></div>';

  /* below: complete your setup, in the price, specs, step up or down, answers */
  /* complete your setup: a spread of real gear, with monitors matched to the screen this PC is made for */
  var hi = (p.tier || 1440) >= 1440;
  var setup = [hi ? 'msi-mag-275qf-e20' : 'msi-mag-255f-x24', hi ? 'msi-mag-274qpf-x32' : 'msi-mag-255xf', 'nuphy-field75-he-v2', 'keychron-k10-ultra', 'mchose-a5-v3', 'keychron-g6-he', 'mchose-v9-turbo', 'moondrop-quarks'].map(RD.item);
  h += '<div class="more wrap-d">';
  h += '<section class="blk wide setup" aria-labelledby="su-h"><div class="sec-h" style="margin:0"><h2 class="h2" id="su-h" style="font-size:22px">Complete your setup</h2><a class="link" href="gear.html">All gear</a></div><div class="row">' + setup.map(function (x) {
    return '<div class="gs">' + RD.tile(x) + '<button class="btn ghost" type="button" data-quick="' + x.id + '">' + RD.icon('plus') + 'Add</button></div>';
  }).join('') + '</div></section>';
  /* make it a set: this PC + a monitor for its screen + keyboard + mouse, priced as the plain sum */
  var set = [RD.item(hi ? 'msi-mag-275qf-e20' : 'msi-mag-255f-x24'), RD.item('mchose-ace-68-v2'), RD.item('mchose-a5-v3')];
  h += '<section class="blk wide mset" aria-labelledby="ms-h"><h2 id="ms-h">Make it a set</h2><div class="msr"><span class="w"><img src="' + (RD.src(p, 300) || 'img/' + p.img.f) + '" alt="" loading="lazy"></span>' +
    set.map(function (x) { return '<span class="pl" aria-hidden="true">+</span><a class="w ctn" href="' + RD.url(x) + '" aria-label="' + esc(x.short) + '">' + RD.pic(x, { w: 300, alt: '' }) + '</a>'; }).join('') + '</div>' +
    '<p class="msn">' + esc(p.name) + ', ' + set.map(function (x) { return esc(x.short); }).join(', ') + '</p>' +
    '<div class="msb"><b data-settotal></b><button class="btn" type="button" id="addset">Add the set</button></div></section>';
  h += '<section class="blk" aria-labelledby="sp-h"><h2 id="sp-h">Specs</h2><dl class="spec" data-specs></dl></section>';
  h += '<section class="blk" aria-labelledby="fq-h"><h2 id="fq-h">Questions</h2><div class="accs">' + [
    ['When will it ship?', (p.ship === 'rts' ? 'Ready to ship: usually out the next business day (12 pm Melbourne cut-off).' : 'Usually in 5 to 8 business days.') + ' Free standard shipping on PCs over $1,000.'],
    ['What warranty do I get?', '3 years, parts and labour, return-to-base, and Radium pays shipping both ways. Extend to 4 years for $149 or 5 years for $249 under Upgrades. Lifetime tech support.'],
    ['What if it arrives damaged?', 'Contact us and we’ll sort it. Call 1300 935 884 or email sales@radiumpcs.com.au.'],
    ['Can I pick it up?', 'Yes, from 207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm. Order online first, then choose pick-up in the cart.']
  ].map(function (q) { return '<details class="acc big"><summary><span class="al">' + q[0] + '</span><span class="av"></span>' + RD.icon('chev') + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div></section>';
  h += '<section class="blk wide rvb" aria-labelledby="rv-h">' + RD.reviews('<h2 id="rv-h">Reviews</h2><p class="sub">Reviews for this PC are coming. Here’s what buyers say about Radium.</p>') + '</section>';
  var fam = (ws ? RD.workstations : RD.gaming).slice().sort(function (a, b) { return a.price - b.price || (a.id < b.id ? -1 : 1); });
  var at = fam.indexOf(p), trio = [fam[at - 1], p, fam[at + 1]].filter(Boolean);
  h += '<section class="blk wide cmp" aria-labelledby="cmp-h"><div class="sec-h" style="margin:0"><h2 id="cmp-h">Step up or down</h2><a class="link" href="compare.html?ids=' + trio.map(function (q) { return q.id; }).join(',') + '">Compare</a></div><div class="row" style="margin-top:16px">' + trio.map(function (q) {
    var t = RD.tile(q, { res: res });
    if (q === p) t = t.replace('class="tile"', 'class="tile me" aria-current="page"').replace('</a>', '<span class="now">This PC</span></a>');
    return t;
  }).join('') + '</div></section>';
  var seen = RD.seenList(p.id);
  if (seen.length) h += '<section class="blk wide" aria-labelledby="rc-h"><h2 id="rc-h">Recently viewed</h2><div class="row" style="margin-top:16px">' + seen.map(function (x) { return RD.tile(x, { mini: 1 }); }).join('') + '</div></section>';
  RD.seen(p.id);
  h += '</div>';
  box.innerHTML = h;

  /* dock */
  var dock = $('#dock');
  dock.innerHTML = '<div class="di"><span class="nm">' + esc(p.name) + '</span><b data-total></b><span class="l" data-shipshort></span></div><button class="btn" type="button" data-add>' + (editId ? 'Update cart' : 'Add to cart') + '</button>';

  /* ---------- render state ---------- */
  function opt(k) { var g = groups.filter(function (x) { return x.k === k; })[0]; return g.opts.filter(function (x) { return String(x.v) === String(sel[k]); })[0] || g.opts[0]; }
  function render() {
    var pr = RD.price(p, sel), sh = RD.ship(p);
    $$('[data-total]').forEach(function (e) { e.textContent = RD.fmt(pr.total); });
    $('[data-settotal]').textContent = RD.fmt(pr.total + set.reduce(function (s, x) { return s + x.price; }, 0)) + ' for the set';
    $('[data-paylater]').textContent = 'or 4 payments of ' + RD.money(Math.round(pr.total / 4 * 100) / 100) + ' with Afterpay';
    $('[data-ship]').textContent = sh.range;
    $('[data-shipshort]').textContent = sh.short;
    groups.forEach(function (g) { var o = opt(g.k); $('[data-sum="' + g.k + '"]').innerHTML = esc(o.label) + (o.add ? ' <i>+' + RD.fmt(o.add) + '</i>' : ''); });
    $$('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(sel[b.dataset.k]) === b.dataset.v); });
    $('[data-key]').innerHTML = [['Graphics', p.gpu], ['Processor', p.cpu], ['Memory', opt('mem').label + ' ' + p.ramType], ['Storage', opt('sto').label + ' SSD']].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    if (!ws) {
      $$('[data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', (sel.theme || '') === b.dataset.theme); });
      var g = sel.grill, gd = RD.grillDesign(g ? g.d : 'logo'), col = g ? g.c : 'black';
      $('[data-gname]').textContent = g ? gd.name : 'none';
      $$('[data-gd]').forEach(function (b) {
        var d = RD.grillDesign(b.dataset.gd);
        b.setAttribute('aria-pressed', !!g && g.d === d.id);
        var im = b.querySelector('img'), src = D.grillImg(d, col, 200);
        if (im.getAttribute('src') !== src) im.setAttribute('src', src);
      });
      $$('[data-gc]').forEach(function (b) {
        b.disabled = !!gd.only && gd.only !== b.dataset.gc;
        b.setAttribute('aria-pressed', (gd.only || col) === b.dataset.gc);
      });
      var packs = [{ v: 0, label: 'No grills' }].concat(D.grills.packs.map(function (k) { return { v: k.v, label: k.v + '-pack' }; }));
      $('[data-packs]').innerHTML = packs.map(function (k) {
        var on = k.v === 0 ? !g : !!g && g.n === k.v, price = '';
        if (k.v) { var gp = RD.grillPrice({ d: gd.id, c: gd.only || col, n: k.v }, p); price = gp === 0 ? 'Free' : '+' + RD.fmt(gp); }
        return '<button class="or" type="button" data-pack="' + k.v + '" aria-pressed="' + on + '">' + radio() + '<span class="t1">' + k.label + '</span>' + (price ? '<span class="t2">' + price + '</span>' : '') + '</button>';
      }).join('');
      $$('[data-res]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.res === res); });
      $('[data-fps]').innerHTML = D.games.map(function (gm) { return '<div><b>' + p.fps[gm.k][RD.resIdx[res]] + '</b><span>' + gm.name + '</span></div>'; }).join('');
    }
    var rows = [['Graphics', p.gpu], ['Processor', p.cpu], ['Memory', opt('mem').label + ' ' + p.ramType], ['Storage', opt('sto').label + ' NVMe SSD'], ['Cooler', opt('cool').label], ['Case', p.cs], ['Size (W × H × D)', RD_DIMS(p.cs)]];
    if (sel.sto2) rows.splice(4, 0, ['Second drive', opt('sto2').label + ' NVMe SSD']);
    if (p.fans) rows.push(['Fans', p.fans + ' × 120 mm']);
    rows.push(['Windows', opt('win').label], ['Warranty', opt('war').label + ', parts and labour']);
    if (!ws && sel.theme) rows.push(['Theme pack', RD.theme(sel.theme).name]);
    $('[data-specs]').innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('');
  }
  render();

  /* ---------- gallery ---------- */
  var track = $('#track');
  function current() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
  function mark(i) { $$('[data-g]').forEach(function (t) { t.setAttribute('aria-current', String(+t.dataset.g === i)); }); }
  var st;
  track.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(function () { mark(current()); }, 60); }, { passive: true });

  /* ---------- events ---------- */
  box.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-k]'))) { var v = b.dataset.v; sel[b.dataset.k] = isNaN(+v) ? v : +v; render(); return; }
    if ((b = e.target.closest('[data-theme]'))) { sel.theme = b.dataset.theme || null; render(); return; }
    if ((b = e.target.closest('[data-gd]'))) { var d = RD.grillDesign(b.dataset.gd); sel.grill = { d: d.id, c: d.only || (sel.grill ? sel.grill.c : 'black'), n: sel.grill ? sel.grill.n : 3 }; render(); return; }
    if ((b = e.target.closest('[data-gc]'))) { if (b.disabled) return; if (!sel.grill) sel.grill = { d: 'logo', c: 'black', n: 3 }; sel.grill.c = b.dataset.gc; render(); return; }
    if ((b = e.target.closest('[data-pack]'))) { var n = +b.dataset.pack; if (!n) sel.grill = null; else { var gd = RD.grillDesign(sel.grill ? sel.grill.d : 'logo'); sel.grill = { d: gd.id, c: gd.only || (sel.grill ? sel.grill.c : 'black'), n: n }; } render(); return; }
    if ((b = e.target.closest('[data-res]'))) { res = +b.dataset.res; render(); return; }
    if ((b = e.target.closest('[data-g]'))) { var i = +b.dataset.g; track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); mark(i); return; }
    if (e.target.closest('#play')) { RD.toast('Build videos play here on the live site'); return; }
    if (e.target.closest('#add')) addToCart();
    if (e.target.closest('#addset')) { RD.cart.add(p.id, JSON.parse(JSON.stringify(sel))); set.forEach(function (x) { RD.cart.add(x.id, {}); }); RD.openCart(); }
  });
  dock.addEventListener('click', function (e) { if (e.target.closest('[data-add]')) addToCart(); });
  function addToCart() {
    var s = JSON.parse(JSON.stringify(sel));
    if (editId && RD.cart.get(editId)) { RD.cart.update(editId, s); }
    else { RD.cart.add(p.id, s); }
    RD.openCart();
  }
  document.addEventListener('rd:sale', function () { render(); });

  /* sticky bar once the buy button scrolls away */
  var addBtn = $('#add');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', !on);
      document.body.style.paddingBottom = on ? '80px' : '';
    }).observe(addBtn);
  }
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 80); }
});
