/*
 * [그림 조각 J] js/art-boss.js — 보스 2마리 모습·이름표 체력바·등장 연출
 * 입력: view.enemies 중 boss가 있는 것(id·x·y·hp·guard 읽기만), boss:appeared·boss:defeated 이벤트
 * 출력: A.drawBoss(ctx, 적, x, y) — art-enemy가 보스 차례에 부른다, overlay에 위쪽 체력바와 등장 글씨
 * 켜고 끄기: index.html에서 이 줄을 지우면 보스가 '큰 보통 적'으로 그려진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('boss', function (A) {
    var intro = null;

    function jelly(g) {
      A.shape(g,'M30 66 Q-12 43 -7 9 L34 38 M89 38 L127 9 Q132 43 90 66','#961858',4);
      A.shape(g,'M-2 20 L26 45 M122 20 L94 45',null,6,'#ffbc39');
      A.shape(g, 'M60 28 C92 28 112 58 112 82 C112 102 92 106 60 106 C28 106 8 102 8 82 C8 58 28 28 60 28 Z', A.rad(g, 54, 62, 62, ['#ffd9f7', '#f26ccb', '#9d2492']), 4.6);
      A.ell(g, 30, 56, 8, 13, 'rgba(255,255,255,.6)'); A.ell(g, 44, 42, 5, 4, 'rgba(255,255,255,.6)');
      A.ell(g, 26, 92, 7, 5, 'rgba(255,255,255,.28)'); A.ell(g, 92, 86, 9, 6, 'rgba(255,255,255,.28)');
      A.shape(g, 'M30 32 L24 4 L43 16 L60 -4 L77 16 L96 4 L90 32 Q60 22 30 32 Z', A.lin(g, 0, -4, 0, 32, ['#fff3a0', '#ffc52e', '#e0851a']), 4);
      A.shape(g,'M31 30 Q60 22 89 30 M29 11 L42 21 L60 0 L77 21 L91 11',null,2.5,'#fff6b9');
      A.shape(g,'M13 84 Q18 101 39 100 M92 98 Q106 95 107 77',null,4,'#ffa3de');
      A.ell(g, 60, 17, 5.5, 6.5, '#7dff8a', 2.4); A.ell(g, 40, 21, 3.4, 4, '#5fd0ff', 2); A.ell(g, 80, 21, 3.4, 4, '#5fd0ff', 2);
      A.ell(g, 44, 66, 11, 12, '#fff', 3.4); A.ell(g, 78, 66, 11, 12, '#fff', 3.4); A.ell(g, 48, 68, 5.5, 7, '#2a1240'); A.ell(g, 81, 68, 5.5, 7, '#2a1240'); A.ell(g, 46, 65, 2.2, 2.6, '#fff'); A.ell(g, 79, 65, 2.2, 2.6, '#fff');
      A.shape(g, 'M30 48 L54 56 M92 48 L68 56', null, 6);
      A.shape(g, 'M36 84 Q61 96 88 83 Q82 102 61 102 Q42 102 36 84 Z', '#6d1550', 3.6); A.shape(g, 'M44 87 L48 94 L53 89 Z M80 86 L76 94 L70 89 Z', '#fff');
      A.shape(g,'M32 80 Q60 93 90 79 Q84 105 60 104 Q39 104 32 80Z','#4a113f',3);
      A.shape(g,'M37 82 L46 97 L52 85Z M69 85 L76 97 L85 82Z','#fff');
      A.shape(g,'M51 99 Q60 89 70 99 Q61 105 51 99Z','#ff6591');
      A.shape(g,'M60 3 L71 17 L60 31 L49 17Z','#24ffda',3);
      A.shape(g,'M56 16 L60 8 L62 15Z','#fff');
    }
    function knight(g) {
      A.shape(g,'M12 86 L28 51 L48 80 L57 95 L75 78 L104 88 L93 107 L59 116 L22 107Z','#324067',4);
      A.shape(g, 'M22 60 C8 80 6 98 10 112 L26 102 L40 113 L56 102 L74 113 L88 102 L104 110 C106 94 102 76 92 60 Z', A.lin(g, 0, 56, 0, 112, ['#a04be8', '#3a1270']), 4.4);
      A.shape(g, 'M58 8 C46 -14 74 -22 96 -14 C82 -10 80 0 70 10 Z', A.lin(g, 50, -16, 90, 8, ['#ff8a5c', '#e01b4a']), 4);
      A.shape(g, 'M24 72 L20 34 C20 -2 94 -2 94 34 L90 72 Q57 86 24 72 Z', A.lin(g, 20, 0, 96, 0, ['#8d95c8', '#525a94', '#22264f']), 4.6);
      A.shape(g, 'M22 24 L2 8 L8 34 L20 42 Z M92 24 L112 8 L106 34 L94 42 Z', '#ffd45c', 3.8);
      A.shape(g, 'M57 6 L57 76', null, 3.6, '#ffd45c');
      A.shape(g, 'M29 38 L51 45 L51 56 L31 52 Z M85 38 L63 45 L63 56 L83 52 Z', '#170a2e', 3.2);
      A.ell(g, 42, 48.5, 5.4, 4.4, '#ff3b3b'); A.ell(g, 72, 48.5, 5.4, 4.4, '#ff3b3b'); A.ell(g, 43, 47.5, 2, 1.8, '#fff2a8'); A.ell(g, 73, 47.5, 2, 1.8, '#fff2a8');
      A.shape(g, 'M36 63 L36 72 M45 65 L45 75 M69 65 L69 75 M78 63 L78 72', null, 3.4, '#15183a'); A.ell(g, 34, 22, 5, 10, 'rgba(255,255,255,.4)');
      A.shape(g, 'M-6 104 L14 82', null, 9); A.shape(g, 'M-6 104 L14 82', null, 4.6, '#8a5230');
      A.shape(g, 'M4 76 L20 92', null, 9); A.shape(g, 'M4 76 L20 92', null, 4.6, '#ffd45c');
      A.shape(g,'M25 30 Q33 10 55 10 L45 29 L26 35 Z','rgba(202,236,255,.42)');
      A.shape(g,'M57 12 L67 24 L57 37 L47 24Z','#ffb433',3);
      A.shape(g,'M57 17 L62 24 L57 31 L52 24Z','#ff3655');
      // 방패
      A.shape(g, 'M88 66 L114 62 L120 82 C118 98 108 106 100 108 C90 102 84 92 84 82 Z', A.lin(g, 84, 60, 120, 106, ['#ffe58a', '#c9791a']), 4); A.shape(g, 'M102 72 L106 82 L102 98 L97 84 Z', '#e01b4a', 2.4);
      A.shape(g,'M27 34 L57 41 L88 34 L82 55 L57 62 L30 55Z','#140c32',3);
      A.shape(g,'M31 40 L53 47 L49 53 L35 49Z M83 40 L61 47 L65 53 L79 49Z','#ff442d');
      A.shape(g,'M36 44 L48 48 M78 44 L66 48',null,3,'#fff88b');
      A.shape(g,'M10 79 L-6 30 L0 8 L15 26 L25 76Z',A.lin(g,0,10,0,80,['#fffbd0','#ff6931','#aa123e']),4);
      A.shape(g,'M2 22 L16 70',null,4,'#fff793');
      A.shape(g,'M-4 84 L31 72',null,8,'#ffca38');
      A.shape(g,'M29 77 L57 90 L83 77 L74 103 L57 112 L39 102Z','#526297',4);
      A.shape(g,'M36 84 L57 94 L78 83 L57 105Z','#ffcc47');
    }
    var DRAW = { jelly: jelly, knight: knight };
    A.drawBossPic = function (g, id) { (DRAW[id] || jelly)(g); }; // 도감이 빌려 쓰는 그림

    A.drawBoss = function (ctx, en, x, y) {
      var now = A.now, fit = Math.min(1.06,A.fit()), steps = en.progress * 16;
      var stride = A.reduced ? 0 : Math.sin(steps*A.TAU);
      var frame = A.reduced ? 0 : Math.floor(steps*8)%8;
      var key = 'boss'+en.boss+'_'+frame;
      var spr = A.sprite(key,104,104,function(g) {
        A.sticker(g,104,104,'#ffeb84',1.5,function(c) {
          c.translate(52,15); c.scale(.69,.69); c.translate(-60,0);
          for (var i=0;i<2;i++) {
            var f = frame*A.TAU/8+i*Math.PI;
            A.ell(c,30+i*60+Math.cos(f)*10,111-10*Math.max(0,Math.sin(f)),17,9,en.boss==='jelly'?'#d73395':'#485280',4);
          }
          (DRAW[en.boss] || jelly)(c);
        });
      });
      var hit = now - (A.enemyHit[en.id] || -1e9), dir = en.progress > 0.69 ? -1 : 1;
      var grow = A.clamp(en.progress / 0.035, 0.35, 1);
      var sq = A.reduced ? 0 : (en.boss === 'jelly' ? .085 : .025)*stride + .06*Math.max(0,1-hit/105);
      // 발밑 표시는 실제 길 위에 두고, 그림만 화면 안쪽으로 제한한다.
      var scale = fit*grow;
      var cx = A.clamp(x,51*scale,A.W-51*scale);
      var lift = Math.abs(stride)*(en.boss === 'jelly' ? 5 : 2);
      var cy = Math.max(y-lift, (en.boss === 'jelly' ? 97 : 101)*scale-lift);
      if (!A.reduced) {
        var halo = A.sprite('bossAura',92,40,function(g){
          A.ell(g,46,20,42,16,'rgba(82,12,66,.35)',2,'#8c174c');
          A.ell(g,46,20,38,13,null,1.5,'#ffb034');
          for (var k=0;k<12;k++) {
            A.star(g,46+39*Math.cos(k*A.TAU/12),20+14*Math.sin(k*A.TAU/12),3,.4,4);
            g.fillStyle='#fff39c'; g.fill();
          }
        });
        var radius = grow*(36+2*Math.sin(now/210));
        ctx.drawImage(halo,x-radius,y-radius*.43,radius*2,radius*.86);
      }
      A.ell(ctx, x, y, 24 * grow, 7 * grow, 'rgba(50,20,50,.38)');
      ctx.save();
      ctx.translate(cx + (hit < 110 ? Math.sin(hit) * 1.4 : 0), cy);
      ctx.rotate(stride*.052);
      ctx.scale(dir * fit * grow * (1 + sq), fit * grow * (1 - sq));
      ctx.drawImage(spr, -spr.w * 0.5, -spr.h * 0.95, spr.w, spr.h);
      if (hit < 60) { ctx.globalAlpha = 0.45; ctx.drawImage(A.white(key, spr), -spr.w * 0.5, -spr.h * 0.95, spr.w, spr.h); }
      ctx.restore();
      if (en.guard) {
        ctx.globalAlpha = 0.55 + 0.25 * Math.sin(now / 90);
        A.ell(ctx, cx, cy - 47 * scale, 47*scale, 47*scale, 'rgba(120,210,255,.35)', 3.4, '#c9f1ff');
        ctx.globalAlpha = 1;
      }
    };

    function march(ctx,v) {
      if (!A.has('enemy')) return;
      for (var i=0;i<v.enemies.length;i++) {
        var en=v.enemies[i];
        if (en.boss && en.hp>0) A.drawBoss(ctx,en,A.X(en.x),A.Y(en.y)+11);
      }
    }

    function overlay(ctx, v) {
      var en = null;
      for (var i = 0; i < v.enemies.length; i++) if (v.enemies[i].boss && v.enemies[i].hp > 0) en = v.enemies[i];
      if (en) {
        // 길과 유닛 자리를 가리지 않게 지도 맨 아래 가운데(출구 길 아래쪽)에 얇게 둔다
        var w = 168, x = A.W / 2 - w / 2 + 14, y = A.H - 14, q = A.clamp(en.hp / en.maxHp, 0, 1);
        A.box(ctx, x, y, w, 11, 5.5, '#2a1a45');
        if (q > 0.02) A.box(ctx, x + 1.8, y + 1.8, (w - 3.6) * q, 7.4, 3.7, en.guard ? '#7fdcff' : '#f33760');
        A.text(ctx, en.guard ? '방패! 피해 감소' : en.bossName, A.W / 2 + 14, y + 6, 9.5, '#fff', A.INK, 2.6);
      }
      if (!intro) return;
      var t = (A.now - intro.t) / 1700;
      if (t >= 1) { intro = null; return; }
      if (v.nukeZone) return;
      var a = t < 0.12 ? t / 0.12 : t > 0.85 ? (1 - t) / 0.15 : 1;
      ctx.globalAlpha = a;
      var ribbon = A.sprite('bossRibbon',A.W,50,function(g) {
        g.fillStyle = A.lin(g,0,0,A.W,0,['rgba(120,10,50,0)','rgba(150,15,60,.92)','rgba(120,10,50,0)']);
        g.fillRect(0,0,A.W,50);
      });
      ctx.drawImage(ribbon,0,A.H/2-25,A.W,50);
      A.text(ctx, intro.name + ' 등장!', A.W / 2, A.H / 2 - 7, 20, '#ffe14d', A.INK, 5);
      A.text(ctx, intro.text, A.W / 2, A.H / 2 + 13, 11.5, '#fff', A.INK, 3);
      ctx.globalAlpha = 1;
    }

    return {
      before: { bullets: march, notice: overlay },
      events: {
        'boss:appeared': function (p) { intro = { name: p.name, text: p.text, t: A.now }; A.shake(5, 420); },
        'boss:defeated': function (p) {
          if (A.burst) { A.burst(A.X(p.x), A.Y(p.y) - 14, ['#ffe14d', '#fff', '#ff8fc7', '#b98cff'], 30, 170, 'star'); A.ring(A.X(p.x), A.Y(p.y), 70, '#ffe14d', 600, 6); A.pop('보스 처치!', A.X(p.x), A.Y(p.y) - 30, 17, '#ffe45c'); }
          A.shake(6, 420);
        },
        'defense:stateChanged': function (p) { if (p.reason === 'reset') intro = null; }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
