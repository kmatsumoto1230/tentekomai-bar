(function () {
  'use strict';
  var TD = window.TD;
  var S = TD.S = TD.S || {};
  var PI = Math.PI;
  function ell(x, cx, cy, rx, ry, col, rot) {
    x.fillStyle = col;
    x.beginPath();
    x.ellipse(cx, cy, Math.max(rx, 0.1), Math.max(ry, 0.1), rot || 0, 0, PI * 2);
    x.fill();
  }
  function rect(x, a, b, w, h, col) {
    x.fillStyle = col;
    x.fillRect(a, b, w, h);
  }
  function poly(x, pts, col) {
    x.fillStyle = col;
    x.beginPath();
    x.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2)
      x.lineTo(pts[i], pts[i + 1]);
    x.closePath();
    x.fill();
  }
  TD.ell = ell;
  TD.rect = rect;
  TD.poly = poly;
  var INK = '#1b1418', NOSE = '#ff9ab0', MOUTH = '#c8506e', EYE = '#e8c040';
  var NEKO = {
    A: {
      fur: '#f4e2c4',
      lt: '#fff4e2',
      dk: '#d8bc94',
      ear: '#ffc8d0',
      col: '#d8304a',
      bell: '#f2c14e',
      stripe: '#e2c294',
      eye: '#5a9a3a'
    },
    B: {
      fur: '#2c2428',
      lt: '#463c42',
      dk: '#1a1416',
      ear: '#b07a88',
      col: '#3a8ad8',
      bell: '#f2c14e',
      eye: EYE
    }
  };
  var DECOY = [
    {
      fur: '#a4a8b0',
      lt: '#c4c8ce',
      dk: '#7a7e86',
      ear: '#ffc8d0',
      col: '#ff9ac0',
      bell: '#ffe07a',
      stripe: '#8a8e96',
      eye: EYE
    },
    {
      fur: '#e8903a',
      lt: '#f4b06a',
      dk: '#c06a20',
      ear: '#ffc8d0',
      col: '#3aa870',
      bell: '#ffe07a',
      stripe: '#c86a1a',
      eye: '#5a9a3a'
    },
    {
      fur: '#ffffff',
      lt: '#ffffff',
      dk: '#d8d2e0',
      ear: '#ffc8d0',
      col: '#8a64c8',
      bell: '#ffe07a',
      eye: '#4a8ad8'
    },
    {
      fur: '#ffffff',
      lt: '#ffffff',
      dk: '#d8d2e0',
      ear: '#ffc8d0',
      col: '#e0507e',
      bell: '#ffe07a',
      patch: '#3e3438',
      eye: EYE
    }
  ];
  function palOf(c) {
    return [
      c.fur,
      c.lt,
      c.dk,
      c.ear,
      c.col,
      c.bell,
      INK,
      NOSE,
      MOUTH,
      '#ffffff',
      c.eye
    ].concat(c.stripe ? [c.stripe] : []).concat(c.patch ? [c.patch] : []);
  }
  function side(C, k) {
    return function (x, p) {
      x.save();
      if (k !== 1)
        x.scale(k, k);
      var bob = p.bob || 0, ear = p.ear || 0, by = 21 + bob, L = p.legs || [
          0,
          0,
          0,
          0
        ], lift = p.lift || [
          0,
          0,
          0,
          0
        ], sit = p.kind === 'sit', tl = p.tail || 0;
      x.strokeStyle = C.fur;
      x.lineWidth = 3;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(8, by - 2);
      x.quadraticCurveTo(1, by - 8 + tl, 4 + tl, by - 15);
      x.stroke();
      if (C.stripe) {
        x.strokeStyle = C.stripe;
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(4, by - 7 + tl * 0.5);
        x.lineTo(7, by - 8 + tl * 0.5);
        x.stroke();
      }
      var lx = [
        11,
        14,
        23,
        26
      ];
      for (var i = 0; i < 4; i++)
        rect(x, lx[i] + L[i], by + 2 - lift[i], 3, 7 - (sit && i < 2 ? 3 : 0), i % 2 ? C.fur : C.dk);
      ell(x, 18, by, 11, sit ? 7.5 : 6.5, C.fur);
      ell(x, 18, by + 3.5, 10, 2.8, C.lt);
      if (C.stripe)
        for (var sx = 11; sx < 25; sx += 4)
          rect(x, sx, by - 6, 1.6, 4, C.stripe);
      if (C.patch)
        ell(x, 15, by - 3, 5, 3, C.patch);
      var hx = 28, hy = (sit ? 11 : 13) + bob;
      poly(x, [
        hx - 6,
        hy - 3,
        hx - 4 + ear,
        hy - 11,
        hx - 1,
        hy - 5
      ], C.patch || C.fur);
      poly(x, [
        hx - 5,
        hy - 4,
        hx - 4 + ear,
        hy - 9,
        hx - 2,
        hy - 5
      ], C.ear);
      poly(x, [
        hx,
        hy - 5,
        hx + 3 + ear,
        hy - 12,
        hx + 5,
        hy - 4
      ], C.patch || C.fur);
      poly(x, [
        hx + 1,
        hy - 5,
        hx + 3 + ear,
        hy - 10,
        hx + 4,
        hy - 5
      ], C.ear);
      ell(x, hx, hy, 7, 6, C.fur);
      ell(x, hx + 3.5, hy + 2.5, 3.4, 2.6, C.lt);
      if (C.patch) {
        ell(x, hx - 2, hy - 2, 4.5, 3, C.patch);
      }
      if (C.stripe) {
        rect(x, hx - 1, hy - 5, 1, 2, C.stripe);
        rect(x, hx + 1, hy - 5, 1, 2, C.stripe);
      }
      if (p.happy)
        rect(x, hx + 1, hy - 1, 3, 1, INK);
      else {
        rect(x, hx + 1, hy - 2, 2, 2, C.eye);
        rect(x, hx + 2, hy - 2, 1, 2, INK);
      }
      rect(x, hx + 6, hy + 1, 1, 1, NOSE);
      if (p.happy)
        rect(x, hx + 5, hy + 3, 1, 1, MOUTH);
      rect(x, hx + 5, hy + 2, 3, 0.6, '#ffffff');
      rect(x, hx + 5, hy + 3.4, 3, 0.6, '#ffffff');
      rect(x, hx - 5, hy + 4, 6, 1.6, C.col);
      rect(x, hx - 2.5, hy + 5, 2, 2, C.bell);
      x.restore();
    };
  }
  function front(C, cx) {
    return function (x, p) {
      var leg = p.leg || 0, tl = p.tail || 0, hy = p.sit ? 12 : 14;
      if (p.sit) {
        x.strokeStyle = C.fur;
        x.lineWidth = 2.6;
        x.lineCap = 'round';
        x.beginPath();
        x.moveTo(cx + 5, 27);
        x.quadraticCurveTo(cx + 11 + tl, 25, cx + 9 + tl, 17);
        x.stroke();
        ell(x, cx, 21, 7, 7.5, C.fur);
        ell(x, cx, 23, 4.5, 4.5, C.lt);
        if (C.stripe) {
          rect(x, cx - 6, 18, 2, 1.2, C.stripe);
          rect(x, cx + 4, 18, 2, 1.2, C.stripe);
          rect(x, cx - 6, 21, 2, 1.2, C.stripe);
          rect(x, cx + 4, 21, 2, 1.2, C.stripe);
        }
        ell(x, cx - 3.5, 27.5, 2.6, 1.6, C.lt);
        ell(x, cx + 3.5, 27.5, 2.6, 1.6, C.lt);
      } else {
        ell(x, cx, 22, 6.5, 6.5, C.fur);
        ell(x, cx - 4, 27 + leg, 2.6, 1.6, C.lt);
        ell(x, cx + 4, 27 - leg, 2.6, 1.6, C.lt);
      }
      var ec = C.patch || C.fur;
      poly(x, [
        cx - 7,
        hy - 1,
        cx - 5.5,
        hy - 9,
        cx - 1.5,
        hy - 4
      ], ec);
      poly(x, [
        cx - 6,
        hy - 2,
        cx - 5.2,
        hy - 7,
        cx - 2.6,
        hy - 4
      ], C.ear);
      poly(x, [
        cx + 7,
        hy - 1,
        cx + 5.5,
        hy - 9,
        cx + 1.5,
        hy - 4
      ], ec);
      poly(x, [
        cx + 6,
        hy - 2,
        cx + 5.2,
        hy - 7,
        cx + 2.6,
        hy - 4
      ], C.ear);
      ell(x, cx, hy, 7, 5.8, C.fur);
      if (C.patch) {
        poly(x, [
          cx - 7,
          hy - 3,
          cx,
          hy - 5,
          cx - 0.5,
          hy + 1,
          cx - 6,
          hy + 2
        ], C.patch);
        poly(x, [
          cx + 7,
          hy - 3,
          cx,
          hy - 5,
          cx + 0.5,
          hy + 1,
          cx + 6,
          hy + 2
        ], C.patch);
      }
      if (C.stripe) {
        rect(x, cx - 2, hy - 5, 1, 2.4, C.stripe);
        rect(x, cx, hy - 5.5, 1, 2.6, C.stripe);
        rect(x, cx + 2, hy - 5, 1, 2.4, C.stripe);
      }
      ell(x, cx, hy + 2.4, 3, 1.8, C.lt);
      if (p.blink || p.happy) {
        rect(x, cx - 4, hy - 1, 2, 1, INK);
        rect(x, cx + 2, hy - 1, 2, 1, INK);
      } else {
        rect(x, cx - 4, hy - 2, 2, 2, C.eye);
        rect(x, cx + 2, hy - 2, 2, 2, C.eye);
        rect(x, cx - 3.5, hy - 2, 1, 2, INK);
        rect(x, cx + 2.5, hy - 2, 1, 2, INK);
      }
      rect(x, cx - 1, hy + 1, 2, 1, NOSE);
      if (p.happy) {
        rect(x, cx - 2, hy + 3, 1, 1, MOUTH);
        rect(x, cx + 1, hy + 3, 1, 1, MOUTH);
      }
      rect(x, cx - 8, hy + 1.5, 3, 0.6, '#ffffff');
      rect(x, cx + 5, hy + 1.5, 3, 0.6, '#ffffff');
      rect(x, cx - 4, hy + 4.5, 8, 1.6, C.col);
      rect(x, cx - 1, hy + 5.5, 2, 2, C.bell);
    };
  }
  function icon(C) {
    return function (x) {
      var ec = C.patch || C.fur;
      poly(x, [
        2,
        6,
        3,
        0.5,
        6.5,
        4
      ], ec);
      poly(x, [
        12,
        6,
        11,
        0.5,
        7.5,
        4
      ], ec);
      poly(x, [
        2.8,
        5,
        3.3,
        2,
        5.4,
        4
      ], C.ear);
      poly(x, [
        11.2,
        5,
        10.7,
        2,
        8.6,
        4
      ], C.ear);
      ell(x, 7, 8, 5.4, 4.6, C.fur);
      ell(x, 7, 10, 2.4, 1.6, C.lt);
      if (C.stripe) {
        rect(x, 6, 3.6, 1, 2, C.stripe);
        rect(x, 8, 3.6, 1, 2, C.stripe);
      }
      rect(x, 4.5, 7, 1.4, 1.4, C.eye);
      rect(x, 8.1, 7, 1.4, 1.4, C.eye);
      rect(x, 6.5, 9, 1, 1, NOSE);
      rect(x, 3.5, 12, 7, 1.4, C.col);
      rect(x, 6.3, 12.6, 1.4, 1.4, C.bell);
    };
  }
  function dogFrames(drawFn, w, h, pal, outline) {
    var out = {
        run: [],
        jump: null,
        fall: null,
        sit: [],
        happy: null,
        w: w,
        h: h
      }, N = 6;
    for (var f = 0; f < N; f++) {
      var a = f / N * PI * 2, s = Math.sin(a), c = Math.cos(a);
      out.run.push(TD.pix(w, h, function (x) {
        drawFn(x, {
          legs: [
            Math.round(-s * 2.5),
            Math.round(s * 2.5),
            Math.round(s * 2.5),
            Math.round(-s * 2.5)
          ],
          lift: [
            Math.max(0, Math.round(c * 2)),
            Math.max(0, Math.round(-c * 2)),
            Math.max(0, Math.round(-c * 2)),
            Math.max(0, Math.round(c * 2))
          ],
          bob: Math.round(-Math.abs(s) * 1.2),
          ear: s * 0.35,
          tail: Math.round(c)
        });
      }, {
        palette: pal,
        outline: outline
      }));
    }
    out.jump = TD.pix(w, h, function (x) {
      drawFn(x, {
        legs: [
          -3,
          -2,
          3,
          4
        ],
        lift: [
          1,
          2,
          3,
          2
        ],
        bob: -1,
        ear: -0.5,
        tail: -1
      });
    }, {
      palette: pal,
      outline: outline
    });
    out.fall = TD.pix(w, h, function (x) {
      drawFn(x, {
        legs: [
          -2,
          -1,
          2,
          3
        ],
        lift: [
          0,
          1,
          0,
          1
        ],
        bob: 0,
        ear: 0.45,
        tail: 1
      });
    }, {
      palette: pal,
      outline: outline
    });
    for (var k = 0; k < 2; k++)
      out.sit.push(TD.pix(w, h, function (x) {
        drawFn(x, {
          kind: 'sit',
          legs: [
            1,
            2,
            0,
            0
          ],
          lift: [
            0,
            0,
            0,
            0
          ],
          bob: 0,
          ear: 0,
          tail: k ? -2 : 1,
          happy: true
        });
      }, {
        palette: pal,
        outline: outline
      }));
    out.happy = TD.pix(w, h, function (x) {
      drawFn(x, {
        legs: [
          -1,
          1,
          1,
          -1
        ],
        lift: [
          0,
          0,
          0,
          0
        ],
        bob: -1,
        ear: -0.3,
        tail: -2,
        happy: true
      });
    }, {
      palette: pal,
      outline: outline
    });
    out.hurt = TD.pix(w, h, function (x) {
      drawFn(x, {
        legs: [
          2,
          3,
          -2,
          -1
        ],
        lift: [
          0,
          0,
          0,
          0
        ],
        bob: 1,
        ear: 0.6,
        tail: 2
      });
    }, {
      palette: pal,
      outline: outline
    });
    return out;
  }
  function smallFrames(drawFn, w, h, pal, outline, k) {
    var out = {
        run: [],
        sit: []
      }, N = 6;
    for (var f = 0; f < N; f++) {
      var a = f / N * PI * 2, sn = Math.sin(a), c = Math.cos(a);
      out.run.push(TD.pix(Math.ceil(w * k), Math.ceil(h * k), function (x) {
        x.scale(k, k);
        drawFn(x, {
          legs: [
            Math.round(-sn * 2.5),
            Math.round(sn * 2.5),
            Math.round(sn * 2.5),
            Math.round(-sn * 2.5)
          ],
          lift: [
            Math.max(0, Math.round(c * 2)),
            Math.max(0, Math.round(-c * 2)),
            Math.max(0, Math.round(-c * 2)),
            Math.max(0, Math.round(c * 2))
          ],
          bob: Math.round(-Math.abs(sn)),
          ear: sn * 0.3,
          tail: Math.round(c)
        });
      }, {
        palette: pal,
        outline: outline
      }));
    }
    for (var q = 0; q < 2; q++)
      out.sit.push(TD.pix(Math.ceil(w * k), Math.ceil(h * k), function (x) {
        x.scale(k, k);
        drawFn(x, {
          kind: 'sit',
          legs: [
            1,
            2,
            0,
            0
          ],
          bob: 0,
          tail: q ? -2 : 1,
          happy: true
        });
      }, {
        palette: pal,
        outline: outline
      }));
    out.runL = out.run.map(TD.flip);
    out.sitL = out.sit.map(TD.flip);
    return out;
  }
  function framesFront(fn, w, h, pal) {
    var o = {
        run: [],
        sit: [],
        w: w,
        h: h
      }, ol = '#3a2a26';
    [
      -1,
      0,
      1,
      0
    ].forEach(function (lg, k) {
      o.run.push(TD.pix(w, h, function (x) {
        fn(x, {
          leg: lg,
          tail: k === 1 ? 1 : k === 3 ? -1 : 0
        });
      }, {
        palette: pal,
        outline: ol
      }));
    });
    [
      1,
      -1
    ].forEach(function (tl) {
      o.sit.push(TD.pix(w + 2, h, function (x) {
        x.translate(1, 0);
        fn(x, {
          sit: 1,
          tail: tl,
          happy: 1
        });
      }, {
        palette: pal,
        outline: ol
      }));
    });
    o.blinkSit = TD.pix(w + 2, h, function (x) {
      x.translate(1, 0);
      fn(x, {
        sit: 1,
        tail: 0,
        blink: 1
      });
    }, {
      palette: pal,
      outline: ol
    });
    return o;
  }
  S.makeSmallFrames = smallFrames;
  S.makeDogFrames = dogFrames;
  function drawSign(x) {
    rect(x, 3, 4, 42, 42, '#5a3a20');
    rect(x, 5, 6, 38, 38, '#8a5a30');
    for (var j = 9; j < 44; j += 6)
      rect(x, 5, j, 38, 1, '#7a4a26');
    rect(x, 3, 4, 42, 2, '#a8783e');
    poly(x, [
      10,
      18,
      20,
      14,
      28,
      19,
      18,
      23
    ], '#fff8ea');
    poly(x, [
      10,
      18,
      18,
      23,
      18,
      34,
      10,
      29
    ], '#e8dcc8');
    poly(x, [
      18,
      23,
      28,
      19,
      28,
      30,
      18,
      34
    ], '#f4ead8');
    ell(x, 19, 18.5, 1.4, 0.9, '#c81e3c');
    ell(x, 13, 22, 1, 1, '#2a1a12');
    ell(x, 15, 28, 1, 1, '#2a1a12');
    ell(x, 21, 26, 1, 1, '#2a1a12');
    ell(x, 25, 24, 1, 1, '#2a1a12');
    ell(x, 21, 30, 1, 1, '#2a1a12');
    ell(x, 25, 28, 1, 1, '#2a1a12');
    poly(x, [
      31,
      14,
      41,
      14,
      39,
      32,
      33,
      32
    ], '#d8eef8');
    poly(x, [
      31.6,
      20,
      40.4,
      20,
      39,
      31,
      33,
      31
    ], '#e8a030');
    rect(x, 33, 21, 2, 6, '#ffd890');
    rect(x, 35.5, 32, 1, 5, '#d8eef8');
    rect(x, 32, 37, 8, 1.6, '#d8eef8');
    rect(x, 10, 0, 1, 5, '#c8a050');
    rect(x, 38, 0, 1, 5, '#c8a050');
    rect(x, 8, 47, 32, 7, '#2a1a12');
    rect(x, 10, 49, 28, 3, '#f2c14e');
  }
  S.USA = NEKO;
  S.USA_DECOY = DECOY;
  S.buildReal = function () {
    var ol = '#3a2a26', A = NEKO.A, B = NEKO.B, pA = palOf(A), pB = palOf(B);
    S.walkKom = smallFrames(side(A, 1), 38, 30, pA, ol, 0.8);
    S.walkAzu = smallFrames(side(B, 0.9), 35, 27, pB, ol, 0.8);
    S.kom = dogFrames(side(A, 1), 38, 30, pA, ol);
    S.azuki = dogFrames(side(B, 0.9), 35, 27, pB, ol);
    S.komFront = framesFront(front(A, 11), 22, 30, pA);
    S.azuFront = framesFront(front(B, 10), 20, 28, pB);
    S.drawKomFront = front(A, 11);
    S.drawAzuFront = front(B, 10);
    S.drawKom = side(A, 1);
    S.AZU_PAL_F = pB;
    S.KOM_PAL_F = pA;
    S.KOM_PAL = pA;
    S.usaDecoy = DECOY.map(function (c) {
      return framesFront(front(c, 11), 22, 30, palOf(c));
    });
    S.iconOverride = {
      kom: icon(A),
      azuki: icon(B)
    };
    S.barSign = TD.pix(50, 58, drawSign, {
      outline: '#1a0e06',
      threshold: 100,
      palette: [
        '#5a3a20',
        '#8a5a30',
        '#7a4a26',
        '#a8783e',
        '#fff8ea',
        '#e8dcc8',
        '#f4ead8',
        '#c81e3c',
        '#2a1a12',
        '#d8eef8',
        '#e8a030',
        '#ffd890',
        '#c8a050',
        '#f2c14e'
      ]
    });
  };
  S.buildKanban = function () {
  };
}());
