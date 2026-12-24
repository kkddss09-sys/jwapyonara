(function (global) {
  'use strict';

  var SPRITE_NAMES = [
    'unit-slime_guard',
    'unit-pebble_thrower',
    'unit-spark_sprite',
    'unit-frost_wisp',
    'unit-iron_golem',
    'unit-wind_archer',
    'unit-thunder_mage',
    'unit-thorn_sentinel',
    'unit-shadow_blade',
    'unit-sun_cleric',
    'unit-crystal_cannon',
    'unit-star_dragon',
    'enemy-normal',
    'enemy-fast',
    'enemy-tank',
    'enemy-boss',
    'enemy-midboss',
    'tile-path',
    'tile-slot',
    'bg-map',
    'bg-map-spring',
    'bg-map-summer',
    'bg-map-autumn',
    'bg-map-winter',
    'marker-start',
    'marker-base',
    'fx-orb-fire',
    'fx-orb-ice',
    'fx-orb-thunder',
    'fx-orb-arrow',
    'fx-orb-magic',
    'fx-coin',
    'fx-spark',
    'fx-ring-rare',
    'fx-ring-legend',
    'fx-ring-mythic'
  ];

  global.LD_SPRITES = global.LD_SPRITES || {};

  function loadLDSprites(ready) {
    var total = SPRITE_NAMES.length;
    var done = 0;
    var finished = false;

    function onDone() {
      done += 1;
      if (!finished && done >= total) {
        finished = true;
        if (typeof ready === 'function') {
          ready(global.LD_SPRITES);
        }
      }
    }

    for (var i = 0; i < total; i++) {
      (function (name) {
        var img = new Image();
        img.onload = function () {
          global.LD_SPRITES[name] = img;
          onDone();
        };
        img.onerror = function () {
          global.LD_SPRITES[name] = null;
          onDone();
        };
        img.src = 'assets/' + name + '.svg';
      })(SPRITE_NAMES[i]);
    }
  }

  global.loadLDSprites = loadLDSprites;
})(window);
