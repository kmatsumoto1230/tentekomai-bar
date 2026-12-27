(function () {
  'use strict';
  var TD = window.TD, S = TD.S;
  var ell = TD.ell, rect = TD.rect, poly = TD.poly;
  var V = TD.V = TD.V || {};
  V.SW = 270;
  V.SH = 132;
  V.COUNTER_TOP = 78;
  V.FLOOR = 131;
  V.SEAT = 90;
  V.DOOR_X = 11;
  V.STAFF_X = 247;
  V.SEATS = 8;
  V.seatX = function (i) {
    return 40 + i * 29;
  };
  var BOX = [
    '#c8402a',
    '#2a6aa8',
    '#3a8a4a',
    '#e8b030',
    '#7a3a8a',
    '#d86a2a',
    '#2a8a8a',
    '#a82a4a',
    '#e8d8b0',
    '#4a4a6a',
    '#8ab830',
    '#f2ece4'
  ];
  function buildBg() {
    var c = TD.mk(V.SW, V.SH), x = c.getContext('2d');
    var rnd = TD.rng(20261226);
    rect(x, 0, 0, V.SW, V.COUNTER_TOP, '#3a2416');
    for (var wy = 0; wy < V.COUNTER_TOP; wy += 7)
      rect(x, 0, wy, V.SW, 1, '#2e1c10');
    for (var row = 0; row < 3; row++) {
      var y0 = 3 + row * 23, base = y0 + 21, bx = 2;
      while (bx < V.SW - 4) {
        var r0 = rnd();
        if (r0 < 0.12) {
          bx += 4 + Math.floor(rnd() * 6);
          continue;
        }
        if (r0 < 0.62) {
          var bw = 18 + Math.floor(rnd() * 9), n = 2 + Math.floor(rnd() * 3), yy = base;
          for (var k = 0; k < n && yy > y0 + 4; k++) {
            var c2 = BOX[Math.floor(rnd() * BOX.length)], th = 4 + Math.floor(rnd() * 2), ww = bw - Math.floor(rnd() * 4), ox = Math.floor(rnd() * 2);
            yy -= th;
            rect(x, bx + ox, yy, ww, th, c2);
            rect(x, bx + ox, yy, ww, 1, 'rgba(255,255,255,0.28)');
            rect(x, bx + ox, yy + th - 1, ww, 1, 'rgba(0,0,0,0.3)');
            rect(x, bx + ox + 2, yy + 1, Math.floor(ww * 0.4), th - 2, 'rgba(255,255,255,0.22)');
          }
          bx += bw + 2;
        } else {
          var fw = 13 + Math.floor(rnd() * 5), fh = 15 + Math.floor(rnd() * 4), col = BOX[Math.floor(rnd() * BOX.length)], fy = base - fh;
          rect(x, bx, fy, fw, fh, col);
          rect(x, bx, fy, fw, 1, 'rgba(255,255,255,0.3)');
          rect(x, bx + fw - 1, fy, 1, fh, 'rgba(0,0,0,0.3)');
          rect(x, bx + 2, fy + 3, fw - 4, 3, 'rgba(255,255,255,0.55)');
          var em = rnd();
          if (em < 0.4)
            ell(x, bx + fw / 2, fy + fh * 0.64, fw * 0.26, fw * 0.26, 'rgba(255,255,255,0.45)');
          else if (em < 0.7)
            poly(x, [
              bx + fw / 2,
              fy + 8,
              bx + fw - 3,
              fy + fh - 3,
              bx + 3,
              fy + fh - 3
            ], 'rgba(0,0,0,0.25)');
          else {
            rect(x, bx + 3, fy + 8, 3, 3, 'rgba(255,255,255,0.6)');
            rect(x, bx + fw - 6, fy + fh - 6, 3, 3, 'rgba(255,255,255,0.6)');
          }
          bx += fw + 2;
        }
      }
      rect(x, 0, base, V.SW, 2, '#5a3820');
      rect(x, 0, base, V.SW, 1, '#7a5030');
    }
    for (var vx = 0; vx < V.SW; vx += 54)
      rect(x, vx, 0, 2, V.COUNTER_TOP, '#5a3820');
    rect(x, 186, 4, 40, 28, '#5a3820');
    rect(x, 188, 6, 36, 24, '#1e2a22');
    for (var l = 0; l < 4; l++)
      rect(x, 192, 10 + l * 5, 14 + l * 7 % 12, 1, 'rgba(240,240,220,0.7)');
    rect(x, 214, 12, 6, 5, 'rgba(255,200,120,0.75)');
    rect(x, 214, 21, 5, 4, 'rgba(160,220,255,0.7)');
    rect(x, 235, 30, 24, V.COUNTER_TOP - 30, '#2a160c');
    rect(x, 237, 32, 20, V.COUNTER_TOP - 32, '#5a3420');
    rect(x, 239, 35, 16, 14, '#6a3e24');
    rect(x, 239, 53, 16, 20, '#6a3e24');
    rect(x, 241, 37, 12, 4, '#e8dcc0');
    rect(x, 254, 56, 2, 3, '#f2c14e');
    var sign = TD.themeArt('sign', S.barSign);
    if (sign)
      x.drawImage(sign, 26, 4);
    var g = x.createLinearGradient(0, 0, 0, V.COUNTER_TOP);
    g.addColorStop(0, 'rgba(255,180,90,0.16)');
    g.addColorStop(1, 'rgba(50,20,8,0.3)');
    x.fillStyle = g;
    x.fillRect(0, 0, V.SW, V.COUNTER_TOP);
    [
      110,
      176
    ].forEach(function (cx) {
      var rg = x.createRadialGradient(cx, 16, 2, cx, 24, 52);
      rg.addColorStop(0, 'rgba(255,210,130,0.38)');
      rg.addColorStop(1, 'rgba(255,190,110,0)');
      x.fillStyle = rg;
      x.fillRect(cx - 56, 0, 112, 78);
    });
    rect(x, 0, 100, V.SW, V.SH - 100, '#4e2e1a');
    for (var fy = 100; fy < V.SH; fy += 6) {
      rect(x, 0, fy, V.SW, 1, '#3e2214');
      for (var fx = fy / 6 % 2 * 18; fx < V.SW; fx += 36)
        rect(x, fx, fy, 1, 6, '#3e2214');
    }
    var fg = x.createLinearGradient(0, 100, 0, V.SH);
    fg.addColorStop(0, 'rgba(0,0,0,0.35)');
    fg.addColorStop(1, 'rgba(255,170,90,0.08)');
    x.fillStyle = fg;
    x.fillRect(0, 100, V.SW, V.SH - 100);
    return c;
  }
  function buildCounter() {
    var c = TD.mk(V.SW, V.SH), x = c.getContext('2d'), T = V.COUNTER_TOP;
    rect(x, 24, T, V.SW - 24, 4, '#6a4024');
    rect(x, 24, T, V.SW - 24, 1, '#a8703e');
    rect(x, 24, T + 4, V.SW - 24, 18, '#3a2214');
    for (var px = 24; px < V.SW; px += 30) {
      rect(x, px, T + 6, 1, 14, '#4e2e1a');
      rect(x, px + 1, T + 6, 1, 14, '#1e1008');
    }
    rect(x, 24, T + 20, V.SW - 24, 2, '#1e1008');
    function bottle(bx, col, lab) {
      rect(x, bx, T - 9, 4, 9, col);
      rect(x, bx + 1, T - 13, 2, 4, col);
      rect(x, bx + 1, T - 14, 2, 1, '#c8a050');
      rect(x, bx, T - 6, 4, 3, lab);
      rect(x, bx, T - 9, 1, 9, 'rgba(255,255,255,0.25)');
    }
    bottle(234, '#6a3a14', '#f2ece4');
    bottle(240, '#2e5a32', '#e8c060');
    bottle(246, '#8a5a1a', '#f2ece4');
    rect(x, 255, T - 4, 4, 4, '#fff8ea');
    rect(x, 256, T - 3, 1, 1, '#c81e3c');
    rect(x, 261, T - 3, 4, 3, '#2a6aa8');
    rect(x, 262, T - 4, 4, 1, '#e8eef8');
    return c;
  }
  function stoolLegs(x, sx) {
    rect(x, sx - 1, V.SEAT + 2, 2, V.FLOOR - V.SEAT - 4, '#5a3820');
    rect(x, sx - 1, V.SEAT + 2, 1, V.FLOOR - V.SEAT - 4, '#8a5a30');
    ell(x, sx, 116, 5, 1.4, '#6a4024');
    ell(x, sx, V.FLOOR - 2, 6, 1.8, '#2a160c');
  }
  function stoolSeat(x, sx) {
    ell(x, sx, V.SEAT + 1, 9.5, 3.4, '#6a4024');
    ell(x, sx, V.SEAT, 9.5, 3, '#a8703e');
    ell(x, sx - 2, V.SEAT - 0.6, 5, 1.3, '#c08a50');
  }
  function stoolBack(x, sx) {
    rect(x, sx - 8, V.SEAT - 5, 16, 4, '#8a5a30');
    rect(x, sx - 8, V.SEAT - 5, 16, 1, '#c08a50');
    rect(x, sx - 8, V.SEAT - 2, 16, 1, '#5a3820');
  }
  V.stoolLegs = stoolLegs;
  V.stoolSeat = stoolSeat;
  V.stoolBack = stoolBack;
  V.drawDoor = function (x, open) {
    var X = 1, Y = 40, W = 21, Hh = V.FLOOR - 40;
    rect(x, X - 1, Y - 2, W + 2, Hh + 2, '#1e0e08');
    if (open > 0.05) {
      rect(x, X, Y, W, Hh, '#101626');
      rect(x, X + 4, Y + 12, 4, 4, '#ffd890');
      rect(x, X + 13, Y + 20, 3, 3, '#ffd890');
      rect(x, X, Y + Hh - 8, W, 8, '#1e2232');
      var dw = Math.round(W * (1 - open));
      if (dw > 0) {
        rect(x, X, Y, dw, Hh, '#5a3420');
        rect(x, X + dw - 1, Y, 1, Hh, '#2a160c');
      }
    } else {
      rect(x, X, Y, W, Hh, '#5a3420');
      rect(x, X + 3, Y + 6, W - 6, 26, '#2a160c');
      rect(x, X + 4, Y + 7, W - 8, 24, '#d8963a');
      rect(x, X + 4, Y + 7, W - 8, 24, 'rgba(255,240,200,0.3)');
      rect(x, X + 10, Y + 7, 1, 24, '#2a160c');
      rect(x, X + 4, Y + 18, W - 8, 1, '#2a160c');
      rect(x, X + 3, Y + 38, W - 6, Hh - 44, '#6a3e24');
      rect(x, X + W - 5, Y + 46, 2, 6, '#f2c14e');
      rect(x, X + 5, Y + 34, W - 10, 3, '#e8dcc0');
    }
    rect(x, X + W - 3, Y - 2, 1, 3, '#c8a050');
    ell(x, X + W - 2.5, Y + 2, 1.6, 1.6, '#f2c14e');
  };
  V.drawChandelier = function (x, cx, t) {
    var sw = Math.round(Math.sin(t * 1.1 + cx) * 0.6);
    rect(x, cx, 0, 1, 8, '#2a2228');
    poly(x, [
      cx - 6 + sw,
      14,
      cx - 3 + sw,
      8,
      cx + 4 + sw,
      8,
      cx + 7 + sw,
      14
    ], '#2e5a32');
    rect(x, cx - 6 + sw, 13, 13, 1, '#1e3a20');
    ell(x, cx + 0.5 + sw, 14.5, 2.6, 1.4, Math.floor(t * 2) % 7 ? '#fff6c8' : '#ffe890');
  };
  V.CAL = {
    x: 183,
    y: 24,
    band: '#2a5a3a',
    page: '#f6ecd4',
    ink: '#2a1a10',
    ring: '#8a6a3a'
  };
  V.drawTV = function (x, t) {
    var cx = 214, cy = 47 - 4, r = 9;
    ell(x, cx, cy, r + 1.5, r + 1.5, '#2a160c');
    ell(x, cx, cy, r, r, '#1a1a1a');
    for (var k = 0; k < 8; k++) {
      x.fillStyle = k % 2 ? '#e8dcb8' : '#1a1a1a';
      x.beginPath();
      x.moveTo(cx, cy);
      x.arc(cx, cy, r - 1, k * Math.PI / 4, (k + 1) * Math.PI / 4);
      x.closePath();
      x.fill();
    }
    ell(x, cx, cy, r - 3, r - 3, 'rgba(200,40,40,0.55)');
    ell(x, cx, cy, r - 4, r - 4, '#1a1a1a');
    ell(x, cx, cy, 1.6, 1.6, '#c82a2a');
    var ph = Math.floor(t / 2.5) % 3;
    [
      [
        3,
        -2
      ],
      [
        -2,
        3
      ],
      [
        1,
        1
      ]
    ].slice(0, ph + 1).forEach(function (d) {
      rect(x, cx + d[0], cy + d[1], 4, 1, '#d8b04a');
      rect(x, cx + d[0] + 3, cy + d[1] - 1, 2, 3, '#3a8ad8');
    });
  };
  V.drawBubble = function (x, cx, y, icon, rare, blink) {
    var w = 18, h = 17, X = Math.round(cx - w / 2);
    rect(x, X - 1, y - 1, w + 2, h + 2, rare ? '#c8902a' : '#2a1418');
    rect(x, X, y, w, h, rare ? '#fff2c0' : '#ffffff');
    poly(x, [
      cx - 3,
      y + h,
      cx + 3,
      y + h,
      cx,
      y + h + 4
    ], rare ? '#c8902a' : '#2a1418');
    poly(x, [
      cx - 2,
      y + h - 0.5,
      cx + 2,
      y + h - 0.5,
      cx,
      y + h + 2.5
    ], rare ? '#fff2c0' : '#ffffff');
    if (!blink)
      x.drawImage(icon, X + 1, y + 1);
  };
  V.heart = function (x, cx, cy, col) {
    col = col && !/^#ff[0-9a-f]{2}[89ab]/i.test(col) ? col : '#ffc04a';
    rect(x, cx, cy - 2, 1, 5, col);
    rect(x, cx - 2, cy, 5, 1, col);
    rect(x, cx - 1, cy - 1, 3, 3, col);
    rect(x, cx, cy, 1, 1, '#fff6d8');
  };
  V.anger = function (x, cx, cy) {
    var c = '#ff3a4a';
    rect(x, cx - 3, cy - 3, 2, 1, c);
    rect(x, cx - 3, cy - 2, 1, 1, c);
    rect(x, cx + 2, cy - 3, 2, 1, c);
    rect(x, cx + 3, cy - 2, 1, 1, c);
    rect(x, cx - 3, cy + 2, 2, 1, c);
    rect(x, cx - 3, cy + 1, 1, 1, c);
    rect(x, cx + 2, cy + 2, 2, 1, c);
    rect(x, cx + 3, cy + 1, 1, 1, c);
  };
  V.drop = function (x, cx, cy) {
    rect(x, cx, cy, 2, 3, '#7ac8ff');
    rect(x, cx + 0.5, cy - 1, 1, 1, '#7ac8ff');
  };
  function photoBg(x, X, Y, Wd, H, t) {
    x.save();
    x.beginPath();
    x.rect(X, Y, Wd, H);
    x.clip();
    x.fillStyle = '#5a3820';
    x.fillRect(X, Y, Wd, H);
    var rnd = TD.rng(7), rows = Math.ceil(H / 40);
    for (var r = 0; r < rows; r++) {
      var y0 = Y + r * 40, bx = X - 4;
      while (bx < X + Wd) {
        var w = 22 + Math.floor(rnd() * 14), h = 22 + Math.floor(rnd() * 12), col = BOX[Math.floor(rnd() * BOX.length)];
        if (rnd() < 0.5) {
          var n = 3 + Math.floor(rnd() * 2), yy = y0 + 38;
          for (var k = 0; k < n; k++) {
            var th = 7 + Math.floor(rnd() * 3);
            yy -= th;
            x.fillStyle = BOX[Math.floor(rnd() * BOX.length)];
            x.fillRect(bx, yy, w - 2, th - 1);
            x.fillStyle = 'rgba(255,255,255,0.25)';
            x.fillRect(bx + 3, yy + 2, w * 0.4, th - 4);
          }
        } else {
          x.fillStyle = col;
          x.fillRect(bx, y0 + 38 - h, w - 2, h);
          x.fillStyle = 'rgba(255,255,255,0.5)';
          x.fillRect(bx + 3, y0 + 38 - h + 4, w - 8, 4);
          x.beginPath();
          x.arc(bx + w / 2 - 1, y0 + 38 - h * 0.38, w * 0.22, 0, Math.PI * 2);
          x.fill();
        }
        bx += w + 2;
      }
      x.fillStyle = '#7a5030';
      x.fillRect(X, y0 + 38, Wd, 2);
    }
    x.fillStyle = 'rgba(255,200,120,' + (0.18 + 0.05 * Math.sin(t * 2)) + ')';
    x.fillRect(X, Y, Wd, H);
    x.restore();
  }
  var INK = '#2a1a1e';
  function drawStaff(x, c, o) {
    var cx = 9, hy = 8, step = o.step || 0, sk = c.skin || '#f6d2b8', lf = step > 0 ? 1 : 0, rf = step < 0 ? 1 : 0;
    if (c.style === 'long')
      ell(x, cx, hy + 5, 6, 7, c.hair);
    if (c.style === 'pony')
      ell(x, cx + 6, hy + 3, 2.2, 5, c.hair);
    rect(x, 5.5, 21, 3, 6 - lf, c.pants);
    rect(x, 9.5, 21, 3, 6 - rf, c.pants);
    rect(x, 5.5, 27 - lf, 3, 2, INK);
    rect(x, 9.5, 27 - rf, 3, 2, INK);
    rect(x, 4.5, 13, 9, 9, c.shirt);
    rect(x, 3, 13.5, 2, 6, c.shirt);
    rect(x, 13, 13.5, 2, 6, c.shirt);
    ell(x, 4, 20, 1.2, 1.2, sk);
    ell(x, 14, 20, 1.2, 1.2, sk);
    poly(x, [
      5,
      16,
      13,
      16,
      13.5,
      25,
      4.5,
      25
    ], c.apron);
    rect(x, 5, 16, 8, 1, 'rgba(0,0,0,0.2)');
    rect(x, 6, 13, 1, 3, c.apron);
    rect(x, 11, 13, 1, 3, c.apron);
    rect(x, 8, 11.5, 2, 2, sk);
    ell(x, cx, hy, 5.2, 5, sk);
    ell(x, cx, hy - 2.6, 5.6, 3.4, c.hair);
    poly(x, [
      4,
      hy - 2,
      14,
      hy - 2,
      13,
      hy + 0.5,
      9,
      hy - 1.5,
      5,
      hy + 0.5
    ], c.hair);
    if (c.style === 'long' || c.style === 'bob') {
      rect(x, 3.5, hy - 1, 2, c.style === 'bob' ? 6 : 9, c.hair);
      rect(x, 12.5, hy - 1, 2, c.style === 'bob' ? 6 : 9, c.hair);
    } else {
      rect(x, 3.5, hy - 1, 1.5, 3, c.hair);
      rect(x, 13, hy - 1, 1.5, 3, c.hair);
    }
    if (c.glasses) {
      rect(x, 5.5, hy - 0.5, 3, 2, '#3a3036');
      rect(x, 9.5, hy - 0.5, 3, 2, '#3a3036');
      rect(x, 6, hy, 2, 1, '#d8eef8');
      rect(x, 10, hy, 2, 1, '#d8eef8');
    }
    var f = o.face || 'idle';
    if (!c.glasses) {
      if (f === 'joy' || f === 'blink') {
        rect(x, 6, hy + 1, 2, 1, INK);
        rect(x, 10, hy + 1, 2, 1, INK);
      } else {
        rect(x, 6.5, hy, 1, 2, INK);
        rect(x, 10.5, hy, 1, 2, INK);
      }
    }
    rect(x, 8.5, hy + 3, 1, 1, '#a84a4a');
  }
  var STAFF = [
    {
      draw: drawStaff,
      hair: '#3a2a20',
      style: 'short',
      shirt: '#f2ece4',
      apron: '#2e3a4a',
      pants: '#2a2630'
    },
    {
      draw: drawStaff,
      hair: '#6a4430',
      style: 'pony',
      shirt: '#3a5a8a',
      apron: '#5e3a22',
      pants: '#2a2630',
      skin: '#fbe0d0'
    },
    {
      draw: drawStaff,
      hair: '#1e1a22',
      style: 'short',
      shirt: '#2a2a30',
      apron: '#7a4e2e',
      pants: '#1e1a22',
      glasses: true,
      skin: '#eec3a2'
    },
    {
      draw: drawStaff,
      hair: '#8a5a3a',
      style: 'bob',
      shirt: '#f2ece4',
      apron: '#3a5a3a',
      pants: '#3a3036'
    }
  ];
  S.buildShop = function () {
    V.bg = buildBg();
    V.counter = buildCounter();
    S.chekiBg = photoBg;
    var boss = (S.CASTS || []).filter(function (c) {
      return c.style === 'suit';
    });
    S.CASTS = STAFF.concat(boss);
  };
}());
