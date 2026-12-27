(function () {
  'use strict';
  var TD = window.TD, S = TD.S, V = TD.V, K = TD.K;
  var ell = TD.ell, rect = TD.rect, poly = TD.poly;
  var INK = '#2a1a1e';
  var HS = {
    fur: '#e0883a',
    furD: '#b8612a',
    patch: '#7a3e20',
    white: '#fbf4ea',
    ear: '#9a9096',
    earIn: '#d8a8a8',
    nose: '#f0a0a8',
    paw: '#f6c4c4',
    tie: '#8a1e2e'
  };
  function staffDraw(x, f) {
    var cx = 12;
    ell(x, cx, 25, 9, 9, HS.fur);
    ell(x, cx, 26, 6.5, 7.5, HS.white);
    ell(x, cx - 7.5, 3.8 + 2, 2.6, 2.6, HS.ear);
    ell(x, cx + 7.5, 3.8 + 2, 2.6, 2.6, HS.ear);
    ell(x, cx - 7.5, 6, 1.4, 1.4, HS.earIn);
    ell(x, cx + 7.5, 6, 1.4, 1.4, HS.earIn);
    ell(x, cx, 11, 9.5, 8, HS.fur);
    ell(x, cx - 6.5, 13, 2.6, 3.2, HS.patch);
    ell(x, cx + 6.5, 13, 2.6, 3.2, HS.patch);
    ell(x, cx, 15.5, 5.5, 3.6, HS.white);
    ell(x, cx - 6.8, 16.5, 2.4, 2, HS.white);
    ell(x, cx + 6.8, 16.5, 2.4, 2, HS.white);
    rect(x, cx - 2.5, 4.5, 5, 2, HS.furD);
    if (f === 'blink' || f === 'joy') {
      rect(x, cx - 4.5, 11, 2.5, 1, INK);
      rect(x, cx + 2, 11, 2.5, 1, INK);
    } else {
      ell(x, cx - 3.3, 11, 1.4, 1.5, INK);
      ell(x, cx + 3.3, 11, 1.4, 1.5, INK);
      rect(x, cx - 3.8, 10.2, 1, 1, '#ffffff');
      rect(x, cx + 2.8, 10.2, 1, 1, '#ffffff');
    }
    ell(x, cx, 14, 1.3, 1, HS.nose);
    rect(x, cx - 0.5, 15, 1, 1, '#c87880');
    if (f === 'joy') {
      rect(x, cx - 1.5, 16.5, 3, 1, '#c87880');
    }
    poly(x, [
      cx - 3.5,
      19.5,
      cx,
      21,
      cx - 3.5,
      22.5
    ], HS.tie);
    poly(x, [
      cx + 3.5,
      19.5,
      cx,
      21,
      cx + 3.5,
      22.5
    ], HS.tie);
    rect(x, cx - 1, 20.2, 2, 1.8, '#5a1018');
    ell(x, cx - 4.5, 26, 1.8, 1.4, HS.paw);
    ell(x, cx + 4.5, 26, 1.8, 1.4, HS.paw);
  }
  var staffImg = {};
  function staff(f) {
    return staffImg[f] || (staffImg[f] = TD.pix(20, 25, function (x) {
      x.scale(0.82, 0.82);
      staffDraw(x, f);
    }, {
      outline: '#3a2418',
      threshold: 100
    }));
  }
  V.HAM_X = 54;
  V.drawCounterStaff = function (x, t, e) {
    var f = e && e.joyT > 0 ? 'joy' : (t + 1.3) % 3.7 < 0.15 ? 'blink' : 'idle';
    var bob = f === 'joy' ? Math.round(Math.abs(Math.sin(t * 10)) * 2) : Math.floor(t * 1.6) % 2;
    var img = staff(f);
    x.drawImage(img, V.HAM_X - Math.round(img.width / 2), V.COUNTER_TOP - 19 - bob);
  };
  var KINDS = {
    golden: {
      back: '#e0883a',
      backD: '#b8612a',
      belly: '#fbf4ea',
      ear: '#9a9096',
      cheek: '#7a3e20'
    },
    djungarian: {
      back: '#9a9488',
      backD: '#5a5650',
      belly: '#f6f2ec',
      ear: '#8a7e7a',
      stripe: '#3e3a36'
    },
    roborovski: {
      back: '#d8b888',
      backD: '#b8956a',
      belly: '#fffaf2',
      ear: '#c8a888',
      brow: true
    },
    campbell: {
      back: '#f2eee6',
      backD: '#d8d0c4',
      belly: '#ffffff',
      ear: '#e0b8b8',
      stripe: '#c8beb0'
    },
    chinese: {
      back: '#9a7048',
      backD: '#6a4a2e',
      belly: '#f2eadc',
      ear: '#8a6a50',
      stripe: '#4a3020',
      tail: true,
      slim: true
    }
  };
  S.HAM_KINDS = Object.keys(KINDS);
  S.drawHam = function (x, L, o) {
    var k = KINDS[L.ham] || KINDS.golden, cx = 8, back = o.view === 'back', step = o.step || 0, f = o.face || 'idle';
    var bw = k.slim ? 4.6 : 5.6;
    if (!o.sit) {
      var lf = step > 0 ? 1 : 0, rf = step < 0 ? 1 : 0;
      ell(x, cx - 2.4, 25.6 - lf, 1.8, 1.2, '#f2b8b8');
      ell(x, cx + 2.4, 25.6 - rf, 1.8, 1.2, '#f2b8b8');
    }
    if (k.tail && back)
      rect(x, cx - 0.5, 24, 1.2, 2.5, '#d8a8a0');
    ell(x, cx, 20.5, bw, 5.4, k.back);
    ell(x, cx - 4.6, 10.4, 1.8, 1.8, k.ear);
    ell(x, cx + 4.6, 10.4, 1.8, 1.8, k.ear);
    ell(x, cx, 14.5, 5.6, 4.8, k.back);
    if (back) {
      if (k.stripe)
        rect(x, cx - 0.6, 10.5, 1.2, 14, k.stripe);
      ell(x, cx, 13, 3.5, 1.5, k.backD);
      return;
    }
    ell(x, cx, 21.5, bw - 1.6, 4, k.belly);
    ell(x, cx, 17, 3.6, 2.2, k.belly);
    if (k.cheek) {
      ell(x, cx - 4, 15.5, 1.5, 2, k.cheek);
      ell(x, cx + 4, 15.5, 1.5, 2, k.cheek);
    }
    if (k.stripe)
      rect(x, cx - 0.5, 9.8, 1, 2.6, k.stripe);
    if (k.brow) {
      rect(x, cx - 3.4, 12.3, 2, 0.8, '#fffaf2');
      rect(x, cx + 1.4, 12.3, 2, 0.8, '#fffaf2');
    }
    if (f === 'joy') {
      rect(x, cx - 3, 14, 2, 0.9, INK);
      rect(x, cx + 1, 14, 2, 0.9, INK);
    } else {
      ell(x, cx - 2.1, 14.2, 0.95, 1.05, INK);
      ell(x, cx + 2.1, 14.2, 0.95, 1.05, INK);
    }
    if (f === 'mad') {
      rect(x, cx - 3.2, 12.4, 2, 0.8, INK);
      rect(x, cx + 1.2, 12.4, 2, 0.8, INK);
    }
    if (f === 'sad')
      rect(x, cx + 2.6, 15.3, 0.8, 1.6, '#7ac8ff');
    ell(x, cx, 16.4, 0.8, 0.6, '#f0a0a8');
    ell(x, cx - 2.2, 19.5, 1.2, 0.9, '#f6c4c4');
    ell(x, cx + 2.2, 19.5, 1.2, 0.9, '#f6c4c4');
  };
  var rl0 = S.randomLook;
  S.HAM_P = 0.15;
  S.randomLook = function () {
    var L = rl0.apply(this, arguments);
    if (Math.random() < S.HAM_P)
      L.ham = S.HAM_KINDS[Math.floor(Math.random() * S.HAM_KINDS.length)];
    return L;
  };
  S.SEED_P = 0.12;
  var D = K.defs.otoshi, init0 = D.init, how0 = D.how;
  D.init = function (T) {
    init0.call(this, T);
    if (Math.random() < S.SEED_P) {
      T.s.seed = true;
      T.s.icon = 'seed';
    }
  };
  D.how = function (T, grp) {
    var h = how0.call(this, T, grp);
    if (!(T && T.s && T.s.seed))
      return h;
    return [
      String(h[0] || '').replace('びんをタップするとスプーン1ぱい盛れます', 'ひまわりのタネ！びんをタップで1ぱい').replace('びんをタップで', 'タネのびんをタップで').replace('ひまわりのタネ！タネのびん', 'ひまわりのタネ！びん'),
      h[1]
    ];
  };
  function seedIcon(x) {
    ell(x, 7, 10.5, 6, 2.4, '#f2f0ea');
    ell(x, 7, 10, 4.4, 1.5, '#d8d4cc');
    [
      [
        4.6,
        7.4,
        -0.6
      ],
      [
        9.4,
        7.4,
        0.6
      ],
      [
        7,
        5.6,
        0
      ]
    ].forEach(function (p) {
      x.save();
      x.translate(p[0], p[1]);
      x.rotate(p[2]);
      ell(x, 0, 0, 1.8, 3.1, '#4a443e');
      rect(x, -0.5, -2.5, 1, 5, '#fbf6ea');
      rect(x, -1.3, -1.2, 0.5, 2.6, '#a89e90');
      rect(x, 0.8, -1.2, 0.5, 2.6, '#a89e90');
      x.restore();
    });
  }
  function omuIcon(x) {
    ell(x, 7, 10, 6.5, 3, '#ffffff');
    ell(x, 7, 8.5, 5.5, 3.6, '#f2c23a');
    ell(x, 5.5, 7.5, 2.6, 1.4, '#ffd860');
    x.strokeStyle = '#d8202a';
    x.lineWidth = 1.2;
    x.beginPath();
    x.moveTo(3.2, 8.6);
    x.lineTo(4.6, 7.4);
    x.lineTo(6, 8.8);
    x.lineTo(7.4, 7.4);
    x.lineTo(8.8, 8.8);
    x.lineTo(10.4, 7.6);
    x.stroke();
  }
  var bi0 = S.buildIcons;
  S.buildIcons = function () {
    S.iconOverride = S.iconOverride || {};
    S.iconOverride.omurice = omuIcon;
    bi0.apply(this, arguments);
    S.icon.seed = TD.pix(14, 14, seedIcon, {
      outline: '#2a1418',
      threshold: 90
    });
  };
}());
