/* Radium demo (Flagship look): shared header, footer, menu, search, cart drawer, sales mode, helpers.
   Cart persists in localStorage ("rd-cart"). Sales mode in localStorage ("rd-sale": "1" or "0"). Nothing is sent anywhere. */
(function () {
  var D = window.RD_DATA, RD = window.RD = { D: D };
  var doc = document, root = doc.documentElement;

  /* ---------- helpers ---------- */
  RD.$ = function (s, el) { return (el || doc).querySelector(s); };
  RD.$$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  RD.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  RD.fmt = function (n) { return '$' + Math.round(n).toLocaleString('en-AU'); };
  RD.money = function (n) { return '$' + n.toLocaleString('en-AU', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  RD.S = ''; /* owner rule 30 Nov 2026: no placeholder labels anywhere */
  RD.SL = '';
  RD.icon = function (n, cls) { return '<svg class="' + (cls || 'ic') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  RD.param = function (k) { return new URLSearchParams(location.search).get(k); };
  RD.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- trust: Google reviews (real, dated), true facts, a person to talk to ---------- */
  var G = D.google;
  RD.stars = function (n, cls) { var h = ''; for (var i = 1; i <= 5; i++) h += '<svg class="' + (i <= n ? 'on' : 'off') + '" aria-hidden="true"><use href="#i-star"/></svg>'; return '<span class="stars ' + (cls || '') + '" role="img" aria-label="' + n + ' out of 5 stars">' + h + '</span>'; };
  RD.rating = function () { return '<a class="grt" href="' + G.url + '" target="_blank" rel="noopener">' + RD.stars(5, 'sm') + '<span>' + G.rating + ' on Google, ' + G.count + ' reviews</span></a>'; };
  RD.reviews = function (h) {
    return '<div class="rvh">' + (h || '') + '<p class="rvs"><b>' + G.rating + '</b>' + RD.stars(5) + '<span>' + G.count + ' reviews on Google</span></p></div>' +
      '<div class="row rvr">' + G.reviews.map(function (r) {
        return '<figure class="rv">' + RD.stars(r.stars, 'sm') + '<blockquote>“' + RD.esc(r.text) + '”</blockquote><figcaption>' + RD.esc(r.name) + ', ' + r.month + ', Google</figcaption></figure>';
      }).join('') + '</div><a class="link" href="' + G.url + '" target="_blank" rel="noopener">Read all reviews on Google</a>';
  };
  RD.trust = function (cls) {
    return '<ul class="trust ' + (cls || '') + '">' + [['shield', '3-year warranty, parts and labour, extendable to 5 years'], ['cycle', 'We pay shipping both ways on warranty repairs'], ['chat', 'Lifetime tech support'],
      ['pin', 'Built and tested at 207 Hyde St, Yarraville'], ['truck', 'Free shipping on PCs over $1,000'], ['card', 'Afterpay and PayPal']].map(function (t) { return '<li>' + RD.icon(t[0]) + '<span>' + t[1] + '</span></li>'; }).join('') + '</ul>';
  };
  RD.talk = function () {
    return '<div class="talk"><p>Talk to a builder</p><div class="ta"><a href="tel:1300935884">' + RD.icon('phone') + '1300 935 884</a><a href="mailto:sales@radiumpcs.com.au">' + RD.icon('mail') + 'Email</a><a href="contact.html">' + RD.icon('chat') + 'Chat</a></div></div>';
  };
  /* recently viewed (this browser only) */
  RD.seen = function (id) { var l = RD.store.get('rd-seen', []).filter(function (x) { return x !== id; }); l.unshift(id); RD.store.set('rd-seen', l.slice(0, 9)); };
  RD.seenList = function (not) { return RD.store.get('rd-seen', []).filter(function (x) { return x !== not; }).map(function (id) { return RD.any(id); }).filter(Boolean).slice(0, 8); };

  /* ---------- products ---------- */
  RD.products = D.products;
  RD.gear = D.gear;
  RD.gaming = D.products.filter(function (p) { return p.type !== 'w'; });
  RD.workstations = D.products.filter(function (p) { return p.type === 'w'; });
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  RD.find = function (id) { return byId(D.products, id); };
  RD.item = function (id) { return byId(D.gear, id); };
  RD.any = function (id) { return RD.find(id) || RD.item(id); };
  RD.url = function (p) { return (p.type === 'g' ? 'item.html?id=' : 'pc.html?id=') + encodeURIComponent(p.id); };
  RD.specs = function (p) { return p.type === 'g' ? p.spec : p.gpu.replace(/ \d+GB$/, '') + ', ' + p.cpu + ', ' + p.ram + ' GB'; };
  RD.gcat = function (k) { return D.gearCats.filter(function (c) { return c[0] === k || c[2] === k; })[0] || null; };
  RD.resIdx = { 1080: 0, 1440: 1, 2160: 2 };
  RD.resName = { 1080: '1080p', 1440: '1440p', 2160: '4K' };

  /* workshop still (img/): f, p, z, o, alt */
  RD.img = function (st, o) {
    o = o || {};
    var style = 'object-position:' + (st.p || '50% 50%') + (st.z ? ';transform:scale(' + st.z + ');transform-origin:' + (st.o || '50% 50%') : '');
    return '<img src="img/' + st.f + '" alt="' + RD.esc(o.alt === undefined ? st.alt : o.alt) + '"' + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" style="' + style + '">';
  };
  /* the product's own listing photo (Radium's CDN), sized for the slot; falls back to the workshop still */
  RD.src = function (p, w, i) { return p.ph && p.ph.length ? p.ph[i || 0] + '?width=' + (w || 600) : null; };
  RD.pic = function (p, o) {
    o = o || {};
    var s = RD.src(p, o.w || 600, o.i);
    if (!s) return RD.img(p.img, o);
    return '<img src="' + s + '" alt="' + RD.esc(o.alt === undefined ? p.name : o.alt) + '"' + (p.type === 'g' ? ' class="ctn"' : '') + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  };

  /* ---------- dispatch dates (like the live dispatch-dates snippet) ---------- */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function addBiz(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
  function dstr(d, withMonth) { return DAYS[d.getDay()] + ' ' + d.getDate() + (withMonth === false ? '' : ' ' + MON[d.getMonth()]); }
  RD.ship = function (p) {
    var now = new Date(), a, b, lo = 5, hi = 8;
    if (p.ship === 'rts') { a = addBiz(now, now.getHours() < 12 && now.getDay() % 6 ? 1 : 2); return { rts: true, date: a, short: 'Usually out ' + dstr(a), range: 'Ready to ship, usually out ' + dstr(a) }; }
    if (p.ship === 'acc') { lo = 1; hi = 3; }
    if (p.ship === 'mon') { lo = 3; hi = 5; }
    if (p.ship === 'bld') { lo = 10; hi = 15; } /* custom builds: the live builder's lead time */
    a = addBiz(now, lo); b = addBiz(now, hi);
    return { rts: false, date: b, short: 'Usually ships by ' + dstr(b), range: 'Usually ships ' + dstr(a, a.getMonth() !== b.getMonth()) + ' to ' + dstr(b) };
  };

  /* ---------- sales mode ---------- */
  RD.sale = function () { var v = RD.store.get('rd-sale', null); return v === null ? D.campaign.on : v === 1; };
  RD.setSale = function (on) { RD.store.set('rd-sale', on ? 1 : 0); root.classList.toggle('sale', on); doc.dispatchEvent(new CustomEvent('rd:sale', { detail: on })); RD.renderCart(); syncSaleSwitch(); };

  /* ---------- pricing ---------- */
  RD.defaults = function (p) {
    var sel = { mem: p.ram, sto: p.sto, sto2: 0, cool: 'stock', win: 'none', war: 3, theme: null, grill: null };
    if (p.type !== 'w' && RD.sale()) sel.grill = { d: 'logo', c: 'black', n: 3 };
    return sel;
  };
  RD.groups = function (p) {
    return [
      { k: 'mem', label: 'Memory', opts: D.memOpts(p) },
      { k: 'sto', label: 'Storage', opts: D.up.sto },
      { k: 'sto2', label: 'Second drive', opts: D.up.sto2 },
      { k: 'cool', label: 'Cooler', opts: D.up.cool },
      { k: 'win', label: 'Windows', opts: D.up.win },
      { k: 'war', label: 'Warranty', opts: D.up.war }
    ];
  };
  function optOf(g, val) { for (var i = 0; i < g.opts.length; i++) if (String(g.opts[i].v) === String(val)) return g.opts[i]; return g.opts[0]; }
  RD.grillPrice = function (g, p) {
    if (!g) return 0;
    var pk = D.grills.packs.filter(function (x) { return x.v === g.n; })[0] || D.grills.packs[0];
    if (p && p.type !== 'w' && RD.sale() && g.n === 3) return 0;
    return g.c === 'colour' ? pk.multi : pk.price;
  };
  RD.theme = function (id) { return D.themes.filter(function (t) { return t.id === id; })[0] || null; };
  RD.grillDesign = function (id) { return D.grills.designs.filter(function (d) { return d.id === id; })[0] || D.grills.designs[0]; };
  /* full breakdown for a product + selection (gear has no options) */
  RD.price = function (p, sel) {
    if (p.type === 'g') return { total: p.price, ups: [], adds: [] };
    var total = p.price, ups = [], adds = [];
    RD.groups(p).forEach(function (g) { var o = optOf(g, sel[g.k]); total += o.add; if (o.add) ups.push({ label: g.k === 'war' ? o.label + ' warranty' : g.k === 'sto2' ? o.label + ' second SSD' : g.k === 'sto' ? o.label + ' SSD' : g.k === 'mem' ? o.label + ' memory' : o.label, add: o.add }); });
    var t = sel.theme && RD.theme(sel.theme);
    if (t) { total += t.price; adds.push({ label: t.name + ' theme pack', add: t.price }); }
    if (sel.grill) {
      var gp = RD.grillPrice(sel.grill, p), gd = RD.grillDesign(sel.grill.d), col = gd.only || sel.grill.c;
      total += gp; adds.push({ label: 'Fan grills, ' + gd.name + ', ' + (col === 'colour' ? 'multicolour' : col) + ', ' + sel.grill.n + '-pack', add: gp, free: gp === 0 });
    }
    return { total: total, ups: ups, adds: adds };
  };

  /* ---------- cart ---------- */
  var cart = RD.store.get('rd-cart', []);
  function okLine(l) { return l && l.sel && (l.snap ? l.snap.parts && l.snap.total : RD.any(l.pid)); }
  cart = (Array.isArray(cart) ? cart : []).filter(okLine);
  function save() { RD.store.set('rd-cart', cart); RD.renderCart(); }
  RD.cart = {
    lines: function () { return cart; },
    get: function (id) { return cart.filter(function (l) { return l.id === id; })[0] || null; },
    add: function (pid, sel, snap) { var l = { id: 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), pid: pid, sel: sel || {} }; if (snap) l.snap = snap; cart.push(l); save(); return l; },
    update: function (id, sel, snap) { cart.forEach(function (l) { if (l.id === id) { l.sel = sel; if (snap) l.snap = snap; } }); save(); },
    remove: function (id) { cart = cart.filter(function (l) { return l.id !== id; }); save(); },
    count: function () { return cart.length; },
    total: function () { return cart.reduce(function (s, l) { return s + (l.snap ? l.snap.total : RD.price(RD.any(l.pid), l.sel).total); }, 0); }
  };

  /* ---------- markup ---------- */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></symbol>' +
    '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 12 12"><path d="M2 1.2v9.6L10.4 6Z"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-truck" viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4V5Z"/></symbol>' +
    '<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h3M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8Z"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.2a11 11 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><path d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5"/></symbol>' +
    '<symbol id="i-cycle" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 10h18M7 15h4"/></symbol>' +
    '</svg>';
  var gi = function (id, w) { var x = RD.item(id); return x.ph[0] + '?width=' + (w || 200); };
  var NAV = [
    ['gaming', 'gaming-pcs.html', 'Gaming PCs', RD.src(RD.find('delta-core-black'), 200), RD.gaming.length],
    ['ws', 'workstations.html', 'Workstations', RD.src(RD.find('focal-light-core'), 200), RD.workstations.length],
    ['mon', 'gear.html?cat=monitors', 'Monitors', gi('msi-mag-275qf-e20'), 0, 1],
    ['kb', 'gear.html?cat=keyboards', 'Keyboards', gi('nuphy-field75-he-v2'), 0, 1],
    ['mouse', 'gear.html?cat=mice', 'Mice', gi('mchose-a5-v3'), 0, 1],
    ['head', 'gear.html?cat=headsets', 'Headsets', gi('mchose-v9-turbo'), 0, 1],
    ['build', 'builder.html', 'Build your own', 'img/itx-held.webp'],
    ['deals', 'deals.html', 'Deals', D.cdn + '6_Radium_Logo_black.png?width=160', 0, 1],
    ['help', 'help.html', 'Help', 'img/gpu-stand.webp']
  ];
  NAV.forEach(function (n) { if (n[5]) n[4] = n[0] === 'deals' ? 0 : D.gear.filter(function (x) { return x.cat === n[0]; }).length; });
  var here = doc.body.getAttribute('data-nav') || '';
  if (here === 'gear') { var gc = RD.gcat(RD.param('cat') || ''); here = gc ? gc[0] : ''; }
  function navLinks(menu) {
    return NAV.map(function (n) {
      var cur = n[0] === here ? ' aria-current="page"' : '';
      if (!menu) return '<a href="' + n[1] + '" data-nk="' + n[0] + '"' + cur + '>' + n[2] + '</a>';
      return '<a href="' + n[1] + '" data-nk="' + n[0] + '"' + cur + '><span class="mi' + (n[5] ? ' ctn' : '') + '"><img src="' + n[3] + '" alt="" loading="lazy"></span><span class="ml">' + n[2] + '</span>' + (n[4] ? '<span class="mn">' + n[4] + '</span>' : '') + RD.icon('chev') + '</a>';
    }).join('');
  }
  var LOGO = '<img src="logo/radium-lockup-dark-ink.png" srcset="logo/radium-lockup-dark-ink.png 2x, logo/radium-lockup-dark-ink@3x.png 3x" alt="Radium" width="73" height="28">';
  var MARK = '<a class="mark" href="index.html" aria-label="Radium, home">' + LOGO + '</a>';
  var UB = '<div class="ub"><span class="m" data-nosale>Built in Melbourne. 3-year warranty.</span><a class="m" href="deals.html" data-sale>' + RD.esc(D.campaign.short) + '</a>' +
    '<span class="d"><span>Built at 207 Hyde St, Yarraville</span><span>3-year warranty, parts and labour</span><span>Free shipping on PCs over $1,000</span></span>' +
    '<span class="d"><a href="deals.html" data-sale>' + RD.esc(D.campaign.text) + '</a><a href="track-order.html" data-nosale>Track order</a></span></div>';
  var HEADER = '<a class="skip" href="#main">Skip to content</a>' + UB +
    '<header class="hdr" id="top"><div class="in">' +
    '<button class="ib menu-btn" type="button" data-open="menu" aria-label="Menu">' + RD.icon('menu') + '</button>' + MARK +
    '<button class="hsearch" type="button" data-open="search">' + RD.icon('search') + 'Search PCs, keyboards, monitors</button><span class="sp"></span>' +
    '<button class="ib s-btn" type="button" data-open="search" aria-label="Search">' + RD.icon('search') + '</button>' +
    '<a class="ib" href="account.html" aria-label="Account">' + RD.icon('user') + '</a>' +
    '<button class="ib" type="button" data-open="cart" aria-label="Cart">' + RD.icon('bag') + '<span class="cnt" hidden>0</span></button>' +
    '</div></header><div class="hnavw"><nav class="hnav" aria-label="Shop">' + navLinks() + '</nav></div>';
  var FOOTER = '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div>' + MARK + '<p class="addr">207 Hyde St, Yarraville VIC 3013<br>Pick-up and walk-ins Mon to Fri, 9:30 am to 5:30 pm<br><a href="tel:1300935884">1300 935 884</a></p>' +
    '<form class="nl" data-nl novalidate><label for="nl-e">Get new builds and deals by email</label><div class="nlr"><input class="inp" id="nl-e" type="email" autocomplete="email" placeholder="Email"><button class="btn ink" type="submit">Sign up</button></div><p class="nlm" role="status"></p></form></div>' +
    '<nav aria-label="Shop"><a href="gaming-pcs.html">Gaming PCs</a><a href="workstations.html">Workstations</a><a href="gear.html">Gear</a><a href="builder.html">Build your own</a><a href="deals.html">Deals</a><a href="about.html">About</a></nav>' +
    '<nav aria-label="Support"><a href="help.html">Help</a><a href="warranty.html">Warranty</a><a href="warranty.html#returns">Returns</a><a href="help.html#shipping">Shipping</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a><a href="account.html">Account</a></nav>' +
    '</div><p class="pay"><span class="sr">We accept </span>Visa, Mastercard, Amex, PayPal, Apple Pay, Google Pay, Afterpay</p><div class="demo"><span>Concept demo. Not a live store.</span><button class="sw" type="button" role="switch" aria-checked="false" data-sale-switch>Sales mode<i></i></button></div></div></footer>';
  var SHEETS = '<div class="scrim" data-close></div>' +
    '<div class="sheet menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu"><div class="sheet-h">' + MARK + '<button class="ib" type="button" data-close aria-label="Close menu">' + RD.icon('close') + '</button></div>' +
    '<nav aria-label="Menu">' + navLinks(true) + '</nav>' +
    '<div class="sub"><a href="quiz.html">Help me choose</a><a href="about.html">About the workshop</a><a href="warranty.html">Warranty</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a><a href="blog.html">Blog</a><p>207 Hyde St, Yarraville</p></div></div>' +
    '<div class="sheet search" id="search" role="dialog" aria-modal="true" aria-label="Search">' +
    '<form role="search" action="gaming-pcs.html" id="sform"><label class="sr" for="q">Search</label><input class="inp" id="q" name="q" type="search" placeholder="Search PCs, keyboards, monitors" autocomplete="off">' +
    '<button class="ib" type="button" data-close aria-label="Close search">' + RD.icon('close') + '</button></form><div class="sres" aria-live="polite"></div></div>' +
    '<aside class="sheet drawer" id="cart" role="dialog" aria-modal="true" aria-label="Cart"><div class="sheet-h"><h2>Cart</h2><button class="ib" type="button" data-close aria-label="Close cart">' + RD.icon('close') + '</button></div>' +
    '<div class="dlines"></div><div class="dfoot"></div></aside><div class="toast" role="status" aria-live="polite"></div>';

  function mount(id, html) { var el = doc.getElementById(id); if (el) el.outerHTML = html; }
  doc.body.insertAdjacentHTML('afterbegin', SPRITE);
  mount('hdr', HEADER);
  mount('ftr', FOOTER);
  doc.body.insertAdjacentHTML('beforeend', SHEETS);
  RD.setHere = function (k) { RD.$$('[data-nk]').forEach(function (a) { if (a.getAttribute('data-nk') === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); };

  /* ---------- sheets ---------- */
  var scrim = RD.$('.scrim'), openSheet = null, lastFocus = null;
  RD.open = function (id) {
    if (openSheet) RD.close(true);
    var el = doc.getElementById(id); if (!el) return;
    lastFocus = doc.activeElement; openSheet = el;
    el.classList.add('on'); scrim.classList.add('on'); doc.body.style.overflow = 'hidden';
    if (id === 'search') { searchRender(); setTimeout(function () { RD.$('#q').focus(); }, 60); }
    else setTimeout(function () { var f = el.querySelector('button,a,input'); f && f.focus(); }, 60);
  };
  RD.close = function (quiet) {
    if (!openSheet) return;
    openSheet.classList.remove('on'); scrim.classList.remove('on'); doc.body.style.overflow = '';
    openSheet = null; if (!quiet && lastFocus) lastFocus.focus();
  };
  RD.openCart = function () { RD.renderCart(); RD.open('cart'); };
  doc.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); o.getAttribute('data-open') === 'cart' ? RD.openCart() : RD.open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) { e.preventDefault(); RD.close(); return; }
    if (e.target.closest('[data-sale-switch]')) { RD.setSale(!RD.sale()); RD.toast(RD.sale() ? 'Sales mode on' : 'Sales mode off'); return; }
    var qa = e.target.closest('[data-quick]');
    if (qa) { e.preventDefault(); var it = RD.item(qa.getAttribute('data-quick')); if (it) { RD.cart.add(it.id, {}); RD.toast(it.short + ' added to cart'); } }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') RD.close();
    if (e.key === 'Tab' && openSheet) { /* keep focus inside the open sheet */
      var f = RD.$$('a[href],button:not([disabled]),input,select,textarea', openSheet).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  var toastT;
  RD.toast = function (msg, undo) {
    var t = RD.$('.toast'); t.innerHTML = '<span>' + RD.esc(msg) + '</span>' + (undo ? '<button type="button" class="undo">Undo</button>' : '');
    t.classList.toggle('top', !!openSheet); t.classList.add('on'); clearTimeout(toastT);
    if (undo) t.querySelector('.undo').onclick = function () { undo(); t.classList.remove('on'); };
    toastT = setTimeout(function () { t.classList.remove('on'); }, undo ? 5000 : 2600);
  };

  function syncSaleSwitch() {
    var on = RD.sale(); root.classList.toggle('sale', on);
    RD.$$('[data-sale-switch]').forEach(function (b) { b.setAttribute('aria-checked', on ? 'true' : 'false'); });
  }
  syncSaleSwitch();

  /* ---------- search ---------- */
  var PAGES = [
    { t: 'Deals', u: 'deals.html', k: 'deals sale offer bundle fan grill theme pack ready to ship' },
    { t: 'Build your own', u: 'builder.html', k: 'build your own custom pc builder configurator parts' },
    { t: 'Help me choose', u: 'quiz.html', k: 'help me choose quiz find my pc recommend' },
    { t: 'Workstations', u: 'workstations.html', k: 'workstation cad ai data video 3d quote business office' },
    { t: 'Gear', u: 'gear.html', k: 'gear peripherals accessories monitor keyboard mouse mice headset' },
    { t: 'How much fps do you need for 144 Hz?', u: 'help-fps-144hz.html', k: 'fps 144hz hz monitor refresh help guide' },
    { t: 'Help', u: 'help.html', k: 'help warranty shipping support faq knowledge' },
    { t: 'Track order', u: 'track-order.html', k: 'track order status delivery' },
    { t: 'Contact', u: 'contact.html', k: 'contact phone email address yarraville pickup' },
    { t: 'Blog', u: 'blog.html', k: 'blog build story video' }
  ];
  var CATW = { mon: 'monitor monitors screen display', kb: 'keyboard keyboards', mouse: 'mouse mice', head: 'headset headsets headphones' };
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
  RD.search = function (q) {
    var toks = String(q).toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    if (!toks.length) return { products: [], gear: [], pages: [] };
    var hit = function (raw) {
      var h = norm(raw), words = ' ' + String(raw).toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
      return toks.every(function (t) {
        if (t.length <= 2) return words.indexOf(' ' + t + ' ') > -1; /* short terms such as "ti" match whole words only */
        var t2 = t.replace(/^(rtx|rx|ryzen|core)/, ''); return h.indexOf(t) > -1 || (t2.length > 1 && h.indexOf(t2) > -1);
      });
    };
    return {
      products: D.products.filter(function (p) { return hit(p.name + ' ' + p.gpu + ' ' + p.cpu + ' ' + p.ram + 'gb ' + (p.type === 'w' ? 'workstation ' + D.uses[p.use].name : 'gaming pc')); }),
      gear: D.gear.filter(function (x) { return hit(x.name + ' ' + x.spec + ' ' + CATW[x.cat] + ' gear'); }),
      pages: PAGES.filter(function (g) { return hit(g.t + ' ' + g.k); })
    };
  };
  function sresRow(p) { return '<a href="' + RD.url(p) + '"><span class="w' + (p.type === 'g' ? ' ctn' : '') + '">' + RD.pic(p, { w: 160, alt: '' }) + '</span><span><b>' + RD.esc(p.short || p.name) + '</b><span>' + RD.esc(RD.specs(p)) + '</span></span><em>' + RD.fmt(p.price) + '</em></a>'; }
  function searchRender() {
    var q = RD.$('#q').value.trim(), box = RD.$('.sres');
    if (!q) {
      box.innerHTML = '<div class="quick"><a class="chip" href="gaming-pcs.html?budget=lt2">Under $2,000</a><a class="chip" href="gaming-pcs.html?ship=rts">Ready to ship</a><a class="chip" href="gaming-pcs.html?screen=1440">1440p</a><a class="chip" href="workstations.html">Workstations</a><a class="chip" href="gear.html?cat=monitors">Monitors</a><a class="chip" href="gear.html?cat=keyboards">Keyboards</a></div>';
      return;
    }
    var r = RD.search(q), h = '';
    r.products.slice(0, 6).forEach(function (p) { h += sresRow(p); });
    r.gear.slice(0, 6).forEach(function (p) { h += sresRow(p); });
    r.pages.slice(0, 4).forEach(function (g) { h += '<a href="' + g.u + '" style="grid-template-columns:1fr"><b>' + RD.esc(g.t) + '</b></a>'; });
    box.innerHTML = h || '<p class="none">No match for "' + RD.esc(q) + '"</p>';
  }
  RD.$('#q').addEventListener('input', searchRender);
  RD.$('#sform').addEventListener('submit', function (e) {
    var q = RD.$('#q').value.trim(), r = RD.search(q);
    if (!r.products.some(function (p) { return p.type !== 'w'; }) && r.gear.length) { e.preventDefault(); location.href = 'gear.html?q=' + encodeURIComponent(q); }
    else if (!r.products.some(function (p) { return p.type !== 'w'; }) && r.products.length) { e.preventDefault(); location.href = RD.url(r.products[0]); }
  });

  /* ---------- cart drawer ---------- */
  RD.renderCart = function () {
    var n = cart.length;
    RD.$$('.cnt').forEach(function (c) { c.textContent = n; c.hidden = !n; });
    RD.$$('[data-open="cart"]').forEach(function (b) { b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items')); });
    var lines = RD.$('.dlines'), foot = RD.$('.dfoot');
    if (!lines) return;
    if (!n) {
      lines.innerHTML = '<div class="empty"><p class="h3">Your cart is empty</p><a class="btn" href="gaming-pcs.html">Shop gaming PCs</a><a class="btn ghost" href="gear.html">Shop gear</a></div>';
      foot.innerHTML = ''; foot.style.display = 'none'; return;
    }
    foot.style.display = '';
    var latest = null, pcs = [];
    lines.innerHTML = cart.map(function (l) {
      if (l.snap) {
        var bs = RD.ship({ ship: 'bld' }), bq = 'build.html?' + l.snap.q;
        if (!latest || bs.date > latest.date) latest = bs;
        pcs.push({ sel: { war: 3 } });
        return '<div class="line"><div class="top"><a class="w" href="' + bq + '" tabindex="-1"><img src="' + l.snap.img + '?width=200" alt="" loading="lazy"></a>' +
          '<div><h3><a href="' + bq + '">' + RD.esc(l.snap.name) + '</a></h3><p>Custom build</p><b class="lp">' + RD.fmt(l.snap.total) + '</b></div></div>' +
          '<ul class="adds">' + l.snap.parts.map(function (x) { return '<li><span>' + RD.esc(x) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="acts"><a class="tlink" href="' + bq + '&edit=' + l.id + '" style="display:inline-flex;align-items:center">Edit build</a><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
      }
      var p = RD.any(l.pid), pr = RD.price(p, l.sel), sh = RD.ship(p), g = p.type === 'g';
      if (!latest || sh.date > latest.date) latest = sh;
      if (!g) pcs.push(l);
      var specs, adds = '';
      if (g) specs = p.spec;
      else {
        var ups = pr.ups.filter(function (u) { return !/ (memory|SSD)$/.test(u.label); }).map(function (u) { return u.label; });
        specs = p.gpu.replace(/ \d+GB$/, '') + ', ' + p.cpu + ', ' + l.sel.mem + ' GB, ' + l.sel.sto + ' TB' + (l.sel.sto2 ? ' + ' + l.sel.sto2 + ' TB' : '') + (ups.length ? ', ' + ups.join(', ') : '');
        adds = pr.adds.map(function (a) { return '<li><span>' + RD.esc(a.label) + '</span><span>' + (a.free ? 'Free' : '+' + RD.fmt(a.add)) + '</span></li>'; }).join('');
      }
      return '<div class="line"><div class="top"><a class="w' + (g ? ' ctn' : '') + '" href="' + RD.url(p) + '" tabindex="-1">' + RD.pic(p, { w: 200, alt: '' }) + '</a>' +
        '<div><h3><a href="' + RD.url(p) + '">' + RD.esc(p.short || p.name) + '</a></h3><p>' + RD.esc(specs) + '</p>' +
        '<b class="lp">' + RD.fmt(pr.total) + '</b></div></div>' +
        (adds ? '<ul class="adds">' + adds + '</ul>' : '') +
        '<div class="acts">' + (g ? '' : '<a class="tlink" href="' + RD.url(p) + '&edit=' + l.id + '" style="display:inline-flex;align-items:center">Edit build</a>') + '<button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
    }).join('');
    var tot = RD.cart.total(), pick = RD.store.get('rd-del', 'ship') === 'pick';
    /* delivery or pick-up, then the true facts and a way to talk to a builder; these scroll with the lines */
    lines.innerHTML += '<div class="cx"><div class="seg" role="group" aria-label="Delivery"><button type="button" data-del="ship" aria-pressed="' + !pick + '">Deliver</button><button type="button" data-del="pick" aria-pressed="' + pick + '">Pick up</button></div>' +
      '<ul class="ticks">' +
      '<li>' + RD.icon('check') + (pick ? 'Pick up from 207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm' : pcs.length ? 'Free standard shipping' : 'Shipping worked out at checkout') + '</li>' +
      '<li>' + RD.icon('check') + RD.esc(pick ? latest.short.replace('Usually ships by', 'Usually ready by').replace('Usually out', 'Usually ready') : latest.short) + '</li>' +
      (pcs.length ? '<li>' + RD.icon('check') + Math.max.apply(null, pcs.map(function (l) { return +l.sel.war || 3; })) + '-year warranty, parts and labour</li>' : '') + '</ul>' +
      RD.talk() + '</div>';
    foot.innerHTML = '<div class="tot"><span>Total</span><b>' + RD.fmt(tot) + '</b></div>' +
      '<p class="gst">GST included (' + RD.fmt(tot / 11) + ')</p>' + RD.rating() +
      '<button class="btn" type="button" data-checkout style="width:100%">Checkout</button><p class="note" hidden>Concept demo: checkout is switched off.</p>';
  };
  RD.$('#cart').addEventListener('click', function (e) {
    var dv = e.target.closest('[data-del]');
    if (dv) { RD.store.set('rd-del', dv.getAttribute('data-del')); RD.renderCart(); var f2 = RD.$('#cart [data-del="' + dv.getAttribute('data-del') + '"]'); f2 && f2.focus(); return; }
    var r = e.target.closest('[data-remove]');
    if (r) {
      var id = r.getAttribute('data-remove'), idx = cart.map(function (x) { return x.id; }).indexOf(id), l = cart[idx];
      RD.cart.remove(id);
      var nm = l ? (l.snap ? { name: l.snap.name } : RD.any(l.pid)) : null;
      RD.toast((nm ? nm.short || nm.name : 'Item') + ' removed', l ? function () { cart.splice(idx, 0, l); save(); } : null);
      var f = RD.$('#cart [data-remove], #cart .btn'); f && f.focus();
    }
    if (e.target.closest('[data-checkout]')) { var nt = RD.$('#cart .note'); nt.hidden = false; }
  });
  /* Draw the cart once the whole script has run, so every helper it calls exists. */
  Promise.resolve().then(function () { RD.renderCart(); });
  /* newsletter: shows success only, nothing is sent */
  doc.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-nl]'); if (!f) return;
    e.preventDefault();
    var i = f.querySelector('input'), m = f.querySelector('.nlm'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim());
    i.setAttribute('aria-invalid', ok ? 'false' : 'true');
    m.textContent = ok ? 'Thanks, you’re on the list. This is a demo, so nothing was sent.' : 'Enter an email like name@example.com';
    if (ok) i.value = '';
  });
  window.addEventListener('storage', function (e) { if (e.key === 'rd-cart') { cart = RD.store.get('rd-cart', []).filter(okLine); RD.renderCart(); } });

  /* ---------- shared tiles ---------- */
  RD.tile = function (p, o) {
    o = o || {};
    if (p.type === 'g') return RD.gtile(p, o);
    var res = o.res || (p.tier === 2160 ? 2160 : p.tier === 1440 ? 1440 : 1080), sh = RD.ship(p), game = o.game || 'fn';
    var gname = D.games.filter(function (g) { return g.k === game; })[0].name;
    var fps = p.fps ? '<p class="fp">' + p.fps[game][RD.resIdx[res]] + ' fps in ' + gname + ' at ' + RD.resName[res] + ', estimated</p>' : '';
    return '<a class="tile" href="' + RD.url(p) + '"><span class="w">' + RD.pic(p, { alt: '' }) +
      (p.ship === 'rts' ? '<span class="pill"><i></i>Ready to ship</span>' : '') + (p.vid ? '<span class="vb">' + RD.icon('play', '') + 'Build video</span>' : '') + '</span>' +
      '<h3>' + RD.esc(p.name) + '</h3>' + (o.mini ? '' : '<p class="sp">' + RD.esc(p.gpu) + '<br>' + RD.esc(p.cpu) + '</p>' + fps) +
      '<span class="p">' + RD.fmt(p.price) + '</span>' + (o.mini ? '' : '<p class="ship">' + RD.icon('truck') + '<span>' + RD.esc(sh.short) + '</span></p>') + '</a>';
  };
  /* gear tile; o.mini = name and price only (home rails) */
  RD.gtile = function (p, o) {
    o = o || {};
    return '<a class="tile" href="' + RD.url(p) + '"><span class="w ctn">' + RD.pic(p, { alt: '' }) + '</span>' +
      '<h3>' + RD.esc(p.short) + '</h3>' + (o.mini ? '' : '<p class="sp">' + RD.esc(p.spec) + '</p>') + '<span class="p">' + RD.fmt(p.price) + '</span></a>';
  };
  RD.byo = function (cls) {
    return '<a class="byo' + (cls ? ' ' + cls : '') + '" href="builder.html"><span class="w"><img src="img/itx-held.webp" alt="A Radium builder holding a white mini-ITX motherboard over the bench" loading="lazy" style="object-position:58% 40%"></span>' +
      '<span class="cap"><span><b>Build your own</b><span class="m">Built and tested in Yarraville</span></span>' + RD.icon('arrow') + '</span></a>';
  };
})();
