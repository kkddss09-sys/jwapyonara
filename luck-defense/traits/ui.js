// 입력: game.rules(traits·units), state(units), canvas ctx, drawLabel
// 출력: window.LuckTraitsUI (지도 태그 표시, 유닛 특성 한 줄, 켜진 조합 요약, 도움말 슬라이드)
(function (root) {
  'use strict';

  var TAG_META = {
    fire: { label: '불', icon: '🔥', bg: 'rgba(185, 45, 20, 0.9)', stroke: '#fca5a5', text: '#fff7ed' },
    ice: { label: '얼음', icon: '❄️', bg: 'rgba(14, 116, 144, 0.9)', stroke: '#7dd3fc', text: '#f0f9ff' },
    lightning: { label: '번개', icon: '⚡', bg: 'rgba(109, 40, 217, 0.9)', stroke: '#fde047', text: '#fefce8' }
  };

  var COMBO_NAMES = {
    'combo-steam': '증기 폭발',
    'combo-overload': '과부하'
  };

  function getTraits(rules) {
    if (!rules || !rules.traits || typeof rules.traits !== 'object') return null;
    return rules.traits;
  }

  function isEnabled(traits, id) {
    if (!traits) return false;
    if (traits.enabled && Object.prototype.hasOwnProperty.call(traits.enabled, id)) {
      return traits.enabled[id] !== false;
    }
    return true;
  }

  function getUnitTag(typeId, rules) {
    var traits = getTraits(rules);
    if (!traits || !traits.tags || !typeId) return null;
    var tag = traits.tags[typeId];
    return TAG_META[tag] ? tag : null;
  }

  function drawUnitTag(ctx, unit, pos, rules, drawLabel) {
    if (!ctx || !unit || !pos || typeof drawLabel !== 'function') return;
    var tag = getUnitTag(unit.typeId, rules);
    if (!tag) return;
    var meta = TAG_META[tag];
    var bx = pos.x - 12;
    var by = pos.y - 24;
    var w = meta.label.length > 1 ? 18 : 13;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx - w / 2, by - 5, w, 10, 4);
    ctx.fillStyle = meta.bg;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = meta.stroke;
    ctx.stroke();
    drawLabel(meta.label, bx, by + 0.3, 'bold 7.5px sans-serif', meta.text, null);
    ctx.restore();
  }

  function formatUnitTraitParts(typeId, traits) {
    var parts = [];
    var uCfg = traits.units && traits.units[typeId];
    if (!uCfg || typeof uCfg !== 'object') return parts;
    if (uCfg.splash && uCfg.splash.enabled !== false && isEnabled(traits, 'splash')) {
      var r = uCfg.splash.radius || 40;
      var pct = Math.round((uCfg.splash.damageRatio || 0) * 100);
      parts.push('폭발(' + r + 'px ' + pct + '% 피해)');
    }
    if (uCfg.slow && uCfg.slow.enabled !== false && isEnabled(traits, 'slow')) {
      var sPct = Math.round((uCfg.slow.rate || 0) * 100);
      var sec = uCfg.slow.durationSec || 2;
      parts.push('느려짐(' + sPct + '% ' + sec + '초)');
    }
    if (uCfg.chain && uCfg.chain.enabled !== false && isEnabled(traits, 'chain')) {
      var cPct = Math.round((uCfg.chain.chance || 0) * 100);
      var tg = uCfg.chain.targets || 1;
      var dPct = Math.round((uCfg.chain.damageRatio || 0) * 100);
      parts.push('연쇄(' + cPct + '% ' + tg + '명 ' + dPct + '%)');
    }
    if (uCfg.crit && uCfg.crit.enabled !== false && isEnabled(traits, 'crit')) {
      var crPct = Math.round((uCfg.crit.chance || 0) * 100);
      var mult = uCfg.crit.mult || 1.5;
      parts.push('치명타(' + crPct + '% ' + mult + '배)');
    }
    return parts;
  }

  function getUnitTraitLine(unit, rules) {
    var traits = getTraits(rules);
    if (!traits || !unit) return '';
    var tag = getUnitTag(unit.typeId, rules);
    var parts = formatUnitTraitParts(unit.typeId, traits);
    var head = tag ? (TAG_META[tag].icon + ' ' + TAG_META[tag].label) : '';
    if (head && parts.length) return head + ' · ' + parts.join(', ');
    if (head) return head;
    if (parts.length) return parts.join(', ');
    return '';
  }

  function getActiveCombos(state, rules) {
    var traits = getTraits(rules);
    if (!traits || !traits.combos || !state || !Array.isArray(state.units)) return [];
    var tagCounts = Object.create(null);
    for (var i = 0; i < state.units.length; i++) {
      var u = state.units[i];
      var t = getUnitTag(u && u.typeId, rules);
      if (t) tagCounts[t] = (tagCounts[t] || 0) + 1;
    }
    var active = [];
    var keys = Object.keys(traits.combos);
    for (var k = 0; k < keys.length; k++) {
      var id = keys[k];
      var cfg = traits.combos[id];
      if (!cfg || cfg.enabled === false || !isEnabled(traits, id)) continue;
      var req = Array.isArray(cfg.requireTags) ? cfg.requireTags : [];
      var minC = typeof cfg.minCount === 'number' ? cfg.minCount : 1;
      var ok = req.length > 0;
      for (var r = 0; r < req.length; r++) {
        if ((tagCounts[req[r]] || 0) < minC) {
          ok = false;
          break;
        }
      }
      if (ok) {
        active.push({ id: id, nameKo: COMBO_NAMES[id] || id });
      }
    }
    return active;
  }

  function getActiveComboSummary(state, rules) {
    var active = getActiveCombos(state, rules);
    if (!active.length) return '';
    var names = [];
    for (var i = 0; i < active.length; i++) names.push(active[i].nameKo);
    return '조합: ' + names.join(', ');
  }

  function findUnitName(rules, typeId) {
    if (rules && Array.isArray(rules.units)) {
      for (var i = 0; i < rules.units.length; i++) {
        if (rules.units[i] && rules.units[i].id === typeId) {
          return rules.units[i].nameKo || typeId;
        }
      }
    }
    return typeId;
  }

  function getHelpSlides(rules) {
    var traits = getTraits(rules);
    if (!traits) return [];
    var slides = [];

    var unitDesc = [];
    if (traits.tags) {
      var uIds = Object.keys(traits.tags);
      for (var i = 0; i < uIds.length; i++) {
        var uid = uIds[i];
        var tag = TAG_META[traits.tags[uid]];
        var name = findUnitName(rules, uid);
        var parts = formatUnitTraitParts(uid, traits);
        var label = name + (tag ? '(' + tag.label + ')' : '');
        if (parts.length) label += ': ' + parts[0];
        unitDesc.push(label);
      }
    }
    if (unitDesc.length) {
      slides.push({
        icon: 'assets/icon-draw.svg',
        text: '유닛 특성 — ' + unitDesc.join(' / ')
      });
    }

    var comboDesc = [];
    if (traits.combos) {
      if (traits.combos['combo-steam'] && traits.combos['combo-steam'].enabled !== false && isEnabled(traits, 'combo-steam')) {
        var sMult = traits.combos['combo-steam'].damageMult || 1.3;
        comboDesc.push('증기 폭발(불+얼음): 느려진 적에게 불 유닛 피해 ' + sMult + '배');
      }
      if (traits.combos['combo-overload'] && traits.combos['combo-overload'].enabled !== false && isEnabled(traits, 'combo-overload')) {
        var oPct = Math.round((traits.combos['combo-overload'].addChance || 0.15) * 100);
        comboDesc.push('과부하(불+번개): 번개 유닛 연쇄 +' + oPct + '%');
      }
    }
    if (comboDesc.length) {
      slides.push({
        icon: 'assets/icon-allin.svg',
        text: '속성 조합 — 함께 배치하면 자동 발동! ' + comboDesc.join(' / ')
      });
    }

    return slides;
  }

  root.LuckTraitsUI = {
    drawUnitTag: drawUnitTag,
    getUnitTraitLine: getUnitTraitLine,
    getActiveComboSummary: getActiveComboSummary,
    getHelpSlides: getHelpSlides
  };
}(typeof window !== 'undefined' ? window : globalThis));
