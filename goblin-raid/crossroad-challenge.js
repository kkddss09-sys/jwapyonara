(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CrossroadChallenge = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const bosses = [
    { name: '쇠주먹 광산 두목', line: '내 광산에서 나가!' },
    { name: '독니 늪지 여왕', line: '발을 들인 걸 후회하게 될 거야.' },
    { name: '잿불 성문지기', line: '여긴 아무도 못 지나간다.' }
  ];
  function bossFor(zone) {
    return Number.isInteger(zone) && zone > 0 && zone % 3 === 0 ? bosses[(zone / 3 - 1) % bosses.length] : null;
  }

  function eligibleEnemy(cell) {
    return cell && cell.kind === 'enemy' && cell.enemy &&
      cell.enemy.enemyKind === 0 && !cell.removed && !cell.isRemoved && !cell.erased &&
      !(cell.enemy.hitPoints <= 0);
  }

  function candidate(RC, session, options = {}) {
    const copy = RC.unpackSession(RC.packSession(session));
    if (!copy) return null;
    const choice = RC.generateLevelupChoice(copy, { totalCards: 3, skillCount: 3 });
    const actions = Array.isArray(copy.actions) ? copy.actions : [];
    const cards = (choice && Array.isArray(choice.cards) ? choice.cards : []).filter(card => {
      if (!card || card.type !== 'skill') return false;
      const existing = actions.find(action => action && action.actionKey === card.actionKey);
      if (!existing) return actions.length < 4;
      return !(card.actionKey === 33 || existing.oneUse || existing.baseWait === -1 || (existing.grade != null ? existing.grade : 1) >= 10);
    });
    if (cards.length !== 3) return null;
    if (options.boss) {
      const owned = cards.filter(card => actions.some(action => action && action.actionKey === card.actionKey)).length;
      if (owned + Math.min(cards.length - owned, 4 - actions.length) < 2) return null;
    }
    choice.cards = cards;
    choice.picksNeeded = options.boss ? 2 : 1;
    choice.picks = [];
    choice.source = options.boss ? 'boss' : 'challenge';
    if (options.boss) {
      const boss = bossFor(options.zone);
      if (boss) { choice.bossName = boss.name; choice.bossLine = boss.line; }
    }
    return { copy, choice };
  }

  function check(RC, session, options = {}) {
    if (!session || session.mode !== 'normal') return { ok: false, reason: 'not_normal' };
    if (session.phase !== 'input' || session._pausedInSettle ||
        (session.waitingChoices && session.waitingChoices.length)) return { ok: false, reason: 'busy' };
    if (!Array.isArray(session.cells) || !session.cells.some(eligibleEnemy)) return { ok: false, reason: 'no_enemy' };
    if (!candidate(RC, session, options)) return { ok: false, reason: 'no_skill' };
    return { ok: true, reason: null };
  }

  function apply(RC, session, options = {}) {
    const status = check(RC, session, options);
    if (!status.ok) return status;
    const prepared = candidate(RC, session, options);
    if (!prepared) return { ok: false, reason: 'no_skill' };
    const { copy, choice } = prepared;
    const cell = copy.cells.find(eligibleEnemy);
    const spawnOptions = { preserveTimer: true, ignoreSkill22: true, isSkill23: true };
    let data = RC.createEnemyData(copy, null, true, spawnOptions);
    if (data.enemyKind === 0 || (options.boss && data.enemyKind === 32)) data = RC.createEnemyData(copy, 1 + (copy.tick % (options.boss ? 31 : 32)), true, spawnOptions);
    if (options.boss) {
      data.hitPoints *= 2;
      data.recoveryLimit *= 2;
      data.strike = Math.ceil(data.strike * 1.5);
    }
    cell.enemy = data;
    cell.kind = 'enemy';
    cell.kindCode = 1;
    if (data.enemyKind === 31) RC.handleEnemy31Spawn(copy, cell);
    copy.waitingChoices = copy.waitingChoices || [];
    copy.waitingChoices.push(choice);
    copy.phase = 'choice';
    session.cells = copy.cells;
    session.waitingChoices = copy.waitingChoices;
    session.phase = copy.phase;
    session.rng = copy.rng;
    session.randomState = copy.randomState;
    return { ok: true, reason: null, cellKey: `c_${cell.x}_${cell.y}`, choiceId: choice.id };
  }

  return { bossFor, check, apply };
}));
