(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CrossroadChallenge = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function eligibleEnemy(cell) {
    return cell && cell.kind === 'enemy' && cell.enemy &&
      cell.enemy.enemyKind === 0 && !cell.removed && !cell.isRemoved && !cell.erased &&
      !(cell.enemy.hitPoints <= 0);
  }

  function candidate(RC, session) {
    const copy = RC.unpackSession(RC.packSession(session));
    if (!copy) return null;
    const choice = RC.generateLevelupChoice(copy, { totalCards: 3, skillCount: 3 });
    const actions = Array.isArray(copy.actions) ? copy.actions : [];
    const cards = (choice && Array.isArray(choice.cards) ? choice.cards : []).filter(card =>
      card && card.type === 'skill' &&
      (actions.length < 4 || actions.some(action => action && action.actionKey === card.actionKey))
    );
    if (cards.length !== 3) return null;
    choice.cards = cards;
    choice.picksNeeded = 1;
    choice.picks = [];
    choice.source = 'challenge';
    return { copy, choice };
  }

  function check(RC, session) {
    if (!session || session.mode !== 'normal') return { ok: false, reason: 'not_normal' };
    if (session.phase !== 'input' || session._pausedInSettle ||
        (session.waitingChoices && session.waitingChoices.length)) return { ok: false, reason: 'busy' };
    if (!Array.isArray(session.cells) || !session.cells.some(eligibleEnemy)) return { ok: false, reason: 'no_enemy' };
    if (!candidate(RC, session)) return { ok: false, reason: 'no_skill' };
    return { ok: true, reason: null };
  }

  function apply(RC, session) {
    const status = check(RC, session);
    if (!status.ok) return status;
    const prepared = candidate(RC, session);
    if (!prepared) return { ok: false, reason: 'no_skill' };
    const { copy, choice } = prepared;
    const cell = copy.cells.find(eligibleEnemy);
    const options = { preserveTimer: true, ignoreSkill22: true, isSkill23: true };
    let data = RC.createEnemyData(copy, null, true, options);
    if (data.enemyKind === 0) data = RC.createEnemyData(copy, 1 + (copy.tick % 32), true, options);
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

  return { check, apply };
}));
