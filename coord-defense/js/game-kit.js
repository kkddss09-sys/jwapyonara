/*
 * [레고 조각] js/game-kit.js — 규칙 조각들을 조립하는 곳 (화면 없음)
 * 입력: createGame({ tuning, rng, storage, level(시험용 고정 레벨) }) · start(직업id) · tick(dt)
 * 출력: { bus, puzzle, defense, nuke, waveLoop, audio, mods, heroes, commander, skills, boss, save, status, isHeld() }
 * 참고: 게임(ui-shell)과 봇(시험/봇-10웨이브.js)이 같은 조립을 쓴다. RPG 조각 파일이 없으면 그 칸은 null이고 나머지로 돈다.
 * 켜고 끄기: 조립 틀이라 항상 필요하다. 각 조각은 bus.setEnabled(이름, false)로 끈다.
 */
(function (root) {
  'use strict';

  function createGame(options) {
    var o = options || {};
    var tuning = o.tuning || root.TUNING_DATA || {};
    var rng = o.rng || Math.random;
    var bus = root.CoordEventBus.createEventBus();
    var hd = root.CoordHeroData, cd = root.CoordCommander, sd = root.CoordSkillPick;
    var g = { bus: bus, tuning: tuning };

    // 레벨로 열리는 것 모음(저장 조각이 '새로 열림'을 알려 줄 때 쓴다)
    var unlocks = [];
    function collect(list, type) { (list || []).forEach(function (x) { if ((x.unlock || 1) > 1) unlocks.push({ level: x.unlock, type: type, name: x.name, id: x.id }); }); }
    collect(hd && hd.HEROES, '캐릭터');
    collect(cd && cd.JOBS, '직업');
    collect(sd && sd.SKILLS, '스킬');

    g.mods = root.CoordMods ? root.CoordMods.createMods({ bus: bus }) : null;
    g.save = root.CoordRpgSave ? root.CoordRpgSave.createRpgSave({ bus: bus, storage: o.storage, unlocks: unlocks }) : null;
    g.difficulty = root.CoordDifficulty ? root.CoordDifficulty.createDifficulty({ bus: bus, tuning: tuning }) : null;
    g.records = root.CoordRecordSave ? root.CoordRecordSave.createRecordSave({
      bus: bus,
      storage: o.storage,
      rpgSave: g.save,
      getDiffId: function () { return g.difficulty ? g.difficulty.get().id : 'normal'; },
      getJobId: function () { return g.commander && g.commander.getJob() ? g.commander.getJob().id : ''; }
    }) : null;
    g.slowGauge = root.CoordSlowGauge ? root.CoordSlowGauge.createSlowGauge({ bus: bus, tuning: tuning }) : null;
    g.colorPower = root.CoordColorPower ? root.CoordColorPower.createColorPower({ bus: bus, tuning: tuning }) : null;
    g.seasonMap = root.CoordSeasonMap ? root.CoordSeasonMap.createSeasonMap({ bus: bus, storage: o.storage }) : null;
    g.heroCombo = root.CoordHeroCombo ? root.CoordHeroCombo.createHeroCombo({ bus: bus, mods: g.mods }) : null;
    g.perkFlaw = root.CoordPerkFlaw ? root.CoordPerkFlaw.createPerkFlaw({ bus: bus, mods: g.mods }) : null;
    g.endless = root.CoordEndless ? root.CoordEndless.createEndless({ bus: bus, storage: o.storage }) : null;
    g.score = root.CoordScore ? root.CoordScore.createScore({
      bus: bus,
      storage: o.storage,
      tuning: tuning,
      getDiffId: function () { return g.difficulty ? g.difficulty.get().id : 'normal'; },
      isTainted: function () { return g.records ? g.records.isTainted() : false; }
    }) : null;
    g.getLevel = function () { return o.level || (g.save ? g.save.getLevel() : 99); };
    g.growth = root.CoordGrowth ? root.CoordGrowth.createGrowth({ bus: bus, storage: o.storage, mods: g.mods, tuning: tuning, getLevel: g.getLevel }) : null;
    var deps = { bus: bus, tuning: tuning, rng: rng, mods: g.mods || undefined, getLevel: g.getLevel };

    g.status = root.CoordEnemyStatus ? root.CoordEnemyStatus.createEnemyStatus(deps) : null;
    g.boss = root.CoordBoss ? root.CoordBoss.createBoss(deps) : null;
    g.heroes = null;
    if (hd && root.CoordHeroSkill) {
      var roller = hd.createRoller(deps);
      var skill = root.CoordHeroSkill.createHeroSkill({ bus: bus, rng: rng, mods: g.mods, byId: hd.byId, tierStats: tuning.unitStats });
      g.heroes = {
        byId: hd.byId, rarity: hd.RARITY, roll: roller.roll, untilRare: roller.untilRare,
        stat: skill.stat, fire: skill.fire, tick: skill.tick,
        reset: function () { roller.reset(); skill.reset(); }
      };
    }
    g.commander = cd ? cd.createCommander(deps) : null;
    g.swordGem = root.CoordSwordGem ? root.CoordSwordGem.createSwordGem(deps) : null;
    g.boardMob = root.CoordBoardMob ? root.CoordBoardMob.createBoardMob(Object.assign({ swordGem: g.swordGem }, deps)) : null;
    g.puzzle = root.CoordPuzzleBoard.createPuzzleBoard(Object.assign({ swordGem: g.swordGem, boardMob: g.boardMob }, deps));
    g.defense = root.CoordDefenseMap.createDefenseMap({ bus: bus, tuning: tuning, rng: rng, mods: g.mods, heroes: g.heroes, colorPower: g.colorPower });
    g.nuke = root.CoordNukeAlert.createNukeAlert(Object.assign({ difficulty: g.difficulty }, deps));
    g.waveLoop = root.CoordWaveLoop.createWaveLoop({
      bus: bus, tuning: tuning, boss: g.boss, status: g.status,
      difficulty: g.difficulty, slowGauge: g.slowGauge, perkFlaw: g.perkFlaw, growth: g.growth,
      getJobId: function () { return g.commander && g.commander.getJob() ? g.commander.getJob().id : ''; }
    });
    g.skills = sd ? sd.createSkillPick(Object.assign({
      hasJob: function () { return Boolean(g.commander && g.commander.getJob()); },
      getJobId: function () { return g.commander && g.commander.getJob() ? g.commander.getJob().id : ''; }
    }, deps)) : null;
    g.audio = root.CoordAudioFx ? root.CoordAudioFx.createAudioFx({ bus: bus }) : null;

    g.exportRun = function () {
      var ws = g.waveLoop.exportState ? g.waveLoop.exportState() : g.waveLoop.getState();
      var pfSel = g.perkFlaw ? g.perkFlaw.getSelection() : { perkId: null, flawId: null };
      return {
        v: 2,
        wave: ws.wave,
        lives: ws.lives,
        coins: g.defense.getCoins(),
        units: g.defense.getUnitsSnapshot(),
        enemies: ws.enemies || [],
        spawnedInWave: ws.spawnedInWave || 0,
        totalInWave: ws.totalInWave || 0,
        waveHp: ws.waveHp,
        spawnTimer: ws.spawnTimer,
        spawnInterval: ws.spawnInterval,
        waveGapTimer: ws.waveGapTimer,
        waveCleared: Boolean(ws.waveCleared),
        bossPending: Boolean(ws.bossPending),
        nextEnemyId: ws.nextEnemyId,
        autoCoinAcc: ws.autoCoinAcc || 0,
        nuke: g.nuke.getState ? g.nuke.getState() : { active: false },
        slowRemaining: g.slowGauge ? g.slowGauge.getState().remaining : undefined,
        running: Boolean(ws.running),
        gameOver: Boolean(ws.gameOver),
        jobId: g.commander && g.commander.getJob() ? g.commander.getJob().id : '',
        commanderState: g.commander && g.commander.exportState ? g.commander.exportState() : null,
        diffId: g.difficulty ? g.difficulty.get().id : 'normal',
        skills: g.skills ? g.skills.getTaken() : {},
        pendingSkillChoices: g.skills && g.skills.getChoices ? g.skills.getChoices().map(function (c) { return c.id; }) : [],
        perkId: pfSel.perkId,
        flawId: pfSel.flawId,
        endless: Boolean(ws.endless),
        puzzleGrid: g.puzzle && g.puzzle.getGrid ? g.puzzle.getGrid() : null,
        tainted: g.records ? g.records.isTainted() : false,
        rawScore: g.score ? g.score.getRawScore() : 0
      };
    };

    g.runSave = root.CoordRunSave ? root.CoordRunSave.createRunSave({ bus: bus, storage: o.storage, exportRun: g.exportRun }) : null;

    g.jobs = function () {
      if (!cd || !bus.isEnabled('commander')) return [];
      var allOpen = Boolean(root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(bus));
      return cd.JOBS.map(function (j) { return Object.assign({ open: allOpen || j.unlock <= g.getLevel() }, j); });
    };
    g.start = function (jobId, diffId, runOpts) {
      if (g.difficulty) {
        // 잠긴 난이도는 화면 밖에서 불러도 시작하지 않는다
        if (diffId) g.difficulty.select(diffId);
        if (g.records && !g.records.isUnlocked(g.difficulty.get().id)) g.difficulty.select('normal');
        if (g.records) g.records.setLastDiff(g.difficulty.get().id);
      }
      if (g.mods) g.mods.clear();
      if (g.commander) {
        var list = g.jobs().filter(function (j) { return j.open; });
        var ok = list.filter(function (j) { return j.id === jobId; })[0] || list[0];
        g.commander.select(ok ? ok.id : null);
        if (ok && g.save) g.save.setJob(ok.id);
      }
      if (g.perkFlaw) {
        if (runOpts && runOpts.perkId) g.perkFlaw.selectPerk(runOpts.perkId);
        if (runOpts && runOpts.flawId) g.perkFlaw.selectFlaw(runOpts.flawId);
        g.perkFlaw.applyMods();
      }
      if (g.growth) g.growth.applyMods();
      if (g.heroCombo) g.heroCombo.reset();
      if (g.skills) g.skills.reset();
      if (g.status) g.status.reset();
      if (g.heroes) g.heroes.reset();
      if (g.slowGauge) g.slowGauge.reset();
      if (g.colorPower) g.colorPower.reset();
      if (g.records) g.records.resetRun();
      if (g.score) g.score.reset();
      g.nuke.reset();
      g.defense.reset();
      if (g.perkFlaw) {
        var pfMods = g.perkFlaw.getModifiers();
        if (pfMods.addCoins) g.defense.setCoins(g.defense.getCoins() + pfMods.addCoins);
      }
      if (g.growth) {
        var grMods = g.growth.getModifiers();
        if (grMods.addCoins) g.defense.setCoins(g.defense.getCoins() + grMods.addCoins);
      }
      g.puzzle.initGrid();
      g.puzzle.render();
      g.waveLoop.startGame();
    };

    g.resumeRun = function (snap) {
      if (!snap || typeof snap !== 'object') return false;
      if (g.difficulty && snap.diffId) {
        g.difficulty.select(snap.diffId);
        if (g.records && !g.records.isUnlocked(g.difficulty.get().id)) g.difficulty.select('normal');
      }
      if (g.mods) g.mods.clear();
      if (g.commander) {
        var list = g.jobs().filter(function (j) { return j.open; });
        var ok = list.filter(function (j) { return j.id === snap.jobId; })[0] || list[0];
        g.commander.select(ok ? ok.id : null);
        if (g.commander.restoreState) {
          g.commander.restoreState(snap.commanderState, snap.wave, snap.waveCleared);
        }
      }
      if (g.perkFlaw) {
        g.perkFlaw.selectPerk(snap.perkId || null);
        g.perkFlaw.selectFlaw(snap.flawId || null);
        g.perkFlaw.applyMods();
      }
      if (g.growth) g.growth.applyMods();
      if (g.heroCombo) g.heroCombo.reset();
      if (g.skills) {
        g.skills.restoreTaken(snap.skills);
        if (g.skills.restoreChoices && Array.isArray(snap.pendingSkillChoices) && snap.pendingSkillChoices.length) {
          g.skills.restoreChoices(snap.pendingSkillChoices);
        }
      }
      if (g.status) g.status.reset();
      if (g.heroes) g.heroes.reset();
      if (g.slowGauge) {
        g.slowGauge.reset();
        if (typeof snap.slowRemaining === 'number' && g.slowGauge.setRemaining) {
          g.slowGauge.setRemaining(snap.slowRemaining);
        }
      }
      if (g.colorPower) g.colorPower.reset();
      if (g.records) {
        g.records.resetRun();
        if (snap.tainted) g.records.setTainted(true);
      }
      if (g.score) {
        if (typeof snap.rawScore === 'number' && isFinite(snap.rawScore)) {
          g.score.restore(snap.rawScore);
        } else {
          g.score.reset();
        }
      }
      g.nuke.reset();
      g.defense.reset();
      g.defense.setCoins(typeof snap.coins === 'number' ? snap.coins : (tuning.startCoins || 80));
      g.defense.restoreUnits(snap.units);
      if (Array.isArray(snap.puzzleGrid) && g.puzzle.restoreGrid) {
        g.puzzle.restoreGrid(snap.puzzleGrid);
      } else {
        g.puzzle.initGrid();
      }
      g.puzzle.render();
      g.waveLoop.restoreState(snap);
      // 핵 경보는 웨이브 복원 뒤에 되살린다 (웨이브 복원이 경보 느려짐을 끄기 때문)
      if (snap.nuke && g.nuke.restoreState) {
        g.nuke.restoreState(snap.nuke);
      }
      if (g.records && snap.tainted) g.records.setTainted(true);
      return true;
    };

    g.continueEndless = function () {
      if (g.waveLoop && g.waveLoop.continueEndless) {
        g.waveLoop.continueEndless();
      }
    };
    g.isHeld = function () { return Boolean(g.skills && g.skills.isOpen()); };
    g.tick = function (dt) {
      if (g.isHeld()) return;
      g.waveLoop.tick(dt);
      g.nuke.tick(dt);
      g.defense.tick(dt);
      if (g.colorPower) g.colorPower.tick(dt);
      if (g.commander) g.commander.tick(dt);
    };
    return g;
  }

  var api = { createGame: createGame };
  root.CoordGameKit = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
