/*
 * [그림 조각] js/art-beam.js — 은은한 대각선 빛줄기
 * 입력: A.W, A.H, A.now, A.season, A.lite, A.reduced, view.enabled (읽기만)
 * 출력: overlay 층 앞(before)에 미리 구운 은은한 빛줄기 (A.lite/A.reduced 시 끔)
 * 켜고 끄기: index.html에서 이 줄을 지우면 빛줄기만 사라진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('beam', function (A) {
    var lastKey = '';
    var TINT = {
      spring: 'rgba(255, 244, 224, 0.92)',
      summer: 'rgba(255, 250, 198, 0.95)',
      autumn: 'rgba(255, 218, 160, 0.92)',
      winter: 'rgba(220, 242, 255, 0.92)',
      base: 'rgba(255, 248, 220, 0.90)'
    };

    function beamSprite() {
      var key = 'sunBeam' + Math.round(A.H) + (A.season || '');
      if (key !== lastKey) {
        if (lastKey) A.drop(lastKey);
        lastKey = key;
      }
      return A.sprite(key, A.W, A.H, function (g) {
        var col = TINT[A.season] || TINT.base;
        var gr = g.createLinearGradient(0, 0, A.W * 0.45, A.H);
        gr.addColorStop(0, col);
        gr.addColorStop(0.65, col.replace(/[\d.]+\)$/, '0.42)'));
        gr.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = gr;
        var shafts = [
          [12, 56, 118, 192],
          [102, 152, 226, 308],
          [202, 242, 326, 384]
        ];
        for (var i = 0; i < shafts.length; i++) {
          var s = shafts[i];
          g.beginPath();
          g.moveTo(s[0], -8);
          g.lineTo(s[1], -8);
          g.lineTo(s[3], A.H + 8);
          g.lineTo(s[2], A.H + 8);
          g.closePath();
          g.fill();
        }
      });
    }

    function beforeOverlay(ctx, v) {
      if (!v || !v.enabled || A.lite || A.reduced) return;
      var spr = beamSprite();
      var pulse = 0.24 + 0.05 * Math.sin(A.now / 1800);
      var swayX = Math.sin(A.now / 2600) * 14;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.drawImage(spr, swayX, 0, A.W, A.H);
      ctx.restore();
    }

    return {
      before: {
        overlay: beforeOverlay
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
