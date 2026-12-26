(function () {
  'use strict';
  var TD = window.TD;
  var S = TD.S;
  var ell = TD.ell, rect = TD.rect, poly = TD.poly;
  var SKIN = '#f6d8c4', SKIN2 = '#e8bca4', SKIN3 = '#d8a088';
  var HAIR = '#3a2418', HAIR2 = '#5a3a26', HAIR3 = '#74503a';
  var SH = '#f6f2ea', SH2 = '#dcd6cc', VE = '#26222c', VE2 = '#3a3542', BOW = '#8a1a2a', BOW2 = '#5e0e1a';
  var AP = '#5e3a22', AP2 = '#7a4e2e', AP3 = '#4a2c18', PANTS = '#2a2630', SHOE = '#4a2e1e', GOLD = '#d8b04a';
  var FACES = [
    [
      SKIN,
      SKIN2,
      '#f4a8a8'
    ],
    [
      '#ece0ee',
      '#dcc8de',
      '#f0a8c0'
    ],
    [
      '#d6dcf4',
      '#bcc4e4',
      '#c8b8e8'
    ]
  ];
  function clip(x, pts, fn) {
    x.save();
    x.beginPath();
    x.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2)
      x.lineTo(pts[i], pts[i + 1]);
    x.closePath();
    x.clip();
    fn();
    x.restore();
  }
  function arm(x, sx, sy, hx, hy) {
    var dx = hx - sx, dy = hy - sy, L = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx);
    x.save();
    x.translate(sx, sy);
    x.rotate(a);
    clip(x, [
      0,
      -3.5,
      L - 3,
      -3,
      L - 3,
      3,
      0,
      3.5
    ], function () {
      rect(x, -2, -4, L + 2, 8, SKIN);
      rect(x, -2, -4, L * 0.55, 8, SH);
      rect(x, L * 0.55 - 2.5, -4, 2.5, 8, SH2);
    });
    ell(x, L - 0.5, 0, 2.6, 2.4, SKIN);
    x.restore();
  }
  function draw(x, o) {
    var cx = 32, face = o.face || 'idle', step = o.step || 0, sw = o.sway || 0, lv = o.lv || 0, FC = FACES[lv];
    x.save();
    x.translate(0, o.oy || 0);
    ell(x, cx, 18, 14, 13.5, HAIR);
    rect(x, cx - 9 + sw * 0.5, 27, 18, 3, HAIR2);
    [
      -1,
      1
    ].forEach(function (s) {
      var lift = (s < 0 ? step : -step) > 0 ? 2 : 0, lx = cx + s * 4.5 - 2 + (s < 0 ? -step : step) * 0.5;
      rect(x, lx, 52, 4.5, 14 - lift, PANTS);
      rect(x, lx - 1 + (s < 0 ? -1 : 0), 66 - lift, 6.5, 3.5, SHOE);
      rect(x, lx + (s < 0 ? -1 : 0), 66 - lift, 2, 1, '#6a4a32');
    });
    poly(x, [
      cx - 12,
      41,
      cx + 12,
      41,
      cx + 13,
      63,
      cx - 13,
      63
    ], AP);
    rect(x, cx - 12, 41, 24, 2, AP3);
    rect(x, cx - 13, 61.5, 26, 1.5, AP3);
    rect(x, cx - 10, 47, 8, 6, AP2);
    rect(x, cx - 10, 47, 8, 1, AP3);
    for (var st = 45; st < 61; st += 4)
      rect(x, cx + 6, st, 1, 2, AP2);
    clip(x, [
      cx - 9,
      28,
      cx + 9,
      28,
      cx + 11,
      43,
      cx - 11,
      43
    ], function () {
      rect(x, cx - 12, 27, 24, 17, SH);
      poly(x, [
        cx - 12,
        27,
        cx - 2,
        27,
        cx - 1,
        34,
        cx - 1,
        44,
        cx - 12,
        44
      ], VE);
      poly(x, [
        cx + 12,
        27,
        cx + 2,
        27,
        cx + 1,
        34,
        cx + 1,
        44,
        cx + 12,
        44
      ], VE);
      rect(x, cx - 8, 36, 3, 1, VE2);
      rect(x, cx + 5, 36, 3, 1, VE2);
    });
    rect(x, cx - 2.5, 36, 1.5, 1.5, GOLD);
    rect(x, cx - 2.5, 39.5, 1.5, 1.5, GOLD);
    rect(x, cx - 2.5, 26, 5, 3, FC[1]);
    poly(x, [
      cx - 5,
      27,
      cx,
      31,
      cx,
      28.5
    ], SH);
    poly(x, [
      cx + 5,
      27,
      cx,
      31,
      cx,
      28.5
    ], SH);
    poly(x, [
      cx - 4.5,
      28.5,
      cx,
      30.5,
      cx - 4.5,
      32.5
    ], BOW);
    poly(x, [
      cx + 4.5,
      28.5,
      cx,
      30.5,
      cx + 4.5,
      32.5
    ], BOW);
    rect(x, cx - 1, 29.5, 2, 2, BOW2);
    ell(x, cx, 17.5, 12.5, 12, FC[0]);
    ell(x, cx, 24, 8, 4, FC[0]);
    x.fillStyle = HAIR;
    x.beginPath();
    x.moveTo(cx - 13, 20);
    x.quadraticCurveTo(cx - 14, 4, cx, 4);
    x.quadraticCurveTo(cx + 14, 4, cx + 13, 20);
    x.lineTo(cx + 11, 18);
    x.lineTo(cx + 10, 12);
    x.lineTo(cx + 4, 10.5);
    x.lineTo(cx - 2, 12.5);
    x.lineTo(cx - 7, 14.5);
    x.lineTo(cx - 10, 13);
    x.lineTo(cx - 11, 20);
    x.closePath();
    x.fill();
    poly(x, [
      cx - 13,
      14,
      cx - 10.5,
      14,
      cx - 10.5,
      22,
      cx - 12.5,
      23
    ], HAIR);
    poly(x, [
      cx + 13,
      14,
      cx + 10.5,
      14,
      cx + 10.5,
      22,
      cx + 12.5,
      23
    ], HAIR);
    rect(x, cx - 6, 7, 5, 1, HAIR3);
    rect(x, cx + 1, 6, 5, 1, HAIR3);
    rect(x, cx + 5, 8, 3, 1, HAIR2);
    var ey = 17;
    if (!o.native) {
      if (face === 'blink') {
        rect(x, cx - 8, ey + 2, 5, 1, '#3a2228');
        rect(x, cx + 3, ey + 2, 5, 1, '#3a2228');
      } else if (face === 'joy') {
        [
          cx - 8,
          cx + 3
        ].forEach(function (ex) {
          rect(x, ex, ey + 2, 1, 1, '#3a2228');
          rect(x, ex + 1, ey + 1, 3, 1, '#3a2228');
          rect(x, ex + 4, ey + 2, 1, 1, '#3a2228');
        });
      } else {
        [
          cx - 8,
          cx + 3
        ].forEach(function (ex) {
          rect(x, ex, ey, 5, 5, '#3a2a26');
          rect(x, ex + 1, ey + 2, 3, 3, '#7a5a3a');
          rect(x, ex, ey, 2, 2, '#ffffff');
        });
      }
      rect(x, cx - 2, ey + 8, 4, 1, '#a8484a');
    }
    if (o.arms === 'heart') {
      arm(x, cx - 9, 30, cx - 5, 36);
      arm(x, cx + 9, 30, cx + 5, 36);
      poly(x, [
        cx - 4,
        27,
        cx + 4,
        27,
        cx + 3,
        36,
        cx - 3,
        36
      ], '#d8eef8');
      poly(x, [
        cx - 3.6,
        30,
        cx + 3.6,
        30,
        cx + 3,
        35.5,
        cx - 3,
        35.5
      ], '#e8a030');
      rect(x, cx - 2, 31, 1, 3, '#ffd890');
      ell(x, cx - 5, 36.5, 2.6, 2.4, SKIN);
      ell(x, cx + 5, 36.5, 2.6, 2.4, SKIN);
    } else if (o.arms === 'peace') {
      arm(x, cx - 9, 30, cx - 13, 47);
      arm(x, cx + 9, 30, cx + 16, 16);
      x.save();
      x.translate(cx + 16.5, 15);
      x.rotate(0.15);
      rect(x, -2.2, -6.5, 1.8, 5, SKIN);
      rect(x, 0.6, -6.8, 1.8, 5.3, SKIN);
      rect(x, -2.2, -6.5, 1.8, 0.8, SKIN2);
      x.restore();
    } else if (o.arms === 'neko') {
      arm(x, cx - 9, 30, cx - 17, 13);
      arm(x, cx + 9, 30, cx + 17, 13);
      [
        -1,
        1
      ].forEach(function (s) {
        ell(x, cx + s * 17, 11.5, 2.8, 2.8, SKIN);
        rect(x, cx + s * 17 - 2, 12.5, 4, 0.8, SKIN2);
      });
    } else if (o.arms === 'banzai') {
      arm(x, cx - 9, 30, cx - 18, 2);
      arm(x, cx + 9, 30, cx + 18, 2);
    } else if (o.arms === 'down') {
      arm(x, cx - 9, 30, cx - 13, 47);
      arm(x, cx + 9, 30, cx + 13, 47);
    } else if (o.arms === 'wave') {
      arm(x, cx - 9, 30, cx - 13, 47);
      arm(x, cx + 9, 30, cx + 18, 14);
    } else {
      arm(x, cx - 9, 30, cx - 9, 49);
      arm(x, cx + 9, 30, cx + 9, 49);
    }
    function drop(dx, dy, k) {
      k = k || 1;
      poly(x, [
        dx,
        dy - 3.5 * k,
        dx - 2.2 * k,
        dy + 0.5 * k,
        dx + 2.2 * k,
        dy + 0.5 * k
      ], '#7ac8ff');
      ell(x, dx, dy + 0.8 * k, 2.3 * k, 2.3 * k, '#7ac8ff');
      rect(x, dx - 1, dy, 1, 1.5, '#e8f6ff');
    }
    if (lv >= 1)
      drop(cx + 8.5, ey - 2.5, 1.35);
    if (lv >= 2) {
      drop(cx - 9, ey + 1, 1.2);
      drop(cx + 10, ey + 7, 1.1);
      for (var gl = -6; gl <= 6; gl += 3)
        rect(x, cx + gl, 9 + Math.abs(gl) * 0.3, 1, 6 - Math.abs(gl) * 0.3, '#6a7ad8');
    }
    x.restore();
  }
  var PAL = [
    SKIN,
    SKIN2,
    SKIN3,
    HAIR,
    HAIR2,
    HAIR3,
    SH,
    SH2,
    VE,
    VE2,
    BOW,
    BOW2,
    AP,
    AP2,
    AP3,
    PANTS,
    SHOE,
    GOLD,
    '#6a4a32',
    '#3a2228',
    '#3a2a26',
    '#7a5a3a',
    '#ffffff',
    '#a8484a',
    '#f4a8a8',
    '#d8eef8',
    '#e8a030',
    '#ffd890',
    '#7ac8ff',
    '#e8f6ff',
    '#6a7ad8'
  ];
  function face(x, o) {
    var f = o.face || 'idle', L = 18, Rr = 25, Y = 12, P = function (a, b, w, h, c) {
        rect(x, a, b, w || 1, h || 1, c);
      };
    var D = '#3a2228', CH = '#f4a8a8';
    if (f === 'blink') {
      P(L, Y + 2, 2, 1, D);
      P(Rr, Y + 2, 2, 1, D);
    } else if (f === 'joy') {
      [
        L,
        Rr
      ].forEach(function (e) {
        P(e - 0.5, Y + 2, 1, 1, D);
        P(e + 0.5, Y + 1, 1, 1, D);
        P(e + 1.5, Y + 2, 1, 1, D);
      });
    } else if (f === 'pout') {
      P(L - 1, Y, 1, 1, D);
      P(L, Y + 1, 1, 1, D);
      P(L - 1, Y + 2, 1, 1, D);
      P(Rr + 2, Y, 1, 1, D);
      P(Rr + 1, Y + 1, 1, 1, D);
      P(Rr + 2, Y + 2, 1, 1, D);
      P(L - 1, Y - 2, 3, 1, HAIR);
      P(Rr, Y - 2, 3, 1, HAIR);
    } else if (f === 'annoy') {
      [
        L,
        Rr
      ].forEach(function (e) {
        P(e, Y + 1, 2, 1, D);
      });
      P(L - 1, Y - 1, 3, 1, HAIR);
      P(Rr, Y - 1, 3, 1, HAIR);
    } else {
      [
        L,
        Rr
      ].forEach(function (e) {
        P(e, Y, 2, 2, D);
        P(e, Y, 1, 1, '#ffffff');
      });
    }
    P(L - 2, Y + 4, 2, 1, CH);
    P(Rr + 2, Y + 4, 2, 1, CH);
    if (f === 'joy') {
      P(21, Y + 5, 2, 1, '#a8484a');
      P(21, Y + 6, 2, 1, '#f08080');
    } else if (f === 'pout') {
      P(20, Y + 6, 1, 1, '#a8484a');
      P(21, Y + 5, 2, 1, '#a8484a');
      P(23, Y + 6, 1, 1, '#a8484a');
    } else
      P(21, Y + 5, 2, 1, '#a8484a');
  }
  var SC = 0.7;
  S.MST_W = Math.ceil(64 * SC);
  S.MST_H = Math.ceil(72 * SC);
  var cache = {};
  S.dakko = function (f, azu, tail) {
    var key = f + '|' + azu + '|' + tail;
    if (cache[key])
      return cache[key];
    var img = TD.pix(S.MST_W, S.MST_H, function (x) {
      x.save();
      x.scale(SC, SC);
      draw(x, {
        face: f,
        native: true
      });
      ell(x, 32, 39, 14, 12, '#e8d8b8');
      ell(x, 32, 38, 13, 10.5, '#f6ecd8');
      x.save();
      x.translate(32 - 10 * 1.5, 19);
      x.scale(1.5, 1.5);
      S.drawAzuFront(x, {
        sit: 1,
        tail: tail,
        happy: azu ? 1 : 0
      });
      x.restore();
      [
        -1,
        1
      ].forEach(function (s) {
        rect(x, 32 + s * 9 - 3, 47, 6, 2, SH);
        ell(x, 32 + s * 8, 50, 3.4, 2.8, SKIN);
        ell(x, 32 + s * 8, 51, 3, 1.6, SKIN2);
      });
      x.restore();
      face(x, { face: f });
    }, {
      palette: PAL.concat(S.AZU_PAL_F, [
        '#e8d8b8',
        '#f6ecd8'
      ]),
      outline: '#1a1210',
      threshold: 110
    });
    cache[key] = img;
    return img;
  };
  var SS = 0.6;
  function faceS(x, f) {
    var P = function (a, b, w, h, c) {
      rect(x, a, b, w || 1, h || 1, c);
    };
    var D = '#2a1a1e', L = 15, Rr = 21, Y = 10;
    if (f === 'joy' || f === 'blink') {
      P(L, Y + 1, 2, 1, D);
      P(Rr, Y + 1, 2, 1, D);
    } else {
      P(L, Y, 2, 2, D);
      P(Rr, Y, 2, 2, D);
      P(L, Y, 1, 1, '#ffffff');
      P(Rr, Y, 1, 1, '#ffffff');
    }
    P(18, Y + 4, 2, 1, '#a8484a');
  }
  var scache = {};
  S.mstSmall = function (arms, f, sway) {
    var key = arms + '|' + f + '|' + (sway || 0);
    if (scache[key])
      return scache[key];
    scache[key] = TD.pix(Math.ceil(64 * SS), Math.ceil(72 * SS), function (x) {
      x.save();
      x.scale(SS, SS);
      draw(x, {
        face: f,
        native: true,
        arms: arms === 'hold' ? 'dakko' : arms,
        sway: sway || 0
      });
      if (arms === 'dakko' || arms === 'hold') {
        if (arms === 'dakko') {
          x.save();
          x.translate(32 - 10 * 1.3, 25);
          x.scale(1.3, 1.3);
          S.drawAzuFront(x, {
            sit: 1,
            tail: 0,
            happy: 1
          });
          x.restore();
        }
        [
          -1,
          1
        ].forEach(function (s) {
          ell(x, 32 + s * 8, 50, 3.4, 2.8, SKIN);
        });
      }
      x.restore();
      faceS(x, f);
    }, {
      palette: PAL.concat(S.AZU_PAL_F, [
        '#e8d8b8',
        '#f6ecd8'
      ]),
      outline: '#1a1210',
      threshold: 110
    });
    return scache[key];
  };
  var pcache = {};
  S.POSE_TOP = 10;
  S.pose = function (arms, f) {
    var key = arms + '|' + f;
    if (pcache[key])
      return pcache[key];
    pcache[key] = TD.pix(S.MST_W, S.MST_H + 7, function (x) {
      x.save();
      x.scale(SC, SC);
      draw(x, {
        face: f,
        native: true,
        arms: arms,
        oy: S.POSE_TOP
      });
      x.restore();
      x.save();
      x.translate(0, S.POSE_TOP * SC);
      face(x, { face: f });
      x.restore();
    }, {
      palette: PAL,
      outline: '#1a1210',
      threshold: 110
    });
    return pcache[key];
  };
  S.buildMst = function () {
    [
      'idle',
      'joy',
      'blink',
      'annoy',
      'pout'
    ].forEach(function (f) {
      S.dakko(f, f === 'joy' ? 1 : 0, 0);
    });
  };
  TD.heroPortrait = function () {
    return null;
  };
}());
