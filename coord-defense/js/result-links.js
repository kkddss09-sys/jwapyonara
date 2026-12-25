/*
 * [레고 조각] js/result-links.js — 결과 화면(성공·실패)에 네이버 카페·휴대폰 카톡방 단추 추가
 * 입력: install({ endOverlay, links, openExternal })
 * 출력: #result-links-row (주소는 js/menu-ui.js 의 LINKS 를 재사용)
 * 켜고 끄기: 파일을 빼거나 menu-ui.js 의 LINKS 가 없으면 단추 없이 게임이 그대로 돈다
 */
(function (root) {
  'use strict';

  function defaultOpen(url) {
    if (!url) return false;
    if (root.CoordExternalLink && typeof root.CoordExternalLink.openExternal === 'function') {
      return root.CoordExternalLink.openExternal(url);
    }
    if (typeof window !== 'undefined' && typeof window.open === 'function') {
      window.open(url, '_blank', 'noopener');
      return true;
    }
    return false;
  }

  function install(o) {
    var opts = o || {};
    if (typeof document === 'undefined') return null;
    var endOverlay = opts.endOverlay || document.getElementById('end-overlay');
    if (!endOverlay) return null;

    var links = opts.links || (root.CoordMenuUi && root.CoordMenuUi.LINKS) || null;
    if (!links || (!links.cafe && !links.kakao)) return null;

    var openFn = typeof opts.openExternal === 'function' ? opts.openExternal : defaultOpen;

    var row = document.createElement('div');
    row.id = 'result-links-row';
    row.style.cssText = 'display:flex;gap:6px;width:100%;margin-top:6px;order:4;flex:1 1 100%';

    function makeBtn(id, label, url, bg, color) {
      var btn = document.createElement('button');
      btn.id = id;
      btn.type = 'button';
      btn.textContent = label;
      btn.style.cssText = 'flex:1 1 0;min-width:0;min-height:36px;padding:6px 4px;border-radius:10px;border:2px solid #2a1a45;background:' + bg + ';color:' + color + ';font:inherit;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer';
      btn.addEventListener('click', function () {
        openFn(url);
      });
      return btn;
    }

    if (links.cafe) {
      row.appendChild(makeBtn('btn-result-cafe', '☕ 네이버 카페', links.cafe, '#dcfce7', '#14532d'));
    }
    if (links.kakao) {
      row.appendChild(makeBtn('btn-result-kakao', '💬 휴대폰 카톡방', links.kakao, '#fef08a', '#422006'));
    }

    endOverlay.appendChild(row);
    return { row: row };
  }

  var api = { install: install };
  root.CoordResultLinks = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
