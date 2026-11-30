/* Radium custom PC builder (Flagship look): parts, base builds and the build engine.
   Part names and price differences are the live Radium Builder's (research/builder-parts.json, read 30 Nov 2026).
   NOVA's lists are complete; Prism White's CPU, motherboard, memory, graphics and storage prices are its own.
   Other base builds reuse NOVA's lists with their own defaults. Each base opens on its defaults at its card price,
   so a starting card and the builder can never disagree. Fps come from Radium's estimates in data.js. */
(function () {
  var D = RD.D, SHOP = D.shop;
  function O(id, n, v, x) { var o = { id: id, n: n, v: v }; for (var k in (x || {})) o[k] = x[k]; return o; }
  function list(rows, f) { return rows.map(function (r) { return O(r[0], r[1], r[2], f ? f(r) : r[3]); }); }

  var STEPS = [
    { k: 'cpu', label: 'Processor' }, { k: 'mb', label: 'Motherboard' }, { k: 'ram', label: 'Memory' },
    { k: 'gpu', label: 'Graphics card' }, { k: 'ssd', label: 'Storage' }, { k: 'ssd2', label: 'Second drive' },
    { k: 'psu', label: 'Power supply' }, { k: 'cool', label: 'CPU cooler' }, { k: 'fans', label: 'Fans' },
    { k: 'cab', label: 'Cables' }, { k: 'grill', label: 'Fan grills' }, { k: 'os', label: 'Windows', req: 1 },
    { k: 'acc', label: 'Accessories', multi: 1 }
  ];
  var A4 = { s: 'AM4', m: 'DDR4' }, A5 = { s: 'AM5', m: 'DDR5' };
  var P = {
    cpu: list([['r5-5500', 'Ryzen 5 5500', 0, A4], ['r5-5600', 'Ryzen 5 5600', 52.10, A4], ['r5-8400f', 'Ryzen 5 8400F', 72, A5],
      ['r5-7500f', 'Ryzen 5 7500F', 95.80, A5], ['r5-9500f', 'Ryzen 5 9500F', 218.85, A5], ['r7-7700', 'Ryzen 7 7700', 236.10, A5],
      ['r5-9600x', 'Ryzen 5 9600X', 275.20, A5], ['r7-7800x3d', 'Ryzen 7 7800X3D', 367.20, A5], ['r7-9800x3d', 'Ryzen 7 9800X3D', 540.85, A5],
      ['r9-9950x', 'Ryzen 9 9950X', 891.60, A5], ['r9-9950x3d', 'Ryzen 9 9950X3D', 1062.95, A5]]),
    mb: list([['b550m-ds3h', 'Gigabyte B550M DS3H WIFI', 0, A4], ['b650m-gaming', 'Gigabyte B650M Gaming WIFI', 17.40, A5],
      ['b650em-a', 'ASUS B650EM-A Prime WIFI', 48.45, A5], ['b650m-plus', 'Gigabyte B650M Gaming WiFi Plus', 76.20, A5],
      ['b850m-ayw', 'ASUS B850M AYW Gaming WIFI-CSM', 93.30, A5], ['b650em-e', 'ASUS B650EM-E TUF Gaming WIFI', 97.90, A5],
      ['b850m-gx', 'Gigabyte B850M Gaming X WIFI6E', 170.35, A5], ['b850m-ice', 'Gigabyte B850M Elite ICE WIFI6E', 194.50, A5],
      ['b850m-tuf', 'ASUS B850M TUF PLUS WIFI', 262.35, A5]]),
    ram: list([['d4-16', '16GB DDR4 G.Skill Ripjaws 3200MHz', 0, 'DDR4|16|2 × 8GB'], ['d5-16', '16GB DDR5 Lexar Thor 6000MHz', 199.60, 'DDR5|16|1 × 16GB'],
      ['d4-32', '32GB DDR4 G.Skill Ripjaws 3200MHz', 254.20, 'DDR4|32|2 × 16GB'], ['d5-32rgb', '32GB DDR5 Lexar Thor RGB 6000MHz', 533.70, 'DDR5|32|2 × 16GB'],
      ['d5-32', '32GB DDR5 Lexar Thor 6000MHz', 649.40, 'DDR5|32|2 × 16GB'], ['d4-64', '64GB DDR4 G.Skill Ripjaws 2666MHz', 813.20, 'DDR4|64|2 × 32GB'],
      ['d5-64rgb', '64GB DDR5 Lexar Thor RGB 6000MHz', 1593.20, 'DDR5|64|2 × 32GB'], ['d5-128rgb', '128GB DDR5 Lexar Thor RGB 6000MHz', 2522.70, 'DDR5|128|2 × 64GB']],
      function (r) { var x = r[3].split('|'); return { m: x[0], gb: +x[1], sub: x[2] }; }),
    // t = screen the card is made for (Radium's own tiers in data.js); w = minimum power supply
    gpu: list([['none', 'No graphics card, I’ll add my own', -280.80, '0|650|'], ['rtx3050', 'Palit RTX 3050 6GB Dual', 0, '1080|650|RTX 3050'],
      ['rx7600', 'RX 7600 8GB', 228, '1080|650|RX 7600'], ['rx9060', 'XFX Dual RX 9060 8GB', 319.44, '1080|650|RX 9060 8GB'],
      ['rtx5060', 'Palit RTX 5060 8GB Dual', 417.01, '1080|650|RTX 5060 8GB'], ['rtx5060ti', 'Palit RTX 5060 Ti 8GB Dual', 441.54, '1080|650|RTX 5060 Ti 8GB'],
      ['rtx5060ti16', 'RTX 5060 Ti 16GB', 562, '1080|650|RTX 5060 Ti 16GB'], ['rx9070gre', 'XFX RX 9070 GRE 12GB', 575.85, '1440|650|RX 9070 GRE 12GB'],
      ['rx9060xt', 'XFX Swift RX 9060 XT OC 16GB', 630.08, '1440|650|RX 9060 XT'], ['rx9060xt-w', 'XFX Swift RX 9060 XT OC 16GB, white', 641.18, '1440|650|RX 9060 XT'],
      ['rtx5070-gb', 'Gigabyte RTX 5070 12GB Windforce', 1039.83, '1440|650|RTX 5070 12GB'], ['rtx5070-w', 'Palit RTX 5070 12GB, white', 1045.22, '1440|650|RTX 5070 12GB'],
      ['rtx5070-asus', 'ASUS RTX 5070 12GB Prime', 1090.89, '1440|650|RTX 5070 12GB'], ['rtx5070-palit', 'Palit RTX 5070 12GB Infinity 3', 1113.09, '1440|650|RTX 5070 12GB'],
      ['rx9070xt', 'XFX RX 9070 XT 16GB Triplefan OC', 1149.72, '1440|750|RX 9070 XT 16GB'], ['rx9070xt-w', 'XFX RX 9070 XT 16GB Triplefan OC, white', 1223.93, '1440|750|RX 9070 XT 16GB'],
      ['rtx5070ti-asus', 'ASUS RTX 5070 Ti 16GB Prime', 1548.21, '2160|750|RTX 5070 Ti 16GB'], ['rtx5070ti-palit', 'Palit RTX 5070 Ti 16GB Gaming Pro', 1600.38, '2160|750|RTX 5070 Ti 16GB'],
      ['rtx5070ti-sff', 'Gigabyte RTX 5070 Ti 16GB Windforce SFF', 2145.39, '2160|750|RTX 5070 Ti 16GB'], ['rtx5080', 'Palit RTX 5080 16GB Infinity 3', 2456.19, '2160|850|RTX 5080 16GB']],
      function (r) { var x = r[3].split('|'); return { t: +x[0], w: +x[1], ref: x[2] }; }),
    ssd: list([['s512', '512GB Lexar NQ780', 0, '5,000'], ['s1-nq780', '1TB Lexar NQ780', 76.60, '7,000'], ['s1-nm990', '1TB Lexar NM990', 152.20, '14,000'],
      ['s1-nm790', '1TB Lexar NM790', 194.20, '7,400'], ['s2-nq780', '2TB Lexar NQ780', 365.80, '7,000'], ['s2-nm790', '2TB Lexar NM790', 365.80, '7,400'],
      ['s2-nm990', '2TB Lexar NM990', 383.80, '14,000'], ['s4-nq780', '4TB Lexar NQ780', 775, '7,000'], ['s4-nm990', '4TB Lexar NM990', 801.40, '14,000']],
      function (r) { return { sub: 'Gen4 NVMe, up to ' + r[3] + ' MB/s' }; }),
    ssd2: list([['none', 'None', 0], ['s512', '512GB Lexar NQ780', 161], ['s1-nq780', '1TB Lexar NQ780', 237.60], ['s1-nm990', '1TB Lexar NM990', 313.20],
      ['s1-nm790', '1TB Lexar NM790', 355.20], ['s2-nq780', '2TB Lexar NQ780', 526.80], ['s2-nm790', '2TB Lexar NM790', 526.80], ['s2-nm990', '2TB Lexar NM990', 544.80],
      ['s4-nq780', '4TB Lexar NQ780', 936], ['s4-nm990', '4TB Lexar NM990', 962.40]]),
    psu: list([['fsp650', '650W FSP VIC BD, 80+ Bronze', 0, 650], ['gb650', '650W Gigabyte P650G, 80+ Bronze', 4, 650], ['asus750', '750W ASUS Prime, 80+ Bronze', 30.40, 750],
      ['fsp750g', '750W FSP VIC GD, 80+ Gold', 37.60, 750], ['fsp850g', '850W FSP VITA GD, 80+ Gold', 53.20, 850], ['fsp850gm', '850W FSP VITA GM, 80+ Gold', 83.20, 850],
      ['asus850', '850W ASUS Prime, 80+ Gold', 130, 850], ['fsp1000', '1000W FSP VITA, 80+ Gold', 170.80, 1000]], function (r) { return { w: r[3] }; }),
    cool: list([['wraith', 'AMD Wraith Cooler', 0], ['assassin', 'Thermalright Assassin RGB, black', 37.74], ['assassin-w', 'Thermalright Assassin RGB, white', 37.74],
      ['radium240', 'Radium 240mm Liquid', 44.40], ['valk240', 'Valkyrie 240mm A240', 68.82], ['aqua240', 'Thermalright 240mm Aqua Elite', 69.93],
      ['ak400', 'Deepcool AK400 Digital', 76.59], ['aqua360', 'Thermalright 360mm Aqua Elite', 92.13], ['fw240', 'Thermalright 240mm Warframe FW240', 109.89],
      ['trofeo360', 'Thermalright 360mm Trofeo Vision LCD', 176.49], ['fw360', 'Thermalright 360mm Warframe FW360', 183.15], ['kraken240', 'NZXT 240mm Kraken Plus', 309.69],
      ['valk360', 'Valkyrie 360mm N360 LCD', 331.89], ['tryx360', 'TRYX 360mm Panorama SE LCD', 365.19], ['ryu360', 'ASUS 360mm ROG RYU SLC LCD', 664.89]]),
    fans: list([['argb3', '3 × Radium ARGB fans, black', 0], ['argb3-w', '3 × Radium ARGB fans, white', 0], ['argb6', '6 × Radium ARGB fans, black', 10.98],
      ['corsair6', '6 × Corsair RS12 120mm ARGB', 97.56], ['lianli6', '6 × Lian Li UNI Fan SL-Infinity 120mm', 288.48]]),
    cab: list([['std', 'Standard cables', 0], ['blk', 'Cable sleeve kit, black', 27.30], ['wht', 'Cable sleeve kit, white', 44.20],
      ['redblk', 'Cable sleeve kit, red and black', 52], ['blkwht', 'Cable sleeve kit, black and white', 149.50]]),
    grill: [O('none', 'None', 0)],
    os: list([['own', 'No Windows, I’ll use my own', 0], ['home', 'Windows 11 Home', 179], ['pro', 'Windows 11 Pro', 250]]),
    acc: list([['mchose-a5', 'MCHOSE A5 V3 8K Wireless Gaming Mouse', 79], ['mchose-v9', 'MCHOSE V9 Pro Wireless Gaming Headset', 79], ['node75', 'NuPhy Node75 High-Profile Wireless Mechanical Keyboard', 139],
      ['kc-mat', 'Keychron Desk Mat 900 × 400 mm, black', 39], ['fantech-p51', 'Fantech Peripheral Bundle, Black Edition (P51)', 59], ['vx9s', 'Fantech Kanata VX9S RGB, black', 19],
      ['kc-g4', 'Keychron G4 8K Wireless Gaming Mouse', 129], ['yunzii-m2', 'YUNZII M2 Dual 8K Wireless Gaming Mouse', 99], ['pulsar-jx', 'Pulsar Jinggg-X 8K Wireless Gaming Mouse (Medium)', 209],
      ['horus', 'MelGeek Horus 8K Wireless Gaming Mouse', 179], ['thorn', 'LAMZU Thorn V2 8K Wireless Gaming Mouse', 199], ['beastmax', 'WLMouse Beast X Max 8K Magnesium Gaming Mouse', 269],
      ['am-inf', 'Angry Miao AM Infinity Wireless Gaming Mouse', 249], ['hg31', 'Fantech CRUZE 7.1 HG31 Wired Gaming Headset', 49], ['maxpower', 'Fantech MAXPOWER 2 Mechanical Keyboard with Wrist Rest', 59],
      ['kc-v1', 'Keychron V1 Ultra 8K Wireless Mechanical Keyboard', 179], ['b75', 'YUNZII B75 Pro Wireless Mechanical Keyboard', 129], ['g75', 'MCHOSE G75 Pro Wireless Mechanical Keyboard', 99],
      ['air75', 'NuPhy Air75 V3 Wireless Low-Profile Mechanical Keyboard', 219], ['real67', 'MelGeek REAL67 Magnetic HE Gaming Keyboard', 199], ['ez63', 'IQUNIX EZ63 8K Magnetic HE Gaming Keyboard', 349],
      ['ice63', 'Dry Studio Ice Ring 63 RT 8K Magnetic HE Gaming Keyboard', 249], ['lite84', 'Lofree Flow Lite84 Low-Profile Wireless Mechanical Keyboard', 149], ['neo75', 'Qwertykeys Neo75 Prebuilt Wireless Mechanical Keyboard', 279],
      ['rainy75', 'WOBKEY Rainy 75 Wireless Mechanical Keyboard', 179], ['mp905', 'Fantech ATO MP905 Desk Mat (Kanagawa Wave)', 29], ['cat-mat', 'YUNZII Keynovo Cat Desk Mat 900 × 400 mm', 35],
      ['saturn', 'Pulsar eS Saturn Pro Soft XL Mousepad, Jet Black', 99], ['csm', 'Arbiter Studio Chainsaw Man XL Cloth Mousepad', 79], ['rin', 'Dysphoria RIN Glass Mousepad', 199],
      ['dgm20s', 'MAONO DGM20S Gamerwave USB RGB Microphone with Boom Arm', 79], ['pd200xs', 'MAONO PD200XS USB/XLR Dynamic Microphone with Boom Arm', 129], ['quarks', 'MOONDROP Quarks Wired In-Ear Monitors with Mic', 29]])
  };
  D.grills.designs.forEach(function (d) {
    [3, 6].forEach(function (n) { var col = d.only || 'black', v = n === 3 ? (col === 'white' ? 45 : 30) : (col === 'white' ? 75 : 50); P.grill.push(O(d.id + n, n + ' × ' + d.name + ' fan grills, ' + col, v, { n: n, img: D.grillImg(d, col, 120) })); });
  });
  var POP = { cpu: ['r5-5600', 'r5-7500f', 'r7-7800x3d', 'r7-9800x3d'], ram: ['d5-16', 'd4-32', 'd5-32rgb'], ssd: ['s1-nq780', 's2-nq780', 's4-nq780'], ssd2: ['none', 's1-nq780', 's2-nq780'],
    psu: ['fsp750g', 'fsp850g'], cool: ['assassin', 'radium240', 'aqua360'], fans: ['argb6', 'corsair6', 'lianli6'], cab: ['blk', 'wht', 'redblk', 'blkwht'], grill: ['logo3', 'sakura3', 'hitmarker3'],
    os: ['own', 'home', 'pro'], acc: ['mchose-a5', 'mchose-v9', 'node75', 'kc-mat'], mb: ['b650em-e', 'b850m-gx'] };

  /* base builds: the live landing cards. def = what the builder opens with (and what the card shows) */
  function base(id, name, price, img, col, def, x) {
    var d = { cpu: 'r5-5500', mb: 'b550m-ds3h', ram: 'd4-16', gpu: 'rtx3050', ssd: 's512', ssd2: 'none', psu: 'fsp650', cool: 'wraith', fans: col === 'white' ? 'argb3-w' : 'argb3', cab: 'std', grill: 'none', os: null, acc: [] };
    for (var k in def) d[k] = def[k];
    var o = { id: id, name: name, price: price, img: SHOP + img, col: col, def: d };
    for (var j in (x || {})) o[j] = x[j];
    return o;
  }
  var AM5 = { cpu: 'r5-7500f', mb: 'b650m-gaming', ram: 'd5-16', ssd: 's1-nq780' };
  function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  var BASES = [
    base('nova', 'NOVA', 1243, '6_4ad74f0d-5150-4ff0-b236-8ae965967d14.webp', 'black', {}, { pair: 'nova-oz', cs: 'FSP Radium s343, black' }),
    base('solar', 'SOLAR', 1250, 'New_Project_72_05c73a9d-635e-4e4d-9f8c-5cc7593ebc39.png', 'white', { gpu: 'rx7600' }),
    base('nova-oz', 'NOVA Oz', 1305, '4_3cab1ab5-5eef-4faa-ae89-442734243c22.png', 'white', {}, { pair: 'nova' }),
    /* Prism Black and NZXT are left out: their only listing photos carry a stale EOFY sale graphic */
    base('prism-white', 'Prism White', 1836, '1.1_9c61ea08-d711-462f-98c9-730cc0dba2ed.jpg', 'white', m(AM5, { gpu: 'rx9060', cool: 'assassin-w' }), {
      only: { cpu: ['r5-7500f', 'r7-7700', 'r5-9500f', 'r5-9600x', 'r7-7800x3d', 'r7-9800x3d', 'r9-9950x', 'r9-9950x3d'], mb: ['b650m-gaming', 'b650m-plus', 'b650em-e', 'b850m-ayw', 'b850m-ice', 'b850m-gx', 'b850m-tuf'],
        ram: ['d5-16', 'd5-32', 'd5-32rgb', 'd5-64rgb', 'd5-128rgb'], gpu: ['none', 'rx9060', 'rtx5060', 'rtx5060ti', 'rx9060xt-w', 'rx9060xt', 'rtx5070-w', 'rtx5070-gb', 'rtx5070-asus', 'rtx5070-palit', 'rx9070xt-w', 'rtx5070ti-asus', 'rtx5070ti-palit', 'rtx5070ti-sff'],
        ssd: ['s1-nq780', 's1-nm990', 's1-nm790', 's2-nq780', 's2-nm790', 's2-nm990', 's4-nq780', 's4-nm990'] },
      vals: { cpu: { 'r5-7500f': 0, 'r7-7700': 169.10, 'r5-9500f': 151.85, 'r5-9600x': 208.20, 'r7-7800x3d': 300.20, 'r7-9800x3d': 473.85, 'r9-9950x': 824.60, 'r9-9950x3d': 995.95 },
        mb: { 'b650m-gaming': 0, 'b650m-plus': 58.80, 'b650em-e': 97.90, 'b850m-ayw': 93.30, 'b850m-ice': 194.50, 'b850m-gx': 170.35, 'b850m-tuf': 262.35 },
        ram: { 'd5-16': 0, 'd5-32': 540.40, 'd5-32rgb': 424.70, 'd5-64rgb': 1484.20, 'd5-128rgb': 2413.70 },
        gpu: { none: -483.20, rx9060: 0, rtx5060: 164.01, rtx5060ti: 188.54, 'rtx5070-palit': 860.09, 'rtx5070-w': 725.78, 'rtx5070-asus': 837.89, 'rtx5070-gb': 786.83, 'rx9070xt-w': 904.49,
          'rtx5070ti-palit': 1347.38, 'rtx5070ti-sff': 1892.39, 'rtx5070ti-asus': 1295.21, 'rx9060xt-w': 321.74, rx9060xt: 310.64 },
        ssd: { 's1-nq780': 0, 's1-nm790': 157.20, 's1-nm990': 115.20, 's2-nq780': 328.80, 's2-nm790': 328.80, 's2-nm990': 346.80, 's4-nq780': 738, 's4-nm990': 764.40 } } }),
    base('lunchbox', 'LUNCHBOX', 1882, '1_132410d9-5593-4b03-b38e-171748136960.jpg', 'black', m(AM5, { gpu: 'rx9060' })),
    base('terror', 'TERROR', 1929, '1_67435d8e-05d4-4165-916a-b44b8ad97e5a.png', 'black', m(AM5, { gpu: 'rtx5060ti' })),
    base('omen', 'OMEN', 2091, 'DSC07010_64278539-4162-46e4-8f37-e4d70f5d5ffd.png', 'black', m(AM5, { gpu: 'rx9060xt' })),
    base('fractal-terra', 'FRACTAL TERRA', 2408, 'terra_mini_1.png', 'black', m(AM5, { cpu: 'r5-8400f', gpu: 'rx9060' })),
    base('proart', 'ProArt', 3309, 'proart_1.png', 'black', m(AM5, { cpu: 'r5-9600x', gpu: 'rtx5060ti16', ram: 'd5-32rgb', mb: 'b650em-e', cool: 'aqua240' })),
    base('matrix', 'Matrix', 3513, 'MATRIX090400FIXED.png', 'black', m(AM5, { cpu: 'r5-9600x', gpu: 'rx9060xt', ram: 'd5-32rgb', mb: 'b850m-gx', cool: 'aqua360', fans: 'argb6' })),
    base('predator', 'PREDATOR', 4915, 'New_Project_98.png', 'black', m(AM5, { cpu: 'r7-9800x3d', gpu: 'rx9070xt', ram: 'd5-32rgb', mb: 'b850m-gx', ssd: 's2-nq780', psu: 'fsp850g', cool: 'aqua360', fans: 'argb6' }))
  ];

  /* estimated fps: Radium's figures per graphics card (data.js), scaled for the processor */
  var CPUF = { 'Ryzen 5 5500': 0.88, 'Ryzen 5 5600': 0.93, 'Ryzen 5 8400F': 0.96, 'Ryzen 5 7500F': 1, 'Core Ultra 5 225F': 0.98, 'Ryzen 5 9500F': 1.03, 'Ryzen 7 7700': 1.03, 'Ryzen 7 7700X': 1.04,
    'Core Ultra 5 250K Plus': 1.04, 'Ryzen 5 9600X': 1.05, 'Core Ultra 7 270K Plus': 1.07, 'Ryzen 9 9950X': 1.08, 'Ryzen 7 7800X3D': 1.18, 'Ryzen 7 9800X3D': 1.25, 'Ryzen 9 9950X3D': 1.25 };
  var RW = [1, 0.5, 0.15];
  function cf(cpu, i) { return 1 + ((CPUF[cpu] || 1) - 1) * RW[i]; }
  var EXTRA = { 'RTX 3050': { fn: [60, 42, 22], cs2: [140, 95, 50], mr: [60, 42, 22], bf6: [55, 38, 18] },
    'RX 7600': { fn: [72, 52, 26], cs2: [150, 100, 52], mr: [80, 58, 30], bf6: [72, 50, 24] },
    'RX 9060 XT': { fn: [95, 75, 42], cs2: [185, 130, 66], mr: [110, 80, 45], bf6: [110, 80, 42] } };
  var FPS = {};
  function fpsRef(ref) {
    if (FPS[ref]) return FPS[ref];
    if (EXTRA[ref]) return (FPS[ref] = EXTRA[ref]);
    var pcs = RD.gaming.filter(function (p) { return p.gpu === ref; }), out = {};
    if (!pcs.length) return null;
    D.games.forEach(function (g) { out[g.k] = [0, 1, 2].map(function (i) { return pcs.reduce(function (s, p) { return s + p.fps[g.k][i] / cf(p.cpu, i); }, 0) / pcs.length; }); });
    return (FPS[ref] = out);
  }

  var B = RD.B = { steps: STEPS, parts: P, bases: BASES, pop: POP };
  B.base = function (id) { return BASES.filter(function (b) { return b.id === id; })[0] || null; };
  B.opt = function (k, id) { return P[k].filter(function (o) { return o.id === id; })[0] || null; };
  B.opts = function (b, k) { var only = b.only && b.only[k]; return P[k].filter(function (o) { return !only || only.indexOf(o.id) > -1; }); };
  B.val = function (b, k, id) {
    if (!id) return 0;
    var o = B.opt(k, id); if (!o) return 0;
    if (k === 'grill' && o.n === 3 && RD.sale()) return 0;
    return b.vals && b.vals[k] && b.vals[k][id] !== undefined ? b.vals[k][id] : o.v;
  };
  B.total = function (b, sel) {
    var t = b.price;
    STEPS.forEach(function (s) {
      if (s.multi) { (sel[s.k] || []).forEach(function (id) { t += B.val(b, s.k, id); }); return; }
      t += B.val(b, s.k, sel[s.k]) - B.val(b, s.k, b.def[s.k]);
    });
    return Math.round(t);
  };
  B.fps = function (sel, res) {
    var g = B.opt('gpu', sel.gpu), c = B.opt('cpu', sel.cpu), i = RD.resIdx[res];
    if (!g || !g.ref) return null;
    var r = fpsRef(g.ref); if (!r) return null;
    var out = {}; D.games.forEach(function (gm) { out[gm.k] = Math.max(5, Math.round(r[gm.k][i] * cf(c.n, i) / 5) * 5); });
    return out;
  };
  B.tier = function (sel) { var g = B.opt('gpu', sel.gpu); return g ? g.t : 0; };
  /* choosing a part: fill in the cheapest compatible motherboard, memory and power supply; hide nothing silently */
  function cheapest(b, k, ok) { return B.opts(b, k).filter(ok).sort(function (x, y) { return B.val(b, k, x.id) - B.val(b, k, y.id); })[0]; }
  B.apply = function (b, sel, k, id) {
    var s = JSON.parse(JSON.stringify(sel)), changed = [];
    if (B.parts[k] && STEPS.filter(function (x) { return x.k === k; })[0].multi) {
      var i = s[k].indexOf(id); if (i > -1) s[k].splice(i, 1); else s[k].push(id);
      return { sel: s, changed: changed };
    }
    s[k] = id;
    if (k === 'cpu') {
      var c = B.opt('cpu', id);
      if (B.opt('mb', s.mb).s !== c.s) { var mb = cheapest(b, 'mb', function (o) { return o.s === c.s; }); if (mb) { s.mb = mb.id; changed.push('mb'); } }
    }
    if (k === 'cpu' || k === 'mb') {
      var mt = B.opt('mb', s.mb).m, cur = B.opt('ram', s.ram);
      if (cur.m !== mt) {
        var same = cheapest(b, 'ram', function (o) { return o.m === mt && o.gb === cur.gb; }) || cheapest(b, 'ram', function (o) { return o.m === mt; });
        if (same) { s.ram = same.id; changed.push('ram'); }
      }
    }
    if (k === 'gpu') {
      var need = B.opt('gpu', id).w;
      if (B.opt('psu', s.psu).w < need) { var ps = cheapest(b, 'psu', function (o) { return o.w >= need; }); if (ps) { s.psu = ps.id; changed.push('psu'); } }
    }
    return { sel: s, changed: changed };
  };
  B.compatible = function (b, sel, k, o) {
    if (k === 'mb') return o.s === B.opt('cpu', sel.cpu).s;
    if (k === 'ram') return o.m === B.opt('mb', sel.mb).m;
    if (k === 'psu') return o.w >= B.opt('gpu', sel.gpu).w;
    return true;
  };
  B.defaults = function (b) { return JSON.parse(JSON.stringify(b.def)); };
  B.short = function (k, id) { var o = B.opt(k, id); return o ? o.n : ''; };
  B.parse = function (b, q) {
    var sel = B.defaults(b);
    STEPS.forEach(function (s) {
      var v = q.get(s.k); if (v === null) return;
      if (s.multi) { sel[s.k] = v.split('.').filter(function (id) { return B.opts(b, s.k).some(function (o) { return o.id === id; }); }); return; }
      if (B.opts(b, s.k).some(function (o) { return o.id === v; })) sel[s.k] = v;
    });
    /* repair anything an edited link made incompatible */
    if (B.opt('mb', sel.mb).s !== B.opt('cpu', sel.cpu).s) sel = B.apply(b, sel, 'cpu', sel.cpu).sel;
    if (B.opt('ram', sel.ram).m !== B.opt('mb', sel.mb).m) sel = B.apply(b, sel, 'mb', sel.mb).sel;
    if (B.opt('psu', sel.psu).w < B.opt('gpu', sel.gpu).w) sel = B.apply(b, sel, 'gpu', sel.gpu).sel;
    return sel;
  };
  B.query = function (b, sel, extra) {
    var u = new URLSearchParams(); u.set('base', b.id);
    STEPS.forEach(function (s) {
      if (s.multi) { if (sel[s.k].length) u.set(s.k, sel[s.k].join('.')); return; }
      if (sel[s.k] && sel[s.k] !== b.def[s.k]) u.set(s.k, sel[s.k]);
    });
    for (var k in (extra || {})) if (extra[k]) u.set(k, extra[k]);
    return u.toString();
  };
  B.card = function (b) { var d = b.def, g = B.opt('gpu', d.gpu), r = B.opt('ram', d.ram), ss = B.opt('ssd', d.ssd); return [g.n.replace(/^(Palit|XFX|ASUS|Gigabyte) (Dual |Swift )?/, '').replace(/ (Dual|OC|Prime|Windforce|Infinity 3|Triplefan OC)/g, ''), B.short('cpu', d.cpu), r.gb + 'GB ' + r.m + ', ' + ss.n.split(' ')[0] + ' SSD']; };
  B.gpuShort = function (id) { var g = B.opt('gpu', id); return g ? g.n.replace(/^(Palit|XFX|ASUS|Gigabyte) (Dual |Swift )?/, '').replace(/ (Dual|OC|Prime|Windforce SFF|Windforce|Infinity 3|Triplefan OC|Gaming Pro)/g, '') : ''; };
})();
