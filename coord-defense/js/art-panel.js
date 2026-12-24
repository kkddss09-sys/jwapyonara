/*
 * [그림 조각 K] js/art-panel.js — 메뉴·도감·도움말·패치 소식·장점약점·시작·결과 화면을 게임과 같은 그림체로
 * 입력: 각 화면 조각이 붙인 이름표(.menu-item·.menu-ico·.panel-tab·.panel-row·.panel-sec·.pf-chip 등), fit-screen의 is-short·is-low
 * 출력: #game-root.art-on 아래에만 듣는 꾸밈 규칙(글자·동작·저장은 건드리지 않음)
 * 켜고 끄기: index.html에서 이 줄을 지우면 각 화면의 기본 모양으로 돌아간다(그림 조각을 꺼도 같음)
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  var I = '#2a1a45';
  function svg(body) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" stroke="' + I + '" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">' + body + '</svg>') + '")';
  }
  var ICON = {
    '▶': svg('<path d="M11 6L33 20L11 34Z" fill="#5fe07a"/>'),
    '✕': svg('<path d="M11 11L29 29M29 11L11 29" stroke-width="8"/><path d="M11 11L29 29M29 11L11 29" stroke="#ff6b85" stroke-width="3.6"/>'),
    '🏠': svg('<path d="M8 19V35H32V19" fill="#fff6dd"/><path d="M3 20L20 5L37 20Z" fill="#ff6b7d"/><path d="M16 35V25H24V35" fill="#a8683c"/>'),
    '📖': svg('<path d="M20 11Q12 5 4 8V32Q12 29 20 35Q28 29 36 32V8Q28 5 20 11Z" fill="#fff"/><path d="M20 11V35" fill="none"/><path d="M8 14Q12 13 16 15M8 20Q12 19 16 21M24 15Q28 13 32 14M24 21Q28 19 32 20" stroke="#5aa9ff" stroke-width="2.2" fill="none"/>'),
    '📚': svg('<rect x="5" y="7" width="9" height="27" rx="2" fill="#ff7f9c"/><rect x="14" y="4" width="10" height="30" rx="2" fill="#5ac8ff"/><path d="M25 9L33 7L38 32L30 34Z" fill="#ffd23e"/><path d="M8 13H11M17 10H21M17 28H21" stroke="#fff" stroke-width="2.4"/>'),
    '📊': svg('<rect x="4" y="22" width="8" height="12" rx="2" fill="#5ac8ff"/><rect x="16" y="13" width="8" height="21" rx="2" fill="#ffd23e"/><rect x="28" y="5" width="8" height="29" rx="2" fill="#ff7f9c"/>'),
    '📢': svg('<path d="M5 15H13L31 5V33L13 25H5Z" fill="#ffd23e"/><path d="M9 25L12 36H18L15 26" fill="#ff7f9c"/><path d="M36 14V24" stroke-width="3.4"/>'),
    '🔊': svg('<path d="M5 15H12L21 7V33L12 25H5Z" fill="#8f7cf5"/><path d="M27 14Q31 20 27 26M32 9Q39 20 32 31" fill="none" stroke-width="3.2"/>'),
    '🧩': svg('<path d="M6 12H14C11 4 23 4 20 12H29V20C37 17 37 29 29 26V35H6V26C14 29 14 17 6 20Z" fill="#7be08a"/>'),
    '🎮': svg('<path d="M12 11H28C36 11 38 31 32 32C28 32 27 26 24 26H16C13 26 12 32 8 32C2 31 4 11 12 11Z" fill="#b28bff"/><path d="M13 15V22M9.500 18.500H16.500" stroke="#fff" stroke-width="3"/><circle cx="26" cy="21" r="2.400" fill="#ffd23e" stroke-width="1.600"/><circle cx="30" cy="16.500" r="2.400" fill="#ff7f9c" stroke-width="1.600"/>'),
    '☕': svg('<path d="M29 17H33C39 18 37 28 28 27" fill="none"/><path d="M6 14H30V25Q29 34 18 34Q7 34 6 25Z" fill="#6bd98a"/><path d="M13 9Q11 6 13 3M21 9Q19 6 21 3" fill="none" stroke-width="2.4"/>'),
    '💬': svg('<path d="M20 5C32 5 37 11 37 18C37 26 30 31 20 31L11 37L13 30C6 28 3 23 3 18C3 11 9 5 20 5Z" fill="#ffe14d"/><circle cx="12" cy="18" r="1.600" fill="#2a1a45"/><circle cx="20" cy="18" r="1.600" fill="#2a1a45"/><circle cx="28" cy="18" r="1.600" fill="#2a1a45"/>')
  };

  var CREAM = 'linear-gradient(#fffdf4,#fff3d8)';
  var CSS = [
    // ---------- 창 공통 ----------
    '.art-on .overlay .module-box{background:linear-gradient(#fffaf0,#ffefcf)!important;border:3px solid #2a1a45;border-radius:22px;padding:14px;max-width:430px;box-shadow:0 0 0 3px #ffd36b,0 0 0 5.5px #2a1a45,0 10px 0 4px rgba(10,5,35,.45);scrollbar-width:thin}',
    '.art-on .overlay .module-box h2{font-size:22px!important;-webkit-text-stroke:5px #2a1a45;letter-spacing:.5px}',
    '.art-on .overlay .module-box .icon-btn{width:44px;height:44px;flex:none;color:#fff;font-size:18px;font-weight:900;background:linear-gradient(#ff9db0,#ee3f63);box-shadow:inset 0 -4px 0 #b3204a}',
    '.art-on .overlay .module-box .primary-btn{min-height:50px;flex-shrink:0}',
    '.art-on .overlay .module-box>.primary-btn:last-child{position:sticky;bottom:0;z-index:2;box-shadow:inset 0 -5px 0 #d9820c,0 12px 0 5px #ffefcf!important}',
    '.art-on .overlay .module-box input[type=range]{height:44px;accent-color:#5a4bc0}',
    '.art-on .module-row{min-height:44px;font-size:14px}',
    '.art-on .module-row input{width:26px!important;height:26px!important}',
    // ---------- 메뉴 ----------
    '.menu-ico{display:inline-block;min-width:1.4em}',
    '.art-on .menu-item{min-height:46px;display:flex!important;align-items:center;padding:4px 12px 7px!important;border:2.5px solid #2a1a45!important;border-radius:14px!important;background:' + CREAM + '!important;box-shadow:inset 0 -4px 0 #ecd6ad;color:#2a1a45!important;font-size:15px!important;font-weight:900!important}',
    '.art-on .menu-item:active{transform:translateY(2px)}',
    '.art-on .menu-item>span:first-child{display:flex;align-items:center;gap:8px;white-space:nowrap}',
    '.art-on .menu-item:first-child{background:linear-gradient(#d2ffc4,#6fdc83)!important;box-shadow:inset 0 -4px 0 #35a052}',
    '.art-on .menu-item.link{background:linear-gradient(#e9f7ff,#b8e1ff)!important;box-shadow:inset 0 -4px 0 #7db6e4}',
    '.art-on .menu-ico{width:30px;height:30px;background:center/contain no-repeat;font-size:0;flex:none}',
    '.is-short.art-on .menu-item{min-height:43px;font-size:14px!important;padding:2px 10px 5px!important}.is-short.art-on .menu-ico{width:26px;height:26px}',
    '.is-low.art-on .menu-item{min-height:40px}',
    '.is-short #menu-ui-modal .module-box{max-height:calc(var(--gh) - 20px)!important;padding:10px 12px}',
    // ---------- 도감·도움말·상태·패치 ----------
    '.art-on .panel-tab{min-height:44px;border:2.5px solid #2a1a45!important;border-radius:13px!important;font-size:13px!important;font-weight:900!important;color:#fff!important;background:linear-gradient(#8f7cf5,#5a4bc0)!important;box-shadow:inset 0 -4px 0 #43359c}',
    '.art-on .panel-tab.on{color:#2a1a45!important;background:linear-gradient(#fff3a8,#ffc52e)!important;box-shadow:inset 0 -4px 0 #d9820c}',
    '.panel-row.has-pic{display:flex;align-items:center;gap:10px}.panel-text{flex:1;min-width:0;word-break:keep-all}.panel-pics{position:relative;flex:none}',
    '.codex-pic{display:block;width:56px;height:56px}.codex-pic.boss{width:78px;height:78px}.codex-pic.gem{position:absolute;right:-5px;bottom:-4px;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid #2a1a45;padding:1px}',
    '.art-on .panel-row,.art-on .panel-sec{margin:0 0 8px!important;padding:8px 10px 11px!important;border:2.5px solid #2a1a45!important;border-radius:15px;background:' + CREAM + ';box-shadow:inset 0 -4px 0 #ecd6ad;font-size:13px!important;color:#3a2a5c}',
    '.art-on .panel-row .panel-text>div:first-child{font-size:14.5px;color:#2a1a45}',
    '.art-on .panel-pics{border-radius:13px;border:2.5px solid #2a1a45;background:linear-gradient(#bfeaff,#7cc3ff 60%,#8be08a 61%,#5cc56e)}',
    '.art-on .panel-row:has([data-rarity="희귀"]) .panel-pics{background:linear-gradient(#efd8ff,#b57cf5)}',
    '.art-on .panel-row:has([data-rarity="전설"]) .panel-pics{background:linear-gradient(#fff6b8,#ffb52e)}',
    '.art-on .panel-title{display:inline-block;font-size:14px!important;color:#fff!important;background:linear-gradient(#ff8fa8,#ee3f73);border:2px solid #2a1a45;border-radius:10px;padding:2px 10px 3px;margin:0 0 6px!important}',
    '.art-on .panel-sec div:not(.panel-title){font-size:13px!important;opacity:1!important}',
    // ---------- 시작 화면 ----------
    '.art-on #start-overlay{padding:0 calc(14px + var(--sar)) calc(10px + var(--sab)) calc(14px + var(--sal));justify-content:flex-start}',
    '.art-on #start-overlay .art-hero{width:calc(100% + 28px);margin:0 -14px;min-height:112px;flex:1 1 0}',
    '.art-on #start-overlay>*{flex-shrink:0}.art-on #start-overlay>.art-hero{flex-shrink:1}',
    '.art-on #btn-start-menu,.art-on #btn-season{top:calc(8px + var(--sat))!important;height:44px;padding:0 13px 4px!important;border:2.5px solid #2a1a45!important;border-radius:15px!important;background:' + CREAM + '!important;box-shadow:inset 0 -4px 0 #ecd6ad;font-size:14px!important}',
    '.art-on .rpg-level,.art-on .rpg-desc{margin-bottom:6px}.art-on .rpg-level{font-size:13px}.art-on .rpg-desc{min-height:20px;font-size:13.5px}',
    '.art-on .rpg-bar{height:14px;border-radius:8px;box-shadow:inset 0 2px 0 rgba(0,0,0,.4)}',
    '.art-on .rpg-job{background:linear-gradient(#f7ecd4,#e3d2ae);box-shadow:inset 0 -4px 0 #cdb685;padding-bottom:9px;font-size:13.5px}',
    '.art-on .rpg-job.on{background:linear-gradient(#ffffff,#fff0b8);box-shadow:inset 0 -4px 0 #f0c64a,0 0 0 3px #ffd23e}',
    '.art-on .rpg-job.lock{background:linear-gradient(#b6aed4,#8d83b4);box-shadow:inset 0 -4px 0 #71679a}',
    '.art-on .rpg-job canvas{width:70px;height:70px}',
    '.art-on .diff-row{margin-bottom:7px}',
    '.art-on .diff-btn{min-height:44px;border-width:2.5px;border-radius:13px;font-size:13.5px;padding:2px 2px 6px;background:linear-gradient(#f7ecd4,#e3d2ae);box-shadow:inset 0 -4px 0 #cdb685}',
    '.art-on .diff-btn.on{background:linear-gradient(#fff6c2,#ffd23e);box-shadow:inset 0 -4px 0 #d9930c,0 0 0 2.5px #fff3b0}',
    '.art-on .diff-btn.lock{background:linear-gradient(#b6aed4,#8d83b4);box-shadow:inset 0 -4px 0 #71679a}',
    '.art-on .pf-box{padding:6px 7px 5px;border-width:2.5px;border-radius:16px;background:rgba(16,9,46,.6);margin-bottom:7px}',
    '.art-on .pf-head{font-size:12.5px;padding:0 2px}',
    '.art-on .pf-row{gap:5px;margin-bottom:5px}',
    '.art-on .pf-chip{min-height:42px;border-width:2.5px;border-radius:12px;font-size:12.5px;font-weight:800;letter-spacing:-.3px;padding:1px 1px 5px;color:#fff;-webkit-text-stroke:0;text-overflow:clip}',
    '.art-on .pf-chip.perk{background:linear-gradient(#58c98a,#2b8f63);box-shadow:inset 0 -4px 0 #1d6d4a}',
    '.art-on .pf-chip.flaw{background:linear-gradient(#e8718a,#b93a62);box-shadow:inset 0 -4px 0 #8c2449}',
    '.art-on .pf-chip.on{color:#2a1a45!important;background:linear-gradient(#fff6c2,#ffd23e)!important;box-shadow:inset 0 -4px 0 #d9930c,0 0 0 2.5px #fff!important}',
    '.art-on .pf-desc{font-size:12px;color:#ffe9b0;margin-top:0;min-height:16px}',
    '.art-on #btn-start{position:sticky;bottom:0;z-index:4;min-height:54px;padding:8px 20px 13px}',
    '.art-on #btn-resume-run{min-height:46px;padding:5px 16px 10px!important}',
    '.is-short.art-on .howto-list{font-size:12px;line-height:1.3;padding:3px 11px 7px;margin-bottom:7px}.is-short.art-on .howto-list p{padding:3.5px 0}',
    '.is-short.art-on .rpg-job canvas{width:46px;height:46px}.is-short.art-on .rpg-job{padding:2px 2px 7px;font-size:13px}',
    '.is-short.art-on #start-overlay h1{font-size:36px;margin:-26px 0 7px}',
    '.is-short.art-on #btn-start{min-height:50px;font-size:18px;padding:6px 20px 11px}',
    '.is-short.art-on #start-overlay .art-hero{min-height:86px}.is-short.art-on #endless-info{display:none!important}',
    '.is-short.art-on .howto-list{display:none}', // 로그인 줄이 늘어 740px 미만에서는 놀이 방법을 도움말로만
    '#start-overlay:has(#btn-resume-run:not([style*="display: none"])) .howto-list,#start-overlay:has(#btn-resume-run:not([style*="display: none"])) #endless-best-start{display:none!important}',
    '.is-low #endless-best-start{display:none!important}',
    '.is-low.art-on #start-overlay:has(#btn-resume-run:not([style*="display: none"])) .rpg-desc{display:none}.is-low.art-on #start-overlay:has(#btn-resume-run:not([style*="display: none"])) .art-hero{min-height:58px}',
    '.is-low.art-on #start-overlay .art-hero{min-height:84px}.is-low.art-on .rpg-desc{font-size:12.5px;margin-bottom:4px}.is-low.art-on .pf-chip{min-height:40px;font-size:11.5px}.is-low.art-on .rpg-level{margin-bottom:4px}',
    // ---------- 결과 화면: 보조 단추는 두 칸씩 ----------
    '.art-on #end-overlay{flex-direction:row;flex-wrap:wrap;align-content:safe center;column-gap:8px;row-gap:7px;padding:0 14px calc(10px + var(--sab));background:linear-gradient(var(--mid),var(--low))}',
    '.art-on #end-overlay.lose{background:linear-gradient(#5a2a5e,#1c0e36)}',
    '.art-on #end-overlay>*{flex:1 1 100%;margin:0!important;width:auto}',
    '.art-on #end-overlay .art-hero{flex:0 0 calc(100% + 28px);width:calc(100% + 28px);margin:0 -14px!important;height:calc(var(--gh) * .27)}',
    '.is-short.art-on #end-overlay .art-hero{height:calc(var(--gh) * .2)}.is-low.art-on #end-overlay .art-hero{height:64px}.is-low.art-on #end-overlay{row-gap:5px}',
    '.art-on #end-overlay h2{font-size:25px}',
    '.art-on #end-overlay .art-chips{flex-basis:100%}',
    '.art-on #end-overlay .primary-btn{min-height:46px;order:3;padding:5px 8px 10px!important;font-size:15px!important;white-space:nowrap}',
    '.art-on #end-overlay .diff-next-btn,.art-on #end-overlay #btn-endless-cont{order:1;flex:1 1 calc(50% - 4px)}',
    '.art-on #end-overlay #btn-restart{order:2;min-height:54px;font-size:19px!important}',
    '.art-on #end-overlay #btn-share-result,.art-on #end-overlay .rpg-job-btn{order:3;flex:1 1 calc(50% - 4px)}',
    '.art-on #end-overlay>div:has(textarea){order:4}',
    '.art-on .diff-end-box{background:' + CREAM + ';font-size:13px}',
    // ---------- 스킬 고르기 ----------
    '.art-on .rpg-skill{background:' + CREAM + ';border-width:3px;box-shadow:inset 0 -6px 0 #ecd6ad,0 5px 0 rgba(10,5,35,.4);padding:13px 13px 18px}',
    '.art-on .rpg-skill i{width:54px;height:54px;font-size:29px;line-height:50px;border-radius:15px;background:linear-gradient(#8f7cf5,#5a4bc0);box-shadow:inset 0 -4px 0 #43359c}',
    '.art-on .rpg-skill b{font-size:18px}.art-on .rpg-skill span{font-size:14.5px}',
    '.art-on .rpg-card{border-width:3px;font-size:13.5px;background:' + CREAM + '}',
    '.art-on #why-not-toast{bottom:calc(74px + var(--sab))!important;background:' + CREAM + '!important;color:#b3204a!important;border:3px solid #2a1a45!important;border-radius:16px!important;font-size:14px!important}'
  ].concat(Object.keys(ICON).map(function (k) { return '.art-on .menu-ico[data-i="' + k + '"]{background-image:' + ICON[k] + '}'; })).join('\n');

  root.CoordArt.add('panel', function () {
    var made = false;
    return {
      enable: function () {
        if (made) return;
        made = true;
        var st = document.createElement('style');
        st.id = 'art-panel-style';
        st.textContent = CSS;
        document.body.appendChild(st); // 다른 화면 조각의 <head> 규칙보다 뒤에 둔다
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
